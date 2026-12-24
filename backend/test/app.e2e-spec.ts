import type { NestExpressApplication } from '@nestjs/platform-express';
import { Test } from '@nestjs/testing';
import bcrypt from 'bcryptjs';
import sharp from 'sharp';
import request from 'supertest';
import { AppModule } from '../src/app.module.js';
import { TRANSLATOR_PORT, type TranslatorPort } from '../src/application/ports/translator.port.js';
import { configureApp } from '../src/app.setup.js';
import { makeDoc } from './support/fakes.js';
import { PrismaService } from '../src/infrastructure/persistence/prisma/prisma.service.js';

const API = '/api/v1';
const PASSWORD = 'Matkhau123';

/** Thay cho dịch vụ dịch thật, để test không gọi ra ngoài. */
const fakeTranslator: TranslatorPort = {
  translate: async (texts, lang) => ({ texts: texts.map((text) => `${lang}: ${text}`) }),
};

describe('API (e2e)', () => {
  let app: NestExpressApplication;
  let prisma: PrismaService;
  let ipCounter = 0;
  let userId: string;

  beforeAll(async () => {
    const module = await Test.createTestingModule({
      imports: [AppModule],
    })
      .overrideProvider(TRANSLATOR_PORT)
      .useValue(fakeTranslator)
      .compile();
    app = module.createNestApplication<NestExpressApplication>();
    configureApp(app);
    await app.init();
    prisma = app.get(PrismaService);
  });
  afterAll(() => app?.close());

  beforeEach(async () => {
    ipCounter++;
    await prisma.auditLog.deleteMany();
    await prisma.user.deleteMany();
    await prisma.consultation.deleteMany();
    await prisma.article.deleteMany();
    await prisma.mediaAsset.deleteMany();
    const passwordHash = await bcrypt.hash(PASSWORD, 4);
    await prisma.user.create({
      data: {
        email: 'admin@example.com',
        fullName: 'Admin',
        role: 'ADMIN',
        passwordHash,
      },
    });
    const user = await prisma.user.create({
      data: {
        email: 'user@example.com',
        fullName: 'Nguyễn Văn Ánh',
        passwordHash,
      },
    });
    userId = user.id;
  });

  const newAgent = () => request.agent(app.getHttpServer()).set('X-Forwarded-For', `10.0.0.${ipCounter}`);
  const loginAs = async (name: 'admin' | 'user') => {
    const agent = newAgent();
    const res = await agent
      .post(`${API}/auth/login`)
      .send({ email: `${name}@example.com`, password: PASSWORD })
      .expect(200);
    const cookies = res.get('Set-Cookie') ?? [];
    return { agent, res, cookies };
  };
  const refreshCookieOf = (cookies: string[]) =>
    cookies.find((c) => c.startsWith('refresh_token='))!.split(';')[0];
  const refreshWith = (cookie: string) => newAgent().post(`${API}/auth/refresh`).set('Cookie', cookie);

  it('health công khai, bọc trong envelope và giữ x-request-id', async () => {
    const res = await newAgent().get(`${API}/health`).set('x-request-id', 'abc-123').expect(200);
    expect(res.body).toMatchObject({
      success: true,
      code: 'OK',
      traceId: 'abc-123',
    });
    expect(res.headers['x-request-id']).toBe('abc-123');
  });

  it('có tài liệu OpenAPI', () => newAgent().get('/docs-json').expect(200));

  it('đăng nhập đặt cookie httpOnly và không trả token trong body', async () => {
    const { agent, res, cookies } = await loginAs('user');
    expect(cookies).toHaveLength(2);
    for (const c of cookies) expect(c).toMatch(/HttpOnly.*SameSite=Lax/i);
    expect(JSON.stringify(res.body)).not.toMatch(/token/i);
    const me = await agent.get(`${API}/auth/me`).expect(200);
    expect(me.body.data).toMatchObject({
      email: 'user@example.com',
      role: 'USER',
    });
  });

  it('trả 401 khi chưa đăng nhập, 403 khi sai role, 404 khi sai đường dẫn', async () => {
    await newAgent().get(`${API}/users`).expect(401);
    const { agent } = await loginAs('user');
    const res = await agent.get(`${API}/users`).expect(403);
    expect(res.body).toMatchObject({ success: false, code: 'ERR_FORBIDDEN' });
    await agent.get(`${API}/khong-co`).expect(404);
  });

  it('trả lỗi theo trường khi dữ liệu sai, và 400 khi JSON hỏng', async () => {
    const res = await newAgent()
      .post(`${API}/auth/login`)
      .send({ email: 'x', password: '', la: 1 })
      .expect(400);
    expect(res.body.code).toBe('ERR_VALIDATION');
    expect(res.body.details.map((d: { field: string }) => d.field).sort()).toEqual([
      'email',
      'la',
      'password',
    ]);
    await newAgent()
      .post(`${API}/auth/login`)
      .set('Content-Type', 'application/json')
      .send('{hỏng')
      .expect(400);
  });

  it('refresh xoay vòng; dùng lại token cũ sau ân hạn thì cả họ bị thu hồi', async () => {
    const first = refreshCookieOf((await loginAs('user')).cookies);
    const res = await refreshWith(first).expect(200);
    const second = refreshCookieOf(res.get('Set-Cookie')!);
    await refreshWith(first).expect(401); // trong ân hạn
    await prisma.refreshToken.updateMany({
      where: { revokedReason: 'ROTATED' },
      data: { revokedAt: new Date(Date.now() - 60_000) },
    });
    await refreshWith(first).expect(401);
    await refreshWith(second).expect(401);
    expect(await prisma.refreshToken.count({ where: { revokedAt: null } })).toBe(0);
  });

  it('nhiều request refresh đồng thời chỉ một request thành công', async () => {
    const cookie = refreshCookieOf((await loginAs('user')).cookies);
    const results = await Promise.all(Array.from({ length: 5 }, () => refreshWith(cookie)));
    expect(results.map((r) => r.status).sort((a, b) => a - b)).toEqual([200, 401, 401, 401, 401]);
    expect(await prisma.refreshToken.count({ where: { revokedAt: null } })).toBe(1);
  });

  it('đăng xuất khi không còn access token vẫn thu hồi phiên', async () => {
    const cookie = refreshCookieOf((await loginAs('user')).cookies);
    await newAgent().post(`${API}/auth/logout`).set('Cookie', cookie).expect(200);
    await refreshWith(cookie).expect(401);
  });

  it('đổi mật khẩu thu hồi phiên khác, giữ phiên hiện tại', async () => {
    const current = await loginAs('user');
    const other = await loginAs('user');
    await current.agent
      .put(`${API}/auth/change-password`)
      .send({ currentPassword: PASSWORD, newPassword: 'Moi12345' })
      .expect(200);
    await refreshWith(refreshCookieOf(other.cookies)).expect(401);
    await refreshWith(refreshCookieOf(current.cookies)).expect(200);
  });

  it('admin quản lý người dùng: tạo, trùng email, tìm kiếm, sửa, vô hiệu hóa', async () => {
    const { agent } = await loginAs('admin');
    const body = {
      email: 'moi@example.com',
      fullName: ' Mới ',
      role: 'USER',
      password: 'Tam12345',
    };
    const created = await agent.post(`${API}/users`).send(body).expect(201);
    expect(created.body.data).toMatchObject({
      fullName: 'Mới',
      mustChangePassword: true,
    });
    expect(created.body.data).not.toHaveProperty('passwordHash');
    const dup = await agent.post(`${API}/users`).send(body).expect(409);
    expect(dup.body.message).toBe('Email đã tồn tại.');

    const list = await agent
      .get(`${API}/users`)
      .query({ search: 'ánh', isActive: 'true', limit: 1, sortBy: 'email' })
      .expect(200);
    expect(list.body.meta).toEqual({
      page: 1,
      limit: 1,
      total: 1,
      totalPages: 1,
    });

    await agent.patch(`${API}/users/${userId}`).send({ role: null }).expect(400);
    await agent.patch(`${API}/users/${userId}`).send({ fullName: 'Ánh' }).expect(200);

    const user = await loginAs('user');
    await agent.post(`${API}/users/${userId}/deactivate`).expect(200);
    await refreshWith(refreshCookieOf(user.cookies)).expect(401);
    expect(await prisma.auditLog.count({ where: { action: 'USER_DEACTIVATE' } })).toBe(1);
  });

  it('khách gửi yêu cầu tư vấn, chỉ admin xem và xử lý được', async () => {
    const sent = await newAgent()
      .post(`${API}/consultations`)
      .send({
        fullName: 'Lê An',
        phone: '+84 901 234 567',
        email: '',
        service: 'TAX_ACCOUNTING',
      })
      .expect(201);
    expect(sent.body).toMatchObject({
      code: 'CONSULTATION_SUBMITTED',
      data: null,
    });
    await newAgent().post(`${API}/consultations`).send({ fullName: 'A', phone: '1' }).expect(400);
    // Số quốc tế dài nhất vẫn phải vừa cột trong DB.
    await newAgent()
      .post(`${API}/consultations`)
      .send({ fullName: '田中', phone: '+81 1234 5678 9012 3' })
      .expect(201);
    await newAgent()
      .post(`${API}/consultations`)
      .send({ fullName: 'A', phone: '0901234567', status: 'CLOSED' })
      .expect(400);

    await newAgent().get(`${API}/consultations`).expect(401);
    await (await loginAs('user')).agent.get(`${API}/consultations`).expect(403);

    const { agent } = await loginAs('admin');
    const list = await agent
      .get(`${API}/consultations`)
      .query({ search: '0901 234', status: 'NEW' })
      .expect(200);
    expect(list.body.data).toHaveLength(1);
    const { id } = list.body.data[0];
    await agent.patch(`${API}/consultations/${id}`).send({ status: 'CONTACTED' }).expect(200);
    await agent.patch(`${API}/consultations/${id}`).send({ status: 'NEW' }).expect(422);
    await agent.delete(`${API}/consultations/${id}`).expect(200);
    await agent.get(`${API}/consultations/${id}`).expect(404);
  });

  it('giới hạn số lần gửi yêu cầu tư vấn theo IP', async () => {
    const agent = newAgent();
    const send = () => agent.post(`${API}/consultations`).send({ fullName: 'A', phone: '0901234567' });
    for (let i = 0; i < 5; i++) await send().expect(201);
    await send().expect(429);
  });

  it('bài viết: nháp không lộ ra ngoài, đăng thì khách đọc được, gỡ thì ẩn lại', async () => {
    const { agent } = await loginAs('admin');
    const body = {
      title: 'Đổi địa chỉ công ty',
      summary: 'Tóm tắt',
      category: 'BUSINESS_POLICY',
      content: makeDoc('Nội dung'),
      coverImage: '',
      tags: [' Thuế ', 'thuế', ''],
    };
    const created = await agent.post(`${API}/admin/articles`).send(body).expect(201);
    const { id, slug } = created.body.data;
    expect(slug).toBe('doi-dia-chi-cong-ty');
    const dup = await agent.post(`${API}/admin/articles`).send(body).expect(409);
    expect(dup.body.message).toBe('Đường dẫn đã tồn tại.');

    await newAgent().get(`${API}/admin/articles`).expect(401);
    await newAgent().get(`${API}/articles/${slug}`).expect(404);
    await agent.post(`${API}/admin/articles/${id}/publish`).expect(200);
    const read = await newAgent().get(`${API}/articles/${slug}`).expect(200);
    expect(read.body.data).toMatchObject({ coverImage: null, tags: ['thuế'] });
    expect(read.body.data.content.content[0].content).toEqual([{ type: 'text', text: 'Nội dung' }]);
    const list = await newAgent().get(`${API}/articles`).query({ category: 'BUSINESS_POLICY' }).expect(200);
    expect(list.body.meta.total).toBe(1);

    await agent
      .put(`${API}/admin/articles/${id}`)
      .send({ ...body, slug: 'khac' })
      .expect(422);
    await newAgent().post(`${API}/articles/${slug}/view`).expect(200);
    await newAgent().post(`${API}/articles/${slug}/view`).expect(200);
    const overview = await agent.get(`${API}/admin/articles/overview`).expect(200);
    expect(overview.body.data).toEqual({
      total: 1,
      published: 1,
      drafts: 0,
      viewsLast30Days: 2,
      mediaCount: 0,
    });
    await agent.post(`${API}/admin/articles/${id}/unpublish`).expect(200);
    await newAgent().get(`${API}/articles/${slug}`).expect(404);
  });

  it('bài viết: sắp xếp, thùng rác, nhân bản, khôi phục, xóa vĩnh viễn', async () => {
    const { agent } = await loginAs('admin');
    const post = (title: string, extra = {}) =>
      agent
        .post(`${API}/admin/articles`)
        .send({
          title,
          summary: 'Tóm tắt',
          category: 'TAX_NEWS',
          content: makeDoc('Chữ'),
          ...extra,
        })
        .expect(201);
    const { id } = (await post('Bài B')).body.data;
    await post('Bài A', {
      publishedAt: '2026-12-01T08:00:00+07:00',
      tags: ['hóa đơn'],
    });
    const titles = async (query: Record<string, string>) => {
      const res = await agent.get(`${API}/admin/articles`).query(query).expect(200);
      return res.body.data.map((a: { title: string }) => a.title);
    };
    expect(await titles({ sortBy: 'title', sortOrder: 'asc' })).toEqual(['Bài A', 'Bài B']);
    expect(await titles({ sortBy: 'publishedAt' })).toEqual(['Bài A', 'Bài B']); // bài chưa có ngày đứng cuối
    expect(await titles({ search: 'hóa đơn' })).toEqual(['Bài A']);

    await agent.post(`${API}/admin/articles/${id}/duplicate`).expect(201);
    await agent.delete(`${API}/admin/articles/${id}`).expect(422);
    await agent.post(`${API}/admin/articles/${id}/archive`).expect(200);
    expect(await titles({ sortBy: 'title', sortOrder: 'asc' })).toEqual(['Bài A', 'Bài B (bản sao)']);
    expect(await titles({ status: 'ARCHIVED' })).toEqual(['Bài B']);
    await agent.post(`${API}/admin/articles/${id}/restore`).expect(200);
    await agent.post(`${API}/admin/articles/${id}/archive`).expect(200);
    await agent.delete(`${API}/admin/articles/${id}`).expect(200);
    expect(await prisma.article.count()).toBe(2);
  });

  it('bài viết: dịch tự động, lưu bản dịch, khách đọc theo ngôn ngữ', async () => {
    const { agent } = await loginAs('admin');
    const body = {
      title: 'Lịch nộp thuế',
      summary: 'Tóm tắt',
      category: 'TAX_NEWS',
      content: makeDoc('Nội dung'),
    };
    const translate = (from: ReturnType<typeof request.agent>, extra = {}) =>
      from
        .post(`${API}/admin/articles/translate`)
        .send({ lang: 'en', title: body.title, summary: body.summary, content: body.content, ...extra });
    await translate(newAgent()).expect(401);
    await translate((await loginAs('user')).agent).expect(403);
    await translate(agent, { lang: 'fr' }).expect(400);
    const en = (await translate(agent).expect(200)).body.data;
    expect(en).toMatchObject({ title: 'en: Lịch nộp thuế', summary: 'en: Tóm tắt' });

    const invalid = { ...en, title: 'x'.repeat(301) };
    await agent
      .post(`${API}/admin/articles`)
      .send({ ...body, translations: { en: invalid } })
      .expect(400);
    const coverImage = '00000000-0000-4000-8000-000000000000.webp';
    const created = await agent
      .post(`${API}/admin/articles`)
      .send({ ...body, translations: { en: { ...en, coverImage } } })
      .expect(201);
    const { id, slug } = created.body.data;
    expect(created.body.data.translatedLangs).toEqual(['en']);
    await agent.post(`${API}/admin/articles/${id}/publish`).expect(200);

    const read = async (lang?: string) =>
      (await newAgent().get(`${API}/articles/${slug}`).query({ lang }).expect(200)).body.data;
    expect(await read()).toMatchObject({ lang: 'vi', title: body.title, coverImage: null });
    expect(await read('en')).toMatchObject({ lang: 'en', title: en.title, coverImage });
    expect(await read('ja')).toMatchObject({ lang: 'vi', title: body.title });
    expect(await read('en')).not.toHaveProperty('translations');
    await newAgent().get(`${API}/articles`).query({ lang: 'fr' }).expect(400);

    const total = async (query: Record<string, string>) =>
      (await agent.get(`${API}/admin/articles`).query(query).expect(200)).body.meta.total;
    expect(await total({ translatedTo: 'en' })).toBe(1);
    expect(await total({ translatedTo: 'ja' })).toBe(0);
    expect(await total({ search: 'en: lịch' })).toBe(1);

    const ja = { title: '税金', summary: '', content: makeDoc('') };
    await agent
      .put(`${API}/admin/articles/${id}`)
      .send({ ...body, translations: { ja } })
      .expect(200);
    expect(await read('en')).toMatchObject({ lang: 'vi' });
    expect(await read('ja')).toMatchObject({ lang: 'ja', title: '税金', summary: body.summary });
    await agent.put(`${API}/admin/articles/${id}`).send(body).expect(200);
    expect(await read('ja')).toMatchObject({ lang: 'ja' });
  });

  it('bài dài hơn 100 KB vẫn lưu được, quá 2 MB thì báo lỗi rõ', async () => {
    const { agent } = await loginAs('admin');
    const send = (paragraphs: number) =>
      agent.post(`${API}/admin/articles`).send({
        title: 'Bài dài',
        summary: 'Tóm tắt',
        category: 'TAX_NEWS',
        content: makeDoc(...Array.from({ length: paragraphs }, () => 'chữ '.repeat(5))),
      });
    await send(2_000).expect(201);
    expect((await send(40_000).expect(413)).body.code).toBe('ERR_PAYLOAD_TOO_LARGE');
  });

  it('thư viện ảnh: tải lên, khách xem được, ảnh đang dùng không xóa được', async () => {
    const { agent } = await loginAs('admin');
    const png = await sharp({
      create: { width: 2400, height: 1200, channels: 3, background: '#0e2f57' },
    })
      .png()
      .toBuffer();
    const upload = (content: Buffer, name: string) =>
      agent.post(`${API}/admin/media`).attach('file', content, name);

    const sent = await upload(png, 'Ảnh bìa.png').expect(201);
    const { id, fileName } = sent.body.data;
    expect(sent.body.data).toMatchObject({
      originalName: 'Ảnh bìa.png',
      width: 2000,
      height: 1000,
    });
    const file = await newAgent().get(`${API}/media/${fileName}`).expect(200);
    expect(file.headers['content-type']).toBe('image/webp');

    await upload(Buffer.from('<svg/>'), 'gia-mao.png').expect(422);
    await upload(Buffer.alloc(10 * 1024 * 1024 + 1), 'to.png').expect(413);
    await agent.post(`${API}/admin/media/import`).send({ url: 'http://localhost:4000/x' }).expect(422);
    await newAgent().get(`${API}/media/..%2f..%2fpackage.json`).expect(404);
    await newAgent().get(`${API}/admin/media`).expect(401);
    await (await loginAs('user')).agent.post(`${API}/admin/media`).expect(403);

    const article = await agent
      .post(`${API}/admin/articles`)
      .send({
        title: 'Có ảnh',
        summary: 'Tóm tắt',
        category: 'TAX_NEWS',
        content: {
          type: 'doc',
          content: [{ type: 'image', attrs: { src: fileName } }],
        },
      })
      .expect(201);
    await agent.delete(`${API}/admin/media/${id}`).expect(422);
    // Ảnh chỉ còn dùng trong bản dịch cũng không xóa được.
    const inTranslation = { title: 'Has image', summary: '', content: makeDoc(''), coverImage: fileName };
    await agent
      .put(`${API}/admin/articles/${article.body.data.id}`)
      .send({
        title: 'Có ảnh',
        summary: 'Tóm tắt',
        category: 'TAX_NEWS',
        content: makeDoc('Chữ'),
        translations: { en: inTranslation },
      })
      .expect(200);
    await agent.delete(`${API}/admin/media/${id}`).expect(422);
    await prisma.article.delete({ where: { id: article.body.data.id } });
    await agent.delete(`${API}/admin/media/${id}`).expect(200);
    await newAgent().get(`${API}/media/${fileName}`).expect(404);
  });

  it('chỉ cho phép CORS với origin đã khai báo', async () => {
    const ok = await newAgent().get(`${API}/health`).set('Origin', 'http://localhost:3000');
    expect(ok.headers['access-control-allow-origin']).toBe('http://localhost:3000');
    const bad = await newAgent().get(`${API}/health`).set('Origin', 'http://evil.example');
    expect(bad.headers['access-control-allow-origin']).toBeUndefined();
  });

  it('giới hạn số lần gọi đăng nhập theo IP', async () => {
    const agent = newAgent();
    const send = () => agent.post(`${API}/auth/login`).send({ email: 'khong@co.vn', password: 'x' });
    for (let i = 0; i < 10; i++) await send().expect(401);
    const res = await send().expect(429);
    expect(res.body.code).toBe('ERR_TOO_MANY_REQUESTS');
  });
});
