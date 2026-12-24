# Backend: cài đặt theo tầng (pseudo-code TypeScript, dịch theo stack-mappings.md)

## Vị trí file (kiến trúc phân tầng)

```
domain/
  entities/user.entity, refresh-token.entity
  enums/user-role.enum
  repositories/refresh-token.repository     # interface + token DI
  value-objects/password-policy.vo
application/
  ports/token-signer.port                   # sign/verify access token (ẩn thư viện JWT khỏi use-case)
  ports/password-hasher.port                # hash/compare (ẩn bcrypt/argon2)
  use-cases/auth/
    login.use-case, refresh-token.use-case, logout.use-case, logout-all.use-case,
    change-password.use-case, forgot-password.use-case, verify-otp.use-case, reset-password.use-case,
    issue-session.service                   # dùng chung: phát hành access + refresh
    token-hash.util                         # sha256
  dtos/auth/login.dto, auth-session.dto
  errors/  InvalidCredentialsError, InvalidSessionError(401), AccountLockedError, AccountInactiveError, ForbiddenError(403)
infrastructure/
  auth/jwt-token-signer.adapter             # cài đặt token-signer.port bằng thư viện JWT
  auth/bcrypt-password-hasher.adapter
  auth/jwt.strategy                         # đọc token từ cookie → Bearer, verify, whitelist claim
  auth/cookie.util                          # set/clear cookie, parseDuration
  persistence/repositories/<orm>-refresh-token.repository
  scheduling/refresh-token-cleanup.scheduler
  realtime/realtime.gateway                 # xác thực socket bằng cùng token-signer
presentation/
  guards/jwt-auth.guard (global, tôn trọng @Public), roles.guard (global), login-throttler.guard
  decorators/public, roles, current-user, client-ip
  controllers/auth.controller
config/
  app.config (auth.*), env.validation
```

> Không gọi trực tiếp `JwtService` / `ConfigService` của framework trong use-case, vì như vậy application sẽ phụ thuộc framework. Đi qua `token-signer.port`.

## Repository interface

```ts
export interface RefreshTokenRepository {
  create(d: { userId; familyId; tokenHash; expiresAt; deviceInfo?; ipAddress? }): Promise<RefreshToken>;
  findByTokenHash(hash: string): Promise<RefreshToken | null>;
  /** Nguyên tử: trả true nếu CHÍNH lời gọi này đã thu hồi (revoked_at đang null). */
  revokeIfActive(id: string, reason: RevokeReason, replacedById?: string): Promise<boolean>;
  revokeFamily(familyId: string, reason: RevokeReason): Promise<void>;
  revokeAllForUser(userId: string, reason: RevokeReason, exceptFamilyId?: string): Promise<void>;
  deleteExpired(before: Date): Promise<number>;
  transaction<T>(fn: (repo: RefreshTokenRepository) => Promise<T>): Promise<T>;
}
```
Cài đặt `revokeIfActive` bằng ORM:
```ts
const { count } = await db.refreshToken.updateMany({
  where: { id, revokedAt: null },
  data: { revokedAt: new Date(), revokedReason: reason, replacedByTokenId: replacedById ?? null },
});
return count === 1;
```

## Phát hành phiên (dùng chung cho login / register / refresh)

```ts
export class IssueSessionService {
  async issue(user: User, ctx: { familyId?: string; ip?; ua? }, repo = this.refreshRepo) {
    const familyId = ctx.familyId ?? uuid();
    const raw = randomBytes(32).toString('base64url');
    const row = await repo.create({
      userId: user.id, familyId, tokenHash: sha256(raw),
      expiresAt: addDays(now(), cfg.refreshDays), deviceInfo: ctx.ua, ipAddress: ctx.ip,
    });
    const accessToken = this.signer.sign({ sub: user.id, role: user.role, sid: familyId, ver: user.tokenVersion });
    return { accessToken, refreshToken: raw, refreshRowId: row.id, user: toSessionUser(user) };
  }
}
```

## Refresh use-case

```ts
async execute({ refreshToken, ip, ua }): Promise<IssuedSession> {
  if (!refreshToken) throw new InvalidSessionError();
  const row = await this.repo.findByTokenHash(sha256(refreshToken));
  if (!row) throw new InvalidSessionError();

  if (row.revokedAt) {
    const withinGrace = row.revokedReason === 'ROTATED' && now() - row.revokedAt < GRACE_MS;
    if (!withinGrace) {
      await this.repo.revokeFamily(row.familyId, 'REUSE_DETECTED');
      await this.audit.write({ userId: row.userId, action: 'REFRESH_TOKEN_REUSE', detail: { ip, ua } });
      await this.realtime.disconnectSession(row.familyId);
    }
    throw new InvalidSessionError();
  }
  if (row.expiresAt <= now()) throw new InvalidSessionError();

  const user = await this.users.findById(row.userId);
  if (!user || !user.isActive || user.isLocked(now())) {
    await this.repo.revokeFamily(row.familyId, 'ADMIN');
    throw new InvalidSessionError();
  }

  return this.repo.transaction(async (tx) => {
    const session = await this.issuer.issue(user, { familyId: row.familyId, ip, ua }, tx);
    const won = await tx.revokeIfActive(row.id, 'ROTATED', session.refreshRowId);
    if (!won) throw new InvalidSessionError();          // rollback: token mới cũng bị hủy
    return session;
  });
}
```

## Login use-case (các điểm bắt buộc)

