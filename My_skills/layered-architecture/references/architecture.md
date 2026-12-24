# Kiến trúc: quy tắc tầng và chiều phụ thuộc

## 1. Bức tranh tổng thể

```
                ┌──────────────────────────────┐
  HTTP/WS  ───► │  presentation                │  controller, guard, middleware, filter
                └──────────────┬───────────────┘
                               ▼
                ┌──────────────────────────────┐
                │  application                 │  use-case, DTO, port (interface dịch vụ ngoài)
                └──────────────┬───────────────┘
                               ▼
                ┌──────────────────────────────┐
                │  domain                      │  entity, enum, value object, repository interface
                └──────────────▲───────────────┘
                               │ (cài đặt interface)
                ┌──────────────┴───────────────┐
                │  infrastructure              │  ORM repository, email/AI/storage adapter, cron, realtime
                └──────────────────────────────┘

  composition root (app module / main / DI container) = nơi DUY NHẤT nối interface ↔ implementation
```

## 2. Quy tắc import (kiểm tra được bằng grep)

| Tầng | ĐƯỢC import | KHÔNG được import |
|---|---|---|
| domain | chính nó, thư viện chuẩn của ngôn ngữ | application, infrastructure, presentation, framework web, ORM |
| application | domain, chính nó | infrastructure, presentation, ORM, SDK bên ngoài (gọi qua port) |
| infrastructure | domain, application (để cài đặt port/repo), ORM, SDK | presentation |
| presentation | application, domain (enum/kiểu dữ liệu), framework web | infrastructure (ngoại lệ: module auth/DI do framework yêu cầu) |
| composition root | tất cả | — |

> Ngoại lệ thực dụng được chấp nhận: annotation DI của framework (`@Injectable`, `@Inject`, `@Service`…) được phép xuất hiện ở application. Không được dùng HTTP exception của framework hay ORM client trong tầng này.

## 3. Trách nhiệm từng thư mục

### domain/
- `entities/`: đối tượng nghiệp vụ, có invariant và method nghiệp vụ nhỏ (ví dụ `order.canCancel()`). Không chứa annotation ORM. Nếu ORM bắt buộc phải có annotation, tách thành model persistence riêng ở `infrastructure` kèm mapper.
- `enums/`: trạng thái, vai trò. Mỗi enum một file.
- `value-objects/`: kiểu nhỏ, bất biến, tự validate: Money, Email, mã tự sinh (OrderCode), PasswordPolicy.
- `repositories/`: **interface** + **DI token** + các kiểu dữ liệu đầu vào/đầu ra của repo (`CreateXData`, `XListQuery`, `XListResult { data, total }`).
- `services/`: logic thuần, không I/O: tính giá, kiểm tra chuyển trạng thái hợp lệ, kiểm tra trùng lịch.
- `constants/`, `types/`: hằng số nghiệp vụ, kiểu dùng chung (EntityId…).

### application/
- `use-cases/<module>/<verb>-<noun>.use-case.*`: mỗi file một hành động. Use-case kiểm tra quy tắc nghiệp vụ, điều phối repository và port, ném `ApplicationError`, trả về **Response DTO** (không trả entity thô).
- `dtos/<module>/`: `create-x.dto`, `update-x.dto`, `list-x-query.dto`, `x-response.dto` (kèm hàm mapper `toXResponse(entity)`).
- `ports/`: interface + token cho dịch vụ ngoài: `email.port`, `file-storage.port`, `ai-provider.port`, `realtime.port`, `audit-log.port`, `queue.port`, `notification.port`.
- `services/`: logic dùng chung cho **nhiều** use-case nhưng cần I/O (ví dụ tính tổng tiền đơn hàng, chống spam). Logic chỉ phục vụ một use-case thì để luôn trong use-case đó.
- `errors/application-error.*`: lớp lỗi gốc + các lớp con (NotFound, Conflict, Validation, Unauthorized, Forbidden).

