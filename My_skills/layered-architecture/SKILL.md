---
name: layered-architecture
description: Dựng khung dự án fullstack theo Clean Architecture 4 tầng (domain / application / infrastructure / presentation) cho backend và cấu trúc 4 lớp (page → hook → endpoint → client) cho frontend, ở BẤT KỲ ngôn ngữ/framework nào (NestJS, Spring Boot, .NET, Go, FastAPI, Laravel, Next.js, React, Vue, Angular, Flutter…). Dùng khi người dùng muốn khởi tạo dự án mới, "tạo cấu trúc dự án", "scaffold", "dựng khung BE/FE", hoặc tái cấu trúc dự án hiện có theo kiến trúc phân tầng. Đây cũng là nguồn quy tắc chung cho các skill layered-add-module và layered-audit.
---

# Layered Fullstack Architecture

Skill này mô tả một kiến trúc fullstack phân tầng, **trừu tượng hóa để áp dụng cho mọi ngôn ngữ**. Tên thư mục, hậu tố file và cơ chế DI thay đổi theo ngôn ngữ; **ranh giới tầng và chiều phụ thuộc thì KHÔNG đổi**.

## Tài liệu tham chiếu (đọc theo nhu cầu)

| File | Khi nào đọc |
|---|---|
| [references/architecture.md](references/architecture.md) | LUÔN đọc trước: quy tắc tầng, chiều phụ thuộc, trách nhiệm từng thư mục |
| [references/backend-structure.md](references/backend-structure.md) | Khi tạo/sửa backend: cây thư mục chuẩn + mẫu code từng loại file (pseudo-code) |
| [references/frontend-structure.md](references/frontend-structure.md) | Khi tạo/sửa frontend: route theo vai trò, luồng dữ liệu 4 lớp, realtime |
| [references/conventions.md](references/conventions.md) | Response envelope, error model, auth, phân trang, đặt tên, test |
| [references/stack-mappings.md](references/stack-mappings.md) | Khi ngôn ngữ/framework KHÁC TypeScript: bảng ánh xạ khái niệm → cách làm của stack đó |

## Quy trình dựng khung dự án mới

1. **Xác định stack.** Hỏi (hoặc suy ra từ repo) ngôn ngữ/framework cho BE, FE, DB/ORM. Nếu người dùng không nói rõ, đề xuất mặc định: NestJS + Prisma + MySQL/PostgreSQL cho BE, Next.js App Router + React Query + Zustand cho FE. Chỉ có BE hoặc chỉ có FE thì chỉ làm phần đó.
2. **Xác định domain.** Liệt kê các vai trò người dùng (roles) và 3–8 module nghiệp vụ cốt lõi. Nếu chưa rõ, hỏi người dùng một lần, gộp tất cả câu hỏi vào lần hỏi đó.
3. **Đọc** `architecture.md`, rồi `stack-mappings.md` cho stack đã chọn.
4. **Tạo khung repo gốc:**
   ```
   <project>/
   ├── backend/            # hoặc server/, api/ — theo thói quen của stack
   ├── frontend/           # hoặc web/, client/
   ├── docker-compose.yml  # tối thiểu: database (+ cache/queue nếu cần)
   ├── .gitignore
   └── README.md           # cách chạy BE, FE, DB; danh sách module
   ```
5. **Backend:** tạo đủ 4 tầng + `config/` theo `backend-structure.md`. Bắt buộc có sẵn các phần nền (cross-cutting):
   - config có kiểm tra biến môi trường ngay khi khởi động (fail-fast) + `.env.example` có chú thích
   - response envelope chuẩn + global exception filter + lớp lỗi `ApplicationError`
   - auth: login / refresh / logout, guard xác thực, guard phân quyền theo role, cờ `@Public`
   - interceptor/middleware: request-id (traceId), logging, chuyển response sang envelope
   - health check endpoint, tài liệu API (OpenAPI/Swagger)
   - các port cho dịch vụ ngoài (email, storage…), mỗi port có **adapter dev** chạy không cần cấu hình (console email, local disk)
6. **Frontend:** tạo khung theo `frontend-structure.md`: API client (gửi cookie, tự refresh khi 401), auth store, nhóm route `(auth)` / `(public)` / `(dashboard)/<role>`, file `routes` phân quyền, bộ `components/ui` cơ bản.
7. **Tạo module mẫu đầu tiên** đi trọn mọi tầng (thường là `users` hoặc module cốt lõi nhất) theo skill `layered-add-module`, để làm khuôn cho các module sau.
8. **Kiểm chứng:** build/compile cả hai phía, chạy test mẫu, gọi thử health check. Báo cho người dùng kết quả thật, không phỏng đoán.

## Nguyên tắc bất biến (tóm tắt — chi tiết trong architecture.md)

- Phụ thuộc chỉ đi **vào trong**: `presentation → application → domain ← infrastructure`.
- `domain` không import framework, ORM, HTTP. Nó chỉ khai báo entity, enum, value object và **interface** repository.
- **Mỗi use-case là một class/hàm, làm đúng một việc**, có một method `execute(input)`.
- Controller mỏng: nhận request, lấy user hiện tại, gọi use-case, trả kết quả. Không viết logic nghiệp vụ trong controller.
- Mọi dịch vụ bên ngoài (DB, email, AI, storage, realtime, queue) đi qua **interface (port)**. Code cài đặt nằm ở `infrastructure`.
- Mỗi module nghiệp vụ có **bộ file song song BE ↔ FE** (xem bảng ánh xạ module trong architecture.md).
- Áp dụng theo *tinh thần*: dùng thành ngữ của ngôn ngữ đích (Go không cần class, Python dùng Protocol/ABC…). Không ép cú pháp TypeScript sang ngôn ngữ khác.
