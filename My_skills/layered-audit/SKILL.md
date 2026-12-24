---
name: layered-audit
description: Kiểm tra một dự án có tuân thủ kiến trúc phân tầng (Clean Architecture domain/application/infrastructure/presentation ở backend, page → hook → endpoint → client ở frontend) hay không, rồi liệt kê vi phạm theo mức độ nghiêm trọng kèm cách sửa. Dùng khi người dùng hỏi "dự án có đúng kiến trúc không", "kiểm tra cấu trúc", "audit architecture", "review kiến trúc", "tìm chỗ vi phạm clean architecture", hoặc trước khi tái cấu trúc.
---

# Audit kiến trúc phân tầng

Chuẩn để so sánh nằm ở `../layered-architecture/references/` (`architecture.md`, `conventions.md`, `frontend-structure.md`, `stack-mappings.md`). Đọc `architecture.md` trước.

Đây là việc **chỉ đọc**. Không sửa code trừ khi người dùng yêu cầu.

## Bước 1: Nhận diện
- Stack BE/FE, vị trí 4 tầng (tên thư mục có thể khác chuẩn, ví dụ `core/`, `usecases/`, `adapters/`, `api/`). Ánh xạ chúng về 4 tầng chuẩn trước khi đánh giá.
- Composition root ở đâu.

## Bước 2: Kiểm tra tự động bằng grep/glob (điều chỉnh đường dẫn theo dự án)

| # | Kiểm tra | Cách làm (ví dụ cho TS) | Mức độ |
|---|---|---|---|
| 1 | domain import tầng ngoài/framework/ORM | grep trong `domain/`: `from '.*(application\|infrastructure\|presentation)`, `@prisma`, `typeorm`, `@nestjs/(?!common)`, `express` | Nghiêm trọng |
| 2 | application import infrastructure/presentation/ORM | grep trong `application/`: `infrastructure/`, `presentation/`, `@prisma/client`, SDK bên ngoài (`nodemailer`, `aws-sdk`, `openai`…) | Nghiêm trọng |
| 3 | application ném HTTP exception của framework | grep `NotFoundException\|BadRequestException\|HttpException` trong `application/` | Cao |
| 4 | controller chứa logic/ORM | controller import repository impl hoặc ORM client, hoặc có hàm dài hơn ~20 dòng | Cao |
| 5 | infrastructure import presentation | grep `presentation/` trong `infrastructure/` | Trung bình |
| 6 | use-case trả entity/record ORM thô | xem kiểu trả về của `execute` | Trung bình |
| 7 | thiếu port cho dịch vụ ngoài | dùng SDK email/storage/AI trực tiếp mà không qua interface | Trung bình |
| 8 | FE page gọi HTTP trực tiếp | grep `axios\|fetch(\|apiClient` trong `app/` / `pages/` / `views/` | Trung bình |
| 9 | FE sao chép dữ liệu server vào store toàn cục | store chứa danh sách lấy từ API | Thấp |
| 10 | Thiếu phần nền | envelope, global error filter, env validation, request-id, health, `.env.example` | Trung bình |
| 11 | Lệch BE ↔ FE | module có controller nhưng thiếu `types`/`endpoints`/`hooks` (hoặc ngược lại); tên trường type FE khác DTO | Thấp–Trung bình |
| 12 | Use-case thiếu test | use-case có rẽ nhánh nghiệp vụ mà không có `.spec` | Thấp |
| 13 | Lệch nguồn schema | có cả SQL thô và ORM migration mà không ghi rõ nguồn gốc | Thấp |

Với stack khác TS, đổi mẫu grep theo `stack-mappings.md` (ví dụ Java: `import .*\.infrastructure\.` trong package `application`; Go: import path `/infra` trong package `domain`; C#: `<ProjectReference>` trong `.csproj`).

Mọi phát hiện đều phải được **mở file xác nhận** trước khi báo. Không báo dựa trên grep đơn thuần, vì có thể là comment hoặc chỉ import type được phép.

## Bước 3: Báo cáo
Trình bày theo thứ tự:
1. **Tổng quan:** một đoạn ngắn nêu mức độ tuân thủ và ánh xạ thư mục → tầng.
2. **Vi phạm:** sắp xếp nghiêm trọng → thấp. Mỗi mục gồm: `file:line`, vi phạm gì, vì sao là vấn đề, cách sửa cụ thể (tạo port nào, chuyển logic sang đâu).
3. **Điểm làm tốt:** ngắn gọn, để người dùng biết phần nào nên giữ.
4. **Kế hoạch sửa:** gom thành các bước có thể làm dần, mỗi bước build/test được độc lập. Hỏi người dùng có muốn sửa không.

Không thổi phồng: nếu một quy tắc được nới lỏng có chủ đích và đã được ghi chú (ví dụ Laravel dùng Eloquent trong repository), ghi nhận như một lựa chọn chứ không tính là lỗi.
