# O2S

Website công ty dịch vụ kế toán và trang quản trị, theo Clean Architecture, dựng theo bộ skill trong `My_skills/`.

- **backend/**: NestJS 12, Prisma 7, PostgreSQL
- **frontend/**: Next.js 16 (App Router), React Query, Zustand, Tailwind CSS 4

## Chạy lần đầu

Cần Node.js 22.18 trở lên (nên dùng bản 22 mới nhất, nếu không `npm install` sẽ hiện cảnh báo EBADENGINE) và Docker Desktop đang chạy.

```bash
docker compose up -d

cd backend
npm install
cp .env.example .env      # bỏ qua nếu đã có; thay JWT_SECRET, đặt SEED_ADMIN_PASSWORD
npm run db:deploy         # tạo bảng
npm run db:seed           # tạo admin đầu tiên
npm run db:seed:articles  # tùy chọn: 10 bài viết mẫu ở dạng bản nháp
npm run db:seed:news      # tùy chọn: đăng 5 bài tin tức đầu tiên, đủ ba ngôn ngữ
npm run start:dev         # http://localhost:4000/api/v1, tài liệu ở /docs

cd ../frontend            # mở terminal khác
npm install
npm run dev               # http://localhost:3000
```

Admin đăng nhập bằng `SEED_ADMIN_EMAIL` / `SEED_ADMIN_PASSWORD` và phải đổi mật khẩu ngay lần đầu.

## Chạy trên Vercel

Website và API nằm chung một dự án Vercel, chung tên miền (`vercel.json`, tính năng Services còn ở bản beta): `/api/v1` và `/media` vào backend, còn lại vào frontend. Chạy `vercel deploy` ở thư mục gốc để có bản xem thử, `vercel deploy --prod` để lên bản chính thức.

- Biến môi trường tự đặt: `JWT_SECRET`, `CORS_ORIGINS`, `WEB_URL`, `TRUST_PROXY_HOPS=1`, `NEXT_PUBLIC_API_URL=/api/v1`, `NEXT_PUBLIC_SITE_URL`, `NODE_OPTIONS=--experimental-require-module` (`@nestjs/throttler` là CommonJS nhưng gọi NestJS dạng ESM). Đổi tên miền thì sửa ba biến chứa địa chỉ rồi deploy lại.
- Vercel tự đặt khi nối kho: `DATABASE_URL`, `DATABASE_URL_POOLED` (Prisma Postgres) và `BLOB_READ_WRITE_TOKEN` (ảnh tải lên).
- Vercel lấy cấu hình tối ưu ảnh ở mục `images` của `vercel.json`, không đọc từ `next.config.ts`. Dùng `quality` khác 75 hoặc ảnh ở thư mục khác thì khai báo thêm ở đó, nếu không ảnh sẽ không hiện.
- Lúc build, website lấy bài viết từ API của bản đang chạy ở `NEXT_PUBLIC_SITE_URL` để trang dựng sẵn có đủ tin tức. API không trả lời thì vẫn build được, trang chỉ thiếu tin cho tới lượt làm mới đầu tiên.
- Deploy không tự chạy migration. Có migration mới thì chạy `npm run db:deploy` với `DATABASE_URL` của bản chính thức trước khi deploy.
- Lịch dọn refresh token lúc 3 giờ sáng không chạy trên Vercel vì API chỉ thức khi có người gọi. Token hết hạn vẫn bị từ chối, chỉ còn nằm lại trong DB.

## Nội dung website

- Tên công ty, liên hệ, số liệu, đội ngũ, giấy phép, phản hồi khách hàng: `frontend/src/lib/site/company.ts`. Chỗ còn trống nằm trong ngoặc vuông. Khi file còn chỗ trống, `robots.txt` chặn máy tìm kiếm.
- Logo: `components/site/brand-logo.tsx` (bản vẽ SVG, có bản cho nền tối), file gốc ở `assets/site/logo.png`, biểu tượng tab ở `app/icon.svg`. Màn mở trang chủ (chạy khi tải trang chủ, bấm logo hoặc mục Trang chủ) ở `components/site/logo-intro.tsx`.
- Hiệu ứng: `components/site/reveal.tsx` (hiện lần lượt khi cuộn tới, con đánh dấu `data-reveal-item` / `data-reveal-line`), `components/site/spotlight.tsx`, `components/home/count-up.tsx`; các class `spotlight`, `glare`, `scroll-expand` khai báo ở `app/globals.css`. Theo yêu cầu, hiệu ứng ở các trang công khai chạy đủ cả khi máy tắt hiệu ứng chuyển động; băng ảnh và băng logo có nút Tạm dừng.
- Công ty đối tác ở trang chủ: `partners.ts` trong cùng thư mục với `company.ts`, logo ở `assets/site/partners/`.
- Tám dịch vụ: `service-list.ts` (phần tóm tắt) và `services.ts` (nội dung chi tiết) trong cùng thư mục.
- Bảy ngành nghề (`/nganh-nghe`): `industries.ts` (tên và ba việc cần theo dõi, dùng cả ở trang chủ) và `industry-details.ts` (nội dung trang chi tiết).
- Trang câu hỏi thường gặp lấy câu hỏi từ `services.ts`, sửa ở đó là cả hai nơi cùng đổi. Điều khoản sử dụng và chính sách bảo mật viết ngay trong trang, cần công ty duyệt phần pháp lý.
- Tin tức: tổng quan ở `/admin`, bài viết ở `/admin/articles`, ảnh ở `/admin/media`. Yêu cầu tư vấn ở `/admin/consultations`.
- Ảnh tải lên nằm trong thư mục `UPLOAD_DIR` của backend (mặc định `backend/uploads`). Khi chạy thật phải đặt ở ổ đĩa không mất sau mỗi lần triển khai, và sao lưu cùng lúc với DB.
- Khi chạy thật: đặt `NEXT_PUBLIC_SITE_URL` và `NEXT_PUBLIC_API_URL` trước khi build frontend; đặt `CONSULTATION_NOTIFY_EMAIL` cùng SMTP ở backend để nhận email khi có khách đăng ký.

## Đa ngôn ngữ

- Website có tiếng Việt (`/…`), English (`/en/…`) và 日本語 (`/ja/…`).
- Trang quản trị và trang đăng nhập cũng có ba ngôn ngữ, chọn ở góc trên bên phải (trang đăng nhập: dưới khung đăng nhập). Lựa chọn lưu trong cookie `admin_lang` của từng trình duyệt, không ảnh hưởng ngôn ngữ website.
- Chữ trên website và trang quản trị viết thẳng bằng tiếng Việt trong `t('…')`; bản English và 日本語 nằm trong `frontend/src/lib/i18n/dictionaries/`: `common.ts` cho chữ dùng trong component chạy trên trình duyệt, `pages.ts`, `services.ts` và `industries.ts` cho phần dựng ở máy chủ, `admin.ts` cho trang quản trị. Thông báo lỗi của backend vẫn là tiếng Việt, frontend dịch lúc hiện nên thêm lỗi mới ở `message-catalog.ts` hoặc DTO thì thêm bản dịch vào `admin.ts`. Thiếu bản dịch thì `npm test` báo đúng câu còn thiếu.
- Link nội bộ của website dùng `SiteLink` để giữ ngôn ngữ đang xem.
- Bài viết: mở tab ngôn ngữ trong trang soạn, bấm "Dịch tự động từ Tiếng Việt" rồi đọc lại. Bài chưa có bản dịch thì trang English và 日本語 hiện bản tiếng Việt kèm ghi chú.
- Dịch tự động gửi chữ của bài tới MyMemory. Dùng không khai báo thì được khoảng 5.000 ký tự mỗi ngày; đặt `MYMEMORY_EMAIL` trong `backend/.env` để được nhiều hơn. Muốn đổi dịch vụ thì viết adapter khác cho `application/ports/translator.port.ts`.

## Cấu trúc

```
backend/
├── prisma/               schema (nguồn gốc duy nhất của cấu trúc DB), migrations, seed
├── test/                 e2e test và fake dùng cho unit test
└── src/
    ├── domain/           entity, enum, value object, interface repository
    ├── application/      use-case, DTO, port, lỗi, danh mục thông báo
    ├── infrastructure/   Prisma repository, JWT, bcrypt, email, lưu file, dịch tự động, cron
    ├── presentation/     controller, guard, filter, interceptor, cookie
    ├── config/           đọc và kiểm tra biến môi trường
    ├── modules/          nối interface với implementation, mỗi module nghiệp vụ một file
    └── app.module.ts, app.setup.ts, main.ts
frontend/src/
├── app/                  (public)/[lang], (auth), (dashboard)/admin, profile, change-password
├── assets/site/          ảnh của website
├── components/           ui (không biết nghiệp vụ), shared, site (khung website), home, services, news
├── hooks/                query và mutation
├── lib/                  api/client, api/endpoints, auth/routes, i18n (ngôn ngữ, từ điển), site (nội dung website), utils
├── stores/               chỉ giữ phiên đăng nhập
├── types/                khớp DTO của backend
└── proxy.ts              chặn sớm người chưa đăng nhập, đưa đường dẫn tiếng Việt về [lang]
```

Chiều phụ thuộc: `presentation → application → domain ← infrastructure`.
Frontend: `page → hook → endpoint → client`.

## Module

| Module | Chức năng | Vai trò |
|---|---|---|
| auth | đăng nhập, refresh, đăng xuất (một hoặc mọi thiết bị), đổi mật khẩu | mọi người |
| users | danh sách, tạo, sửa, khóa/mở, đặt lại mật khẩu | ADMIN |
| consultations | khách gửi yêu cầu tư vấn; danh sách, trạng thái, ghi chú, xóa | gửi: công khai; quản lý: ADMIN |
| articles | tin tức trên website; soạn thảo, dịch sang English/日本語, đăng, hẹn giờ, gỡ, nhân bản, thùng rác, đếm lượt xem | đọc: công khai; quản lý: ADMIN |
| media | thư viện ảnh: tải lên, tìm, xóa ảnh không còn dùng | xem ảnh: công khai; quản lý: ADMIN |

Thêm module mới: làm theo `My_skills/layered-add-module/SKILL.md` và lấy `users` làm khuôn.

## Kiểm tra

```bash
# backend
npm run typecheck && npm run lint && npm test
npm run test:e2e
# frontend
npm run lint && npm test && npm run build
```

E2e test **xóa sạch** dữ liệu trong `TEST_DATABASE_URL`, nên cần DB riêng. Tạo một lần:

```bash
docker compose exec db createdb -U o2s o2s_test
cd backend
DATABASE_URL="postgresql://o2s:o2s_dev@localhost:5432/o2s_test" npm run db:deploy
```

PowerShell: đặt `$env:DATABASE_URL="..."` trước, chạy lệnh, rồi `Remove-Item Env:DATABASE_URL`.

## Quyết định đáng chú ý

- Prisma giữ ở bản 7: Prisma 8 đổi hẳn cách dùng và `@prisma/adapter-pg` chưa có bản 8.
- Vô hiệu hóa hoặc đổi vai trò thì refresh token bị thu hồi ngay, nhưng access token đã phát còn dùng được tối đa 15 phút.
- Chưa có tự đăng ký và quên mật khẩu qua email; admin tạo tài khoản và đặt lại mật khẩu.
- Bộ đếm giới hạn tần suất nằm trong bộ nhớ. Chạy nhiều instance thì cần Redis.
- Trang tin tức và trang chủ được dựng sẵn. Mỗi thao tác trong trang quản trị gọi `app/api/refresh-news` để website đổi ngay; bài hẹn giờ thì hiện sau giờ hẹn khoảng một phút, khi trang tự làm mới.
- Mỗi ngôn ngữ có địa chỉ riêng thay vì ghi nhớ bằng cookie, để máy tìm kiếm thấy đủ các bản và trang vẫn dựng sẵn được. Bài chưa dịch trỏ link chuẩn về bản tiếng Việt.
- Không có `app/layout.tsx` chung: mỗi nhóm trang có root layout riêng để thẻ `html` mang đúng ngôn ngữ. Phần chung nằm ở `app/root-document.tsx`.
- Dịch tự động giữ cấu trúc bài, ảnh và link. Đoạn văn có chữ đậm, nghiêng ở giữa câu thì được dịch cả câu nên mất định dạng riêng đó.
- Đường dẫn bài viết bị khóa sau lần đăng đầu tiên để link đã chia sẻ không hỏng.
- Nội dung bài lưu dạng JSON của TipTap, không lưu HTML. Backend chỉ nhận các khối khai báo trong `domain/value-objects/rich-content.vo.ts`; thêm loại khối mới thì sửa cả `components/articles/editor-extensions.ts` và `components/shared/article-body.tsx`.
- Ảnh tải lên được chuyển sang WebP và thu nhỏ còn tối đa 2000 × 4000. Ảnh dán từ trang web khác bị bỏ qua, trừ ảnh của Google Docs; ảnh cần dùng thì tải lên.
- Chỉ xóa vĩnh viễn được bài đang ở thùng rác. Bài khôi phục luôn trở về bản nháp. Ảnh đang dùng trong bài thì không xóa được.
