import {
  fakeHasher,
  fakeSigner,
  InMemoryRefreshTokenRepository,
  InMemoryUserRepository,
  makeUser,
  RecordingAuditLog,
  testSettings,
} from '../../../../test/support/fakes.js';
import { RevokeReason } from '../../../domain/enums/revoke-reason.enum.js';
import { UserRole } from '../../../domain/enums/user-role.enum.js';
import { IssueSessionService } from '../../services/issue-session.service.js';
import { ChangePasswordUseCase } from './change-password.use-case.js';
import { LoginUseCase } from './login.use-case.js';
import { LogoutUseCase } from './logout.use-case.js';
import { RefreshSessionUseCase } from './refresh-session.use-case.js';

const PASSWORD = 'Matkhau123';

function setup(userProps: Parameters<typeof makeUser>[0] = {}) {
  const user = makeUser(userProps);
  const users = new InMemoryUserRepository([user]);
  const tokens = new InMemoryRefreshTokenRepository();
  const audit = new RecordingAuditLog();
  const issuer = new IssueSessionService(tokens, fakeSigner, testSettings);
  return {
    user,
    users,
    tokens,
    audit,
    login: new LoginUseCase(users, fakeHasher, audit, testSettings, issuer),
    refresh: new RefreshSessionUseCase(tokens, users, audit, testSettings, issuer),
    logout: new LogoutUseCase(tokens, audit),
    changePassword: new ChangePasswordUseCase(users, tokens, fakeHasher, audit),
  };
}

const credentials = { email: 'user@example.com', password: PASSWORD };

describe('LoginUseCase', () => {
  it('phát hành phiên, không phân biệt hoa thường ở email', async () => {
    const t = setup();
    const session = await t.login.execute({
      ...credentials,
      email: ' User@Example.com ',
    });
    expect(session.user.id).toBe(t.user.id);
    expect(t.tokens.rows).toHaveLength(1);
    expect(t.tokens.rows[0].tokenHash).not.toBe(session.refreshToken);
  });

  it('báo cùng một lỗi khi email không tồn tại và khi sai mật khẩu', async () => {
    const t = setup();
    const error = { code: 'ERR_INVALID_CREDENTIALS', statusCode: 401 };
    await expect(t.login.execute({ ...credentials, email: 'x@y.z' })).rejects.toMatchObject(error);
    await expect(t.login.execute({ ...credentials, password: 'sai' })).rejects.toMatchObject(error);
  });

  it('khóa có thời hạn khi sai đủ số lần, mật khẩu đúng cũng bị từ chối', async () => {
    const t = setup();
    for (let i = 0; i < testSettings.loginMaxFailed; i++) {
      await t.login.execute({ ...credentials, password: 'sai' }).catch(() => {});
    }
    await expect(t.login.execute(credentials)).rejects.toMatchObject({
      code: 'ERR_ACCOUNT_LOCKED',
    });
    expect((await t.users.findById(t.user.id))?.lockedUntil).toBeInstanceOf(Date);
    expect(t.audit.actions).toContain('LOGIN_LOCKED');
  });

  it('cho đăng nhập lại khi đã hết thời gian khóa', async () => {
    const t = setup({ lockedUntil: new Date(Date.now() - 1000) });
    await expect(t.login.execute(credentials)).resolves.toBeDefined();
  });

  it('chỉ báo tài khoản bị vô hiệu hóa khi mật khẩu đúng', async () => {
    const t = setup({ isActive: false });
    await expect(t.login.execute(credentials)).rejects.toMatchObject({
      code: 'ERR_ACCOUNT_INACTIVE',
    });
    await expect(t.login.execute({ ...credentials, password: 'sai' })).rejects.toMatchObject({
      code: 'ERR_INVALID_CREDENTIALS',
    });
  });
});

