# Frontend: cấu trúc và luồng dữ liệu

## Cây thư mục chuẩn (Next.js App Router; các framework khác xem stack-mappings.md)

```
frontend/
├── public/
├── Dockerfile, <framework>.config.*, tailwind.config.*, tsconfig.json
└── src/
    ├── app/                          # routes
    │   ├── layout.*, page.*, not-found.*, providers.*   # providers: QueryClient, Toaster, Theme
    │   ├── (auth)/                   # login, register, forgot-password — layout riêng, chưa đăng nhập
    │   ├── (public)/                 # trang công khai: landing, giới thiệu, danh mục, form công khai
    │   └── (dashboard)/              # đã đăng nhập — layout có sidebar/topbar (dashboard-shell)
    │       ├── layout.*              # kiểm tra đăng nhập + phân quyền theo lib/auth/routes
    │       ├── <role-1>/<module>/    # ví dụ admin/users, admin/rooms/[id], admin/rooms/new
    │       ├── <role-2>/<module>/    # ví dụ staff/orders/[id]/edit
    │       └── <self-service>/       # profile, change-password, my-xxx (trang dùng chung mọi role)
    ├── components/
    │   ├── ui/                       # primitive không biết nghiệp vụ: button, input, select, dialog,
    │   │                             #   modal, drawer, tabs, card, badge, toaster
    │   └── shared/                   # component nghiệp vụ tái sử dụng: dashboard-shell, page-header,
    │                                 #   pagination, resource-page, x-form, x-picker,
    │                                 #   notification-bell, user-menu
    ├── hooks/
    │   ├── use-<module>.ts           # query + mutation (React Query / SWR / composable)
    │   └── use-<module>-events.ts    # nghe sự kiện realtime → invalidate query
    ├── lib/
    │   ├── api/client.ts             # HTTP client duy nhất
    │   ├── api/endpoints/<module>.ts # hàm gọi API thuần, một file mỗi controller BE
    │   ├── auth/routes.ts            # bản đồ route ↔ role, trang mặc định sau login theo role
    │   ├── realtime/socket.ts        # kết nối WS dùng chung (singleton)
    │   └── utils/                    # cn, date, format tiền/số, validate SĐT/email, slug…
    ├── stores/                       # state toàn cục TỐI THIỂU: auth.store, notification.store
    └── types/
        ├── api.ts                    # ApiResponse<T>, ApiError, PaginationMeta — khớp envelope BE
        └── <module>.ts               # Request/Response type — khớp DTO BE
```

## Luồng dữ liệu: 4 lớp, chỉ gọi theo một chiều

```
page / component
   └─► hooks/use-products.ts            (cache, loading, error, invalidate, toast)
         └─► lib/api/endpoints/products.ts   (map hàm ↔ URL, unwrap envelope)
               └─► lib/api/client.ts         (baseURL, cookie, refresh 401, chuẩn hóa lỗi)
```
- **Page không gọi `client` hay `fetch` trực tiếp.** Mọi lần gọi API phải đi qua hook.
- **Endpoint file** không có state. Mỗi hàm trả về `data` đã unwrap:
  ```ts
  export const productsApi = {
    findMany: (q: ProductQuery) => client.get<ApiResponse<Product[]>>('/products', { params: q }).then(unwrap),
    findOne:  (id: string)      => client.get(`/products/${id}`).then(unwrap),
    create:   (body: CreateProductRequest) => client.post('/products', body).then(unwrap),
  };
  ```
- **Hook** chịu trách nhiệm về query key và invalidation:
  ```ts
  export const useProducts = (q = {}) => useQuery({ queryKey: ['products', q], queryFn: () => productsApi.findMany(q) });
  export const useCreateProduct = () => {
    const qc = useQueryClient();
    return useMutation({ mutationFn: productsApi.create,
      onSuccess: () => { qc.invalidateQueries({ queryKey: ['products'] }); toast.success(...) } });
  };
  ```
  Query key bắt đầu bằng tên module (`['products', ...]`) để có thể invalidate cả nhóm.

## API client
- `withCredentials: true`: access token và refresh token nằm trong **cookie httpOnly**, client không tự đọc hay đặt header Authorization.
- Interceptor xử lý 401:
  - Gọi `POST /auth/refresh` **một lần**. Nếu nhiều request cùng gặp 401, tất cả dùng chung một promise refresh, vì refresh token chỉ dùng được một lần.
  - Refresh thành công thì gửi lại request gốc. Refresh thất bại thì xóa auth store và chuyển về `/login`.
  - Bỏ qua bước này với chính các endpoint `/auth/*` (login, refresh, …) để tránh vòng lặp.
- Chuẩn hóa lỗi thành `ApiError { code, message, details, traceId }` để toast hiển thị `message` từ BE.

## Phân quyền ở FE
- `lib/auth/routes.ts` khai báo `{ '/admin': ['ADMIN'], '/staff': ['STAFF'], ... }` và `homeByRole`.
- Layout `(dashboard)` (hoặc middleware) kiểm tra quyền trước khi render, sai quyền thì redirect.
- Sidebar sinh ra từ cấu hình điều hướng theo role (`types/navigation.ts`).
- FE chỉ ẩn/hiện giao diện. **Bảo mật thật nằm ở guard BE.**

## Realtime
- `lib/realtime/socket.ts`: một kết nối duy nhất, tự xác thực bằng cookie.
- `hooks/use-<module>-events.ts`: đăng ký sự kiện, rồi gọi `queryClient.invalidateQueries(['<module>'])`. Không ghi dữ liệu socket thẳng vào state UI.
- Gắn các hook events ở layout hoặc ở trang cần dữ liệu mới liên tục.

## State
- Dữ liệu lấy từ server → React Query (hoặc công cụ tương đương), **không** sao chép vào store.
- Store toàn cục chỉ dùng cho: phiên đăng nhập (user, role), thông báo/toast, và trạng thái UI thật sự dùng chung.

## Quy ước UI
- `components/ui` không import gì từ `hooks/` hay `lib/api`.
- Trang danh sách dùng chung khung `resource-page`: header, ô tìm kiếm, bảng, phân trang, menu thao tác trên dòng.
- Validate form ở FE để có phản hồi nhanh. Đặt các hàm validate (SĐT, email…) trong `lib/utils` và giữ quy tắc trùng với BE.
