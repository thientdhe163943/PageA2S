# Thiết kế: mô hình token và vòng đời phiên

## 1. Hai loại token

| | Access token | Refresh token |
|---|---|---|
| Dạng | JWT có chữ ký | Chuỗi ngẫu nhiên 32 byte (hex/base64url), **không phải JWT** |
| Thời hạn | ~15 phút (`JWT_EXPIRES_IN`) | ~7 ngày (`REFRESH_TOKEN_EXPIRES_DAYS`), có thể thêm *absolute lifetime* ~30 ngày cho cả họ |
| Lưu ở server | Không | Bảng `refresh_tokens`, chỉ lưu **SHA-256** (cần tra cứu chính xác nên không dùng bcrypt) |
| Kiểm tra | Verify chữ ký + `exp` + `iss` + `aud`, không truy vấn DB | Tra hash trong DB, kiểm tra `revoked_at`, `expires_at`, trạng thái user |
| Thu hồi | Không thu hồi được, chỉ chờ hết hạn (hoặc dùng `token_version`, xem §6) | Đặt `revoked_at` |
| Gửi đến | Mọi API | **Chỉ** endpoint `/auth/refresh` (và logout) |

Payload access token:
```json
{ "sub": "<userId>", "role": "STAFF", "sid": "<familyId>", "ver": 3,
  "iss": "<app>-api", "aud": "<app>-web", "iat": 1700000000, "exp": 1700000900 }
```
- `sid`: id của họ token, dùng cho "đăng xuất thiết bị này" và để WebSocket kiểm tra phiên.
- `ver` (tùy chọn): `users.token_version`, dùng để vô hiệu hóa ngay mọi access token (§6).

## 2. Bảng `refresh_tokens`

```
id                    uuid PK
user_id               FK users (ON DELETE CASCADE), index
family_id             uuid, index          -- mọi token sinh ra từ cùng một lần login
token_hash            varchar(64) UNIQUE   -- sha256 hex
replaced_by_token_id  uuid NULL            -- token kế tiếp khi xoay vòng
expires_at            datetime
revoked_at            datetime NULL
revoked_reason        varchar NULL         -- ROTATED | LOGOUT | LOGOUT_ALL | PASSWORD_CHANGED | REUSE_DETECTED | ADMIN
device_info           text NULL            -- user-agent
ip_address            varchar(45) NULL
created_at            datetime
```
Cần thêm một job dọn định kỳ: xóa token đã hết hạn hoặc bị thu hồi quá N ngày, để bảng không phình mãi.

## 3. Nơi lưu token phía client

| Loại client | Cách lưu | Ghi chú |
|---|---|---|
| Web, FE và BE **cùng site** (cùng eTLD+1, ví dụ `app.x.com` và `api.x.com`, hoặc localhost khác port) | Cookie `HttpOnly; SameSite=Lax; Secure (khi HTTPS); Path=/` | **Khuyến nghị.** Chống đánh cắp token qua XSS |
| Web, FE và BE **khác site** | Đặt BE sau cùng domain (reverse proxy `/api`) để quay về trường hợp trên. Nếu bắt buộc khác site: `SameSite=None; Secure` + CSRF token | Tránh nếu có thể |
| Mobile / desktop / third-party | Body JSON + `Authorization: Bearer`. Refresh token lưu trong Keychain / Keystore / secure storage | Không dùng cookie |
| Tuyệt đối tránh | `localStorage` / `sessionStorage` cho refresh token | Bất kỳ lỗ XSS nào cũng lấy được token |

Server nên hỗ trợ **cả hai** nguồn đọc access token (cookie trước, Bearer sau), để Swagger/Postman/mobile dùng được cùng API.

Phạm vi cookie refresh:
- **Lý tưởng:** `Path=/api/v1/auth` để trình duyệt chỉ gửi refresh token tới endpoint auth.
- **Ngoại lệ:** nếu FE có SSR middleware cần đọc refresh cookie trên domain FE (như Next.js middleware), phải để `Path=/`. Khi đó ghi rõ lý do trong code.

## 4. Các luồng

### Login
1. Tìm user theo định danh. **Nếu không tìm thấy, vẫn chạy bcrypt với một hash giả** để thời gian phản hồi như nhau, tránh lộ tài khoản có tồn tại hay không.
2. Kiểm tra lần lượt: tài khoản bị khóa tạm (`locked_until > now`), tài khoản bị vô hiệu (`is_active=false`), rồi mật khẩu.
3. Sai mật khẩu: tăng `failed_login_count`. Đạt ngưỡng (ví dụ 5) thì `locked_until = now + 15 phút`. **Khóa có thời hạn**, không khóa vĩnh viễn, nếu không kẻ xấu chỉ cần biết SĐT là khóa được tài khoản người khác.
4. Đúng mật khẩu: reset bộ đếm, tạo `family_id` mới, phát hành access + refresh, ghi audit `LOGIN`.
5. Trả thông tin user tối thiểu cho FE (id, tên, role, `mustChangePassword`). Token **không** nằm trong body khi dùng cookie.