describe('RefreshSessionUseCase', () => {
  it('xoay vòng token trong cùng một họ và đọc role mới nhất', async () => {
    const t = setup();
    const first = await t.login.execute(credentials);
    await t.users.update(t.user.id, { role: UserRole.ADMIN });
    const second = await t.refresh.execute({
      refreshToken: first.refreshToken,
    });
    expect(second.refreshToken).not.toBe(first.refreshToken);
    expect(second.user.role).toBe(UserRole.ADMIN);
    expect(t.tokens.active).toHaveLength(1);
    expect(new Set(t.tokens.rows.map((r) => r.familyId)).size).toBe(1);
  });

  it('dùng lại token đã xoay ngoài khoảng ân hạn thì thu hồi cả họ', async () => {
    const t = setup();
    const first = await t.login.execute(credentials);
    await t.refresh.execute({ refreshToken: first.refreshToken });
    t.tokens.rows[0].revokedAt = new Date(Date.now() - testSettings.refreshReuseGraceMs - 1);
    await expect(t.refresh.execute({ refreshToken: first.refreshToken })).rejects.toMatchObject({
      statusCode: 401,
    });
    expect(t.tokens.active).toHaveLength(0);
    expect(t.audit.actions).toContain('REFRESH_TOKEN_REUSE');
  });

  it('dùng lại trong khoảng ân hạn chỉ trả 401, phiên vẫn sống', async () => {
    const t = setup();
    const first = await t.login.execute(credentials);
    await t.refresh.execute({ refreshToken: first.refreshToken });
    await expect(t.refresh.execute({ refreshToken: first.refreshToken })).rejects.toMatchObject({
      statusCode: 401,
    });
    expect(t.tokens.active).toHaveLength(1);
  });

  it('từ chối và thu hồi phiên khi người dùng đã bị vô hiệu hóa', async () => {
    const t = setup();
    const first = await t.login.execute(credentials);
    await t.users.update(t.user.id, { isActive: false });
    await expect(t.refresh.execute({ refreshToken: first.refreshToken })).rejects.toMatchObject({
      statusCode: 401,
    });
    expect(t.tokens.active).toHaveLength(0);
  });

  it.each([undefined, 'khong-ton-tai'])('từ chối token %s', async (refreshToken) => {
    await expect(setup().refresh.execute({ refreshToken })).rejects.toMatchObject({ statusCode: 401 });
  });
});

describe('LogoutUseCase', () => {
  it('thu hồi phiên và gọi lại nhiều lần không lỗi', async () => {
    const t = setup();
    const { refreshToken } = await t.login.execute(credentials);
    await t.logout.execute({ refreshToken });
    await t.logout.execute({ refreshToken });
    await t.logout.execute({});
    expect(t.tokens.active).toHaveLength(0);
  });
});

describe('ChangePasswordUseCase', () => {
  it('giữ phiên hiện tại, thu hồi phiên khác và bỏ cờ buộc đổi mật khẩu', async () => {
    const t = setup({ mustChangePassword: true });
    await t.login.execute(credentials);
    await t.login.execute(credentials);
    const sessionId = t.tokens.rows[0].familyId;
    await t.changePassword.execute({
      actorId: t.user.id,
      sessionId,
      currentPassword: PASSWORD,
      newPassword: 'Moi12345',
    });
    expect(t.tokens.active.map((r) => r.familyId)).toEqual([sessionId]);
    expect(t.tokens.rows[1].revokedReason).toBe(RevokeReason.PASSWORD_CHANGED);
    expect((await t.users.findById(t.user.id))?.mustChangePassword).toBe(false);
  });

  it.each([
    ['sai', 'Moi12345', 'ERR_WRONG_CURRENT_PASSWORD'],
    [PASSWORD, PASSWORD, 'ERR_PASSWORD_UNCHANGED'],
  ])('từ chối %s -> %s', async (currentPassword, newPassword, code) => {
    const t = setup();
    await expect(
      t.changePassword.execute({
        actorId: t.user.id,
        sessionId: 's',
        currentPassword,
        newPassword,
      }),
    ).rejects.toMatchObject({ code, statusCode: 422 });
  });
});
