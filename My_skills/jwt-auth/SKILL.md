---
name: jwt-auth
description: Thiết kế và cài đặt xác thực JWT hoàn chỉnh (access token ngắn hạn + refresh token xoay vòng lưu hash trong DB, cookie httpOnly, phát hiện token bị đánh cắp, thu hồi phiên, phân quyền theo role, refresh ở client/SSR/WebSocket) cho backend và frontend ở BẤT KỲ ngôn ngữ/framework nào (NestJS, Express, Spring Boot, ASP.NET Core, Go, FastAPI, Django, Laravel, Next.js, React, Vue, Angular, mobile). Dùng khi người dùng muốn "thêm đăng nhập", "làm JWT", "auth", "login/logout/refresh token", "phân quyền role", "bảo vệ route", "giữ phiên đăng nhập", hoặc sửa lỗi bị đăng xuất bất ngờ / 401 / refresh token.
---

# JWT Auth: access + refresh token xoay vòng

Skill này mô tả một thiết kế JWT auth an toàn, **đã tính đến các lỗ hổng thường gặp khi audit**, và được trừu tượng hóa để dùng cho mọi stack.

## Tài liệu tham chiếu

| File | Khi nào đọc |
|---|---|
| [references/design.md](references/design.md) | LUÔN đọc trước: mô hình token, cookie, vòng đời phiên, ma trận thu hồi |
| [references/backend.md](references/backend.md) | Cài đặt BE theo từng tầng: schema, repository, use-case, strategy, guard, controller (pseudo-code) |
| [references/frontend.md](references/frontend.md) | Cài đặt FE: API client refresh một lần duy nhất, SSR/middleware, route guard, WebSocket, mobile |
| [references/security-checklist.md](references/security-checklist.md) | Checklist bảo mật. Dùng khi hoàn thiện và khi audit (skill `jwt-auth-audit`) |
| [references/stack-mappings.md](references/stack-mappings.md) | Thư viện và cách làm tương ứng cho từng ngôn ngữ/framework |

Nếu dự án theo kiến trúc phân tầng (skill `layered-architecture`), đặt file đúng tầng như trong `backend.md`.

## Quy trình

1. **Khảo sát.** Xác định stack BE/FE, ORM, và loại client (web cùng site, web khác site, mobile/third-party). Loại client quyết định nơi lưu token (xem `design.md` §3). Nếu dự án đã có auth thì đọc toàn bộ code auth trước, chạy checklist trong `security-checklist.md`, rồi chỉ sửa phần thiếu, không viết lại từ đầu.
2. **Chốt tham số** (mặc định đề xuất, hỏi lại nếu người dùng có yêu cầu khác):
   - Access token: 15 phút, ký HS256 với secret ≥ 32 byte ngẫu nhiên (hoặc RS256/EdDSA nếu có nhiều service cùng verify).
   - Refresh token: 7 ngày, chuỗi ngẫu nhiên 32 byte (không phải JWT), lưu SHA-256 trong DB, xoay vòng mỗi lần dùng.
   - Danh sách role, và định danh dùng để đăng nhập (email / SĐT / username).
3. **Backend** theo `backend.md`, đúng thứ tự: schema → repository → tiện ích token → use-case (login, refresh, logout, logout-all, change/reset password) → strategy/guard → controller → cấu hình env.
4. **Frontend** theo `frontend.md`: API client → auth store → route guard (client và SSR nếu có) → WebSocket (nếu có).
5. **Test** tối thiểu các kịch bản sau (unit test cho use-case + một e2e cho luồng chính):
   - login đúng / sai / bị khóa / bị vô hiệu hóa
   - refresh hợp lệ → nhận cặp token mới, token cũ bị thu hồi
   - **dùng lại refresh token đã bị xoay** → thu hồi cả họ token (reuse detection)
   - hai request refresh đồng thời với cùng một token → chỉ một request thành công (không phát hành hai cặp)
   - đổi mật khẩu → các phiên khác bị thu hồi
   - route có `@Roles` → sai role trả 403, thiếu hoặc hết hạn token trả 401
6. **Đối chiếu** `security-checklist.md`, rồi báo cáo cho người dùng mục nào đã đạt và mục nào cố ý bỏ qua (kèm lý do).

## Nguyên tắc cốt lõi

- **Access token stateless và ngắn hạn. Refresh token stateful và thu hồi được.** Không lưu access token trong DB. Không dùng JWT làm refresh token.
- Token trên trình duyệt nằm trong **cookie httpOnly**, page JS không đọc được. Header `Authorization: Bearer` chỉ dành cho client không phải trình duyệt.
- **Mỗi refresh token chỉ dùng được một lần.** Thu hồi phải là thao tác **nguyên tử** (`UPDATE … WHERE id=? AND revoked_at IS NULL`, kiểm tra số dòng bị ảnh hưởng = 1).
- Nếu một refresh token **đã bị xoay** mà vẫn được gửi lên, đó là dấu hiệu bị đánh cắp: thu hồi **toàn bộ họ token** (cùng `family_id`).
- Payload JWT tối thiểu: `sub`, `role`, `sid` (id phiên/họ token), `iat`, `exp`, `iss`, `aud`. Không đưa PII (email, SĐT) hay quyền chi tiết dễ đổi vào payload.
- Bảo mật thật nằm ở BE. FE decode JWT **chỉ** để điều hướng giao diện.
- Use-case không biết đến cookie hay HTTP. Cookie là việc của tầng presentation.
