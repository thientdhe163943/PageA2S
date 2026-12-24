# Ánh xạ JWT auth sang từng stack

## Backend

| Khái niệm | NestJS | Express / Fastify | Spring Boot | ASP.NET Core | Go | FastAPI | Django (DRF) | Laravel |
|---|---|---|---|---|---|---|---|---|
| Ký / verify JWT | `@nestjs/jwt` | `jsonwebtoken` / `jose`, `@fastify/jwt` | `spring-security-oauth2-resource-server` (NimbusJwtDecoder) hoặc `jjwt` | `Microsoft.AspNetCore.Authentication.JwtBearer` | `golang-jwt/jwt/v5` | `pyjwt` | `djangorestframework-simplejwt` | `firebase/php-jwt` hoặc `tymon/jwt-auth`. Với SPA cùng site có thể cân nhắc **Sanctum** (cookie session) |
| Đọc token từ cookie | `passport-jwt` `fromExtractors([cookie, bearer])` | middleware tự viết | `BearerTokenResolver` tùy biến đọc cookie | `JwtBearerEvents.OnMessageReceived` → `ctx.Token = Request.Cookies["access_token"]` | middleware đọc `r.Cookie` rồi tới header | `Depends` đọc `request.cookies`, sau đó `HTTPBearer` | `JWTAuthentication` subclass đọc cookie | middleware đọc cookie và đặt header |
| Guard toàn cục + `@Public` | `APP_GUARD` + `SetMetadata` | `app.use(auth)` + allowlist | `SecurityFilterChain` `.anyRequest().authenticated()` + `permitAll()` | `FallbackPolicy = RequireAuthenticatedUser` + `[AllowAnonymous]` | router group có middleware | `dependencies=[Depends(auth)]` ở router + router public riêng | `DEFAULT_PERMISSION_CLASSES = IsAuthenticated` + `AllowAny` | route group `middleware('auth:api')` |
| Role | `@Roles` + RolesGuard | middleware `requireRoles()` | `@PreAuthorize("hasRole('ADMIN')")` | `[Authorize(Roles="Admin")]` / Policy | middleware `RequireRoles(...)` | `Depends(require_roles("ADMIN"))` | custom `BasePermission` | Gate / Policy / middleware `role:` |
| Hash mật khẩu | `bcrypt` / `argon2` | như Nest | `BCryptPasswordEncoder` / `Argon2PasswordEncoder` | `PasswordHasher<T>` / BCrypt.Net | `x/crypto/bcrypt` / argon2id | `passlib[bcrypt]` / `argon2-cffi` | `make_password` (PBKDF2/argon2) | `Hash::make` |
| Random + SHA-256 | `crypto.randomBytes`, `createHash` | như Nest | `SecureRandom`, `MessageDigest` | `RandomNumberGenerator`, `SHA256` | `crypto/rand`, `crypto/sha256` | `secrets.token_urlsafe`, `hashlib` | như Python | `random_bytes`, `hash('sha256')` |
| Rate limit | `@nestjs/throttler` | `express-rate-limit` / `@fastify/rate-limit` | Bucket4j / Resilience4j | `AddRateLimiter` (.NET 7+) | `httprate` / `ulule/limiter` | `slowapi` | `django-ratelimit` / DRF throttling | `RateLimiter` / `throttle:` |
| Set cookie | `res.cookie` | `res.cookie` / `reply.setCookie` | `ResponseCookie.from(...)` | `Response.Cookies.Append(..., CookieOptions)` | `http.SetCookie` | `response.set_cookie` | `response.set_cookie` | `cookie()->make` / `withCookie` |
| WebSocket auth | Gateway `handleConnection` | `io.use((socket,next)=>…)` | `ChannelInterceptor` (STOMP CONNECT) | SignalR: `OnMessageReceived` đọc `access_token` query/cookie | upgrade handler verify trước | WS dependency | Channels `AuthMiddleware` tùy biến | Reverb / Broadcasting auth |
| Transaction | Prisma `$transaction` / TypeORM `QueryRunner` | ORM tương ứng | `@Transactional` | `DbContext.Database.BeginTransaction` | `sql.Tx` | SQLAlchemy `session.begin()` | `transaction.atomic` | `DB::transaction` |

Lưu ý:
- **Spring:** nếu tự phát hành token thì cấu hình `JwtDecoder` với `JwsAlgorithms.HS256` + `JwtValidators.createDefaultWithIssuer`. Đặt refresh endpoint ngoài filter xác thực (`permitAll`).
- **.NET:** `TokenValidationParameters { ValidateIssuer, ValidateAudience, ValidateLifetime, ValidAlgorithms = ["HS256"], ClockSkew = 30s }`. ClockSkew mặc định là 5 phút, nên giảm xuống.
- **SimpleJWT (Django):** đã hỗ trợ sẵn `ROTATE_REFRESH_TOKENS` + `BLACKLIST_AFTER_ROTATION`, nhưng **không** có reuse detection theo family. Cần bổ sung nếu yêu cầu.
- **Go:** chốt thuật toán bằng `jwt.WithValidMethods([]string{"HS256"})`, thêm `jwt.WithIssuer`, `jwt.WithAudience`.
- **Laravel:** với SPA cùng domain, Sanctum (session cookie + CSRF) thường đơn giản hơn JWT. Chỉ dùng JWT khi có mobile hoặc nhiều service.

## Frontend

| Khái niệm | Next.js | React SPA | Vue / Nuxt | Angular | SvelteKit | Flutter | React Native |
|---|---|---|---|---|---|---|---|
| Client + refresh 401 | axios interceptor | axios interceptor | `ofetch` `onResponseError` / axios | `HttpInterceptorFn` + `shareReplay` cho single-flight | `handleFetch` / wrapper | Dio `QueuedInterceptor` | axios interceptor |
| Guard SSR | `middleware.ts` | — | `defineNuxtRouteMiddleware` (server) | — (SSR thì dùng `CanActivate` trên server) | `hooks.server.ts` `handle` | — | — |
| Guard client | layout kiểm tra store | `<ProtectedRoute>` | `router.beforeEach` | `CanActivateFn` | `+layout.ts` `load` | go_router `redirect` | React Navigation: tách stack Auth/App |
| Store phiên | Zustand | Zustand / Context | Pinia | Signals service | `$state` store | Riverpod / Bloc | Zustand |
| Lưu refresh (mobile) | — | — | — | — | — | `flutter_secure_storage` | `react-native-keychain` |
| Khóa nhiều tab | `navigator.locks` + `BroadcastChannel` | như Next | như Next | như Next | như Next | — | — |