### Refresh (xoay vòng + phát hiện dùng lại)
```
token = cookie.refresh_token (hoặc body.refreshToken với mobile)
row   = findByHash(sha256(token))
if !row                              → 401
if row.revoked_at != null:
     if row.revoked_reason == ROTATED and now - row.revoked_at < GRACE (ví dụ 10s)
                                     → 401 nhẹ (request đồng thời hợp lệ, KHÔNG thu hồi họ token)
     else                            → revokeFamily(row.family_id, REUSE_DETECTED); audit; 401
if row.expires_at <= now             → 401
user = findUser(row.user_id); if !user or !active or locked → revokeFamily; 401
-- nguyên tử: chỉ một request được "thắng"
affected = UPDATE refresh_tokens SET revoked_at=now, revoked_reason='ROTATED'
           WHERE id=row.id AND revoked_at IS NULL
if affected == 0                     → 401 (request khác đã xoay trước)
new = insert(family_id=row.family_id, ...); UPDATE row.replaced_by_token_id = new.id
(toàn bộ đoạn trên nằm trong một transaction)
return access mới (đọc role MỚI NHẤT từ DB) + refresh mới
```
- Dùng *grace window* để các tab hoặc request song song không làm người dùng bị đăng xuất. Client tự chống gọi trùng (xem `frontend.md`), nên grace chỉ là lớp bảo vệ dự phòng.

### Logout
- Thu hồi token hiện tại (hoặc cả họ `sid`) với lý do `LOGOUT`, rồi xóa cookie (cùng `path` / `domain` / `sameSite` như lúc đặt).
- Endpoint logout **không nên bắt buộc access token còn hạn**: để `@Public` và xác định phiên qua refresh cookie. Như vậy người dùng vẫn đăng xuất được khi access token đã hết hạn. Logout phải idempotent.

### Logout tất cả thiết bị / đổi mật khẩu / reset mật khẩu
- Đổi mật khẩu: `revokeAllForUser(userId, exceptFamily = sid hiện tại)`.
- Reset qua OTP: `revokeAllForUser(userId)`.
- Cả hai trường hợp đều tăng `token_version` nếu dùng (§6).

## 5. Ma trận thu hồi: sự kiện nào phải làm gì

| Sự kiện | Refresh tokens | Access token đang sống | WebSocket |
|---|---|---|---|
| Logout | thu hồi họ hiện tại | hết hạn tự nhiên (≤15 phút) | ngắt socket của `sid` |
| Đổi mật khẩu | thu hồi mọi họ trừ hiện tại | `ver++` nếu dùng | ngắt socket của các `sid` khác |
| Reset mật khẩu | thu hồi tất cả | `ver++` | ngắt tất cả |
| Admin vô hiệu hóa user | **thu hồi tất cả** | `ver++` (hoặc chấp nhận độ trễ ≤15 phút, ghi rõ) | ngắt tất cả |
| Admin đổi role | thu hồi tất cả (buộc login lại) hoặc để refresh lấy role mới | `ver++` | ngắt tất cả |
| Phát hiện dùng lại token | thu hồi họ đó | — | ngắt `sid` đó |

## 6. Khi cần vô hiệu hóa access token ngay lập tức
Có ba cách, sắp từ rẻ đến đắt:
1. **Chấp nhận độ trễ** bằng thời hạn access token (15 phút). Đủ cho đa số hệ thống nội bộ.
2. **`token_version`:** cột `users.token_version`, đưa vào claim `ver`. Strategy so sánh với giá trị trong cache (Redis/in-memory, TTL ngắn) hoặc DB. Tốn một lần tra cứu mỗi request.
3. **Kiểm tra user mỗi request:** strategy `validate()` tải user (có cache) và kiểm tra `is_active`. Đơn giản nhưng tốn nhất.

Chọn phương án nào thì ghi rõ trong README hoặc comment ở strategy.

## 7. Phân quyền
- Guard 1, xác thực: bật **toàn cục**, route công khai đánh dấu `@Public` (*secure by default*: quên đánh dấu thì route vẫn được bảo vệ).
- Guard 2, role: `@Roles(A, B)` ở handler hoặc class. Thiếu token trả **401**, sai role trả **403**.
- Quyền theo **dữ liệu** (ví dụ khách hàng chỉ xem đơn hàng của mình) kiểm tra trong **use-case** bằng `actorId`/`role`, không đặt ở guard.
- `request.user` chỉ chứa các claim đã whitelist: `{ sub, role, sid }`.
