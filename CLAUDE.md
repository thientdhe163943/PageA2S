# O2S

Mọi tính năng mới đều xây theo cấu trúc phân tầng sẵn có. Cách chạy, cây thư mục và các quyết định kỹ thuật nằm trong `README.md`.

## Quy trình

- Thêm module hoặc use-case: theo `My_skills/layered-add-module/SKILL.md`, lấy module `users` làm khuôn ở cả backend lẫn frontend.
- Đụng tới đăng nhập, token, phân quyền: theo `My_skills/jwt-auth/SKILL.md`.
- Quy tắc tầng đầy đủ: `My_skills/layered-architecture/references/architecture.md`.
- Khi quy ước trong mã khác với skill thì theo mã. Muốn làm lệch cấu trúc thì hỏi người dùng trước.

## Backend

Chiều phụ thuộc: `presentation → application → domain ← infrastructure`.

- `domain` không import NestJS, Prisma hay HTTP. `application` không import `infrastructure`.
- Mỗi use-case một file, một class, một hàm `execute()`. Controller chỉ nhận request, gọi use-case và trả kết quả.
- Dịch vụ ngoài (email, lưu file, thanh toán…) đi qua port trong `application/ports`, phần cài đặt nằm ở `infrastructure`.
- Repository và port mới đăng ký trong `src/modules/infrastructure.module.ts`. Module nghiệp vụ mới có file `src/modules/<tên>.module.ts` và được thêm vào `app.module.ts`.
- Thông báo cho người dùng khai báo trong `application/messages/message-catalog.ts`.
- Đổi cấu trúc DB: sửa `prisma/schema.prisma` rồi tạo migration bằng `npm run db:migrate`. Không sửa migration đã chạy.
- Dự án là ESM: import tương đối có đuôi `.js`; tham số được inject qua token thì viết `import { TOKEN, type Interface }`.

## Frontend

Luồng dữ liệu: `page → hook → endpoint → client`. Page và component không gọi API trực tiếp.

- Trang công khai ở `app/(public)/[lang]`: chữ viết trong `t('…')` kèm bản English và 日本語 trong `lib/i18n/dictionaries`, link nội bộ dùng `SiteLink`. Trang cần đăng nhập ở `app/(dashboard)`, chữ cũng viết trong `t('…')` với bản dịch ở `dictionaries/admin.ts`, kể cả thông báo lỗi mới của backend. Quyền xem trang và mục sidebar chỉ khai báo trong `lib/auth/routes.ts`.
- `components/ui` không biết nghiệp vụ, `components/shared` dùng chung giữa các trang, `components/<khu vực>` cho phần riêng của một trang (ví dụ `components/home`).
- Kiểu trong `types/` khớp với DTO của backend.
- Đọc `frontend/AGENTS.md` trước khi viết mã Next.js.

## Trước khi báo xong

- Backend: `npm run typecheck`, `npm run lint`, `npm test`. Use-case có quy tắc nghiệp vụ phải có unit test.
- Frontend: `npm run lint`, `npm test`, `npm run build`.
- `npm run test:e2e` xóa sạch DB trong `TEST_DATABASE_URL`, nên chỉ chạy với DB riêng cho test.

Comment trong mã viết bằng tiếng Việt.
