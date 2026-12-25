/**
 * THÔNG TIN CÔNG TY: điền một lần ở đây, mọi trang đều cập nhật theo.
 * Giá trị trong ngoặc vuông là chỗ còn trống: website tự ẩn dòng hoặc mục đó, điền vào là hiện. Khi file này còn chỗ
 * trống, robots.txt chặn máy tìm kiếm.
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
  /** Hotline chung của Asia Group. */
  phone: '058 749 6666',
  zalo: '058 749 6666',
  email: '[Email]',
  address: 'Asia Group Building 3F, Lô 787 khu đô thị Nam Vĩnh Yên, phường Vĩnh Yên, tỉnh Phú Thọ',
  /** Địa chỉ cũ, nhiều người và bản đồ vẫn quen dùng. */
  formerArea: 'Trước sáp nhập: phường Khai Quang, thành phố Vĩnh Yên, tỉnh Vĩnh Phúc',
  workingHours: 'Thứ Hai đến Thứ Bảy, 8:00 đến 17:00',
  description: 'Kế toán, thuế và tư vấn tài chính cho doanh nghiệp tại Việt Nam.',

  story: [
    'Công ty bắt đầu hoạt động từ tháng 8 năm 2024 tại Vĩnh Yên, trong hệ sinh thái Asia Group. Người trực tiếp làm hồ sơ cho bạn thuộc đội ngũ có 20 năm kinh nghiệm.',
    'Hiện chúng tôi đồng hành cùng hơn 20 doanh nghiệp, từ ghi sổ, khai thuế hằng kỳ đến báo cáo tài chính và quyết toán. Việc nào cũng giữ ba điều: trung thực, tận tâm, chính xác.',
  ],
  statsAsOf: 'tháng 12 năm 2026',
  stats: [
    { icon: 'award', value: '20', label: 'năm kinh nghiệm của đội ngũ' },
    { icon: 'people', value: '2.000.000+', label: 'khách hàng đã phục vụ' },
    { icon: 'building', value: '20+', label: 'doanh nghiệp đang đồng hành' },
    { icon: 'smile', value: '98%', label: 'khách hàng hài lòng' },
  ] as const,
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

/** Chỉ lấy những mục đã điền đủ mọi trường. */
export const filledOnly = <T extends Record<string, string>>(items: T[]) =>
  items.filter((item) => Object.values(item).every(isFilled));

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
