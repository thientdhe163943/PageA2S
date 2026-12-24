# Checklist bảo mật JWT

Mỗi mục được đánh dấu: ✅ đạt · ⚠️ đạt một phần · ❌ thiếu · ➖ không áp dụng (ghi lý do).
Mức độ: **[C]** Critical · **[H]** High · **[M]** Medium · **[L]** Low.

## A. Ký và kiểm tra access token
- [ ] **[C]** Secret ≥ 32 byte ngẫu nhiên, nạp từ env, env validation bắt buộc và **từ chối giá trị mẫu** trong `.env.example` khi chạy production.
- [ ] **[C]** Chốt danh sách thuật toán khi verify (`algorithms: ['HS256']`). Không chấp nhận `none`, không để lẫn HS và RS.
- [ ] **[H]** `ignoreExpiration: false`, thời hạn ≤ 15–30 phút.
- [ ] **[M]** Có `iss` và `aud`, kiểm tra cả hai khi verify (đặc biệt khi nhiều app dùng chung secret).
- [ ] **[M]** `validate()` chỉ whitelist các claim cần dùng (`sub`, `role`, `sid`). Không truyền nguyên payload vào `request.user`.
- [ ] **[L]** Payload không chứa PII (email, SĐT, CCCD). JWT chỉ là base64, ai cũng đọc được.

## B. Refresh token
- [ ] **[C]** Là chuỗi ngẫu nhiên từ CSPRNG (≥ 32 byte), không phải JWT, không đoán được.
- [ ] **[C]** DB chỉ lưu hash (SHA-256), không lưu plaintext.
- [ ] **[H]** Xoay vòng mỗi lần dùng: token cũ bị thu hồi, token mới được phát hành.
- [ ] **[H]** Thu hồi **nguyên tử** (`UPDATE … WHERE revoked_at IS NULL` + kiểm tra số dòng) trong transaction cùng với việc tạo token mới. Hai request đồng thời không được phát hành hai cặp token.
- [ ] **[H]** **Reuse detection:** token đã bị xoay mà vẫn được gửi lên thì thu hồi cả họ token (`family_id`) + ghi audit. Có grace window ngắn cho request song song hợp lệ.
- [ ] **[M]** Khi refresh phải kiểm tra lại user: còn `is_active`, không bị khóa, và **đọc role mới nhất** từ DB.
- [ ] **[M]** Có job dọn token hết hạn hoặc đã thu hồi.
- [ ] **[L]** Có giới hạn số phiên mỗi user và trang "thiết bị đang đăng nhập" (nếu nghiệp vụ cần).

## C. Cookie và transport
- [ ] **[C]** `HttpOnly` cho cả access cookie và refresh cookie.
- [ ] **[H]** `Secure` khi chạy HTTPS. Giá trị lấy theo `req.secure` + `trust proxy`, không theo `NODE_ENV`.
- [ ] **[H]** `SameSite=Lax` (hoặc `Strict`). Nếu bắt buộc phải `None` thì phải có CSRF token.
- [ ] **[H]** CORS: `credentials: true` với **danh sách origin cụ thể**, không dùng `*` và không phản chiếu origin bất kỳ.
- [ ] **[M]** `clearCookie` dùng cùng `path` / `domain` / `sameSite` / `secure` như lúc đặt cookie.
- [ ] **[L]** Refresh cookie có `Path` hẹp (`/api/v1/auth`) nếu kiến trúc cho phép. Nếu không được thì ghi lý do.
- [ ] **[M]** Endpoint thay đổi dữ liệu không dùng GET (vì SameSite=Lax vẫn gửi cookie với GET điều hướng top-level).

## D. Login và chống brute-force
- [ ] **[H]** Rate limit riêng cho `/auth/login`, `/auth/refresh`, `/auth/forgot-password`, `/auth/verify-otp`, theo IP và theo định danh đăng nhập.
- [ ] **[H]** Khóa tài khoản **có thời hạn** (`locked_until`), không khóa vĩnh viễn. Khóa vĩnh viễn biến lockout thành công cụ DoS.
- [ ] **[M]** Thông báo lỗi chung chung ("sai tài khoản hoặc mật khẩu"), và **thời gian phản hồi như nhau** khi user không tồn tại (vẫn chạy bcrypt với hash giả).
- [ ] **[M]** bcrypt cost ≥ 10 (hoặc argon2id). Có password policy.
- [ ] **[M]** OTP được lưu hash, có thời hạn ngắn, giới hạn số lần thử, dùng một lần, gắn với từng mục đích.
- [ ] **[L]** Audit `LOGIN`, `LOGIN_FAILED`, `LOGIN_LOCKED`, `LOGOUT`, `REFRESH_TOKEN_REUSE`, `PASSWORD_CHANGED`.

## E. Thu hồi phiên (đối chiếu ma trận trong design.md §5)
- [ ] **[H]** Đổi mật khẩu thì thu hồi các phiên khác. Reset mật khẩu thì thu hồi tất cả.
- [ ] **[H]** Admin vô hiệu hóa user thì thu hồi refresh token của user đó (không chỉ dựa vào việc refresh kiểm tra `is_active`), và ngắt socket.
- [ ] **[M]** Admin đổi role thì thu hồi phiên hoặc tăng `token_version`.
- [ ] **[M]** Logout hoạt động được cả khi access token đã hết hạn (dùng `@Public` + refresh cookie) và là idempotent.
- [ ] **[M]** Độ trễ thu hồi access token (≤ thời hạn của nó) được **ghi rõ là chấp nhận**, hoặc được xử lý bằng `token_version`.

## F. Phân quyền
- [ ] **[C]** Guard xác thực bật **toàn cục**, route công khai phải opt-out bằng `@Public`.
- [ ] **[H]** 401 khi thiếu hoặc sai token, 403 khi sai role. Hai mã không bị lẫn.
- [ ] **[H]** Quyền theo dữ liệu (chỉ xem bản ghi của mình) được kiểm tra trong use-case bằng `actorId`, không tin `userId` gửi từ client.
- [ ] **[M]** Mọi controller nhạy cảm đều có `@Roles`. Grep để tìm các route không có `@Roles` và cũng không có `@Public`.

## G. Frontend
- [ ] **[C]** Không lưu token ở `localStorage` / `sessionStorage`.
- [ ] **[H]** Refresh single-flight trong tab, có khóa giữa nhiều tab, và retry đúng một lần.
- [ ] **[H]** Endpoint `/auth/*` bị loại khỏi vòng lặp refresh-on-401.
- [ ] **[H]** Danh sách route công khai của middleware/guard không chứa trang cần đăng nhập.
- [ ] **[M]** SSR middleware kiểm tra `exp` khi decode, và bỏ qua request prefetch khi refresh.
- [ ] **[M]** Logout xóa query cache, store và socket, đồng thời đồng bộ sang các tab khác.
- [ ] **[L]** Biết rằng decode JWT ở FE không được verify, nên chỉ dùng để điều hướng.

## H. WebSocket
- [ ] **[H]** Xác thực khi handshake bằng cùng secret, thuật toán, iss và aud như HTTP.
- [ ] **[M]** Socket bị ngắt hoặc yêu cầu xác thực lại khi token hết hạn hoặc phiên bị thu hồi.
- [ ] **[M]** Chỉ cho join các room được phép (role, userId của chính mình). Client không tự chọn room tùy ý.

## I. Vận hành
- [ ] **[M]** Có quy trình xoay secret: hỗ trợ `kid` hoặc nhiều secret song song trong thời gian chuyển đổi.
- [ ] **[L]** Log không in token, cookie, mật khẩu hay OTP.
