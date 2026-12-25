import type { StaticImageData } from 'next/image';
import city from '@/assets/site/city.jpg';
import room from '@/assets/site/room.jpg';
import sign from '@/assets/site/sign.jpg';
import towers from '@/assets/site/towers.jpg';
import type { Translate } from '@/lib/i18n/translator';
import { serviceList, type ServiceSummary } from './service-list';

type Pair = readonly [title: string, text: string];

interface ServiceDetail {
  slug: string;
  /** Đoạn mở đầu ở đầu trang chi tiết. */
  intro: string;
  overview: string;
  problems: Pair[];
  workTitle: string;
  work: { title: string; items: string[] }[];
  steps: Pair[];
  benefits: Pair[];
  faqs: Pair[];
  related: string[];
  image: StaticImageData;
  imageAlt: string;
}

const SIGNING = { image: sign, imageAlt: 'Kiểm tra và ký hồ sơ kế toán' };
const MEETING = { image: room, imageAlt: 'Phòng họp nhìn ra khung cửa kính lớn' };
const OFFICES = { image: towers, imageAlt: 'Các tòa nhà văn phòng nhìn từ dưới lên' };
const CITY = { image: city, imageAlt: 'Trung tâm Thành phố Hồ Chí Minh lúc hoàng hôn' };

const FEE: Pair = [
  'Phí dịch vụ được tính thế nào?',
  'Phí phụ thuộc vào khối lượng hồ sơ và mức độ phức tạp. Bạn nhận báo giá bằng văn bản sau khi chúng tôi xem hồ sơ.',
];
const PRIVACY: Pair = [
  'Thông tin của công ty tôi được bảo mật thế nào?',
  'Cam kết bảo mật được ký cùng hợp đồng. Hồ sơ chỉ mở cho người trực tiếp phụ trách.',
];

