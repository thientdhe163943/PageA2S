/**
 * THÔNG TIN CÔNG TY: điền một lần ở đây, mọi trang đều cập nhật theo.
 * Giá trị trong ngoặc vuông là chỗ còn trống. Khi file này còn chỗ trống, robots.txt chặn máy tìm kiếm.
 * Chỉ dùng số liệu, phản hồi và logo có thật, đã được phép công bố.
 */
export const company = {
  name: 'Asia Accounting Service',
  slogan: 'Trung thực - Tận tâm - Chính xác',
  /** Thông tin đăng ký doanh nghiệp, ghi đúng như trên giấy chứng nhận. */
  legalName: 'Công ty TNHH Dịch vụ Kế toán Á Châu A2S',
  englishName: 'Asia Accounting Service Company Limited',
  shortName: 'Asia Accounting Service Co., Ltd',
  taxCode: '2500723970',
  activeSince: '2024-08-15',
  representative: 'Trần Thị Yến',
  taxOffice: 'Thuế cơ sở 8 tỉnh Phú Thọ',
  phone: '[Số điện thoại]',
  zalo: '[Số Zalo]',
  email: '[Email]',
  address: 'Asia Group Building 3F, Lô 787 khu đô thị Nam Vĩnh Yên, phường Vĩnh Yên, tỉnh Phú Thọ',
  /** Địa chỉ cũ, nhiều người và bản đồ vẫn quen dùng. */
  formerArea: 'Trước sáp nhập: phường Khai Quang, thành phố Vĩnh Yên, tỉnh Vĩnh Phúc',
  workingHours: '[Thứ Hai đến Thứ Sáu, giờ mở và đóng cửa]',
  /** Ví dụ: "24 giờ làm việc". */
  responseTime: '[thời gian phản hồi]',
  description: 'Kế toán, thuế và tư vấn tài chính cho doanh nghiệp tại Việt Nam.',

  story: [
    '[Hai đến ba câu: năm thành lập, người sáng lập và lý do công ty ra đời.]',
    '[Hai đến ba câu: công ty đã phát triển thế nào và hiện phục vụ nhóm doanh nghiệp nào.]',
  ],
  statsAsOf: 'tháng 12 năm 2026',
  stats: [
    { value: '20', label: 'năm kinh nghiệm của đội ngũ' },
    { value: '2 triệu+', label: 'khách hàng đã phục vụ' },
    { value: '20+', label: 'doanh nghiệp đang đồng hành' },
    { value: '98%', label: 'khách hàng hài lòng' },
  ],
  testimonials: [
    '[Phản hồi thật của khách hàng, hai đến ba câu, đăng khi khách đã đồng ý.]',
    '[Phản hồi thứ hai, ưu tiên khách ở ngành khác để người đọc thấy mình trong đó.]',
    '[Phản hồi thứ ba, nên nói về một việc cụ thể đã được giải quyết.]',
  ].map((quote) => ({
    quote,
    author: '[Tên khách hàng]',
    role: '[Chức vụ, tên doanh nghiệp]',
  })),
  team: Array.from({ length: 5 }, () => ({
    name: '[Họ và tên]',
    role: '[Chức danh]',
    detail: '[Chứng chỉ, số năm nghề]',
  })),
  certificates: [
    'Giấy chứng nhận đủ điều kiện kinh doanh dịch vụ kế toán',
    'Chứng chỉ hành nghề kế toán',
    'Chứng chỉ hành nghề dịch vụ làm thủ tục về thuế',
  ].map((title) => ({ title, detail: '[Số, ngày cấp, nơi cấp]' })),
};

/** Đã có thông tin thật, tức là không còn chỗ trống trong ngoặc vuông. */
export const isFilled = (value: string) => !value.includes('[');

/** Mọi thông tin công ty đã điền (chỗ trống luôn bắt đầu bằng ngoặc vuông), website sẵn sàng lên Google. */
export const isReadyToPublish = !JSON.stringify(company).includes('"[');

const digitsOf = (value: string) => value.replace(/[^\d+]/g, '');

/** Link chỉ có khi thông tin đã điền, để không tạo ra nút bấm hỏng. */
export const contactLinks = {
  phone: isFilled(company.phone) ? `tel:${digitsOf(company.phone)}` : undefined,
  zalo: isFilled(company.zalo) ? `https://zalo.me/${digitsOf(company.zalo)}` : undefined,
  email: isFilled(company.email) ? `mailto:${company.email}` : undefined,
  directions: isFilled(company.address)
    ? `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(company.address)}`
    : undefined,
  mapEmbed: isFilled(company.address)
    ? `https://www.google.com/maps?q=${encodeURIComponent(company.address)}&output=embed`
    : undefined,
};
