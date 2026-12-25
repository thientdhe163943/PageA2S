import type { StaticImageData } from 'next/image';
import bookkeeping from '@/assets/site/accounting/bookkeeping.jpg';
import contract from '@/assets/site/accounting/contract.jpg';
import invoice from '@/assets/site/accounting/invoice.jpg';
import report from '@/assets/site/accounting/report.jpg';
import review from '@/assets/site/accounting/review.jpg';
import taxFiling from '@/assets/site/accounting/tax-filing.jpg';
import towers from '@/assets/site/towers.jpg';
import type { Translate } from '@/lib/i18n/translator';
import { industries } from './industries';

type Pair = readonly [title: string, text: string];

interface IndustryDetail {
  slug: string;
  title: string;
  intro: string;
  /** Giải thích cho từng việc trong `points` của `industries.ts`, theo đúng thứ tự. */
  focus: [string, string, string];
  documents: string[];
  problems: Pair[];
  faqs: Pair[];
  /** Slug các dịch vụ thường dùng trong ngành. */
  services: string[];
  image: StaticImageData;
  imageAlt: string;
}

/** Nội dung là bản nháp nghiệp vụ, cần kế toán trưởng duyệt trước khi website chạy thật. */
const details: IndustryDetail[] = [
  {
    slug: 'thuong-mai',
    title: 'Kế toán cho doanh nghiệp thương mại',
    intro:
      'Hàng vào, hàng ra và công nợ thay đổi mỗi ngày. Chúng tôi giữ số liệu kho, hóa đơn và tiền khớp nhau để bạn biết đơn hàng nào thật sự có lãi.',
    focus: [
      'Chọn một phương pháp tính giá xuất kho và áp dụng nhất quán, cộng đủ chi phí vận chuyển, nhập khẩu vào giá hàng. Số trên sổ được đối chiếu với kiểm kê thực tế.',
      'Theo dõi theo từng đối tượng và hạn thanh toán, gửi biên bản đối chiếu định kỳ để phát hiện chênh lệch sớm.',
      'Mỗi chính sách bán hàng cần văn bản đi kèm và cách lập hóa đơn đúng. Thiếu một trong hai, doanh thu và thuế dễ bị lệch.',
    ],
    documents: [
      'Hóa đơn mua vào, bán ra',
      'Phiếu nhập kho, phiếu xuất kho',
      'Hợp đồng, đơn đặt hàng, biên bản giao nhận',
      'Tờ khai hải quan nếu có hàng nhập khẩu',
      'Sao kê ngân hàng và biên bản đối chiếu công nợ',
    ],
    problems: [
      [
        'Kho thực tế lệch với sổ sách',
        'Đối chiếu phiếu nhập, xuất với hóa đơn theo tháng, tìm nguyên nhân rồi mới điều chỉnh.',
      ],
      [
        'Bán qua nhiều kênh, doanh thu không khớp',
        'Đối chiếu báo cáo từng kênh với hóa đơn đã xuất và tiền về tài khoản.',
      ],
      [
        'Khách trả hàng, xử lý hóa đơn lúng túng',
        'Hướng dẫn chứng từ cho từng trường hợp: trả một phần, trả toàn bộ hoặc đổi hàng.',
      ],
    ],
    faqs: [
      [
        'Bán hàng trên sàn thương mại điện tử thì ghi doanh thu thế nào?',
        'Doanh thu ghi theo giá bán cho khách, phí của sàn là chi phí riêng và cần có hóa đơn. Chúng tôi đối chiếu báo cáo của sàn với tiền thực nhận mỗi kỳ.',
      ],
      [
        'Bao lâu nên kiểm kê kho một lần?',
        'Ít nhất là trước khi khóa sổ cuối năm. Hàng có giá trị cao hoặc luân chuyển nhanh nên kiểm thường xuyên hơn.',
      ],
    ],
    services: ['ke-toan-tron-goi', 'ke-toan-thue', 'ra-soat-so-sach'],
    image: review,
    imageAlt: 'Chồng hóa đơn, chứng từ chờ đối chiếu',
  },
  {
    slug: 'san-xuat',
    title: 'Kế toán cho doanh nghiệp sản xuất',
    intro:
      'Giá thành sai thì giá bán cũng sai. Chúng tôi tập hợp chi phí theo từng sản phẩm để bạn biết đâu là mặt hàng nên làm tiếp.',
    focus: [
      'Nguyên vật liệu, nhân công và chi phí chung được tập hợp theo sản phẩm hoặc đơn hàng, rồi phân bổ theo một tiêu thức giữ ổn định qua các kỳ.',
      'Định mức do bộ phận sản xuất lập và doanh nghiệp ban hành. Mỗi kỳ so lượng dùng thực tế với định mức để giải thích phần chênh lệch.',
      'Cuối kỳ cần xác định phần việc chưa hoàn thành và tính khấu hao đúng thời gian sử dụng, vì cả hai đi thẳng vào giá thành.',
    ],
    documents: [
      'Hóa đơn mua nguyên vật liệu, máy móc',
      'Phiếu xuất kho theo lệnh sản xuất',
      'Bảng định mức nguyên vật liệu',
      'Bảng chấm công, bảng lương theo phân xưởng',
      'Hồ sơ tài sản cố định và bảng khấu hao',
    ],
    problems: [
      [
        'Chỉ biết tổng chi phí, không biết giá thành từng sản phẩm',
        'Thiết kế cách tập hợp chi phí theo sản phẩm hoặc đơn hàng, phù hợp với quy trình đang có.',
      ],
      [
        'Nguyên liệu dùng vượt định mức, không có giải trình',
        'So sánh theo kỳ và lưu lý do cùng chứng từ, để giải thích được khi bị kiểm tra.',
      ],
      [
        'Bán phế liệu nhưng không ghi nhận',
        'Theo dõi phế liệu thu hồi, xuất hóa đơn khi bán và ghi sổ đúng quy định.',
      ],
    ],
    faqs: [
      [
        'Gia công cho đơn vị khác thì kế toán có khác không?',
        'Có. Nguyên vật liệu do bên đặt gia công giao không phải tài sản của bạn, nên được theo dõi riêng và không tính vào giá trị hàng tồn kho.',
      ],
      [
        'Xưởng nhỏ có cần tính giá thành không?',
        'Nên có, kể cả ở mức đơn giản. Khi ít sản phẩm, một bảng tập hợp chi phí theo tháng đã đủ để so với giá bán.',
      ],
    ],
    services: ['ke-toan-tron-goi', 'tu-van-tai-chinh', 'bao-cao-tai-chinh'],
    image: taxFiling,
    imageAlt: 'Máy tính bỏ túi trên bảng tính chi phí',
  },
  {
    slug: 'xay-dung',
    title: 'Kế toán cho doanh nghiệp xây dựng',
    intro:
      'Mỗi công trình là một bài toán lãi lỗ riêng, kéo dài qua nhiều kỳ. Chúng tôi theo dõi chi phí, nghiệm thu và công nợ theo từng công trình.',
    focus: [
      'Vật tư, nhân công, máy thi công và chi phí chung được gắn mã công trình ngay từ chứng từ gốc, để so được với dự toán.',
      'Thời điểm ghi doanh thu và xuất hóa đơn đi theo biên bản nghiệm thu, không theo ngày nhận tiền. Tiền tạm ứng được theo dõi riêng.',
      'Mỗi tổ đội cần hợp đồng, bảng chấm công và chứng từ chi trả. Phần thuế thu nhập cá nhân được tính cho từng người.',
    ],
    documents: [
      'Hợp đồng, phụ lục và dự toán',
      'Biên bản nghiệm thu, hồ sơ quyết toán khối lượng',
      'Hóa đơn vật tư, phiếu giao hàng tại công trình',
      'Hợp đồng và bảng lương nhân công thời vụ',
      'Hợp đồng, hóa đơn của nhà thầu phụ',
    ],
    problems: [
      [
        'Chi phí các công trình lẫn vào nhau',
        'Đặt mã cho từng công trình và phân loại chứng từ ngay khi nhận.',
      ],
      [
        'Vật tư mua tại chỗ, thiếu hóa đơn',
        'Báo phần thiếu trong tháng để kịp bổ sung, và nêu rõ khoản nào khó được tính vào chi phí được trừ.',
      ],
      [
        'Nghiệm thu xong nhưng xuất hóa đơn chậm',
        'Theo dõi lịch nghiệm thu của từng công trình và nhắc xuất hóa đơn đúng thời điểm.',
      ],
    ],
    faqs: [
      [
        'Công trình ở tỉnh khác thì khai thuế ở đâu?',
        'Có thể phát sinh nghĩa vụ khai hoặc nộp thuế tại nơi có công trình. Chúng tôi kiểm tra theo hợp đồng và quy định hiện hành trước khi bắt đầu thi công.',
      ],
      [
        'Công trình kéo dài nhiều năm thì báo cáo lãi lỗ thế nào?',
        'Doanh thu và chi phí được ghi theo phần khối lượng đã hoàn thành trong từng năm. Phần dở dang được theo dõi riêng đến khi nghiệm thu.',
      ],
    ],
    services: ['ke-toan-tron-goi', 'quyet-toan-thue', 'tu-van-phap-ly-thue'],
    image: towers,
    imageAlt: 'Các tòa nhà văn phòng nhìn từ dưới lên',
  },
  {
    slug: 'cong-nghe',
    title: 'Kế toán cho doanh nghiệp công nghệ',
    intro:
      'Doanh thu đến từ thuê bao, dự án và khách nước ngoài, còn chi phí phần lớn là con người. Chúng tôi sắp xếp số liệu để bạn và nhà đầu tư cùng đọc được.',
    focus: [
      'Phí thuê bao được phân bổ theo thời gian sử dụng, còn dự án ghi theo phần việc khách đã nghiệm thu.',
      'Tách phần nghiên cứu, phần phát triển và phần vận hành, vì không phải khoản nào cũng được ghi thành tài sản.',
      'Hợp đồng, chứng từ thanh toán qua ngân hàng và tỷ giá cần đủ để xác định thuế suất và nghĩa vụ thuế nhà thầu.',
    ],
    documents: [
      'Hợp đồng phần mềm, phụ lục và biên bản nghiệm thu',
      'Báo cáo doanh thu từ cổng thanh toán, kho ứng dụng',
      'Hóa đơn dịch vụ đám mây, phần mềm, quảng cáo',
      'Hợp đồng lao động, hợp đồng cộng tác viên',
      'Chứng từ thanh toán quốc tế',
    ],
    problems: [
      [
        'Thu tiền cả năm, ghi hết doanh thu một lần',
        'Lập bảng phân bổ doanh thu theo tháng cho từng hợp đồng.',
      ],
      [
        'Mua dịch vụ nước ngoài, không rõ thuế nhà thầu',
        'Rà từng nhà cung cấp, xác định bên nào khai và nộp thuế theo quy định hiện hành.',
      ],
      [
        'Chuẩn bị gọi vốn nhưng sổ sách rời rạc',
        'Rà soát số liệu cũ và lập bộ báo cáo thống nhất trước khi gửi nhà đầu tư.',
      ],
    ],
    faqs: [
      [
        'Công ty phần mềm có được ưu đãi thuế không?',
        'Có thể, tùy loại sản phẩm, quy trình thực hiện và hồ sơ chứng minh. Chúng tôi đối chiếu điều kiện hiện hành với hoạt động thực tế trước khi kết luận.',
      ],
      [
        'Trả tiền cho cộng tác viên cần giấy tờ gì?',
        'Thường cần hợp đồng, biên bản nghiệm thu công việc, chứng từ chuyển khoản và phần khấu trừ thuế thu nhập cá nhân nếu thuộc diện.',
      ],
    ],
    services: ['ke-toan-thue', 'bao-cao-tai-chinh', 'tu-van-tai-chinh'],
    image: report,
    imageAlt: 'Biểu đồ số liệu trên màn hình máy tính',
  },
  {
    slug: 'dich-vu',
    title: 'Kế toán cho doanh nghiệp dịch vụ',
    intro:
      'Không có kho hàng, nhưng doanh thu nhận trước và chi phí nhân sự cần được ghi đúng kỳ. Chúng tôi giúp bạn thấy hợp đồng nào đang mang lại lợi nhuận.',
    focus: [
      'Tiền khách trả trước được ghi dần theo phần dịch vụ đã cung cấp, để lãi lỗ từng tháng phản ánh đúng việc đã làm.',
      'Lương, thưởng, phụ cấp và bảo hiểm cần khớp giữa hợp đồng, quy chế lương và số thực trả.',
      'Công tác phí, tiếp khách và thuê ngoài là những khoản dễ thiếu hồ sơ. Quy định nội bộ rõ ràng giúp giữ được chi phí hợp lệ.',
    ],
    documents: [
      'Hợp đồng dịch vụ và biên bản nghiệm thu',
      'Quy chế lương, thưởng và bảng lương',
      'Quy định công tác phí, giấy đi đường',
      'Hóa đơn thuê văn phòng, thuê ngoài',
      'Sao kê ngân hàng',
    ],
    problems: [
      [
        'Tháng lãi lớn, tháng lỗ sâu dù công việc đều',
        'Phân bổ doanh thu và chi phí trả trước theo đúng thời gian thực hiện hợp đồng.',
      ],
      [
        'Nhiều khoản chi không đủ chứng từ',
        'Lập danh sách chứng từ cần có cho từng loại chi và kiểm tra ngay trong tháng.',
      ],
      [
        'Không biết hợp đồng nào có lãi',
        'Gắn thời gian nhân sự và chi phí trực tiếp vào từng hợp đồng để so sánh.',
      ],
    ],
    faqs: [
      [
        'Khách trả tiền trước thì xuất hóa đơn khi nào?',
        'Với dịch vụ, nhiều trường hợp phải lập hóa đơn ngay khi thu tiền, trừ một số khoản đặt cọc, tạm ứng theo quy định. Chúng tôi xem hợp đồng cụ thể để xác định.',
      ],
      [
        'Công ty chỉ vài nhân viên có cần quy chế lương không?',
        'Nên có. Quy chế là căn cứ cho các khoản thưởng, phụ cấp khi tính chi phí được trừ và khi làm việc với cơ quan thuế.',
      ],
    ],
    services: ['ke-toan-tron-goi', 'ke-toan-thue', 'tu-van-tai-chinh'],
    image: contract,
    imageAlt: 'Ký hợp đồng dịch vụ',
  },
  {
    slug: 'nha-hang-va-khach-san',
    title: 'Kế toán cho nhà hàng và khách sạn',
    intro:
      'Giao dịch nhỏ nhưng nhiều, nguyên liệu dễ hỏng và nhân viên làm theo ca. Chúng tôi đối chiếu máy bán hàng, hóa đơn và tiền để số liệu cuối ngày khớp nhau.',
    focus: [
      'Dữ liệu bán hàng trên máy, hóa đơn gửi cơ quan thuế và tiền thu được phải là cùng một con số khi chốt ca.',
      'Định lượng từng món và tỷ lệ hao hụt được ghi thành văn bản, rồi so với lượng mua vào mỗi kỳ.',
      'Hợp đồng, bảng chấm công theo ca và phần bảo hiểm, thuế thu nhập cá nhân cần rõ cho từng nhóm lao động.',
    ],
    documents: [
      'Báo cáo bán hàng theo ca từ máy tính tiền',
      'Hóa đơn, bảng kê mua nguyên liệu',
      'Bảng định lượng món ăn, biên bản hủy hàng hỏng',
      'Bảng chấm công theo ca, bảng lương',
      'Báo cáo đặt phòng từ các kênh trực tuyến',
    ],
    problems: [
      [
        'Tiền cuối ngày không khớp máy bán hàng',
        'Lập mẫu chốt ca thống nhất cho tiền mặt, thẻ, chuyển khoản và ứng dụng giao đồ ăn.',
      ],
      [
        'Mua thực phẩm ở chợ, không có hóa đơn',
        'Hướng dẫn lập bảng kê khi được phép và ưu tiên nhà cung cấp xuất được hóa đơn.',
      ],
      [
        'Doanh thu từ ứng dụng bị trừ phí, khó đối chiếu',
        'Ghi đủ doanh thu và phí của từng nền tảng, đối chiếu với tiền thực nhận.',
      ],
    ],
    faqs: [
      [
        'Nhà hàng có bắt buộc dùng hóa đơn từ máy tính tiền không?',
        'Nhiều cơ sở ăn uống, lưu trú bán trực tiếp cho người tiêu dùng thuộc diện phải áp dụng. Chúng tôi kiểm tra theo loại hình và doanh thu của bạn.',
      ],
      [
        'Một công ty có nhiều chi nhánh thì theo dõi ra sao?',
        'Mỗi chi nhánh có mã riêng về doanh thu, kho và nhân sự, rồi tổng hợp về một bộ sổ. Nghĩa vụ khai thuế của chi nhánh được xác định theo địa điểm và cách hạch toán.',
      ],
    ],
    services: ['ke-toan-tron-goi', 'ke-toan-thue', 'thanh-lap-doanh-nghiep'],
    image: invoice,
    imageAlt: 'Máy thanh toán thẻ đang in biên lai',
  },
  {
    slug: 'doanh-nghiep-vua-va-nho',
    title: 'Kế toán cho doanh nghiệp vừa và nhỏ',
    intro:
      'Chủ doanh nghiệp thường kiêm luôn phần sổ sách. Chúng tôi giữ phần kế toán và thuế đều đặn, còn bạn dành thời gian cho khách hàng.',
    focus: [
      'Tài khoản công ty chỉ dùng cho việc của công ty. Khoản chủ sở hữu ứng ra hoặc rút về cần chứng từ và được theo dõi riêng.',
      'Kỳ khai phụ thuộc vào loại thuế và doanh thu. Chúng tôi xác định từ đầu năm rồi nhắc trước từng hạn nộp.',
      'Bảng thu chi dự kiến cho vài tuần tới giúp bạn thấy trước lúc thiếu tiền, thay vì biết khi đã muộn.',
    ],
    documents: [
      'Giấy chứng nhận đăng ký doanh nghiệp',
      'Tài khoản thuế điện tử, chữ ký số',
      'Hóa đơn mua vào, bán ra',
      'Sao kê ngân hàng',
      'Hợp đồng lao động, bảng lương',
    ],
    problems: [
      [
        'Dùng tài khoản cá nhân để thu chi cho công ty',
        'Chuyển dần giao dịch về tài khoản công ty và lập chứng từ cho các khoản đã phát sinh.',
      ],
      ['Quên hạn nộp vì không có người chuyên trách', 'Lập lịch kê khai cho cả năm và nhắc trước mỗi kỳ.'],
      [
        'Có lãi trên sổ nhưng vẫn thiếu tiền',
        'Tách lãi và dòng tiền trong báo cáo, chỉ ra tiền đang nằm ở công nợ hay hàng tồn.',
      ],
    ],
    faqs: [
      [
        'Doanh nghiệp nhỏ có được áp dụng chế độ kế toán đơn giản hơn không?',
        'Có chế độ riêng cho doanh nghiệp vừa và nhỏ, siêu nhỏ. Chúng tôi chọn chế độ phù hợp với quy mô và kế hoạch phát triển của bạn.',
      ],
      [
        'Nên thuê kế toán riêng hay dùng dịch vụ?',
        'Tùy số lượng giao dịch và mức độ cần có người tại chỗ. Khi khối lượng còn ít, thuê dịch vụ thường gọn hơn. Khi cần xử lý tại chỗ mỗi ngày, kế toán nội bộ hợp lý hơn.',
      ],
    ],
    services: ['ke-toan-tron-goi', 'thanh-lap-doanh-nghiep', 'tu-van-tai-chinh'],
    image: bookkeeping,
    imageAlt: 'Ghi chép sổ sách bên máy tính',
  },
];

/** Đủ nội dung một ngành, chữ đã dịch. Chỉ dùng ở Server Component để phần chữ dài không vào gói JavaScript. */
export function industryBySlug(slug: string, t: Translate) {
  const summary = industries.find((item) => item.slug === slug);
  const detail = details.find((item) => item.slug === slug);
  if (!summary || !detail) return undefined;

  const pairs = (list: Pair[]) => list.map(([title, text]): Pair => [t(title), t(text)]);
  return {
    ...detail,
    name: t(summary.name),
    title: t(detail.title),
    intro: t(detail.intro),
    focus: detail.focus.map((text, i): Pair => [t(summary.points[i]!), t(text)]),
    documents: detail.documents.map((item) => t(item)),
    problems: pairs(detail.problems),
    faqs: pairs(detail.faqs),
    imageAlt: t(detail.imageAlt),
  };
}