/** Nội dung là bản nháp nghiệp vụ, cần kế toán trưởng duyệt trước khi website chạy thật. */
const details: ServiceDetail[] = [
  {
    slug: 'ke-toan-tron-goi',
    intro: 'Chúng tôi ghi sổ, kê khai và lập báo cáo thay cho phòng kế toán. Bạn gửi chứng từ, nhận lại sổ sách sạch và con số dễ hiểu.',
    overview: 'Dịch vụ dành cho doanh nghiệp chưa có phòng kế toán, hoặc muốn giao trọn phần việc này để tập trung kinh doanh. Chúng tôi phụ trách từ chứng từ hằng ngày đến báo cáo tài chính và quyết toán cuối năm.',
    problems: [
      ['Hóa đơn, chứng từ thiếu hoặc thất lạc', 'Kiểm tra chứng từ ngay khi nhận và báo phần còn thiếu trong tháng, không để dồn đến cuối năm.'],
      ['Nộp tờ khai trễ hạn', 'Lập lịch kê khai riêng cho doanh nghiệp và nhắc trước mỗi hạn nộp.'],
      ['Kế toán nghỉ việc, không ai nắm sổ sách', 'Tiếp nhận hồ sơ cũ, đối chiếu số dư và lưu theo một cấu trúc thống nhất.'],
      ['Cuối năm mới biết lãi hay lỗ', 'Gửi báo cáo định kỳ kèm phần giải thích ngắn bằng ngôn ngữ dễ hiểu.'],
    ],
    workTitle: 'Công việc theo từng kỳ',
    work: [
      { title: 'Hằng tháng', items: ['Nhận và kiểm tra hóa đơn, chứng từ', 'Ghi sổ, theo dõi công nợ và tiền', 'Tính lương, bảo hiểm', 'Kê khai thuế nếu thuộc diện khai tháng'] },
      { title: 'Hằng quý', items: ['Kê khai thuế nếu thuộc diện khai quý', 'Đối chiếu công nợ, hàng tồn kho', 'Gửi báo cáo tình hình tài chính'] },
      { title: 'Hằng năm', items: ['Kiểm kê, khóa sổ', 'Lập báo cáo tài chính', 'Lập hồ sơ quyết toán thuế', 'Lưu trữ hồ sơ, chứng từ'] },
    ],
    steps: [
      ['Tiếp nhận hồ sơ', 'Nhận sổ sách, tờ khai và tài khoản thuế hiện có qua biên bản bàn giao.'],
      ['Rà soát ban đầu', 'Đối chiếu số dư, liệt kê sai sót và việc cần xử lý trước.'],
      ['Thống nhất lịch làm việc', 'Chốt ngày gửi chứng từ, ngày nhận báo cáo và người liên hệ hai bên.'],
      ['Ghi sổ và kê khai', 'Thực hiện công việc theo tháng và quý, gửi bạn duyệt trước khi nộp.'],
      ['Báo cáo và trao đổi', 'Gửi báo cáo, giải thích số liệu và nhắc hạn của kỳ kế tiếp.'],
    ],
    benefits: [
      ['Không phải tự nhớ hạn nộp', 'Mỗi kỳ khai đều có lịch và người theo dõi.'],
      ['Chi phí biết trước', 'Phí theo khối lượng công việc đã thống nhất trong hợp đồng.'],
      ['Số liệu dùng được ngay', 'Báo cáo đủ rõ để quyết định giá bán, chi phí, tuyển dụng.'],
      ['Sẵn sàng khi bị kiểm tra', 'Hồ sơ lưu theo kỳ, tìm lại được khi cơ quan thuế yêu cầu.'],
    ],
    faqs: [
      ['Công ty mới lập, chưa có doanh thu thì có cần kế toán không?', 'Thông thường vẫn cần. Doanh nghiệp vẫn phải lưu sổ sách, và nhiều loại hồ sơ thuế vẫn phải nộp dù chưa phát sinh doanh thu. Chúng tôi sẽ kiểm tra nghĩa vụ cụ thể theo hồ sơ của bạn.'],
      ['Phí dịch vụ được tính thế nào?', 'Phí phụ thuộc vào ngành nghề, số lượng hóa đơn và số lao động. Bạn nhận báo giá bằng văn bản sau khi chúng tôi xem hồ sơ.'],
      ['Đang có kế toán nội bộ thì chuyển giao ra sao?', 'Hai bên lập biên bản bàn giao sổ sách, tờ khai và số dư. Chúng tôi rà soát trước khi nhận trách nhiệm cho kỳ tiếp theo.'],
      ['Tôi gửi chứng từ bằng cách nào?', 'Cách gửi được thống nhất khi bắt đầu hợp đồng, theo cách doanh nghiệp của bạn đang lưu chứng từ. Người phụ trách sẽ hướng dẫn cụ thể.'],
      PRIVACY,
    ],
    related: ['bao-cao-tai-chinh', 'quyet-toan-thue', 'ra-soat-so-sach'],
    ...SIGNING,
  },
  {
    slug: 'ke-toan-thue',
    intro: 'Bạn giữ người ghi sổ, chúng tôi phụ trách phần thuế: kiểm tra hóa đơn, lập tờ khai, nộp đúng hạn và lưu lại bằng chứng đã nộp.',
    overview: 'Dịch vụ dành cho doanh nghiệp đã có người ghi sổ nhưng chưa có người chuyên về thuế. Chúng tôi nhận số liệu theo kỳ, kiểm tra điều kiện khấu trừ và chi phí, lập tờ khai để bạn duyệt rồi nộp qua hệ thống điện tử.',
    problems: [
      ['Không chắc mình phải nộp những tờ khai nào', 'Lập danh sách nghĩa vụ thuế theo hồ sơ đăng ký và hoạt động thực tế của doanh nghiệp.'],
      ['Hóa đơn đầu vào sai thông tin', 'Kiểm tra hóa đơn trước khi kê khai và báo ngay phần cần bên bán xử lý.'],
      ['Số trên tờ khai lệch với sổ kế toán', 'Đối chiếu hai bên mỗi kỳ và ghi lại lý do của từng khoản chênh lệch.'],
      ['Quy định đổi mà không ai theo dõi', 'Cập nhật thay đổi có ảnh hưởng đến doanh nghiệp và nói rõ việc cần làm.'],
    ],
    workTitle: 'Công việc theo từng kỳ',
    work: [
      { title: 'Trước hạn nộp', items: ['Nhắc lịch gửi hóa đơn, bảng lương', 'Kiểm tra hóa đơn đầu vào, đầu ra', 'Báo phần còn thiếu hoặc sai'] },
      { title: 'Khi kê khai', items: ['Lập tờ khai theo tháng hoặc quý', 'Giải thích số thuế phát sinh', 'Gửi bạn duyệt rồi mới nộp'] },
      { title: 'Sau khi nộp', items: ['Lưu thông báo tiếp nhận', 'Theo dõi số thuế còn phải nộp', 'Lập hồ sơ khai bổ sung khi cần'] },
    ],
    steps: [
      ['Xem hồ sơ thuế hiện có', 'Kiểm tra đăng ký thuế, các tờ khai đã nộp và số thuế còn treo.'],
      ['Lập danh sách nghĩa vụ', 'Thống nhất loại tờ khai, kỳ khai và người duyệt.'],
      ['Nhận số liệu theo kỳ', 'Bạn hoặc kế toán nội bộ gửi hóa đơn, bảng lương theo lịch.'],
      ['Lập và nộp tờ khai', 'Gửi bản nháp để duyệt, nộp điện tử và gửi lại thông báo tiếp nhận.'],
      ['Tổng kết kỳ', 'Nêu số thuế đã nộp, rủi ro cần xử lý và hạn của kỳ sau.'],
    ],
    benefits: [
      ['Biết trước số thuế phải nộp', 'Bạn có thời gian chuẩn bị tiền trước hạn.'],
      ['Có người chịu trách nhiệm rõ ràng', 'Mỗi tờ khai có người lập và người kiểm tra.'],
      ['Ít phải khai bổ sung', 'Sai sót được phát hiện trước khi nộp.'],
      ['Hồ sơ tra lại được', 'Tờ khai và thông báo tiếp nhận được lưu theo từng kỳ.'],
    ],
    faqs: [
      ['Công ty tôi khai thuế theo tháng hay theo quý?', 'Tùy loại thuế, quy mô doanh thu và thời điểm bắt đầu hoạt động. Chúng tôi kiểm tra theo hồ sơ đăng ký và thông báo của cơ quan thuế trước khi lập lịch.'],
      ['Không phát sinh hóa đơn thì có phải nộp tờ khai không?', 'Nhiều trường hợp vẫn phải nộp. Chúng tôi xem nghĩa vụ cụ thể của doanh nghiệp để không bỏ sót.'],
      ['Tờ khai đã nộp bị sai thì xử lý thế nào?', 'Xác định kỳ và chỉ tiêu bị sai, tính lại số thuế rồi lập hồ sơ khai bổ sung theo quy định hiện hành.'],
      FEE,
      PRIVACY,
    ],
    related: ['quyet-toan-thue', 'tu-van-phap-ly-thue', 'ke-toan-tron-goi'],
    ...OFFICES,
  },
  {
    slug: 'bao-cao-tai-chinh',
    intro: 'Chúng tôi kiểm tra số liệu, lập bộ báo cáo và giải thích từng phần quan trọng, để bạn tự tin khi nộp hoặc khi ngồi trước ngân hàng.',
    overview: 'Dịch vụ dành cho doanh nghiệp cần một bộ báo cáo tài chính lập đúng chế độ kế toán đang áp dụng. Chúng tôi đối chiếu số liệu trước khi lập báo cáo, ghi rõ các điều chỉnh và chuẩn bị phần giải trình cho người đọc.',
    problems: [
      ['Số dư trên sổ không khớp thực tế', 'Đối chiếu ngân hàng, công nợ, hàng tồn kho và tài sản trước khi khóa sổ.'],
      ['Báo cáo lập xong nhưng không ai giải thích được', 'Kèm bản tóm tắt các biến động lớn và nguyên nhân.'],
      ['Ngân hàng yêu cầu bổ sung nhiều lần', 'Xem trước yêu cầu của bên nhận và chuẩn bị tài liệu đi kèm.'],
      ['Số liệu năm nay không so được với năm trước', 'Kiểm tra cách phân loại giữa hai năm và ghi chú phần thay đổi.'],
    ],
    workTitle: 'Bộ hồ sơ bạn nhận được',
    work: [
      { title: 'Báo cáo', items: ['Báo cáo tình hình tài chính', 'Báo cáo kết quả kinh doanh', 'Báo cáo lưu chuyển tiền tệ nếu áp dụng', 'Bản thuyết minh'] },
      { title: 'Tài liệu đối chiếu', items: ['Bảng cân đối số phát sinh', 'Chi tiết công nợ, tồn kho, tài sản', 'Danh sách bút toán điều chỉnh'] },
      { title: 'Phần giải thích', items: ['Tóm tắt các biến động lớn', 'Chỉ số ngân hàng thường quan tâm', 'Điểm cần cải thiện trong năm tới'] },
    ],
    steps: [
      ['Xác định mục đích', 'Báo cáo để nộp, để vay hay để gọi vốn sẽ cần tài liệu đi kèm khác nhau.'],
      ['Nhận sổ sách', 'Tiếp nhận sổ kế toán, sao kê và các biên bản đối chiếu.'],
      ['Đối chiếu và điều chỉnh', 'Kiểm tra số dư, đề xuất bút toán và chờ bạn đồng ý.'],
      ['Lập báo cáo', 'Hoàn thiện bộ báo cáo và gửi bạn đọc trước khi ký.'],
      ['Giải trình', 'Trao đổi về số liệu và hỗ trợ trả lời câu hỏi của bên nhận.'],
    ],
    benefits: [
      ['Số liệu có căn cứ', 'Mỗi con số lớn đều dẫn được về chứng từ hoặc biên bản.'],
      ['Người đọc hiểu nhanh', 'Phần tóm tắt nói rõ điều gì đã thay đổi và vì sao.'],
      ['Chuẩn bị sớm cho quyết toán', 'Sai lệch được xử lý trước khi lập hồ sơ thuế.'],
      ['Dùng lại cho năm sau', 'Bảng đối chiếu được lưu làm điểm bắt đầu của kỳ tiếp theo.'],
    ],
    faqs: [
      ['Báo cáo tài chính có bắt buộc kiểm toán không?', 'Chỉ một số loại hình doanh nghiệp thuộc diện bắt buộc. Chúng tôi kiểm tra theo loại hình của bạn và nói rõ nếu cần đơn vị kiểm toán độc lập.'],
      ['Sổ sách chưa đầy đủ có lập được báo cáo không?', 'Cần bổ sung phần thiếu trước. Nếu sai sót nhiều, chúng tôi đề nghị rà soát sổ sách rồi mới lập báo cáo.'],
      ['Mất bao lâu để hoàn thành?', 'Tùy số lượng giao dịch và tình trạng hồ sơ. Thời gian cụ thể được ghi trong đề xuất sau khi xem sổ sách.'],
      FEE,
      PRIVACY,
    ],
    related: ['quyet-toan-thue', 'tu-van-tai-chinh', 'ra-soat-so-sach'],
    ...MEETING,
  },
  {
    slug: 'quyet-toan-thue',
    intro: 'Chúng tôi rà soát số liệu cả năm, chỉ ra khoản dễ bị loại, lập hồ sơ quyết toán và cùng bạn làm việc với cơ quan thuế khi có yêu cầu.',
    overview: 'Dịch vụ dành cho doanh nghiệp cần lập hồ sơ quyết toán cuối năm, hoặc vừa nhận quyết định kiểm tra. Phần quan trọng nhất là rà soát trước: khoản nào thiếu căn cứ thì bổ sung hoặc điều chỉnh khi còn kịp.',
    problems: [
      ['Không biết khoản chi nào có thể bị loại', 'Rà soát theo nhóm chi phí và xếp mức rủi ro để xử lý phần lớn trước.'],
      ['Doanh thu trên hóa đơn lệch với sổ', 'Đối chiếu theo từng tháng và lập bảng giải thích chênh lệch.'],
      ['Thiếu hợp đồng, biên bản đi kèm hóa đơn', 'Lập danh sách tài liệu cần bổ sung, có người phụ trách và thời hạn.'],
      ['Lúng túng khi đoàn kiểm tra đặt câu hỏi', 'Chuẩn bị trước hồ sơ, người trả lời và phần giải trình bằng văn bản.'],
    ],
    workTitle: 'Công việc theo giai đoạn',
    work: [
      { title: 'Rà soát', items: ['Đối chiếu hóa đơn, sổ và tờ khai', 'Kiểm tra chi phí, tiền lương, tài sản', 'Lập bảng rủi ro kèm cách xử lý'] },
      { title: 'Lập hồ sơ', items: ['Tính lại nghĩa vụ thuế cả năm', 'Lập hồ sơ quyết toán', 'Gửi bạn duyệt và nộp điện tử'] },
      { title: 'Khi kiểm tra', items: ['Sắp xếp hồ sơ theo yêu cầu', 'Soạn văn bản giải trình', 'Cùng làm việc với cơ quan thuế'] },
    ],
    steps: [
      ['Nhận dữ liệu cả năm', 'Sổ sách, hóa đơn, tờ khai và các thông báo của cơ quan thuế.'],
      ['Đánh giá rủi ro', 'Trao đổi các khoản đáng chú ý và số thuế có thể thay đổi.'],
      ['Bổ sung và điều chỉnh', 'Hoàn thiện chứng từ, điều chỉnh sổ hoặc khai bổ sung khi cần.'],
      ['Lập và nộp hồ sơ', 'Bạn duyệt số liệu cuối cùng trước khi nộp.'],
      ['Theo dõi sau nộp', 'Lưu hồ sơ và hỗ trợ khi cơ quan thuế có yêu cầu.'],
    ],
    benefits: [
      ['Không bất ngờ về số thuế', 'Bạn biết mức dự kiến trước khi nộp hồ sơ.'],
      ['Hồ sơ có thứ tự', 'Tài liệu được đánh dấu theo từng khoản mục.'],
      ['Có người đi cùng', 'Bạn không phải tự trả lời các câu hỏi chuyên môn.'],
      ['Kinh nghiệm cho năm sau', 'Mỗi điểm yếu trong quy trình chứng từ đều có đề xuất khắc phục.'],
    ],
    faqs: [
      ['Nên bắt đầu chuẩn bị quyết toán từ khi nào?', 'Càng sớm càng dễ, tốt nhất là trước khi năm tài chính kết thúc. Khi đó vẫn còn thời gian bổ sung hợp đồng, biên bản và đối chiếu công nợ.'],
      ['Các năm trước do đơn vị khác làm thì có nhận không?', 'Có thể. Chúng tôi rà soát hồ sơ cũ trước và ghi rõ phạm vi trách nhiệm trong hợp đồng.'],
      ['Dịch vụ có cam kết không bị xử phạt không?', 'Không. Kết quả phụ thuộc vào hồ sơ thực tế và quyết định của cơ quan thuế. Chúng tôi cam kết chỉ ra rủi ro đã phát hiện và cách xử lý.'],
      FEE,
      PRIVACY,
    ],
    related: ['ra-soat-so-sach', 'bao-cao-tai-chinh', 'tu-van-phap-ly-thue'],
    ...SIGNING,
  },
  {
    slug: 'thanh-lap-doanh-nghiep',
    intro: 'Chúng tôi giúp bạn chọn loại hình phù hợp, chuẩn bị hồ sơ đăng ký và làm xong phần thuế ban đầu, để công ty có thể xuất hóa đơn đúng cách.',
    overview: 'Dịch vụ dành cho người sắp mở công ty hoặc chuyển từ hộ kinh doanh. Chúng tôi trao đổi về người góp vốn, ngành nghề và kế hoạch hoạt động trước, sau đó mới chọn loại hình và lập hồ sơ.',
    problems: [
      ['Phân vân giữa các loại hình doanh nghiệp', 'So sánh trách nhiệm, cách góp vốn và việc quản lý theo tình huống của bạn.'],
      ['Chọn ngành nghề thiếu hoặc sai mã', 'Rà soát hoạt động dự kiến và lưu ý ngành nghề có điều kiện.'],
      ['Có giấy đăng ký nhưng chưa biết làm gì tiếp', 'Lập danh sách việc sau thành lập kèm thứ tự và thời hạn.'],
      ['Quên nghĩa vụ thuế trong thời gian đầu', 'Lập lịch kê khai từ ngày đầu hoạt động.'],
    ],
    workTitle: 'Công việc theo giai đoạn',
    work: [
      { title: 'Trước khi đăng ký', items: ['Chọn loại hình, tên và địa chỉ', 'Thống nhất vốn và người góp vốn', 'Xác định ngành nghề kinh doanh'] },
      { title: 'Đăng ký', items: ['Soạn hồ sơ và điều lệ', 'Nộp hồ sơ, theo dõi kết quả', 'Bổ sung khi có yêu cầu'] },
      { title: 'Sau thành lập', items: ['Chữ ký số, tài khoản ngân hàng', 'Đăng ký thuế và hóa đơn điện tử', 'Lập lịch kê khai đầu tiên'] },
    ],
    steps: [
      ['Trao đổi kế hoạch', 'Hỏi về sản phẩm, người góp vốn và quy mô dự kiến.'],
      ['Đề xuất loại hình', 'Nêu ưu điểm, hạn chế và phần việc phải làm của từng lựa chọn.'],
      ['Soạn và nộp hồ sơ', 'Bạn kiểm tra thông tin, ký và chúng tôi theo dõi đến khi có kết quả.'],
      ['Thiết lập ban đầu', 'Hoàn thành chữ ký số, thuế, hóa đơn và các đăng ký liên quan.'],
      ['Bàn giao', 'Giao hồ sơ gốc, danh sách tài khoản và lịch nghĩa vụ sắp tới.'],
    ],
    benefits: [
      ['Chọn đúng ngay từ đầu', 'Giảm việc phải thay đổi đăng ký sau vài tháng.'],
      ['Biết đủ việc cần làm', 'Danh sách sau thành lập có thời hạn rõ ràng.'],
      ['Hoạt động đúng quy định', 'Hóa đơn và thuế được thiết lập trước giao dịch đầu tiên.'],
      ['Có người hỏi khi vướng', 'Đầu mối phụ trách tiếp tục hỗ trợ trong giai đoạn đầu.'],
    ],
    faqs: [
      ['Nên mở công ty hay đăng ký hộ kinh doanh?', 'Tùy quy mô, nhu cầu xuất hóa đơn, số người góp vốn và mức trách nhiệm bạn muốn nhận. Chúng tôi so sánh theo kế hoạch cụ thể của bạn.'],
      ['Vốn điều lệ bao nhiêu là phù hợp?', 'Nên dựa trên nhu cầu vốn thật và khả năng góp đủ đúng hạn. Một số ngành nghề có yêu cầu riêng về vốn.'],
      ['Cần chuẩn bị giấy tờ gì?', 'Giấy tờ định danh của người góp vốn, địa chỉ trụ sở và thông tin ngành nghề. Danh sách đầy đủ được gửi sau buổi trao đổi đầu tiên.'],
      FEE,
      PRIVACY,
    ],
    related: ['ke-toan-tron-goi', 'ke-toan-thue', 'tu-van-tai-chinh'],
    ...CITY,
  },
  {
    slug: 'tu-van-tai-chinh',
    intro: 'Chúng tôi đọc số liệu cùng bạn, tìm chỗ tiền đang kẹt và lập kế hoạch vài tháng tới đủ cụ thể để làm theo.',
    overview: 'Dịch vụ dành cho chủ doanh nghiệp cần quyết định dựa trên con số: giá bán, tuyển người, mở thêm điểm hay vay vốn. Chúng tôi bắt đầu từ sổ sách hiện có, sau đó lập mô hình đơn giản mà bạn tự cập nhật được.',
    problems: [
      ['Có lãi trên sổ nhưng thiếu tiền', 'Tách lợi nhuận khỏi dòng tiền, chỉ ra tiền đang nằm ở công nợ hay hàng tồn.'],
      ['Không rõ sản phẩm nào thật sự có lãi', 'Phân bổ chi phí và tính biên lợi nhuận theo nhóm sản phẩm hoặc khách hàng.'],
      ['Chi phí tăng dần mà không ai để ý', 'Đặt ngân sách theo nhóm và so sánh thực tế mỗi tháng.'],
      ['Cần vay vốn nhưng chưa có kế hoạch', 'Lập dự báo dòng tiền và phương án trả nợ dựa trên giả định rõ ràng.'],
    ],
    workTitle: 'Nội dung tư vấn',
    work: [
      { title: 'Dòng tiền', items: ['Dự báo thu chi theo tuần hoặc tháng', 'Theo dõi công nợ quá hạn', 'Mức tiền dự phòng cần giữ'] },
      { title: 'Lợi nhuận', items: ['Biên lợi nhuận theo nhóm', 'Điểm hòa vốn', 'Ngân sách và so sánh thực tế'] },
      { title: 'Kế hoạch vốn', items: ['Nhu cầu vốn theo kịch bản', 'So sánh các nguồn vốn', 'Tài liệu làm việc với bên cho vay'] },
    ],
    steps: [
      ['Nghe mục tiêu', 'Xác định quyết định bạn cần đưa ra và thời điểm.'],
      ['Kiểm tra số liệu', 'Đánh giá sổ sách có đủ tin cậy để phân tích hay chưa.'],
      ['Phân tích', 'Tìm nguyên nhân chính và trình bày bằng vài con số trọng tâm.'],
      ['Lập phương án', 'So sánh kịch bản, nêu giả định và rủi ro.'],
      ['Theo dõi', 'Gặp định kỳ để so kết quả với kế hoạch và điều chỉnh.'],
    ],
    benefits: [
      ['Quyết định có căn cứ', 'Mỗi phương án đi kèm con số và giả định.'],
      ['Nhìn trước điểm thiếu tiền', 'Có thời gian đàm phán thay vì xử lý gấp.'],
      ['Biết nên cắt chi phí ở đâu', 'Giữ phần tạo ra doanh thu, giảm phần không hiệu quả.'],
      ['Công cụ dùng tiếp được', 'Bảng theo dõi được bàn giao kèm hướng dẫn.'],
    ],
    faqs: [
      ['Doanh nghiệp nhỏ có cần tư vấn tài chính không?', 'Có ích khi bạn chuẩn bị quyết định lớn hoặc thường xuyên thiếu tiền dù bán được hàng. Phạm vi có thể chỉ gồm một vấn đề cụ thể.'],
      ['Sổ sách chưa chuẩn thì có tư vấn được không?', 'Có, nhưng cần chỉnh phần ảnh hưởng đến kết luận trước. Chúng tôi nói rõ mức tin cậy của số liệu trong báo cáo.'],
      ['Có bảo đảm vay được vốn không?', 'Không. Quyết định thuộc về bên cho vay. Chúng tôi giúp số liệu và kế hoạch rõ ràng, đúng thực tế.'],
      FEE,
      PRIVACY,
    ],
    related: ['bao-cao-tai-chinh', 'ke-toan-tron-goi', 'ra-soat-so-sach'],
    ...CITY,
  },
  {
    slug: 'ra-soat-so-sach',
    intro: 'Chúng tôi kiểm tra độc lập sổ sách và tờ khai của các kỳ đã qua, xếp thứ tự rủi ro và cùng bạn xử lý từng phần.',
    overview: 'Dịch vụ dành cho doanh nghiệp vừa đổi kế toán, chuẩn bị làm việc với cơ quan thuế hoặc không chắc số liệu cũ có đúng không. Bạn nhận một báo cáo dễ đọc: sai ở đâu, ảnh hưởng thế nào, nên sửa gì trước.',
    problems: [
      ['Người cũ nghỉ mà không bàn giao', 'Dựng lại hồ sơ từ hóa đơn, sao kê và dữ liệu trên hệ thống thuế.'],
      ['Công nợ, hàng tồn âm hoặc treo lâu', 'Truy về giao dịch gốc và đề xuất cách điều chỉnh có căn cứ.'],
      ['Tờ khai và sổ kế toán không khớp', 'Đối chiếu theo từng kỳ, tính ảnh hưởng đến số thuế.'],
      ['Không biết nên sửa từ đâu', 'Xếp lỗi theo mức ảnh hưởng và thời hạn xử lý.'],
    ],
    workTitle: 'Phạm vi rà soát',
    work: [
      { title: 'Chứng từ', items: ['Hóa đơn đầu vào, đầu ra', 'Hợp đồng, biên bản, phiếu thu chi', 'Bảng lương và bảo hiểm'] },
      { title: 'Sổ kế toán', items: ['Tiền, công nợ, tồn kho', 'Tài sản, chi phí trả trước', 'Doanh thu và giá vốn'] },
      { title: 'Hồ sơ thuế', items: ['Tờ khai các kỳ', 'Quyết toán đã nộp', 'Thông báo của cơ quan thuế'] },
    ],
    steps: [
      ['Chốt phạm vi', 'Thống nhất số năm, khoản mục và mục đích rà soát.'],
      ['Thu thập hồ sơ', 'Nhận dữ liệu qua biên bản và liệt kê phần còn thiếu.'],
      ['Kiểm tra', 'Đối chiếu ba nguồn: chứng từ, sổ kế toán và tờ khai.'],
      ['Báo cáo kết quả', 'Trình bày lỗi, mức ảnh hưởng và phương án xử lý.'],
      ['Khắc phục', 'Điều chỉnh sổ, bổ sung chứng từ hoặc khai bổ sung nếu bạn yêu cầu.'],
    ],
    benefits: [
      ['Biết đúng tình trạng', 'Một báo cáo rõ ràng thay cho cảm giác không yên tâm.'],
      ['Xử lý đúng thứ tự', 'Phần rủi ro lớn được giải quyết trước.'],
      ['Người mới tiếp quản dễ hơn', 'Số dư đầu kỳ đã được kiểm tra và ghi chú.'],
      ['Chủ động trước kỳ kiểm tra', 'Hồ sơ và phần giải trình được chuẩn bị sẵn.'],
    ],
    faqs: [
      ['Rà soát khác kiểm toán ở điểm nào?', 'Rà soát giúp doanh nghiệp tìm và sửa sai sót nội bộ, không đưa ra ý kiến kiểm toán độc lập cho bên thứ ba.'],
      ['Nên rà soát bao nhiêu năm?', 'Thường bắt đầu từ các năm chưa được kiểm tra thuế hoặc từ lúc đổi kế toán. Chúng tôi đề xuất phạm vi sau khi xem hồ sơ ban đầu.'],
      ['Phát hiện sai sót thì có bắt buộc sửa ngay không?', 'Chúng tôi nêu nghĩa vụ và hệ quả của từng lỗi để bạn quyết định. Một số trường hợp nên khai bổ sung sớm.'],
      FEE,
      PRIVACY,
    ],
    related: ['quyet-toan-thue', 'ke-toan-tron-goi', 'bao-cao-tai-chinh'],
    ...MEETING,
  },
  {
    slug: 'tu-van-phap-ly-thue',
    intro: 'Chúng tôi tìm quy định áp dụng cho tình huống của bạn, giải thích bằng lời dễ hiểu và soạn văn bản khi cần làm việc với cơ quan thuế.',
    overview: 'Dịch vụ dành cho doanh nghiệp gặp tình huống chưa rõ cách áp dụng quy định, nhận thông báo cần trả lời, hoặc muốn kiểm tra ảnh hưởng thuế trước khi ký hợp đồng. Ý kiến tư vấn được viết thành văn bản, có dẫn căn cứ.',
    problems: [
      ['Nhận thông báo mà không hiểu phải làm gì', 'Giải thích nội dung, thời hạn trả lời và các lựa chọn.'],
      ['Mỗi người hiểu quy định một kiểu', 'Dẫn điều khoản đang có hiệu lực và nêu rõ điểm còn khác nhau.'],
      ['Ký hợp đồng rồi mới thấy phát sinh thuế', 'Xem trước điều khoản có ảnh hưởng đến thuế và đề xuất cách viết rõ hơn.'],
      ['Không đồng ý với kết luận kiểm tra', 'Đánh giá căn cứ, soạn giải trình và nêu thủ tục khiếu nại theo quy định.'],
    ],
    workTitle: 'Nội dung hỗ trợ',
    work: [
      { title: 'Hỏi đáp', items: ['Xác định quy định áp dụng', 'Trả lời bằng văn bản', 'Cập nhật khi quy định thay đổi'] },
      { title: 'Giao dịch', items: ['Ảnh hưởng thuế của hợp đồng', 'Giao dịch với bên nước ngoài', 'Thay đổi cơ cấu doanh nghiệp'] },
      { title: 'Làm việc với cơ quan thuế', items: ['Soạn công văn hỏi hoặc trả lời', 'Chuẩn bị hồ sơ giải trình', 'Theo dõi thời hạn phản hồi'] },
    ],
    steps: [
      ['Nghe tình huống', 'Thu thập tài liệu và làm rõ câu hỏi cần trả lời.'],
      ['Tra cứu căn cứ', 'Tìm văn bản đang có hiệu lực và hướng dẫn liên quan.'],
      ['Phân tích phương án', 'Nêu từng lựa chọn, rủi ro và chi phí thuế.'],
      ['Gửi ý kiến tư vấn', 'Văn bản ngắn gọn, có kết luận và căn cứ.'],
      ['Hỗ trợ thực hiện', 'Soạn công văn, hoàn thiện hồ sơ và theo dõi kết quả.'],
    ],
    benefits: [
      ['Có căn cứ để quyết định', 'Kết luận đi kèm điều khoản cụ thể.'],
      ['Trả lời đúng hạn', 'Thời hạn của từng thông báo đều được theo dõi.'],
      ['Phát hiện rủi ro trước khi ký', 'Vấn đề thuế được xem xét cùng lúc với thương mại.'],
      ['Dễ trao đổi nội bộ', 'Văn bản viết để người không chuyên cũng hiểu.'],
    ],
    faqs: [
      ['Có tư vấn một câu hỏi riêng lẻ không?', 'Có. Bạn mô tả tình huống, chúng tôi báo phạm vi và phí trước khi bắt đầu.'],
      ['Ý kiến tư vấn có thay cho trả lời của cơ quan thuế không?', 'Không. Với vấn đề còn nhiều cách hiểu, chúng tôi đề xuất gửi văn bản hỏi cơ quan có thẩm quyền.'],
      ['Công ty có đại diện doanh nghiệp tại tòa án không?', 'Việc tranh tụng cần luật sư hoặc tổ chức hành nghề luật phụ trách. Chúng tôi hỗ trợ phần số liệu, sổ sách và hồ sơ thuế liên quan.'],
      FEE,
      PRIVACY,
    ],
    related: ['quyet-toan-thue', 'ke-toan-thue', 'ra-soat-so-sach'],
    ...OFFICES,
  },
];

