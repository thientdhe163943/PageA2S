import { randomUUID } from 'node:crypto';
import {
  fakeHasher,
  InMemoryRefreshTokenRepository,
  InMemoryUserRepository,
  makeUser,
  RecordingAuditLog,
  testSettings,
} from '../../../../test/support/fakes.js';
import { UserRole } from '../../../domain/enums/user-role.enum.js';
import type { EmailMessage } from '../../ports/email.port.js';
import { CreateUserUseCase } from './create-user.use-case.js';
import { ResetUserPasswordUseCase } from './reset-user-password.use-case.js';
import { SetUserActiveUseCase } from './set-user-active.use-case.js';
import { UpdateUserUseCase } from './update-user.use-case.js';

async function setup() {
  const admin = makeUser({ email: 'admin@example.com', role: UserRole.ADMIN });
  const user = makeUser();
  const users = new InMemoryUserRepository([admin, user]);
  const tokens = new InMemoryRefreshTokenRepository();
  for (const u of [admin, user]) {
    await tokens.create({
      userId: u.id,
      familyId: randomUUID(),
      tokenHash: u.id,
      expiresAt: new Date(Date.now() + 60_000),
    });
  }
  const audit = new RecordingAuditLog();
  const sent: EmailMessage[] = [];
  const email = { send: async (m: EmailMessage) => void sent.push(m) };
  return {
    admin,
    user,
    users,
    sent,
    activeSessionsOf: (id: string) => tokens.active.filter((r) => r.userId === id).length,
    create: new CreateUserUseCase(users, fakeHasher, email, audit, testSettings),
    update: new UpdateUserUseCase(users, tokens, audit),
    setActive: new SetUserActiveUseCase(users, tokens, audit),
    resetPassword: new ResetUserPasswordUseCase(users, tokens, fakeHasher, audit),
  };
}

describe('CreateUserUseCase', () => {
  const input = {
    email: 'Moi@Example.com',
    fullName: 'Mới',
    role: UserRole.USER,
    password: 'Tam12345',
  };

  it('chuẩn hóa email, buộc đổi mật khẩu và không gửi mật khẩu qua email', async () => {
    const t = await setup();
    const created = await t.create.execute({ ...input, actorId: t.admin.id });
    expect(created).toMatchObject({
      email: 'moi@example.com',
      mustChangePassword: true,
    });
    expect(created).not.toHaveProperty('passwordHash');
    expect(t.sent[0].text).not.toContain(input.password);
  });

  it('từ chối email trùng', async () => {
    const t = await setup();
    await expect(
      t.create.execute({
        ...input,
        email: 'USER@example.com',
        actorId: t.admin.id,
      }),
    ).rejects.toMatchObject({ code: 'ERR_CONFLICT', statusCode: 409 });
  });
});

describe('UpdateUserUseCase', () => {
  it('đổi vai trò thì thu hồi phiên, chỉ đổi tên thì không', async () => {
    const t = await setup();
    await t.update.execute({
      id: t.user.id,
      actorId: t.admin.id,
      fullName: 'Tên Mới',
    });
    expect(t.activeSessionsOf(t.user.id)).toBe(1);
    await t.update.execute({
      id: t.user.id,
      actorId: t.admin.id,
      role: UserRole.ADMIN,
    });
    expect(t.activeSessionsOf(t.user.id)).toBe(0);
  });

  it('admin không tự hạ quyền nhưng vẫn sửa được tên mình', async () => {
    const t = await setup();
    const self = { id: t.admin.id, actorId: t.admin.id };
    await expect(t.update.execute({ ...self, role: UserRole.USER })).rejects.toMatchObject({
      code: 'ERR_SELF_MODIFICATION',
    });
    await expect(t.update.execute({ ...self, fullName: 'A', role: UserRole.ADMIN })).resolves.toMatchObject({
      fullName: 'A',
    });
  });

  it('báo 404 khi không có người dùng', async () => {
    const t = await setup();
    await expect(t.update.execute({ id: randomUUID(), actorId: t.admin.id })).rejects.toMatchObject({
      statusCode: 404,
    });
  });
});

describe('SetUserActiveUseCase', () => {
  it('vô hiệu hóa thì thu hồi phiên, kích hoạt lại thì gỡ khóa tạm', async () => {
    const t = await setup();
    const target = { id: t.user.id, actorId: t.admin.id };
    await t.setActive.execute({ ...target, isActive: false });
    expect(t.activeSessionsOf(t.user.id)).toBe(0);
    await t.users.update(t.user.id, {
      lockedUntil: new Date(Date.now() + 60_000),
    });
    await t.setActive.execute({ ...target, isActive: true });
    expect(await t.users.findById(t.user.id)).toMatchObject({
      isActive: true,
      lockedUntil: null,
    });
  });

  it('admin không tự vô hiệu hóa mình', async () => {
    const t = await setup();
    await expect(
      t.setActive.execute({
        id: t.admin.id,
        actorId: t.admin.id,
        isActive: false,
      }),
    ).rejects.toMatchObject({ code: 'ERR_SELF_MODIFICATION' });
  });
});

describe('ResetUserPasswordUseCase', () => {
  it('đặt mật khẩu tạm và thu hồi mọi phiên', async () => {
    const t = await setup();
    await t.resetPassword.execute({
      id: t.user.id,
      actorId: t.admin.id,
      password: 'Tam12345',
    });
    expect(await t.users.findById(t.user.id)).toMatchObject({
      passwordHash: 'hash:Tam12345',
      mustChangePassword: true,
    });
    expect(t.activeSessionsOf(t.user.id)).toBe(0);
  });
});