### infrastructure/
- `persistence/<orm>/`: kết nối DB (client/service/module).
- `persistence/repositories/<orm>-x.repository.*`: cài đặt repository interface, map record ORM ↔ entity.
- `auth/`: chiến lược JWT, tiện ích cookie, module auth.
- `<capability>/`: adapter cho từng port, ví dụ `notifications/smtp-email.adapter` + `console-email.adapter`, `storage/s3-storage.adapter` + `local-disk-storage.adapter`, `ai/<provider>.adapter`.
- `realtime/`: gateway WebSocket. Gateway cài đặt `realtime.port` để use-case phát sự kiện mà không biết đến socket.
- `scheduling/`: cron job, chỉ gọi use-case, không tự chứa logic nghiệp vụ.
- `services/`: dịch vụ kỹ thuật như PDF, OCR, export.

### presentation/
- `controllers/<module>.controller.*`: route, khai báo role, gọi use-case.
- `guards/`: xác thực (JWT), phân quyền (roles), giới hạn tần suất (throttle) cho endpoint nhạy cảm.
- `decorators/`: `Public`, `Roles(...)`, `CurrentUser`, `ClientIp`, `SkipAudit`, `MsgCode`.
- `interceptors/` (hoặc middleware): request-id, logging, audit-log, chuyển response sang envelope.
- `filters/`: global exception filter, chuyển mọi lỗi thành envelope lỗi.
- `pipes/` (hoặc validator): validate DTO, trả lỗi có mã.
- `response/`: lớp `ApiResponse` (envelope).

### config/
- `app.config`: đọc env thành object có kiểu.
- `env.validation`: schema kiểm tra env, sai thì dừng app ngay khi khởi động.
- `<domain>.config`: cấu hình nghiệp vụ có giá trị mặc định (thông tin doanh nghiệp, ngưỡng chống spam…).

## 4. Composition root

Đây là nơi duy nhất biết implementation cụ thể:
```
bind(PRODUCT_REPOSITORY  → OrmProductRepository)
bind(EMAIL_PORT          → env.SMTP_HOST ? SmtpEmailAdapter : ConsoleEmailAdapter)
bind(FILE_STORAGE_PORT   → env.S3_BUCKET ? S3StorageAdapter : LocalDiskStorageAdapter)
register(all use-cases, controllers, guards, interceptors)
```
Đăng ký tất cả trong **một** module gốc thì đơn giản nhưng file sẽ phình to khi số module tăng. Với dự án mới, **ưu tiên chia theo module** (`products.module` tự đăng ký các provider của nó) nếu framework hỗ trợ. Nếu dự án hiện có đã dùng một module gốc thì giữ nguyên để nhất quán.

## 5. Bảng ánh xạ một module (vertical slice)

Ví dụ module `products`:

| # | Tầng | File |
|---|---|---|
| 1 | DB | bảng/model trong schema ORM + migration |
| 2 | domain | `entities/product.entity`, `enums/*` (nếu có), `repositories/product.repository` (interface + token) |
| 3 | application | `dtos/products/{create,update,product-query,product-response}.dto` |
| 4 | application | `use-cases/products/{create,get,list,update,delete}-product.use-case` (+ `.spec`) |
| 5 | infrastructure | `persistence/repositories/<orm>-product.repository` |
| 6 | presentation | `controllers/products.controller` |
| 7 | root | đăng ký vào composition root |
| 8 | FE | `types/products` (khớp với Response/Request DTO) |
| 9 | FE | `lib/api/endpoints/products` |
| 10 | FE | `hooks/use-products` (+ `use-product-events` nếu có realtime) |
| 11 | FE | `app/(dashboard)/<role>/products/...` pages + component trong `components/shared` |

## 6. Luồng một request

```
HTTP POST /api/v1/products
 → middleware: request-id → auth guard (JWT) → roles guard → validate DTO
 → ProductsController.create(dto, currentUser)
 → CreateProductUseCase.execute({ ...dto, actorId })
     ├─ productRepo.findBySku()         → trùng thì ném ConflictError
     ├─ productRepo.create()
     ├─ auditLog.record()               (port)
     └─ return toProductResponse(entity)
 → response interceptor: bọc vào ApiResponse.ok(data, message)
 → nếu có lỗi: exception filter → ApiResponse.error(code, message, traceId)
```