```ts
const user = await this.resolveUser(input.username);           // email | phone | username
const hash = user?.passwordHash ?? DUMMY_BCRYPT_HASH;            // chống timing enumeration
const ok = await this.hasher.compare(input.password, hash);
if (!user) throw new InvalidCredentialsError();
if (user.lockedUntil && user.lockedUntil > now()) throw new AccountLockedError({ until: user.lockedUntil });
if (!user.isActive) throw new AccountInactiveError();
if (!ok) return this.handleFailed(user);                         // tăng bộ đếm, khóa tạm khi đạt ngưỡng, audit
await this.users.update(user.id, { failedLoginCount: 0, lockedUntil: null, lastLoginAt: now() });
await this.audit.write({ userId: user.id, action: 'LOGIN', ip, ua });
return this.issuer.issue(user, { ip, ua });
```

## Strategy (infrastructure/auth)

```ts
jwtFromRequest: fromExtractors([cookie('access_token'), bearerHeader()]),
secretOrKey: cfg.jwtSecret,
algorithms: ['HS256'],                 // CHỐT thuật toán, chống tấn công "alg confusion"
issuer: cfg.jwtIssuer, audience: cfg.jwtAudience,
ignoreExpiration: false,

validate(payload) {
  // (tùy chọn) so sánh payload.ver với token_version trong cache
  return { sub: payload.sub, role: payload.role, sid: payload.sid };   // whitelist claim
}
```

## Guards

```ts
// jwt-auth.guard, đăng ký global
canActivate(ctx) { if (isPublic(ctx)) return true; return super.canActivate(ctx); }
handleRequest(err, user) { if (err || !user) throw new InvalidSessionError(); return user; }   // 401

// roles.guard, đăng ký global, chạy SAU jwt guard
const roles = meta(ROLES_KEY); if (!roles?.length) return true;
if (!roles.includes(req.user?.role)) throw new ForbiddenError();                              // 403
```
Thứ tự global guard: `Throttler → JwtAuth → Roles`.

## Controller (presentation): nơi duy nhất làm việc với cookie

```ts
@Public() @UseGuards(LoginThrottler) @Post('login')
async login(@Body() dto, @ClientIp() ip, @Req() req, @Res({ passthrough: true }) res) {
  const { accessToken, refreshToken, refreshRowId, ...session } =
    await this.loginUc.execute({ ...dto, ip, ua: req.headers['user-agent'] });
  setAuthCookies(res, accessToken, refreshToken, cookieOpts(req));
  return session;                         // body KHÔNG chứa token (trừ client mobile, xem bên dưới)
}

@Public() @Post('refresh')  → đọc cookie refresh_token (hoặc body.refreshToken), gọi refreshUc, set cookie
@Public() @Post('logout')   → đọc refresh cookie, thu hồi (idempotent), clearAuthCookies, luôn trả 200
@Post('logout-all')         → revokeAllForUser
@Put('change-password')     → truyền sid hiện tại để giữ phiên này
```

Cookie options:
```ts
const base = { httpOnly: true, sameSite: 'lax', secure: req.secure, path: '/', domain: cfg.cookieDomain };
res.cookie('access_token',  at, { ...base, maxAge: ms(cfg.jwtExpiresIn) });
res.cookie('refresh_token', rt, { ...base, maxAge: cfg.refreshDays * 864e5 });
// clear phải dùng CÙNG path/domain/sameSite/secure:
res.clearCookie('access_token', base); res.clearCookie('refresh_token', base);
```
- `secure` lấy theo `req.secure` (bật `trust proxy` khi chạy sau Nginx), không lấy theo `NODE_ENV`. Nếu đặt `Secure` mà site chạy HTTP thì trình duyệt sẽ âm thầm bỏ cookie.
- Client mobile: phân biệt bằng header `X-Client: mobile` hoặc endpoint riêng, trả token trong body thay cho cookie.

## WebSocket

```ts
handleConnection(socket) {
  const token = parseCookie(socket.handshake.headers.cookie)['access_token']
             ?? socket.handshake.auth?.token;                            // mobile
  try { const p = signer.verify(token); socket.data.user = p; socket.join([p.role, p.sub, `sid:${p.sid}`]); }
  catch { socket.disconnect(true); }
}
// Socket sống lâu hơn token: hẹn ngắt khi token hết hạn (setTimeout tới exp) và để client
// kết nối lại sau khi refresh; hoặc client gửi event 'reauth' kèm token mới.
disconnectSession(sid) { server.in(`sid:${sid}`).disconnectSockets(true); }
disconnectUser(userId) { server.in(userId).disconnectSockets(true); }
```

## Env và cấu hình

```
JWT_SECRET=                 # ≥32 byte ngẫu nhiên: openssl rand -base64 48 ; validate min(32), cấm giá trị mẫu
JWT_EXPIRES_IN=15m
JWT_ISSUER=<app>-api
JWT_AUDIENCE=<app>-web
REFRESH_TOKEN_EXPIRES_DAYS=7
REFRESH_TOKEN_REUSE_GRACE_MS=10000
AUTH_COOKIE_DOMAIN=         # để trống với localhost; .example.com khi FE/BE là subdomain
LOGIN_MAX_FAILED=5
LOGIN_LOCK_MINUTES=15
```
Khi chạy production, nếu `JWT_SECRET` trùng giá trị trong `.env.example` thì env validation phải chặn và dừng app.

## Jobs
- `refresh-token-cleanup.scheduler`: hằng ngày `deleteExpired(now - 30d)`.
