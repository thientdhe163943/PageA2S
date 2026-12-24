import 'reflect-metadata';
import { randomUUID } from 'node:crypto';
import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import {
  InMemoryConsultationRepository,
  makeConsultation,
  RecordingAuditLog,
  testSettings,
} from '../../../../test/support/fakes.js';
import { AccountingService } from '../../../domain/enums/accounting-service.enum.js';
import { ConsultationStatus } from '../../../domain/enums/consultation-status.enum.js';
import { ListConsultationsQueryDto } from '../../dtos/consultations/list-consultations-query.dto.js';
import { SubmitConsultationRequestDto } from '../../dtos/consultations/submit-consultation.dto.js';
import type { EmailMessage } from '../../ports/email.port.js';
import { DeleteConsultationUseCase } from './delete-consultation.use-case.js';
import { ListConsultationsUseCase } from './list-consultations.use-case.js';
import { SubmitConsultationUseCase } from './submit-consultation.use-case.js';
import { UpdateConsultationUseCase } from './update-consultation.use-case.js';

const { NEW, CONTACTED, CLOSED } = ConsultationStatus;
const actorId = randomUUID();

describe('SubmitConsultationRequestDto', () => {
  const check = async (body: object) => {
    const dto = plainToInstance(SubmitConsultationRequestDto, body);
    return { dto, fields: (await validate(dto)).map((e) => e.property) };
  };

  it('chỉ cần tên và số điện thoại, ô trống được coi là không có', async () => {
    const { dto, fields } = await check({
      fullName: ' An ',
      phone: '+84 901 234 567',
      email: ' ',
      message: '',
    });
    expect(fields).toEqual([]);
    expect(dto).toMatchObject({
      fullName: 'An',
      phone: '0901234567',
      email: null,
      message: null,
    });
  });

  it('báo đúng trường sai', async () => {
    const { fields } = await check({
      fullName: ' ',
      phone: '123',
      email: 'x',
      service: 'KHAC',
    });
    expect(fields.sort()).toEqual(['email', 'fullName', 'phone', 'service']);
  });
});

describe('SubmitConsultationUseCase', () => {
  const input = {
    fullName: 'Nguyễn An',
    phone: '0901234567',
    email: 'an@congty.vn',
    service: AccountingService.TAX_ACCOUNTING,
  };
  const setup = (consultationNotifyEmail: string | null) => {
    const repo = new InMemoryConsultationRepository();
    const sent: EmailMessage[] = [];
    const email = { send: async (m: EmailMessage) => void sent.push(m) };
    const settings = { ...testSettings, consultationNotifyEmail };
    return {
      repo,
      sent,
      submit: new SubmitConsultationUseCase(repo, email, settings),
    };
  };

  it('lưu yêu cầu ở trạng thái mới', async () => {
    const t = setup(null);
    await t.submit.execute(input);
    expect(t.repo.rows[0]).toMatchObject({
      ...input,
      status: NEW,
      message: null,
    });
    expect(t.sent).toHaveLength(0);
  });

  it('email thông báo không chứa thông tin cá nhân của khách', async () => {
    const t = setup('tuvan@example.com');
    await t.submit.execute(input);
    expect(t.sent[0]).toMatchObject({ to: 'tuvan@example.com' });
    expect(t.sent[0].text).toContain(`/admin/consultations/${t.repo.rows[0].id}`);
    for (const secret of [input.fullName, input.phone, input.email]) {
      expect(JSON.stringify(t.sent[0])).not.toContain(secret);
    }
  });
});

describe('ListConsultationsUseCase', () => {
  it.each([
    ['0901 234 567', '0901234567'],
    ['234', '234'],
    ['+81 90', '+8190'],
    ['Nguyễn An', undefined],
  ])('tìm "%s" theo số điện thoại %s', async (search, phone) => {
    const repo = new InMemoryConsultationRepository();
    const query = Object.assign(new ListConsultationsQueryDto(), { search });
    await new ListConsultationsUseCase(repo).execute(query);
    expect(repo.lastQuery).toMatchObject({ search, phone });
  });
});

describe('UpdateConsultationUseCase', () => {
  const setup = (status: ConsultationStatus) => {
    const row = makeConsultation({ status, staffNote: 'cũ' });
    const repo = new InMemoryConsultationRepository([row]);
    const audit = new RecordingAuditLog();
    const update = new UpdateConsultationUseCase(repo, audit);
    return {
      audit,
      run: (data: object) => update.execute({ id: row.id, actorId, ...data }),
    };
  };

  it.each([
    [NEW, CONTACTED],
    [NEW, CLOSED],
    [CONTACTED, CLOSED],
    [CLOSED, CONTACTED],
    [CLOSED, CLOSED],
  ])('cho chuyển %s sang %s', async (from, to) => {
    await expect(setup(from).run({ status: to })).resolves.toMatchObject({
      status: to,
    });
  });

  it.each([CONTACTED, CLOSED])('không cho %s quay lại NEW', async (from) => {
    await expect(setup(from).run({ status: NEW })).rejects.toMatchObject({
      code: 'ERR_CONSULTATION_STATUS',
      statusCode: 422,
    });
  });

  it('bỏ qua ghi chú khi không gửi, xóa khi gửi null', async () => {
    const t = setup(NEW);
    expect(await t.run({ status: CONTACTED })).toMatchObject({
      staffNote: 'cũ',
    });
    expect(await t.run({ staffNote: null })).toMatchObject({ staffNote: null });
    expect(t.audit.entries.map((e) => e.detail)).toEqual([
      { fromStatus: NEW, toStatus: CONTACTED },
      undefined,
    ]);
  });
});

describe('DeleteConsultationUseCase', () => {
  it('xóa hẳn và audit không giữ lại thông tin khách', async () => {
    const row = makeConsultation();
    const repo = new InMemoryConsultationRepository([row]);
    const audit = new RecordingAuditLog();
    const remove = new DeleteConsultationUseCase(repo, audit);
    await remove.execute({ id: row.id, actorId });
    expect(repo.rows).toHaveLength(0);
    expect(JSON.stringify(audit.entries)).not.toContain(row.phone);
    await expect(remove.execute({ id: row.id, actorId })).rejects.toMatchObject({ statusCode: 404 });
  });
});