export type Service = ServiceSummary & ServiceDetail;

/** Đủ nội dung một dịch vụ. Chỉ dùng ở Server Component để phần chữ dài không vào gói JavaScript. */
export function serviceBySlug(slug: string): Service | undefined {
  const summary = serviceList.find((s) => s.slug === slug);
  const detail = details.find((s) => s.slug === slug);
  return summary && detail && { ...summary, ...detail };
}

/** Mọi câu hỏi thường gặp, chữ đã dịch: nhóm chung trước, rồi tới phần riêng của từng dịch vụ. */
export function faqGroups(t: Translate) {
  const shared = [FEE, PRIVACY];
  const translate = (list: Pair[]) => list.map(([question, answer]): Pair => [t(question), t(answer)]);
  return [
    { id: 'chung', title: t('Câu hỏi chung'), faqs: translate(shared), serviceSlug: undefined },
    ...serviceList.map(({ slug, name }) => ({
      id: slug,
      title: t(name),
      faqs: translate(
        serviceBySlug(slug)!.faqs.filter(([question]) => !shared.some(([common]) => common === question)),
      ),
      serviceSlug: slug,
    })),
  ];
}

export function localizeService(service: Service, t: Translate): Service {
  const pairs = (list: Pair[]) => list.map(([title, text]): Pair => [t(title), t(text)]);
  return {
    ...service,
    name: t(service.name),
    short: t(service.short),
    fit: t(service.fit),
    intro: t(service.intro),
    overview: t(service.overview),
    problems: pairs(service.problems),
    workTitle: t(service.workTitle),
    work: service.work.map(({ title, items }) => ({ title: t(title), items: items.map((item) => t(item)) })),
    steps: pairs(service.steps),
    benefits: pairs(service.benefits),
    faqs: pairs(service.faqs),
    imageAlt: t(service.imageAlt),
  };
}
