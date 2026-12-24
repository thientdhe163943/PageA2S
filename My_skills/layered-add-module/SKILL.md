---
name: layered-add-module
description: Thêm một module/chức năng nghiệp vụ mới xuyên suốt mọi tầng (DB → domain → application → infrastructure → presentation → frontend types/endpoint/hook/page) trong dự án theo kiến trúc phân tầng (Clean Architecture), ở bất kỳ ngôn ngữ nào. Dùng khi người dùng nói "thêm module X", "thêm chức năng quản lý X", "tạo CRUD cho X", "add feature/resource X", hoặc thêm một use-case mới (ví dụ "thêm chức năng hủy đơn hàng") vào dự án có cấu trúc domain/application/infrastructure/presentation.
---

# Thêm module theo kiến trúc phân tầng

Quy tắc gốc nằm ở skill `layered-architecture`. Trước khi bắt đầu, đọc:
- `../layered-architecture/references/architecture.md` (mục 5: bảng ánh xạ một module)
- `../layered-architecture/references/backend-structure.md` và `frontend-structure.md` (mẫu code)
- `../layered-architecture/references/stack-mappings.md` nếu stack không phải TypeScript

## Bước 0: Học từ dự án hiện có (BẮT BUỘC)

Dự án thật luôn có những quy ước riêng, và chúng **ưu tiên hơn** mẫu trong skill:
1. Chọn **một module có sẵn tương tự nhất** (CRUD đơn giản thì chọn module CRUD; có trạng thái thì chọn module có state machine). Đọc trọn bộ file của module đó qua mọi tầng.
2. Ghi nhận các điểm sau: cách đặt DI token, cách viết mapper, cách trả thông báo (`@MsgCode`/message catalog), cách đăng ký vào composition root (một module gốc hay chia theo module), cách khai báo role, cách viết test, ngôn ngữ của comment.
3. Làm theo đúng các quy ước đó. Chỗ nào quy ước của dự án khác skill thì **theo dự án**.

## Bước 1: Làm rõ đặc tả (nếu chưa rõ thì hỏi một lần, gộp các câu hỏi)
- Các trường dữ liệu, trường nào bắt buộc, trường nào là duy nhất (unique).
- Quan hệ với module khác.
- Vai trò nào được đọc, tạo, sửa, xóa.
- Có vòng đời trạng thái không (ví dụ PENDING → CONFIRMED → COMPLETED / CANCELLED) và chuyển trạng thái nào là hợp lệ.
- Xóa thật hay xóa mềm (`isActive`/`deletedAt`). Mặc định là xóa mềm nếu bản ghi đã có dữ liệu khác tham chiếu tới.
- Có cần realtime, audit, thông báo (email/notification) không.
- Màn hình FE thuộc nhóm route của vai trò nào.

## Bước 2: Tạo file theo thứ tự từ trong ra ngoài

Đánh dấu từng mục khi xong:

**Backend**
1. [ ] Schema DB + migration (và cập nhật `schema.sql`/seed nếu dự án dùng SQL thô song song).
2. [ ] `domain/enums/*` (nếu có trạng thái hoặc loại).
3. [ ] `domain/entities/<x>.entity`: có method nghiệp vụ nhỏ như `canTransitionTo()`.
4. [ ] `domain/repositories/<x>.repository`: interface + token + các kiểu `CreateXData`, `XListQuery`, `XListResult`.
5. [ ] `application/dtos/<module>/`: create, update, list-query (có phân trang), response + mapper `toXResponse`.
6. [ ] `application/use-cases/<module>/`: mỗi hành động một file (`create`, `get`, `list`, `update`, `delete`/`deactivate`, cùng các hành động nghiệp vụ như `confirm`, `cancel`). Mỗi file có comment đầu mô tả quy tắc nghiệp vụ.
7. [ ] Mã lỗi và thông báo mới, thêm vào message catalog nếu dự án có.
8. [ ] `infrastructure/persistence/repositories/<orm>-<x>.repository`.
9. [ ] `presentation/controllers/<module>.controller`: role cho từng route, lấy `actorId` từ user hiện tại.
10. [ ] Đăng ký repository binding, các use-case và controller vào composition root.
11. [ ] Unit test cho các use-case có quy tắc nghiệp vụ (trùng dữ liệu, chuyển trạng thái, quyền). Mock repository qua interface.

**Frontend**
12. [ ] `types/<module>`: khớp tên trường với Response/Request DTO.
13. [ ] `lib/api/endpoints/<module>`.
14. [ ] `hooks/use-<module>`: query key bắt đầu bằng `'<module>'`, mutation thì invalidate và hiện toast.
15. [ ] `hooks/use-<module>-events` (chỉ khi có realtime).
16. [ ] Pages trong `app/(dashboard)/<role>/<module>/`: danh sách, `new`, `[id]`. Tái sử dụng `components/shared` (resource-page, pagination, form-field, row-action-menu…).
17. [ ] Thêm route vào `lib/auth/routes` và thêm mục vào sidebar/điều hướng của role tương ứng.

Nếu chỉ thêm **một use-case** vào module có sẵn, chỉ làm các bước liên quan: DTO, use-case, controller route, đăng ký, test, rồi endpoint, hook, UI.

## Bước 3: Kiểm chứng
- Build/compile backend và typecheck frontend.
- Chạy test mới và test của module liên quan.
- Kiểm tra nhanh chiều import của các file mới: domain không import ORM hay framework, application không import infrastructure.
- Báo cho người dùng: danh sách file đã tạo/sửa theo tầng, lệnh migration cần chạy, và những gì **chưa** kiểm chứng được (ví dụ chưa chạy migration trên DB thật).
