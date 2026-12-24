# Frontend: dùng phiên an toàn, refresh đúng một lần

## 1. API client (một instance duy nhất)

```ts
export const api = axios.create({ baseURL: API_URL, withCredentials: true, timeout: 30_000 });

// Endpoint auth trả 401 là lỗi nghiệp vụ (sai mật khẩu…): KHÔNG refresh, KHÔNG redirect
const AUTH_ENDPOINTS = ['/auth/login', '/auth/register', '/auth/refresh', '/auth/logout',
                        '/auth/forgot-password', '/auth/verify-otp', '/auth/reset-password'];

let refreshing: Promise<boolean> | null = null;              // single-flight trong một tab
function refreshOnce() {
  return (refreshing ??= withCrossTabLock(() => api.post('/auth/refresh'))
    .then(() => true, () => false)
    .finally(() => { refreshing = null; }));
}

api.interceptors.response.use(undefined, async (err) => {
  const cfg = err.config; const isAuth = AUTH_ENDPOINTS.some(p => cfg?.url?.includes(p));
  if (err.response?.status === 401 && !isAuth && cfg && !cfg._retried) {
    cfg._retried = true;
    if (await refreshOnce()) return api(cfg);                 // thử lại đúng một lần
  }
  if (err.response?.status === 401 && !isAuth) {
    authStore.clear(); broadcast('logout'); location.assign('/login?next=' + encodeURIComponent(location.pathname));
  }
  return Promise.reject(toApiError(err));
});
```

**Chống refresh trùng giữa nhiều tab** (`withCrossTabLock`), vì server xoay vòng token:
- Dùng `navigator.locks.request('auth-refresh', fn)` nếu trình duyệt hỗ trợ. Fallback là `BroadcastChannel`: tab nào refresh xong thì phát `refreshed`, các tab khác chỉ cần retry vì cookie đã được cập nhật.
- Đồng bộ đăng xuất: `BroadcastChannel('auth')` phát `logout`, mọi tab cùng xóa store và chuyển về `/login`.

**Refresh chủ động (tùy chọn):** login và refresh trả về `accessExpiresAt`. Client đặt timer refresh trước khi hết hạn khoảng 60 giây, để không phải chịu 401 đầu tiên.

## 2. Auth store (Zustand/Pinia/…)
- Chỉ lưu `user { id, fullName, role, mustChangePassword }` và `status: 'unknown' | 'authenticated' | 'anonymous'`. **Không lưu token.**
- Khi khởi động app, gọi `GET /auth/me` (hoặc `/users/me`) để biết phiên còn sống hay không. Không suy luận từ localStorage.
- Nếu persist `user` để hiển thị nhanh, phải xác minh lại bằng `/auth/me` trước khi tin.

## 3. Route guard

### SPA (React Router, Vue Router, Angular)
```ts
<ProtectedRoute roles={['ADMIN']}>  // status unknown → spinner; anonymous → /login?next=; sai role → /403 (hoặc trang chủ của role)
```

### SSR (Next.js middleware, Nuxt route middleware, SvelteKit hooks)
```ts
const PUBLIC = ['/', '/login', '/register', '/forgot-password', '/public/...'];   // KHÔNG đặt trang dashboard ở đây
token = cookies.access_token
role  = token && !isExpired(decode(token)) ? decode(token).role : null    // decode KHÔNG verify, chỉ để điều hướng
if (!role) {                                     // hết hạn hoặc không có → thử refresh phía server
  r = await fetch(API + '/auth/refresh', { method:'POST', headers: { cookie: 'refresh_token=' + rt } })
  if ok: forward MỌI Set-Cookie của r sang response, lấy role từ access_token mới
  else : redirect /login?next=...
}
if (!allowed(role, path)) redirect(homeOf(role))
```
- Phải kiểm tra **`exp`** khi decode. Nếu chỉ decode lấy role, middleware coi token hết hạn là hợp lệ, trang render ra rồi mới bị 401.
- Bỏ qua các request prefetch (header `Next-Router-Prefetch` / `Purpose: prefetch`) khi quyết định refresh. Nhiều prefetch song song cùng mang một refresh token sẽ đua nhau xoay vòng.
- Danh sách trang công khai phải khớp chính xác với nhóm route `(public)`. Đặt nhầm một trang dashboard vào đây thì người chưa đăng nhập vẫn vào được giao diện quản trị.

## 4. Đăng xuất
```ts
await api.post('/auth/logout').catch(() => {});   // server xóa cookie; luôn tiếp tục dù lỗi
authStore.clear(); queryClient.clear(); socket.disconnect(); broadcast('logout'); router.replace('/login');
```
Phải `queryClient.clear()` để dữ liệu của user trước không lộ sang user đăng nhập sau trên cùng máy.

## 5. WebSocket
- Kết nối `withCredentials: true` (cookie) hoặc `auth: { token }` (mobile).
- Khi bị server ngắt (`disconnect` với lý do `io server disconnect`): gọi `refreshOnce()`, thành công thì `socket.connect()`, thất bại thì chuyển về login.
- Sau mỗi lần refresh thành công, nếu socket đã kết nối thì phát `reauth` hoặc kết nối lại để socket dùng token mới.

## 6. Mobile (Flutter / React Native)
- Lưu refresh token trong `flutter_secure_storage` / `react-native-keychain`. Access token chỉ giữ trong bộ nhớ.
- Interceptor Dio/axios có cùng logic single-flight. Dùng `QueuedInterceptor` (Dio) để xếp hàng các request trong lúc đang refresh.
- Gửi refresh token qua body `{ refreshToken }` tới `/auth/refresh`. Server nhận ra client mobile và trả token trong body.

## 7. Phân quyền hiển thị
- `lib/auth/routes.ts`: `{ prefix → roles[] }` và `homeByRole`. Sidebar, middleware và guard đều đọc **cùng một** cấu hình này.
- Ẩn nút theo role chỉ là UX. Nếu FE cho bấm nhầm thì BE vẫn trả 403.
- `mustChangePassword = true` → chuyển hướng cứng tới `/change-password` cho tới khi đổi xong.
