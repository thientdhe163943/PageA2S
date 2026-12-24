/** Mọi câu chữ trả về cho client nằm ở đây. Code chỉ tham chiếu tới mã. */
export const MESSAGES = {
  OK: 'Thành công.',
  AUTH_LOGGED_IN: 'Đăng nhập thành công.',
  AUTH_LOGGED_OUT: 'Đã đăng xuất.',
  AUTH_LOGGED_OUT_ALL: 'Đã đăng xuất khỏi tất cả thiết bị.',
  AUTH_PASSWORD_CHANGED: 'Đổi mật khẩu thành công.',
  USER_CREATED: 'Tạo người dùng thành công.',
  USER_UPDATED: 'Cập nhật người dùng thành công.',
  USER_ACTIVATED: 'Đã kích hoạt người dùng.',
  USER_DEACTIVATED: 'Đã vô hiệu hóa người dùng.',
  USER_PASSWORD_RESET: 'Đã đặt lại mật khẩu.',
  CONSULTATION_SUBMITTED: 'Đã nhận yêu cầu tư vấn của bạn.',
  CONSULTATION_UPDATED: 'Đã cập nhật yêu cầu tư vấn.',
  CONSULTATION_DELETED: 'Đã xóa yêu cầu tư vấn.',
  ARTICLE_CREATED: 'Đã tạo bản nháp.',
  ARTICLE_UPDATED: 'Đã lưu bài viết.',
  ARTICLE_PUBLISHED: 'Đã đăng bài viết.',
  ARTICLE_UNPUBLISHED: 'Đã gỡ bài viết.',
  ARTICLE_DUPLICATED: 'Đã nhân bản thành bản nháp mới.',
  ARTICLE_ARCHIVED: 'Đã chuyển bài viết vào thùng rác.',
  ARTICLE_RESTORED: 'Đã khôi phục bài viết thành bản nháp.',
  ARTICLE_DELETED: 'Đã xóa vĩnh viễn bài viết.',
  MEDIA_UPLOADED: 'Đã tải ảnh lên.',
  MEDIA_DELETED: 'Đã xóa ảnh.',

  ERR_VALIDATION: 'Dữ liệu không hợp lệ.',
  ERR_BAD_REQUEST: 'Yêu cầu không hợp lệ.',
  ERR_INVALID_CREDENTIALS: 'Sai email hoặc mật khẩu.',
  ERR_INVALID_SESSION: 'Phiên đăng nhập không hợp lệ hoặc đã hết hạn.',
  ERR_ACCOUNT_LOCKED: 'Tài khoản tạm khóa do đăng nhập sai nhiều lần. Vui lòng thử lại sau.',
  ERR_ACCOUNT_INACTIVE: 'Tài khoản đã bị vô hiệu hóa.',
  ERR_FORBIDDEN: 'Bạn không có quyền thực hiện thao tác này.',
  ERR_NOT_FOUND: 'Không tìm thấy {resource}.',
  ERR_ROUTE_NOT_FOUND: 'Không tìm thấy đường dẫn.',
  ERR_CONFLICT: '{field} đã tồn tại.',
  ERR_WRONG_CURRENT_PASSWORD: 'Mật khẩu hiện tại không đúng.',
  ERR_PASSWORD_UNCHANGED: 'Mật khẩu mới phải khác mật khẩu hiện tại.',
  ERR_SELF_MODIFICATION:
    'Bạn không thể tự đổi vai trò, vô hiệu hóa hoặc đặt lại mật khẩu của chính mình tại đây.',
  ERR_CONSULTATION_STATUS: 'Không thể chuyển yêu cầu tư vấn sang trạng thái này.',
  ERR_ARTICLE_EMPTY: 'Bài viết cần có nội dung thì mới đăng được.',
  ERR_ARTICLE_ARCHIVED: 'Bài viết đang ở trong thùng rác. Hãy khôi phục trước.',
  ERR_ARTICLE_NOT_ARCHIVED: 'Hãy chuyển bài viết vào thùng rác trước khi xóa vĩnh viễn.',
  ERR_ARTICLE_CONTENT_INVALID: 'Nội dung bài viết quá dài, hoặc có ảnh hay khối không được hỗ trợ.',
  ERR_ARTICLE_SLUG_LOCKED: 'Bài đã từng đăng nên không đổi được đường dẫn.',
  ERR_ARTICLE_SLUG_REQUIRED: 'Không tạo được đường dẫn từ tiêu đề này. Vui lòng tự nhập đường dẫn.',
  ERR_TRANSLATE_EMPTY: 'Bản tiếng Việt chưa có chữ để dịch.',
  ERR_TRANSLATE_QUOTA:
    'Đã hết lượt dịch miễn phí của hôm nay. Hãy thử lại vào ngày mai hoặc tự nhập bản dịch.',
  ERR_TRANSLATE_UNAVAILABLE: 'Dịch vụ dịch đang gặp lỗi. Hãy thử lại sau ít phút hoặc tự nhập bản dịch.',
  ERR_VIDEO_URL_INVALID: 'Link video phải là link YouTube hoặc Vimeo.',
  ERR_IMAGE_INVALID: 'Chỉ nhận ảnh JPEG, PNG hoặc WebP, tối đa 50 megapixel.',
  ERR_IMAGE_IMPORT_FAILED: 'Không lấy được ảnh này. Hãy lưu ảnh về máy rồi tải lên.',
  ERR_MEDIA_IN_USE: 'Ảnh đang được dùng trong bài viết nên chưa xóa được.',
  ERR_PAYLOAD_TOO_LARGE: 'Dữ liệu gửi lên quá lớn.',
  ERR_TOO_MANY_REQUESTS: 'Bạn thao tác quá nhanh. Vui lòng thử lại sau.',
  ERR_SERVICE_UNAVAILABLE: 'Dịch vụ tạm thời không sẵn sàng.',
  ERR_INTERNAL: 'Có lỗi xảy ra. Vui lòng thử lại sau.',
} as const;

export type MessageCode = keyof typeof MESSAGES;

/** Tên hiển thị của resource và trường dữ liệu, dịch tập trung một chỗ. */
const LABELS: Record<string, string> = {
  User: 'người dùng',
  Consultation: 'yêu cầu tư vấn',
  Article: 'bài viết',
  Media: 'ảnh',
  email: 'Email',
  slug: 'Đường dẫn',
};

export function resolveMessage(code: MessageCode, params: Record<string, string> = {}): string {
  return MESSAGES[code].replace(/\{(\w+)\}/g, (_, key: string) => {
    const value = params[key] ?? '';
    return LABELS[value] ?? value;
  });
}
