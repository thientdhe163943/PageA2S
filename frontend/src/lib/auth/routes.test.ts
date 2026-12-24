import { describe, expect, it } from 'vitest';
import { canAccess, destinationAfterLogin, isProtected } from './routes';

describe('phân quyền route', () => {
  it('nhận đúng trang cần đăng nhập, không nhầm tiền tố', () => {
    expect(isProtected('/admin/users')).toBe(true);
    expect(isProtected('/administrator')).toBe(false);
    expect(isProtected('/login')).toBe(false);
  });

  it('USER không vào được trang admin', () => {
    expect(canAccess('USER', '/admin/users')).toBe(false);
    expect(canAccess('USER', '/profile')).toBe(true);
  });
});

describe('destinationAfterLogin', () => {
  it('giữ đường dẫn nội bộ hợp lệ', () => {
    expect(destinationAfterLogin('ADMIN', '/admin/users?page=2')).toBe('/admin/users?page=2');
  });

  it.each([null, '//evil.example', '/\\evil.example', 'https://evil.example', '/admin/users', '/login'])(
    'đưa USER về trang mặc định khi next = %s',
    (next) => expect(destinationAfterLogin('USER', next)).toBe('/profile'),
  );
});
