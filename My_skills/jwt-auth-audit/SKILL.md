---
name: jwt-auth-audit
description: Kiểm tra (audit) phần xác thực JWT / đăng nhập / refresh token / phân quyền của một dự án ở bất kỳ ngôn ngữ nào, đối chiếu với checklist bảo mật, rồi báo cáo lỗ hổng theo mức độ kèm vị trí file:dòng, kịch bản khai thác và cách sửa. Dùng khi người dùng nói "kiểm tra JWT", "review auth", "audit đăng nhập", "auth có an toàn không", "check refresh token", "tại sao bị đăng xuất liên tục", hoặc trước khi đưa hệ thống lên production.
---

# Audit JWT / Auth

Chuẩn để đối chiếu nằm ở `../jwt-auth/references/security-checklist.md`. Mô hình đúng xem ở `../jwt-auth/references/design.md`. Đọc cả hai trước khi bắt đầu.

Đây là việc **chỉ đọc**. Chỉ sửa khi người dùng yêu cầu, và khi sửa thì theo skill `jwt-auth`.

## Bước 1: Lập bản đồ auth (đọc trọn, không đoán)

Tìm và **đọc toàn bộ** các thành phần dưới đây (grep theo `jwt`, `token`, `refresh`, `cookie`, `bcrypt`, `argon`, `login`, `logout`, `Authorization`, `@Public`/`AllowAnonymous`/`permitAll`, `Roles`/`PreAuthorize`/`Authorize`):

| BE | FE |
|---|---|
| cấu hình secret, thời hạn, env validation, `.env.example` | API client + interceptor 401 |
| ký token (login, register, refresh) | auth store (lưu gì, persist ở đâu) |
| strategy / middleware verify | SSR middleware / route guard, danh sách route công khai |
| guard toàn cục, guard role, decorator public | logout (xóa những gì) |
| controller auth: cookie options, set/clear | kết nối WebSocket |
| repository refresh token + schema bảng | xử lý `mustChangePassword` |
| đổi / reset mật khẩu, vô hiệu hóa user, đổi role | |
| WebSocket handshake, CORS, `trust proxy`, rate limit | |

Vẽ lại luồng thực tế bằng vài dòng: login → request → hết hạn → refresh → logout.

## Bước 2: Chạy checklist
Đi qua từng mục A–I trong `security-checklist.md` và đánh dấu ✅ / ⚠️ / ❌ / ➖. Với mỗi ⚠️ hoặc ❌:
- **mở file và xác nhận** ở dòng cụ thể. Không kết luận chỉ dựa vào grep.
- viết **kịch bản cụ thể**: "Người dùng mở 2 tab, cả hai cùng refresh → tab thứ hai nhận 401 → bị đăng xuất".
- đánh giá mức độ theo **tác động thực tế** trong bối cảnh dự án (hệ thống nội bộ hay công khai, dữ liệu nhạy cảm hay không).

Các lỗi hay gặp cần soi kỹ:
- Kiểm tra rồi mới thu hồi (`find` → `revoke`) nhưng không nguyên tử → race khi refresh đồng thời.
- Schema có `replaced_by` / `family` nhưng code không dùng → thực chất không có reuse detection.
- Vô hiệu hóa user hoặc đổi role mà không thu hồi phiên.
- Danh sách route công khai ở FE chứa nhầm trang cần đăng nhập.
- Lockout vĩnh viễn, hoặc không có rate limit riêng cho login.
- `.env.example` chứa secret trông như thật mà validation vẫn cho qua.
- Socket chỉ xác thực lúc connect, sống mãi sau khi token hết hạn hoặc user bị khóa.
- Logout bắt buộc access token còn hạn.
- Thiếu `algorithms` / `iss` / `aud` khi verify.

## Bước 3: Báo cáo
1. **Tóm tắt:** 2–3 câu về mức độ an toàn tổng thể + sơ đồ luồng.
2. **Điểm làm tốt:** để người dùng biết phần nào nên giữ nguyên.
3. **Vấn đề:** sắp xếp Critical → Low. Mỗi mục gồm `file:line`, mô tả, kịch bản, cách sửa cụ thể (dẫn tới mục tương ứng trong `jwt-auth/references/backend.md` hoặc `frontend.md`).
4. **Bảng checklist rút gọn:** chỉ liệt kê các mục chưa đạt.
5. **Đề xuất thứ tự sửa:** nhóm thành các bước nhỏ, mỗi bước test được độc lập. Hỏi người dùng có muốn sửa không.

Phân biệt rõ **lỗi thật** với **đánh đổi có chủ đích**. Ví dụ "chấp nhận độ trễ thu hồi access token 15 phút" là một lựa chọn hợp lệ nếu được ghi rõ.
