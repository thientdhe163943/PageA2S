/**
 * Tạo các bài viết mẫu ở dạng BẢN NHÁP để biên tập tiếp trong trang quản trị. Không bài nào tự hiện ra website.
 * Chạy lại nhiều lần không ghi đè bài đã có cùng đường dẫn.
 */
import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import {
  parseRichContent,
  type RichMark,
  type RichNode,
} from '../src/domain/value-objects/rich-content.vo.js';
import { slugify } from '../src/domain/value-objects/slug.vo.js';
import { type Prisma, PrismaClient } from '../src/infrastructure/persistence/prisma/generated/client.js';

// ----- Vài hàm ngắn để viết tài liệu của trình soạn thảo -----
const text = (value: string, ...marks: RichMark[]): RichNode => ({
  type: 'text',
  text: value,
  ...(marks.length && { marks }),
});
const link = (value: string, href: string) => text(value, { type: 'link', attrs: { href } });
const p = (...content: (string | RichNode)[]): RichNode => ({
  type: 'paragraph',
  content: content.map((item) => (typeof item === 'string' ? text(item) : item)),
});
const h2 = (value: string): RichNode => ({
  type: 'heading',
  attrs: { level: 2 },
  content: [text(value)],
});
const list = (...items: RichNode[]): RichNode => ({
  type: 'bulletList',
  content: items.map((item) => ({ type: 'listItem', content: [item] })),
});
const table = ([head, ...rows]: string[][]): RichNode => {
  const row = (type: string, cells: string[]) => ({
    type: 'tableRow',
    content: cells.map((cell) => ({ type, content: [p(cell)] })),
  });
  return {
    type: 'table',
    content: [row('tableHeader', head), ...rows.map((r) => row('tableCell', r))],
  };
};

const TAX_DEADLINES = parseRichContent({
  type: 'doc',
  content: [
    p(
      'Trễ hạn thường không phải vì thiếu số liệu mà vì chứng từ về muộn. Bài này tóm tắt ba mốc nộp hồ sơ doanh nghiệp gặp nhiều nhất và cách chuẩn bị để không phải chạy vào ngày cuối.',
    ),
    h2('Ba mốc cần nhớ'),
    p(
      'Hạn nộp phụ thuộc vào kỳ khai của doanh nghiệp. Nếu chưa rõ mình khai theo tháng hay theo quý, hãy xem lại thông báo của cơ quan thuế hoặc hỏi người phụ trách kế toán.',
    ),
    table([
      ['Hồ sơ', 'Hạn nộp chậm nhất', 'Kỳ sắp tới'],
      ['Khai theo tháng', 'Ngày 20 của tháng sau', 'Tháng 12/2026: ngày 20/1/2027'],
      ['Khai theo quý', 'Ngày cuối của tháng đầu quý sau', 'Quý IV/2026: ngày 31/1/2027'],
      ['Quyết toán năm', 'Ngày cuối của tháng thứ ba kể từ khi kết thúc năm', 'Năm 2026: ngày 31/3/2027'],
    ]),
    {
      type: 'callout',
      content: [
        p(
          text('Lưu ý.', { type: 'bold' }),
          ' Ngày 31/1/2027 rơi vào Chủ nhật. [Kế toán trưởng xác nhận quy định áp dụng khi hạn nộp trùng ngày nghỉ trước khi đăng bài.]',
        ),
      ],
    },
    h2('Chuẩn bị trước mỗi kỳ'),
    p('Một lịch làm việc đơn giản giúp giảm phần lớn việc phải làm gấp:'),
    list(
      p('Chốt ngày gửi hóa đơn, chứng từ cố định trong tháng.'),
      p('Đối chiếu hóa đơn đầu vào, đầu ra với sao kê ngân hàng.'),
      p('Người có thẩm quyền xem số liệu trước hạn nộp vài ngày.'),
      p('Lưu thông báo tiếp nhận hồ sơ sau khi nộp.'),
    ),
    h2('Khi tờ khai có sai sót'),
    p(
      'Phát hiện sớm luôn dễ xử lý hơn. Hãy ghi lại kỳ khai, chỉ tiêu bị sai và chứng từ liên quan, sau đó trao đổi với người phụ trách thuế về việc nộp hồ sơ khai bổ sung. [Kế toán trưởng bổ sung điều kiện và thời hạn theo văn bản hiện hành.]',
    ),
    h2('Nguồn tham khảo'),
    list(
      p(
        link(
          'VOV: các mốc thời hạn nộp hồ sơ khai thuế từ 1/7/2026',
          'https://vov.vn/kinh-te/10-moc-thoi-han-nop-ho-so-khai-thue-nguoi-nop-thue-can-luu-y-tu-172026-post1315704.vov',
        ),
      ),
      p(
        link(
          'Thư viện Pháp luật: Luật Quản lý thuế số 108/2025/QH15',
          'https://thuvienphapluat.vn/van-ban/Thue-Phi-Le-Phi/Luat-Quan-ly-thue-2025-so-108-2025-QH15-675268.aspx?dll=true',
        ),
      ),
    ),
  ],
}) as unknown as Prisma.InputJsonObject;

