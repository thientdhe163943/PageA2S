# Quy ước chung (BE ↔ FE)

## 1. API
- Global prefix có version: `/api/v1`.
- REST theo danh từ số nhiều: `GET /products`, `GET /products/:id`, `POST /products`, `PUT|PATCH /products/:id`, `DELETE /products/:id`.
- Hành động không phải CRUD thì dùng động từ con: `POST /orders/:id/confirm`, `POST /users/:id/activate`.
- Endpoint công khai đặt dưới `/public/...` và đánh dấu `@Public`.
- Có `GET /health` và tài liệu OpenAPI tại `/docs`.

## 2. Response envelope (mọi response)
```json
{
  "success": true,
  "code": "OK",                       // mã nghiệp vụ, ví dụ MSG_INFO_0018 / MSG_ERR_0009
  "message": "Tạo sản phẩm thành công",
  "data": { ... } | [ ... ] | null,
  "meta": { "page": 1, "limit": 20, "total": 135, "totalPages": 7 },   // chỉ có khi phân trang
  "traceId": "c0a8…",
  "timestamp": "2026-01-01T00:00:00.000Z"
}
```
- BE: lớp `ApiResponse` có các factory `ok(data, message)`, `paginated(data, meta)`, `error(code, message, details)`. Response interceptor tự bọc kết quả, nên controller chỉ cần trả `data`.
- FE: `types/api.ts` định nghĩa đúng kiểu này. Endpoint unwrap và trả về `data`, riêng danh sách thì trả `{ data, meta }`.

## 3. Lỗi
- Use-case **chỉ** ném các lớp con của `ApplicationError(code, statusCode, params?, details?)`:
  | Lớp | HTTP |
  |---|---|
  | ValidationError | 400 |
  | UnauthorizedError | 401 |
  | ForbiddenError | 403 |
  | ResourceNotFoundError | 404 |
  | ConflictError | 409 |
  | BusinessRuleError | 422 |
- Global exception filter chuyển mọi lỗi thành envelope lỗi, gồm cả lỗi validate và lỗi lạ (500 thì không để lộ stack trace).
- **Message catalog:** mỗi thông báo có một mã (`MSG_ERR_0009 = "Không tìm thấy {resource}."`). Lỗi chỉ mang mã + tham số, câu chữ hiển thị được tra từ catalog. Nhờ vậy có thể đa ngôn ngữ và đổi câu chữ mà không phải sửa code.
- Tên resource kỹ thuật (`Product`) được dịch sang nhãn hiển thị ở một chỗ tập trung, không dịch rải rác từng nơi.

## 4. Xác thực và phân quyền
- Access token JWT ngắn hạn (~15 phút) và refresh token dài hạn (~7 ngày), cả hai trong **cookie httpOnly, Secure, SameSite**.
- Refresh token được **xoay vòng** (mỗi token chỉ dùng một lần) và lưu **dạng hash** trong DB, để có thể thu hồi khi logout hoặc đổi mật khẩu.
- Guard thứ tự: JWT (mặc định bật toàn cục, `@Public` để bỏ qua) → Roles (`@Roles(...)`).
- Mật khẩu: bcrypt. Có password policy dạng value object. Có cờ `mustChangePassword` cho tài khoản được cấp mật khẩu mặc định.
- OTP (quên mật khẩu, xác thực khách): lưu hash, có thời hạn, giới hạn số lần thử, mỗi mục đích một loại.
- Rate limit toàn cục, cộng thêm throttle riêng cho endpoint dễ bị lạm dụng (login, form công khai, AI).

## 5. Phân trang và lọc
- Query: `page` (bắt đầu từ 1), `limit` (mặc định 20, tối đa 100), `search`, các bộ lọc theo trường, `sortBy`, `sortOrder`.
- Use-case đổi `page/limit` thành `skip/take` cho repository. Repository trả `{ data, total }`.

## 6. Audit và quan sát
- Mỗi request có `traceId` (header `x-request-id`), xuất hiện trong log và trong response.
- Audit-log interceptor ghi lại các thao tác ghi (POST/PUT/PATCH/DELETE): ai làm, làm gì, lúc nào, IP. `@SkipAudit` cho endpoint không cần ghi.
- (Tùy chọn) lưu audit log vào bảng riêng để admin xem trên giao diện.

## 7. Đặt tên
| Thứ | Quy ước (TS) |
|---|---|
| File | kebab-case + hậu tố vai trò: `.entity`, `.enum`, `.vo`, `.repository`, `.port`, `.dto`, `.use-case`, `.service`, `.adapter`, `.controller`, `.guard`, `.interceptor`, `.filter`, `.scheduler`, `.gateway`, `.spec` |
| Use-case | `<Verb><Noun>UseCase`, file `<verb>-<noun>.use-case` |
| DI token | `SCREAMING_SNAKE`: `PRODUCT_REPOSITORY`, `EMAIL_PORT` |
| ORM impl | `<Orm><Noun>Repository` |
| Thư mục module | số nhiều, kebab-case: `products`, `order-items`, `product-categories` |
| FE hook | `use-<module>.ts`, `use-<module>-events.ts` |
| FE endpoint | object `<module>Api` |

Ngôn ngữ khác thì theo quy ước của ngôn ngữ đó (snake_case cho Python/Go file, PascalCase cho C#…), giữ nguyên **phần hậu tố vai trò** trong tên.

## 8. Test
- Unit test đặt **cạnh** use-case và application service (`x.use-case.spec`). Mock repository và port qua interface, không cần DB.
- Ưu tiên test những use-case có quy tắc nghiệp vụ phức tạp: trạng thái, trùng lịch, tiền, quyền.
- Integration/e2e test đặt trong `test/`, chạy với DB test riêng.

## 9. Cấu hình và môi trường
- `.env.example` liệt kê **mọi** biến, có chú thích nhóm và giá trị mặc định an toàn. Không commit `.env`.
- Mỗi dịch vụ ngoài có chế độ dev không cần cấu hình: email in ra console, file lưu ổ đĩa local, AI tắt hoặc mock.
- Giá trị nghiệp vụ có thể thay đổi (ngưỡng chống spam, thông tin doanh nghiệp) đặt trong `config/<domain>.config` có mặc định, cho phép env ghi đè.
- DB: ép charset UTF-8 đầy đủ (MySQL `utf8mb4`) ngay từ server và connection string, nếu không tiếng Việt sẽ bị lỗi ký tự.

## 10. Comment và tài liệu
- Đầu mỗi use-case có comment mô tả: ai gọi, làm gì, các quy tắc nghiệp vụ, và lý do của các quyết định không hiển nhiên (kèm ngày nếu quy tắc từng thay đổi).
- Comment giải thích **tại sao**, không diễn giải lại code đang làm gì.
- Git: mỗi module một commit `feat(<module>): ...`.
