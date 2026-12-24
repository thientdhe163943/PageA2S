# Ánh xạ sang từng stack

Giữ nguyên **4 tầng và chiều phụ thuộc**. Chỉ thay đổi cách biểu diễn. Nếu stack không có trong bảng, suy ra theo cùng nguyên tắc: interface/abstract type cho port và repo, DI container hoặc constructor injection để nối, thư mục theo tầng.

## Backend

| Khái niệm | TypeScript / NestJS | Java / Spring Boot | C# / ASP.NET Core | Go | Python / FastAPI | PHP / Laravel |
|---|---|---|---|---|---|---|
| Gốc mã nguồn | `src/` | `src/main/java/<pkg>/` | solution nhiều project: `Domain`, `Application`, `Infrastructure`, `Api` | `internal/` + `cmd/api/main.go` | `app/` | `app/` (thêm thư mục `Domain`, `Application`, `Infrastructure`) |
| Tầng | thư mục | package `domain`, `application`, `infrastructure`, `presentation` (hoặc Maven module) | **project riêng**, compiler tự chặn reference sai | package `domain`, `app`(usecase), `infra`, `http` | package `domain`, `application`, `infrastructure`, `presentation` | namespace `App\Domain`, `App\Application`, `App\Infrastructure`, `App\Http` |
| Entity | class | class thuần (không `@Entity`). JPA entity nằm ở infra + mapper | class trong Domain. EF config bằng Fluent API ở Infra | struct | `@dataclass` | class thuần (Eloquent model ở Infra) |
| Repository interface | `interface` + `Symbol` token | `interface XRepository` | `interface IXRepository` | `type XRepository interface` khai báo trong package domain | `Protocol` / `ABC` | `interface XRepositoryInterface` |
| Use-case | `@Injectable class` + `execute()` | `@Service class XUseCase { execute() }` | `class XHandler` (MediatR `IRequestHandler` nếu dùng) | `type CreateX struct{deps}` + `func (u *CreateX) Execute(ctx, in)` | `class CreateX: def __call__/execute` | `final class CreateX { public function execute() }` |
| DTO | class + class-validator | `record` + Jakarta Validation | `record` + FluentValidation/DataAnnotations | struct + tag `validate:` | Pydantic model | FormRequest (presentation) + DTO class (application) |
| DI / composition root | `app.module.ts` providers | `@Configuration` + `@Bean` hoặc component scan | `Program.cs` → `services.AddScoped<IX, X>()`, chia theo extension `AddInfrastructure()` | nối thủ công trong `cmd/api/main.go` (hoặc wire/fx) | `Depends()` + `container.py` | `AppServiceProvider::register()` → `$this->app->bind()` |
| ORM / migration | Prisma / TypeORM / Drizzle | JPA + Flyway/Liquibase | EF Core migrations | sqlc / GORM + golang-migrate | SQLAlchemy + Alembic | Eloquent + migrations |
| Controller | `@Controller` | `@RestController` | `[ApiController]` / Minimal API endpoints | handler (chi/gin/echo) trong `http/` | `APIRouter` trong `presentation/routers` | `Http/Controllers` |
| Guard / middleware | Guard, Interceptor | `SecurityFilterChain`, `@PreAuthorize`, `HandlerInterceptor` | Middleware, `[Authorize(Roles=…)]`, Filter | middleware func | dependency `require_roles(...)`, middleware | Middleware, Policy/Gate |
| Global error | ExceptionFilter | `@RestControllerAdvice` | `IExceptionHandler` / middleware | middleware recover + `errors.As` | `@app.exception_handler(ApplicationError)` | `bootstrap/app.php` withExceptions / Handler |
| Cron | `@nestjs/schedule` | `@Scheduled` | `BackgroundService` / Hangfire / Quartz | `robfig/cron` | APScheduler / Celery beat | Task Scheduling (`Console/Kernel`) |
| Realtime | Socket.IO gateway | Spring WebSocket/STOMP | SignalR Hub | gorilla/websocket / centrifuge | `WebSocket` route / python-socketio | Laravel Reverb / Broadcasting |
| Unit test | Jest `*.spec.ts` cạnh file | JUnit + Mockito (`src/test` mirror package) | xUnit + Moq (project `*.Tests`) | `*_test.go` cạnh file | pytest `tests/` mirror | PHPUnit/Pest `tests/Unit` |
| Tên file | `create-product.use-case.ts` | `CreateProductUseCase.java` | `CreateProductHandler.cs` | `create_product.go` | `create_product.py` | `CreateProduct.php` |