type Draft = Pick<Prisma.ArticleCreateManyInput, 'category' | 'title' | 'summary' | 'coverImage' | 'content'>;

// Chỉ bài đầu có nội dung. Các bài còn lại là đề cương: hệ thống không cho đăng khi nội dung còn trống.
const DRAFTS: Draft[] = [
  {
    category: 'TAX_NEWS',
    title: 'Thời hạn nộp hồ sơ khai thuế theo Nghị định 252/2026/NĐ-CP',
    summary: 'Ba mốc doanh nghiệp gặp nhiều nhất và việc cần chuẩn bị trước mỗi kỳ khai.',
    coverImage: 'sign',
    content: TAX_DEADLINES,
  },
  {
    category: 'BUSINESS_POLICY',
    title: 'Luật Quản lý thuế 2025: những việc doanh nghiệp cần rà soát',
    summary: 'Danh sách kiểm tra ngắn cho chủ doanh nghiệp và kế toán trưởng.',
    coverImage: 'towers',
  },
  {
    category: 'ACCOUNTING_KNOWLEDGE',
    title: 'Chuẩn bị gì trước kỳ quyết toán thuế năm 2026',
    summary: 'Chứng từ, đối chiếu và các khoản nên xem lại từ bây giờ.',
    coverImage: 'room',
  },
  {
    category: 'EXPERT_ANALYSIS',
    title: 'Vì sao doanh nghiệp có lãi vẫn thiếu tiền mặt',
    summary: 'Lợi nhuận trên sổ và tiền trong tài khoản khác nhau ở đâu.',
  },
  {
    category: 'ACCOUNTING_KNOWLEDGE',
    title: 'Tính giá thành cho xưởng sản xuất nhỏ',
    summary: 'Bắt đầu từ ba nhóm chi phí và một bảng định mức.',
    coverImage: 'pottery',
  },
  {
    category: 'TAX_NEWS',
    title: 'Hóa đơn từ máy tính tiền: quán ăn, quán cà phê cần lưu ý gì',
    summary: 'Những tình huống dễ sai trong ca bán hàng.',
    coverImage: 'latte',
  },
  {
    category: 'FINANCIAL_REPORTS',
    title: 'Đọc bảng cân đối kế toán trong mười phút',
    summary: 'Bốn dòng nên nhìn trước khi hỏi kế toán.',
  },
  {
    category: 'FINANCIAL_REPORTS',
    title: 'Ngân hàng thường xem gì trong báo cáo tài chính',
    summary: 'Cách trình bày số liệu khi chuẩn bị hồ sơ vay.',
    coverImage: 'city',
  },
  {
    category: 'BUSINESS_POLICY',
    title: 'Đổi địa chỉ, đổi ngành nghề: việc cần làm với cơ quan thuế',
    summary: 'Những thay đổi đăng ký kinh doanh hay bị bỏ sót.',
  },
  {
    category: 'EXPERT_ANALYSIS',
    title: 'Chi phí nào dễ bị loại khi quyết toán thuế',
    summary: 'Dấu hiệu nhận biết và chứng từ nên bổ sung sớm.',
  },
];

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }),
});
try {
  const { count } = await prisma.article.createMany({
    data: DRAFTS.map((draft) => ({ ...draft, slug: slugify(draft.title) })),
    skipDuplicates: true,
  });
  console.log(`Đã tạo ${count} bản nháp, bỏ qua ${DRAFTS.length - count} bài đã có.`);
} finally {
  await prisma.$disconnect();
}
