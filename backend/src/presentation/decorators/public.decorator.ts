import { SetMetadata } from '@nestjs/common';

export const IS_PUBLIC_KEY = 'isPublic';
/** Bỏ qua guard xác thực. Route không có decorator này luôn cần đăng nhập. */
export const Public = () => SetMetadata(IS_PUBLIC_KEY, true);