### Lưu ý theo ngôn ngữ
- **Go:** không dùng thư mục `entities/`, `enums/` riêng nếu package trở nên vụn. Có thể gom thành `domain/product.go` (entity + enum + repository interface của product). Interface nên khai báo **ở phía dùng** (application) theo thành ngữ Go, nhưng repository interface vẫn được phép nằm ở domain. Use-case nhận `context.Context` làm tham số đầu.
- **C#:** tách 4 project để compiler tự chặn sai chiều phụ thuộc (`Api → Application → Domain`, `Infrastructure → Application`). Không dùng MediatR cũng được.
- **Java:** dùng ArchUnit để viết test kiểm tra chiều phụ thuộc giữa các package.
- **Python:** dùng `import-linter` để ép quy tắc tầng. Pydantic DTO ở application. SQLAlchemy model ở infrastructure, có mapper sang dataclass domain.
- **Laravel:** Eloquent rất tiện nhưng kéo ORM vào khắp nơi. Chấp nhận dùng Eloquent model ở infra, repository trả entity hoặc DTO. Với dự án nhỏ có thể nới lỏng, nhưng phải ghi rõ quyết định này trong README.

## Frontend

| Khái niệm | Next.js (App Router) | React + Vite | Vue 3 / Nuxt | Angular | SvelteKit | Flutter (mobile) |
|---|---|---|---|---|---|---|
| Routes | `app/(group)/role/module/page.tsx` | `src/routes/` + React Router, `routes.tsx` | `pages/` (Nuxt) hoặc `router/` + `views/` | `app/features/<module>/` + lazy routes | `src/routes/(group)/…/+page.svelte` | `lib/features/<module>/presentation/pages` |
| Hook dữ liệu | `hooks/use-x.ts` (TanStack Query) | như Next | `composables/useX.ts` (TanStack Vue Query / Pinia Colada) | `services/x.facade.ts` + signals / NgRx | `$lib/queries/x.ts` (TanStack Svelte Query) | `providers/x_provider.dart` (Riverpod) / Bloc |
| Endpoint | `lib/api/endpoints/x.ts` | như Next | `api/x.ts` | `data-access/x.api.ts` (HttpClient) | `$lib/api/x.ts` | `data/x_api.dart` (Dio) |
| HTTP client | `lib/api/client.ts` (axios) | như Next | `api/client.ts` (ofetch/axios) | `HttpInterceptor` (refresh 401) | `$lib/api/client.ts` | `core/network/dio_client.dart` + interceptor |
| Store toàn cục | Zustand `stores/` | Zustand | Pinia `stores/` | Signals store / NgRx | Svelte stores / runes | Riverpod |
| Types | `types/x.ts` | như Next | `types/x.ts` | `models/x.model.ts` | `$lib/types/x.ts` | `data/models/x.dart` (freezed) |
| UI primitives | `components/ui` | như Next | `components/ui` | `shared/ui` | `$lib/components/ui` | `core/widgets` |
| Phân quyền route | layout `(dashboard)` + `lib/auth/routes.ts` | `<ProtectedRoute roles>` | route middleware | `CanActivate` guard | `+layout.server.ts` / hooks | go_router `redirect` |

Mobile (Flutter, React Native): gom theo **feature-first** (`features/<module>/{data,domain,presentation}`) thay vì theo loại file, nhưng giữ đúng luồng UI → state/hook → repository/api → client.

## Sinh type FE từ BE (khuyến nghị)
Nếu BE xuất OpenAPI, có thể sinh `types/` và `endpoints/` bằng `openapi-typescript` / `orval` để hai phía không lệch nhau. Nếu viết tay, phải giữ tên trường **khớp tuyệt đối** với Response DTO.
