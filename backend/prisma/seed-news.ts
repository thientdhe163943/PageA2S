/**
 * Đăng năm bài tin tức đầu tiên của website, đủ ba ngôn ngữ. Chạy lại nhiều lần không ghi đè bài đã có cùng đường dẫn.
 * Thông tin pháp lý lấy từ các nguồn ghi ở cuối mỗi bài, cập nhật đến ngày 25/12/2026.
 */
import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { slugify } from '../src/domain/value-objects/slug.vo.js';
import { type Prisma, PrismaClient } from '../src/infrastructure/persistence/prisma/generated/client.js';
import { bold, callout, doc, h2, link, list, p, steps, table } from './article-content.js';

type Text = Pick<Prisma.ArticleCreateInput, 'title' | 'summary'> & { content: Prisma.InputJsonObject };
type News = Pick<Prisma.ArticleCreateInput, 'category' | 'coverImage' | 'isFeatured'> & {
  tags: string[];
  vi: Text;
  en: Text;
  ja: Text;
};

/** Tên nguồn giữ nguyên tiếng Việt ở cả ba bản vì trang nguồn là tiếng Việt. */
const sources = (...items: [string, string][]) => list(...items.map(([label, href]) => p(link(label, href))));

const VAT_SOURCES = sources(
  [
    'VOV: Chính sách giảm 2% thuế giá trị gia tăng sắp hết hạn',
    'https://vov.vn/kinh-te/chinh-sach-giam-2-thue-gia-tri-gia-tang-sap-het-han-post1359820.vov',
  ],
  [
    'CafeF: Các quy định về thuế hết hiệu lực từ 1/1/2027',
    'https://cafef.vn/toan-bo-ca-nhan-ho-kinh-doanh-doanh-nghiep-chu-y-nhieu-quy-dinh-ve-thue-se-chinh-thuc-het-hieu-luc-tu-1-1-2027-188261206235536026.chn',
  ],
  [
    'Tạp chí Kinh tế - Tài chính: Doanh nghiệp đón đầu chính sách thuế năm 2027',
    'https://thuehaiquan.tapchikinhtetaichinh.vn/doanh-nghiep-don-dau-chinh-sach-thue-nam-2027-175946.html',
  ],
);

const DEADLINE_SOURCES = sources(
  [
    'VOV: 10 mốc thời hạn nộp hồ sơ khai thuế từ 1/7/2026',
    'https://vov.vn/kinh-te/10-moc-thoi-han-nop-ho-so-khai-thue-nguoi-nop-thue-can-luu-y-tu-172026-post1315704.vov',
  ],
  ['NewCA: Lịch nộp tờ khai thuế 2026–2027', 'https://newca.vn/thoi-han-nop-bao-cao-thue/'],
  [
    'MISA AMIS: Thời hạn nộp báo cáo tài chính năm 2026',
    'https://amis.misa.vn/76287/thoi-han-nop-bao-cao-tai-chinh/',
  ],
);

const SMALL_BUSINESS_SOURCES = sources(
  [
    'Cổng thông tin điện tử Hà Tĩnh: Chính thức giảm 30% thuế thu nhập doanh nghiệp, hộ kinh doanh',
    'https://hatinh.gov.vn/vi/bai-viet/chinh-thuc-giam-30-thue-thu-nhap-doanh-nghiep-ho-kinh-doanh',
  ],
  [
    'Tạp chí Luật sư Việt Nam: Hướng dẫn kê khai giảm 30% số thuế TNDN năm 2026 và năm 2027',
    'https://lsvn.vn/huong-dan-ke-khai-giam-thue-30-so-thue-tndn-nam-2026-va-nam-2027-a181907.html',
  ],
  [
    'Báo Pháp luật Việt Nam: Doanh nghiệp doanh thu đến 10 tỷ đồng được chọn cách tính thuế từ năm 2027',
    'https://baophapluat.vn/luat-hoa-chinh-sach-mien-thue-tndn-3-nam-doanh-nghiep-doanh-thu-den-10-ty-dong-duoc-chon-cach-tinh-thue-tu-nam-2027.html',
  ],
);

const CIRCULAR_99_SOURCES = sources(
  [
    'KPMG Việt Nam: Điểm nổi bật trong Thông tư số 99/2025/TT-BTC',
    'https://kpmg.com/vn/vi/insights/2025/11/key-changes-in-vietnamese-accounting-system-for-enterprises.html',
  ],
  [
    'LuatVietnam: Điểm mới của Thông tư 99 về chế độ kế toán doanh nghiệp',
    'https://luatvietnam.vn/thue-phi-le-phi/diem-moi-cua-thong-tu-99-ve-che-do-ke-toan-doanh-nghiep-565-105064-article.html',
  ],
  [
    'LuatVietnam: Doanh nghiệp vừa và nhỏ có thể áp dụng chế độ kế toán doanh nghiệp từ 1/1/2026',
    'https://luatvietnam.vn/tin-van-ban-moi/tu-01-01-2026-co-the-ap-dung-che-do-ke-toan-doanh-nghiep-cho-doanh-nghiep-vua-va-nho-186-105084-article.html',
  ],
);

// Bài đầu là tin nổi bật. Thứ tự ở đây cũng là thứ tự hiện trên website.
const NEWS: News[] = [
  {
    category: 'TAX_NEWS',
    coverImage: 'receipt',
    isFeatured: true,
    tags: ['Thuế GTGT', 'Hóa đơn điện tử', 'Năm 2027'],
    vi: {
      title: 'Thuế GTGT trở lại 10% từ ngày 1/1/2027: việc cần làm trước khi sang năm',
      summary:
        'Chính sách giảm 2% thuế GTGT hết hiệu lực sau ngày 31/12/2026. Bảng giá, hợp đồng và phần mềm hóa đơn cần được rà lại trước hóa đơn đầu tiên của năm mới.',
      content: doc(
        p(
          'Từ giữa năm 2025, nhiều hàng hóa, dịch vụ đang chịu thuế giá trị gia tăng (GTGT) 10% được áp dụng mức 8% theo Nghị quyết 204/2025/QH15 và Nghị định 174/2025/NĐ-CP. Chính sách này chỉ kéo dài đến hết ngày 31/12/2026.',
        ),
        callout(
          bold('Cập nhật đến ngày 25/12/2026.'),
          ' Chúng tôi chưa thấy văn bản nào gia hạn việc giảm thuế sang năm 2027. Nếu có văn bản mới, doanh nghiệp áp dụng theo văn bản đó.',
        ),
        h2('Mức thuế nào áp dụng cho giao dịch nào'),
        table([
          ['Giao dịch', 'Thuế suất'],
          ['Giao hàng, hoàn thành dịch vụ và lập hóa đơn trong năm 2026, thuộc diện được giảm', '8%'],
          ['Giao hàng, hoàn thành dịch vụ từ ngày 1/1/2027', '10%'],
          ['Nhóm không thuộc diện được giảm', 'Giữ mức đang áp dụng'],
        ]),
        p(
          'Nhóm không được giảm trong giai đoạn vừa qua gồm viễn thông, tài chính, ngân hàng, chứng khoán, bảo hiểm, kinh doanh bất động sản, sản phẩm kim loại, sản phẩm khai khoáng (trừ than) và hàng hóa, dịch vụ chịu thuế tiêu thụ đặc biệt (trừ xăng).',
        ),
        h2('Năm việc nên làm trong tuần cuối năm'),
        steps(
          'Rà danh mục hàng hóa, dịch vụ đang để 8% trong phần mềm hóa đơn và phần mềm bán hàng.',
          'Chốt biên bản giao hàng, nghiệm thu của các đơn hoàn thành trong tháng 12 và lập hóa đơn đúng thời điểm.',
          'Xem lại hợp đồng kéo dài qua hai năm: giá ghi trong hợp đồng đã gồm thuế hay chưa, bên nào chịu phần chênh lệch.',
          'Cập nhật bảng giá, báo giá và báo trước cho khách hàng thường xuyên.',
          'Kiểm tra kỹ hóa đơn đầu tiên lập trong ngày 1/1/2027 trước khi gửi khách.',
        ),
        h2('Hộ kinh doanh tính thuế theo tỷ lệ'),
        p(
          'Hộ và cá nhân kinh doanh nộp thuế GTGT theo tỷ lệ phần trăm trên doanh thu đang được giảm 20% mức tỷ lệ với hàng hóa, dịch vụ thuộc diện giảm. Khi chính sách hết hạn, phần giảm này cũng không còn.',
        ),
        h2('Trường hợp dễ nhầm'),
        p(
          'Hàng trả lại, chiết khấu sau bán hoặc hóa đơn năm 2026 cần điều chỉnh trong năm 2027 đều liên quan đến mức thuế của giao dịch gốc. Hãy giữ đủ chứng từ của giao dịch ban đầu và ',
          link('hỏi người phụ trách thuế', '/lien-he'),
          ' trước khi lập hóa đơn mới.',
        ),
        h2('Nguồn tham khảo'),
        VAT_SOURCES,
      ),
    },
    en: {
      title: 'VAT returns to 10% on 1 January 2027: what to do before year end',
      summary:
        'The 2-point VAT cut expires after 31 December 2026. Review your price lists, contracts and e-invoicing software before you issue the first invoice of the new year.',
      content: doc(
        p(
          'Since mid-2025, many goods and services normally taxed at 10% value-added tax (VAT) have been charged 8% under Resolution 204/2025/QH15 and Decree 174/2025/ND-CP. The policy runs only until the end of 31 December 2026.',
        ),
        callout(
          bold('As of 25 December 2026.'),
          ' We have not seen any document extending the cut into 2027. If a new one is issued, businesses should follow it.',
        ),
        h2('Which rate applies to which transaction'),
        table([
          ['Transaction', 'VAT rate'],
          ['Eligible goods delivered or services completed, and invoiced, in 2026', '8%'],
          ['Goods delivered or services completed from 1 January 2027', '10%'],
          ['Groups that were not eligible for the cut', 'Current rate, unchanged'],
        ]),
        p(
          'The excluded groups are telecommunications, finance, banking, securities, insurance, real estate business, metal products, mining products (except coal), and goods and services subject to special consumption tax (except petrol).',
        ),
        h2('Five things to do in the last week of the year'),
        steps(
          'Review the items currently set at 8% in your invoicing and point-of-sale software.',
          'Finalise delivery and acceptance records for orders completed in December, and issue those invoices on time.',
          'Recheck contracts that span both years: does the stated price include VAT, and who bears the difference?',
          'Update price lists and quotations, and tell regular customers in advance.',
          'Check the first invoice issued on 1 January 2027 carefully before sending it.',
        ),
        h2('Household businesses taxed on revenue'),
        p(
          'Household and individual businesses that pay VAT as a percentage of revenue currently get a 20% reduction in that percentage for eligible goods and services. This reduction ends with the policy.',
        ),
        h2('Cases that are easy to get wrong'),
        p(
          'Returned goods, post-sale discounts and 2026 invoices adjusted in 2027 all relate to the rate of the original transaction. Keep the full original records and ',
          link('ask your tax adviser', '/lien-he'),
          ' before issuing a new invoice.',
        ),
        h2('Sources (in Vietnamese)'),
        VAT_SOURCES,
      ),
    },
    ja: {
      title: '2027年1月1日から付加価値税が10%に戻ります:年内に確認しておきたいこと',
      summary:
        '付加価値税を2ポイント引き下げる措置は2026年12月31日で終了します。新年最初のインボイスを発行する前に、価格表、契約書、電子インボイスの設定を見直しましょう。',
      content: doc(
        p(
          '2025年半ばから、税率10%の多くの商品・サービスには、国会決議204/2025/QH15と政令174/2025/ND-CPに基づき8%の付加価値税(VAT)が適用されてきました。この措置の期限は2026年12月31日です。',
        ),
        callout(
          bold('2026年12月25日時点。'),
          '2027年への延長を定めた文書は確認できていません。新しい文書が公布された場合は、その内容に従ってください。',
        ),
        h2('取引ごとの適用税率'),
        table([
          ['取引', '税率'],
          ['2026年中に引渡しまたは役務提供が完了し、同年中にインボイスを発行した対象取引', '8%'],
          ['2027年1月1日以降に引渡しまたは役務提供が完了する取引', '10%'],
          ['もともと引下げの対象外だった品目', '現行の税率のまま'],
        ]),
        p(
          '引下げの対象外だったのは、通信、金融、銀行、証券、保険、不動産業、金属製品、鉱産品(石炭を除く)、特別消費税の課税対象となる商品・サービス(ガソリンを除く)です。',
        ),
        h2('年内最終週にしておきたい五つのこと'),
        steps(
          'インボイスソフトと販売管理ソフトで、税率8%に設定している品目を確認する。',
          '12月中に完了した取引の納品書・検収書をそろえ、適切な時期にインボイスを発行する。',
          '年をまたぐ契約を見直す。契約価格は税込みか税抜きか、差額をどちらが負担するかを確認する。',
          '価格表と見積書を更新し、継続取引のあるお客様に事前に知らせる。',
          '2027年1月1日に発行する最初のインボイスは、送付前に内容を丁寧に確認する。',
        ),
        h2('売上高に対する割合で納税する個人事業者'),
        p(
          '売上高に一定の割合を掛けて付加価値税を納める個人事業者は、対象の商品・サービスについてその割合が20%軽減されています。この軽減も措置の終了とともになくなります。',
        ),
        h2('間違えやすいケース'),
        p(
          '返品、販売後の値引き、2026年のインボイスを2027年に修正する場合は、いずれも元の取引の税率が関係します。元の取引の証憑をすべて保管し、新しいインボイスを発行する前に',
          link('税務担当者にご相談ください', '/lien-he'),
          '。',
        ),
        h2('参考資料(ベトナム語)'),
        VAT_SOURCES,
      ),
    },
  },
  {
    category: 'ACCOUNTING_KNOWLEDGE',
    coverImage: 'calculator',
    tags: ['Lịch thuế', 'Quyết toán thuế', 'Báo cáo tài chính'],
    vi: {
      title: 'Lịch nộp hồ sơ thuế đầu năm 2027: năm mốc cần ghi vào lịch',
      summary:
        'Từ tờ khai tháng 12/2026 đến quyết toán năm, kèm cách tính khi hạn nộp rơi vào ngày nghỉ và việc nên làm trước mỗi mốc.',
      content: doc(
        p(
          'Bốn tháng đầu năm là lúc nhiều hạn nộp dồn vào nhau: tờ khai kỳ cuối của năm cũ, tạm nộp thuế quý IV, báo cáo tài chính và quyết toán năm. Các mốc dưới đây tính theo Nghị định 252/2026/NĐ-CP, áp dụng cho doanh nghiệp có năm tài chính trùng năm dương lịch.',
        ),
        h2('Các mốc từ tháng 1 đến tháng 5'),
        table([
          ['Hạn nộp', 'Việc cần làm', 'Ai cần làm'],
          ['20/1/2027', 'Tờ khai thuế tháng 12/2026', 'Doanh nghiệp khai theo tháng'],
          [
            '1/2/2027',
            'Tờ khai thuế quý IV/2026 và tạm nộp thuế thu nhập doanh nghiệp quý IV',
            'Doanh nghiệp khai theo quý; doanh nghiệp có thuế tạm nộp',
          ],
          [
            '31/3/2027',
            'Quyết toán thuế thu nhập doanh nghiệp năm 2026, kèm báo cáo tài chính',
            'Doanh nghiệp',
          ],
          ['31/3/2027', 'Quyết toán thuế thu nhập cá nhân năm 2026', 'Tổ chức trả thu nhập'],
          [
            'Ngày làm việc đầu tiên sau kỳ nghỉ lễ 30/4 và 1/5/2027',
            'Quyết toán thuế thu nhập cá nhân năm 2026',
            'Cá nhân tự quyết toán',
          ],
        ]),
        h2('Vì sao hạn quý IV là ngày 1/2'),
        p(
          'Hạn nộp tờ khai quý là ngày cuối cùng của tháng đầu quý sau, tức ngày 31/1/2027. Ngày này là Chủ nhật nên hạn chuyển sang ngày làm việc tiếp theo, thứ Hai ngày 1/2. Dù vậy, đừng chờ đến ngày cuối vì hệ thống nộp hồ sơ điện tử thường chậm hơn khi nhiều người cùng nộp.',
        ),
        h2('Kiểm tra số thuế đã tạm nộp'),
        p(
          'Tổng số thuế thu nhập doanh nghiệp tạm nộp của bốn quý không được thấp hơn 80% số thuế phải nộp theo quyết toán năm. Phần thiếu có thể bị tính tiền chậm nộp. Vì vậy nên ước tính kết quả cả năm trước hạn tạm nộp quý IV, thay vì đợi đến tháng 3.',
        ),
        h2('Chuẩn bị theo từng tháng'),
        list(
          p(
            bold('Tháng 1: '),
            'đối chiếu hóa đơn đầu vào, đầu ra của cả năm; xác nhận công nợ; chốt tồn kho và quỹ tiền mặt.',
          ),
          p(
            bold('Tháng 2: '),
            'rà các khoản chi thiếu chứng từ, hợp đồng lao động, bảng lương và đăng ký người phụ thuộc.',
          ),
          p(
            bold('Tháng 3: '),
            'lập báo cáo tài chính, người có thẩm quyền xem số liệu ít nhất một tuần trước ngày 31/3.',
          ),
        ),
        callout(
          bold('Lưu ý.'),
          ' Doanh nghiệp có năm tài chính khác năm dương lịch tính hạn quyết toán từ ngày kết thúc năm tài chính của mình. Lịch nghỉ lễ chính thức cũng có thể làm thay đổi ngày nộp cuối cùng.',
        ),
        h2('Nguồn tham khảo'),
        DEADLINE_SOURCES,
      ),
    },
    en: {
      title: 'Early 2027 tax filing calendar: five dates to note',
      summary:
        'From the December 2026 return to annual finalisation, including what happens when a deadline falls on a day off and what to prepare for each date.',
      content: doc(
        p(
          'Many deadlines fall in the first four months of the year: the last returns of the old year, the fourth-quarter tax payment, the financial statements and annual finalisation. The dates below follow Decree 252/2026/ND-CP and apply to companies whose financial year is the calendar year.',
        ),
        h2('Key dates from January to May'),
        table([
          ['Deadline', 'What is due', 'Who it applies to'],
          ['20 January 2027', 'Tax returns for December 2026', 'Companies filing monthly'],
          [
            '1 February 2027',
            'Tax returns for Q4 2026 and the Q4 provisional corporate income tax payment',
            'Companies filing quarterly; companies with provisional tax to pay',
          ],
          [
            '31 March 2027',
            '2026 corporate income tax finalisation, with financial statements',
            'All companies',
          ],
          ['31 March 2027', '2026 personal income tax finalisation', 'Organisations paying income'],
          [
            'First working day after the 30 April and 1 May 2027 holidays',
            '2026 personal income tax finalisation',
            'Individuals who finalise their own tax',
          ],
        ]),
        h2('Why the Q4 deadline is 1 February'),
        p(
          'Quarterly returns are due on the last day of the first month of the following quarter, which is 31 January 2027. That day is a Sunday, so the deadline moves to the next working day, Monday 1 February. Even so, avoid the last day: the e-filing system is often slower when many people file at once.',
        ),
        h2('Check the tax you have already paid'),
        p(
          'Provisional corporate income tax for the four quarters must total at least 80% of the tax due under the annual finalisation. Late-payment interest may be charged on any shortfall. Estimate the full-year result before the Q4 payment date instead of waiting until March.',
        ),
        h2('Preparing month by month'),
        list(
          p(
            bold('January: '),
            'reconcile purchase and sales invoices for the year, confirm receivables and payables, and close inventory and cash counts.',
          ),
          p(
            bold('February: '),
            'review expenses with missing documents, labour contracts, payroll and dependant registrations.',
          ),
          p(
            bold('March: '),
            'prepare the financial statements, and have the authorised person review the figures at least a week before 31 March.',
          ),
        ),
        callout(
          bold('Note.'),
          ' If your financial year is not the calendar year, count the finalisation deadline from your own year end. The official public holiday schedule may also shift the final date.',
        ),
        h2('Sources (in Vietnamese)'),
        DEADLINE_SOURCES,
      ),
    },
    ja: {
      title: '2027年前半の税務申告カレンダー:押さえておきたい五つの期限',
      summary:
        '2026年12月分の申告から年次確定申告まで。期限が休日に当たる場合の扱いと、それぞれの期限までに準備することをまとめました。',
      content: doc(
        p(
          '年初の四か月は、前年最後の申告、第4四半期の法人所得税の予定納付、財務諸表、年次確定申告と、期限が集中します。以下の日付は政令252/2026/ND-CPに基づくもので、会計年度が暦年と同じ企業を対象としています。',
        ),
        h2('1月から5月までの期限'),
        table([
          ['期限', '内容', '対象'],
          ['2027年1月20日', '2026年12月分の税務申告', '月次申告の企業'],
          [
            '2027年2月1日',
            '2026年第4四半期の税務申告、および同四半期の法人所得税の予定納付',
            '四半期申告の企業、予定納付税額のある企業',
          ],
          ['2027年3月31日', '2026年度の法人所得税の確定申告(財務諸表を添付)', '企業'],
          ['2027年3月31日', '2026年分の個人所得税の確定申告', '所得を支払う組織'],
          [
            '2027年4月30日・5月1日の祝日明けの最初の営業日',
            '2026年分の個人所得税の確定申告',
            '自分で確定申告をする個人',
          ],
        ]),
        h2('第4四半期の期限が2月1日になる理由'),
        p(
          '四半期申告の期限は、翌四半期の最初の月の末日、つまり2027年1月31日です。この日は日曜日のため、期限は翌営業日の2月1日(月)になります。ただし、申告が集中すると電子申告システムが遅くなることが多いため、最終日を待たずに提出することをお勧めします。',
        ),
        h2('予定納付額を確認する'),
        p(
          '四つの四半期の法人所得税の予定納付額の合計は、年次確定申告による税額の80%を下回ってはなりません。不足分には延滞金が課される場合があります。3月まで待たず、第4四半期の納付期限の前に通年の業績を見積もっておきましょう。',
        ),
        h2('月ごとの準備'),
        list(
          p(
            bold('1月:'),
            '年間の仕入・売上インボイスを照合し、債権債務を確認し、在庫と現金の残高を確定する。',
          ),
          p(bold('2月:'), '証憑が不足している支出、労働契約書、給与台帳、扶養親族の登録を点検する。'),
          p(bold('3月:'), '財務諸表を作成し、遅くとも3月31日の一週間前までに責任者が数字を確認する。'),
        ),
        callout(
          bold('ご注意。'),
          '会計年度が暦年と異なる企業は、自社の年度末から確定申告の期限を数えます。また、公式の祝日日程により最終期限が変わることがあります。',
        ),
        h2('参考資料(ベトナム語)'),
        DEADLINE_SOURCES,
      ),
    },
  },
  {
    category: 'BUSINESS_POLICY',
    coverImage: 'spreadsheet',
    tags: ['Thuế TNDN', 'Doanh nghiệp nhỏ', 'Ưu đãi thuế'],
    vi: {
      title: 'Doanh thu không quá 10 tỷ đồng: hai thay đổi về thuế thu nhập doanh nghiệp',
      summary:
        'Giảm 30% số thuế phải nộp của năm 2026 và 2027, và quyền chọn cách tính thuế từ kỳ tính thuế năm 2027. Điều kiện và cách chuẩn bị số liệu để so sánh.',
      content: doc(
        p(
          'Doanh nghiệp có doanh thu năm không quá 10 tỷ đồng có hai thay đổi cần biết trước kỳ quyết toán sắp tới. Hai chính sách này độc lập với nhau và bắt đầu ở hai thời điểm khác nhau.',
        ),
        table([
          ['Điểm so sánh', 'Giảm 30% thuế', 'Chọn cách tính thuế'],
          ['Áp dụng cho', 'Năm 2026 và năm 2027', 'Từ kỳ tính thuế năm 2027'],
          ['Văn bản', 'Nghị quyết 43/2026/QH16, Nghị định 398/2026/NĐ-CP', 'Luật số 33/2026/QH16'],
          [
            'Nội dung',
            'Giảm 30% số thuế thu nhập doanh nghiệp phải nộp',
            'Tính theo thu nhập tính thuế hoặc theo tỷ lệ phần trăm trên doanh thu',
          ],
        ]),
        h2('Giảm 30%: tính trên số thuế, không phải doanh thu'),
        p(
          'Ví dụ minh họa: doanh nghiệp có số thuế phải nộp của năm là 60 triệu đồng thì được giảm 18 triệu đồng và còn nộp 42 triệu đồng. Nếu đang hưởng ưu đãi thuế khác, phần giảm 30% tính trên số thuế còn lại sau ưu đãi đó.',
        ),
        p('Ba điểm cần kiểm tra:'),
        list(
          'Doanh thu xét riêng cho từng năm. Năm 2026 đủ điều kiện không có nghĩa năm 2027 cũng đủ.',
          'Nếu đã tạm tính giảm mà doanh thu cả năm vượt 10 tỷ đồng, doanh nghiệp phải nộp bổ sung phần thiếu và có thể phải nộp thêm tiền chậm nộp.',
          'Doanh nghiệp hình thành từ chia, tách sau khi Nghị quyết 43/2026/QH16 có hiệu lực không được hưởng nếu tổng doanh thu sau chia, tách vượt 10 tỷ đồng.',
        ),
        h2('Chọn cách tính thuế từ năm 2027'),
        p(
          'Trước đây ngưỡng doanh thu để tính theo tỷ lệ là 3 tỷ đồng và chỉ dùng khi không xác định được chi phí. Từ kỳ tính thuế năm 2027, doanh nghiệp có doanh thu đến 10 tỷ đồng được quyền chọn. Tỷ lệ cụ thể và thời gian phải giữ ổn định cách tính sẽ do Chính phủ hướng dẫn.',
        ),
        list(
          p(
            bold('Tính theo thu nhập '),
            'thường hợp với doanh nghiệp có biên lợi nhuận thấp, chứng từ chi phí đầy đủ, hoặc năm có khả năng lỗ.',
          ),
          p(
            bold('Tính theo tỷ lệ trên doanh thu '),
            'đơn giản hơn, nhưng vẫn phát sinh thuế cả khi doanh nghiệp không có lãi.',
          ),
        ),
        h2('Nên chuẩn bị gì từ bây giờ'),
        steps(
          'Chốt doanh thu năm 2026 và ước tính doanh thu năm 2027.',
          'Tách chi phí có đủ chứng từ và chi phí còn thiếu để biết lợi nhuận tính thuế thực tế.',
          'Khi có tỷ lệ chính thức, tính thử cả hai cách trên số liệu năm 2026 rồi mới quyết định.',
          'Dù chọn cách nào, vẫn giữ sổ sách và hóa đơn đầy đủ.',
        ),
        callout(
          bold('Với hộ và cá nhân kinh doanh.'),
          ' Chính sách giảm 30% và quyền chọn cách tính thuế cũng có quy định riêng cho hộ, cá nhân kinh doanh. Các nguồn chúng tôi đọc chưa thống nhất về ngày bắt đầu quyền chọn, nên hãy kiểm tra văn bản hướng dẫn trước khi áp dụng.',
        ),
        h2('Nguồn tham khảo'),
        SMALL_BUSINESS_SOURCES,
      ),
    },
    en: {
      title: 'Revenue up to VND 10 billion: two corporate income tax changes to know',
      summary:
        'A 30% cut in tax payable for 2026 and 2027, and a choice of tax calculation method from the 2027 tax year. The conditions, and how to prepare your figures.',
      content: doc(
        p(
          'Companies with annual revenue of no more than VND 10 billion should know about two changes before the coming finalisation season. The two policies are independent and start at different times.',
        ),
        table([
          ['Comparison', '30% tax cut', 'Choice of method'],
          ['Applies to', '2026 and 2027', 'From the 2027 tax year'],
          ['Legal basis', 'Resolution 43/2026/QH16, Decree 398/2026/ND-CP', 'Law No. 33/2026/QH16'],
          [
            'What it does',
            'Cuts corporate income tax payable by 30%',
            'Tax is calculated on taxable income or as a percentage of revenue',
          ],
        ]),
        h2('The 30% cut applies to tax, not revenue'),
        p(
          'For illustration: a company with VND 60 million of tax payable for the year gets a reduction of VND 18 million and pays VND 42 million. If it already receives another tax incentive, the 30% is calculated on the tax left after that incentive.',
        ),
        p('Three points to check:'),
        list(
          'Revenue is tested separately each year. Qualifying in 2026 does not mean you qualify in 2027.',
          'If you applied the cut provisionally and full-year revenue exceeds VND 10 billion, you must pay the shortfall and may owe late-payment interest.',
          'Companies formed by division or separation after Resolution 43/2026/QH16 took effect do not qualify if their combined revenue afterwards exceeds VND 10 billion.',
        ),
        h2('Choosing a calculation method from 2027'),
        p(
          'Previously the revenue threshold for percentage-based tax was VND 3 billion, and it applied only when expenses could not be determined. From the 2027 tax year, companies with revenue of up to VND 10 billion may choose. The Government will set the exact percentages and how long a chosen method must be kept.',
        ),
        list(
          p(
            bold('Tax on income '),
            'usually suits companies with thin margins, complete expense records, or a possible loss for the year.',
          ),
          p(bold('Tax on revenue '), 'is simpler, but tax is due even when the company makes no profit.'),
        ),
        h2('What to prepare now'),
        steps(
          'Close your 2026 revenue figure and estimate 2027 revenue.',
          'Separate fully documented expenses from the rest so you know your real taxable profit.',
          'Once the official percentages are published, test both methods on your 2026 figures before deciding.',
          'Keep complete books and invoices whichever method you choose.',
        ),
        callout(
          bold('For household and individual businesses.'),
          ' The 30% cut and the choice of method also have separate rules for household and individual businesses. The sources we read do not agree on when the choice begins, so check the official guidance before applying it.',
        ),
        h2('Sources (in Vietnamese)'),
        SMALL_BUSINESS_SOURCES,
      ),
    },
    ja: {
      title: '年間売上高100億ドン以下の企業へ:法人所得税の二つの変更点',
      summary:
        '2026年と2027年の納付税額の30%軽減と、2027年課税期間からの計算方法の選択制。条件と、比較に必要な数字の準備方法をまとめました。',
      content: doc(
        p(
          '年間売上高が100億ドン以下の企業には、次の確定申告の前に知っておきたい変更が二つあります。二つの制度は互いに独立しており、開始時期も異なります。',
        ),
        table([
          ['比較項目', '税額の30%軽減', '計算方法の選択'],
          ['適用時期', '2026年と2027年', '2027年課税期間から'],
          ['根拠', '国会決議43/2026/QH16、政令398/2026/ND-CP', '法律第33/2026/QH16号'],
          [
            '内容',
            '納付すべき法人所得税額を30%軽減',
            '課税所得による計算か、売上高に対する割合による計算かを選択',
          ],
        ]),
        h2('30%の軽減は売上高ではなく税額が対象'),
        p(
          '計算例:年間の納付税額が6,000万ドンの場合、1,800万ドンが軽減され、納付額は4,200万ドンになります。すでに他の税制優遇を受けている場合は、その優遇を適用した後の税額に対して30%を計算します。',
        ),
        p('確認したい点は三つです。'),
        list(
          '売上高は年ごとに判定します。2026年に条件を満たしても、2027年も満たすとは限りません。',
          '軽減を見込んで予定納付した後に通年の売上高が100億ドンを超えた場合は、不足分を納付する必要があり、延滞金が課されることもあります。',
          '国会決議43/2026/QH16の施行後に分割によって設立された企業は、分割後の売上高の合計が100億ドンを超える場合は対象になりません。',
        ),
        h2('2027年からの計算方法の選択'),
        p(
          'これまで、割合による計算の基準は売上高30億ドンで、費用を確定できない場合に限られていました。2027年課税期間からは、売上高100億ドンまでの企業が選択できます。具体的な割合と、選んだ方法を継続すべき期間は、政府が今後定めます。',
        ),
        list(
          p(
            bold('所得による計算'),
            'は、利益率が低い企業、費用の証憑がそろっている企業、赤字の可能性がある年に向いています。',
          ),
          p(bold('売上高に対する割合による計算'), 'は簡単ですが、利益が出ていなくても税額が発生します。'),
        ),
        h2('今から準備しておくこと'),
        steps(
          '2026年の売上高を確定し、2027年の売上高を見積もる。',
          '証憑がそろった費用と不足している費用を分け、実際の課税利益を把握する。',
          '正式な割合が公表されたら、2026年の数字で両方の方法を試算してから決める。',
          'どちらの方法を選んでも、帳簿とインボイスは漏れなく保管する。',
        ),
        callout(
          bold('個人事業者の方へ。'),
          '30%の軽減と計算方法の選択には、個人事業者向けの別の規定もあります。選択制の開始日については参照した資料の間で記述が一致していないため、適用前に公式の案内をご確認ください。',
        ),
        h2('参考資料(ベトナム語)'),
        SMALL_BUSINESS_SOURCES,
      ),
    },
  },
  {
    category: 'FINANCIAL_REPORTS',
    coverImage: 'dashboard',
    tags: ['Thông tư 99', 'Báo cáo tài chính', 'Chế độ kế toán'],
    vi: {
      title: 'Báo cáo tài chính năm 2026: năm đầu tiên lập theo Thông tư 99',
      summary:
        'Bảng cân đối kế toán đổi tên, một số tài khoản thay đổi và doanh nghiệp tự chịu trách nhiệm nhiều hơn về quy chế nội bộ. Những điểm cần rà trước khi khóa sổ.',
      content: doc(
        p(
          'Thông tư 99/2025/TT-BTC thay thế Thông tư 200/2014/TT-BTC và áp dụng cho năm tài chính bắt đầu từ hoặc sau ngày 1/1/2026. Với doanh nghiệp theo năm dương lịch, báo cáo tài chính năm 2026 là bộ báo cáo năm đầu tiên lập theo quy định mới.',
        ),
        h2('Bộ báo cáo năm gồm những gì'),
        list(
          'Báo cáo tình hình tài chính, tên mới của Bảng cân đối kế toán.',
          'Báo cáo kết quả hoạt động kinh doanh.',
          'Báo cáo lưu chuyển tiền tệ.',
          'Bản thuyết minh báo cáo tài chính.',
        ),
        p(
          'Một số chỉ tiêu trên Báo cáo tình hình tài chính được thêm, bỏ hoặc đánh số lại. Vì vậy không nên chép thẳng số liệu từ mẫu cũ sang mẫu mới.',
        ),
        h2('Một số tài khoản đã thay đổi'),
        table([
          ['Tài khoản', 'Tên trước đây', 'Tên theo Thông tư 99'],
          ['112', 'Tiền gửi Ngân hàng', 'Tiền gửi không kỳ hạn'],
          ['155', 'Thành phẩm', 'Sản phẩm'],
          ['242', 'Chi phí trả trước', 'Chi phí chờ phân bổ'],
          ['419', 'Cổ phiếu quỹ', 'Cổ phiếu mua lại của chính mình'],
        ]),
        p(
          'Thông tư cũng bổ sung tài khoản mới, trong đó có tài khoản 215 cho tài sản sinh học và tài khoản 332 cho cổ tức, lợi nhuận phải trả.',
        ),
        h2('Tự chủ hơn, kèm theo quy chế'),
        p(
          'Doanh nghiệp được sửa mẫu chứng từ, tài khoản và sổ kế toán cho phù hợp với hoạt động của mình, nhưng phải ban hành quy chế hạch toán kế toán làm căn cứ. Thông tư cũng giao doanh nghiệp tự xây dựng quy chế quản trị nội bộ hoặc tài liệu tương đương và tổ chức kiểm soát nội bộ.',
        ),
        h2('Doanh nghiệp nhỏ và vừa có phải chuyển không'),
        p(
          'Theo các nguồn chúng tôi đọc, doanh nghiệp nhỏ và vừa đang dùng Thông tư 133 được quyền lựa chọn áp dụng Thông tư 99, không bắt buộc. Nếu chuyển, doanh nghiệp cần áp dụng nhất quán ít nhất trong một năm, trình bày lại số liệu so sánh và giải thích trong thuyết minh.',
        ),
        h2('Danh sách kiểm tra trước khi khóa sổ'),
        steps(
          'Xác nhận doanh nghiệp đang áp dụng chế độ kế toán nào.',
          'Kiểm tra phần mềm kế toán đã cập nhật tài khoản và mẫu báo cáo mới.',
          'Đối chiếu số dư đầu năm đã chuyển sang tài khoản mới.',
          'Rà quy chế hạch toán nếu đã sửa mẫu chứng từ, tài khoản hoặc sổ.',
          'Chuẩn bị phần giải thích thay đổi trong bản thuyết minh.',
        ),
        callout(
          bold('Hạn nộp.'),
          ' Với năm tài chính trùng năm dương lịch, báo cáo tài chính năm 2026 nộp chậm nhất ngày 31/3/2027.',
        ),
        h2('Nguồn tham khảo'),
        CIRCULAR_99_SOURCES,
      ),
    },
    en: {
      title: '2026 financial statements: the first year under Circular 99',
      summary:
        'The balance sheet has a new name, some accounts have changed and companies carry more responsibility for their own internal rules. What to review before closing the books.',
      content: doc(
        p(
          'Circular 99/2025/TT-BTC replaces Circular 200/2014/TT-BTC and applies to financial years beginning on or after 1 January 2026. For companies on the calendar year, the 2026 financial statements are the first annual set prepared under the new rules.',
        ),
        h2('What the annual set includes'),
        list(
          'Statement of financial position, the new name for the balance sheet.',
          'Income statement.',
          'Cash flow statement.',
          'Notes to the financial statements.',
        ),
        p(
          'Some line items in the statement of financial position have been added, removed or renumbered, so do not copy figures straight from the old template into the new one.',
        ),
        h2('Some accounts have changed'),
        table([
          ['Account', 'Previous name', 'Name under Circular 99'],
          ['112', 'Cash at bank', 'Demand deposits'],
          ['155', 'Finished goods', 'Products'],
          ['242', 'Prepaid expenses', 'Expenses awaiting allocation'],
          ['419', 'Treasury shares', 'Repurchased own shares'],
        ]),
        p(
          'The circular also adds new accounts, including account 215 for biological assets and account 332 for dividends and profits payable.',
        ),
        h2('More freedom, backed by internal rules'),
        p(
          'Companies may adapt document templates, accounts and ledgers to their operations, but must issue internal accounting rules to support the changes. The circular also makes companies responsible for their own internal governance rules, or equivalent documents, and for internal control.',
        ),
        h2('Do small and medium-sized companies have to switch?'),
        p(
          'According to the sources we read, small and medium-sized companies using Circular 133 may choose to apply Circular 99 but are not required to. If they switch, they need to apply it consistently for at least one year, restate comparative figures and explain the change in the notes.',
        ),
        h2('Checklist before closing the books'),
        steps(
          'Confirm which accounting regime your company applies.',
          'Check that your accounting software has the new accounts and report templates.',
          'Reconcile opening balances carried over to the new accounts.',
          'Review your internal accounting rules if you changed any templates, accounts or ledgers.',
          'Prepare the explanation of changes for the notes.',
        ),
        callout(
          bold('Deadline.'),
          ' For a calendar financial year, the 2026 financial statements are due by 31 March 2027.',
        ),
        h2('Sources (in Vietnamese)'),
        CIRCULAR_99_SOURCES,
      ),
    },
    ja: {
      title: '2026年度の財務諸表:通達99号に基づく最初の年次決算',
      summary:
        '貸借対照表の名称と一部の勘定科目が変わり、社内規程に対する企業の責任も大きくなりました。帳簿を締める前に確認したい点をまとめました。',
      content: doc(
        p(
          '通達99/2025/TT-BTCは通達200/2014/TT-BTCに代わるもので、2026年1月1日以降に始まる会計年度に適用されます。暦年を会計年度とする企業では、2026年度の財務諸表が新しい規定による最初の年次決算になります。',
        ),
        h2('年次財務諸表の構成'),
        list(
          '財政状態計算書(貸借対照表の新しい名称)',
          '損益計算書',
          'キャッシュ・フロー計算書',
          '財務諸表の注記',
        ),
        p(
          '財政状態計算書では、一部の項目が追加、削除、または番号変更されています。旧様式の数字をそのまま新様式に写すことは避けてください。',
        ),
        h2('変更された勘定科目の例'),
        table([
          ['勘定科目', '従来の名称', '通達99号での名称'],
          ['112', '銀行預金', '要求払預金'],
          ['155', '完成品', '製品'],
          ['242', '前払費用', '配分待ち費用'],
          ['419', '自己株式(旧称)', '買い戻した自社株式'],
        ]),
        p('新しい勘定科目も追加されました。生物資産の215や、未払配当金・未払利益の332などです。'),
        h2('自由度が高まる一方、社内規程が必要に'),
        p(
          '企業は証憑の様式、勘定科目、帳簿を自社の業務に合わせて変更できますが、その根拠となる会計処理規程を定める必要があります。また、内部管理規程またはこれに相当する文書の整備と、内部統制の運用も企業の責任とされています。',
        ),
        h2('中小企業も切り替えが必要か'),
        p(
          '参照した資料によると、通達133号を適用している中小企業は通達99号を選択できますが、義務ではありません。切り替える場合は、少なくとも一年間は継続して適用し、比較数値を組み替えたうえで、注記で説明する必要があります。',
        ),
        h2('帳簿を締める前のチェックリスト'),
        steps(
          '自社が適用している会計制度を確認する。',
          '会計ソフトが新しい勘定科目と報告様式に対応しているか確認する。',
          '新しい勘定科目に引き継いだ期首残高を照合する。',
          '証憑の様式、勘定科目、帳簿を変更した場合は、会計処理規程を見直す。',
          '注記に記載する変更の説明を準備する。',
        ),
        callout(
          bold('提出期限。'),
          '会計年度が暦年の場合、2026年度の財務諸表の提出期限は2027年3月31日です。',
        ),
        h2('参考資料(ベトナム語)'),
        CIRCULAR_99_SOURCES,
      ),
    },
  },
  {
    category: 'EXPERT_ANALYSIS',
    coverImage: 'coins',
    tags: ['Dòng tiền', 'Quản trị tài chính', 'Doanh nghiệp nhỏ'],
    vi: {
      title: 'Có lãi trên sổ nhưng thiếu tiền mặt: tìm nguyên nhân ở đâu',
      summary:
        'Lợi nhuận và tiền trong tài khoản trả lời hai câu hỏi khác nhau. Một ví dụ bằng số và bốn chỗ nên kiểm tra trước khi nghĩ đến vay thêm.',
      content: doc(
        p(
          'Báo cáo cho thấy tháng này có lãi, nhưng đến ngày trả lương tài khoản lại không đủ. Điều này không nhất thiết là sổ sách sai. Lợi nhuận ghi nhận khi bán hàng và phát sinh chi phí, còn tiền chỉ thay đổi khi thực sự thu hoặc trả.',
        ),
        h2('Một ví dụ bằng số'),
        p(
          'Số liệu dưới đây chỉ để minh họa. Một xưởng bán được 1 tỷ đồng trong tháng, chi phí 800 triệu đồng, vậy lãi 200 triệu đồng. Tiền trong tài khoản lại giảm 300 triệu đồng:',
        ),
        table([
          ['Khoản mục', 'Ảnh hưởng đến tiền (triệu đồng)'],
          ['Lãi trong tháng', '+200'],
          ['Khách hàng chưa thanh toán', '−400'],
          ['Chi phí đã ghi nhận nhưng chưa phải trả ngay', '+50'],
          ['Mua máy mới', '−100'],
          ['Trả nợ gốc ngân hàng', '−50'],
          ['Tiền thay đổi trong tháng', '−300'],
        ]),
        p(
          'Mua máy và trả nợ gốc không nằm trong chi phí của tháng nên không làm giảm lãi, nhưng tiền vẫn ra khỏi tài khoản. Để dễ theo dõi, ví dụ bỏ qua khấu hao và thuế.',
        ),
        h2('Bốn chỗ nên kiểm tra'),
        list(
          p(bold('Công nợ phải thu. '), 'Khách nào quá hạn, quá bao lâu, ai đang phụ trách nhắc?'),
          p(bold('Hàng tồn kho. '), 'Mặt hàng nào nằm lâu? Tiền đã trả cho nhà cung cấp nhưng chưa quay về.'),
          p(bold('Mua sắm tài sản. '), 'Khoản đầu tư dài hạn có đang dùng tiền cần cho hoạt động hằng ngày?'),
          p(
            bold('Lịch trả nợ và thuế. '),
            'Các khoản này thường dồn vào vài ngày cố định và có thể biết trước.',
          ),
        ),
        h2('Bắt đầu bằng một bảng dự báo 13 tuần'),
        p(
          'Không cần phần mềm phức tạp. Một bảng tính ghi số tiền dự kiến thu và chi của từng tuần trong ba tháng tới đủ để thấy tuần nào có nguy cơ thiếu tiền. Cập nhật mỗi thứ Hai, so số thực tế với dự kiến và ghi lại lý do chênh lệch.',
        ),
        h2('Xử lý theo thứ tự nào'),
        steps(
          'Thu các khoản quá hạn và gửi hóa đơn, chứng từ thanh toán sớm hơn.',
          'Thống nhất lại thời hạn thanh toán với khách hàng và nhà cung cấp.',
          'Giảm hàng tồn chậm bán trước khi nhập thêm.',
          'Dùng vốn dài hạn cho tài sản dài hạn.',
          'Sau các bước trên mới xem xét vay ngắn hạn, với số tiền và thời gian lấy từ bảng dự báo.',
        ),
        callout(
          bold('Câu hỏi nên hỏi kế toán mỗi tháng.'),
          ' Lãi tháng này đang nằm ở đâu: trong tài khoản, ở khách hàng, trong kho hay trong máy móc?',
        ),
        p(
          'Nếu báo cáo hiện tại chưa trả lời được câu hỏi này, bạn có thể ',
          link('gửi yêu cầu tư vấn', '/lien-he'),
          ' để chúng tôi cùng xem lại cách lập báo cáo.',
        ),
      ),
    },
    en: {
      title: 'Profitable on paper but short of cash: where to look',
      summary:
        'Profit and the money in your account answer two different questions. A worked example, and four places to check before you think about borrowing more.',
      content: doc(
        p(
          'The report shows a profit for the month, yet the account cannot cover payday. That does not have to mean the books are wrong. Profit is recorded when you sell and incur expenses, while cash moves only when money is actually received or paid.',
        ),
        h2('A worked example'),
        p(
          'These figures are for illustration only. A workshop sells VND 1 billion in a month with expenses of VND 800 million, so profit is VND 200 million. Its cash, however, falls by VND 300 million:',
        ),
        table([
          ['Item', 'Effect on cash (VND million)'],
          ['Profit for the month', '+200'],
          ['Sales not yet paid by customers', '−400'],
          ['Expenses recorded but not yet due', '+50'],
          ['New machine purchased', '−100'],
          ['Bank loan principal repaid', '−50'],
          ['Change in cash for the month', '−300'],
        ]),
        p(
          'The machine and the loan principal are not expenses of the month, so they do not reduce profit, but the money still leaves the account. Depreciation and tax are left out to keep the example simple.',
        ),
        h2('Four places to check'),
        list(
          p(bold('Receivables. '), 'Which customers are overdue, by how long, and who is following up?'),
          p(
            bold('Inventory. '),
            'Which items have been sitting for a long time? You have paid the supplier but the money has not come back.',
          ),
          p(bold('Asset purchases. '), 'Are long-term investments using money needed for daily operations?'),
          p(
            bold('Loan and tax dates. '),
            'These payments tend to fall on a few fixed days and can be planned for.',
          ),
        ),
        h2('Start with a 13-week forecast'),
        p(
          'You do not need complex software. A spreadsheet of expected receipts and payments for each week of the next three months is enough to show which weeks may run short. Update it every Monday, compare actual figures with the forecast and note the reasons for differences.',
        ),
        h2('What to tackle first'),
        steps(
          'Collect overdue amounts, and send invoices and payment documents earlier.',
          'Renegotiate payment terms with customers and suppliers.',
          'Reduce slow-moving stock before buying more.',
          'Fund long-term assets with long-term money.',
          'Only then consider short-term borrowing, with the amount and term taken from your forecast.',
        ),
        callout(
          bold('A question to ask your accountant every month.'),
          ' Where is this month’s profit: in the account, with customers, in stock or in machinery?',
        ),
        p(
          'If your current reports cannot answer that question, you can ',
          link('request a consultation', '/lien-he'),
          ' and we will review your reporting with you.',
        ),
      ),
    },
    ja: {
      title: '帳簿は黒字なのに現金が足りない:原因はどこにあるか',
      summary:
        '利益と口座の残高は、それぞれ別の問いに答える数字です。数字を使った例と、追加の借入を考える前に確認したい四つの点を紹介します。',
      content: doc(
        p(
          '報告書では今月は黒字なのに、給与日に口座の残高が足りない。これは必ずしも帳簿の誤りではありません。利益は販売や費用が発生した時点で記録されますが、現金は実際に入金や支払いがあったときにだけ動きます。',
        ),
        h2('数字で見る例'),
        p(
          '以下は説明のための架空の数字です。ある工房の月間売上は10億ドン、費用は8億ドンで、利益は2億ドンでした。ところが現金は3億ドン減っています。',
        ),
        table([
          ['項目', '現金への影響(百万ドン)'],
          ['当月の利益', '+200'],
          ['お客様からの未入金', '−400'],
          ['計上済みで、まだ支払っていない費用', '+50'],
          ['新しい機械の購入', '−100'],
          ['銀行借入の元本返済', '−50'],
          ['当月の現金の増減', '−300'],
        ]),
        p(
          '機械の購入と元本の返済は当月の費用ではないため利益を減らしませんが、現金は口座から出ていきます。わかりやすくするため、減価償却と税金は省いています。',
        ),
        h2('確認したい四つの点'),
        list(
          p(
            bold('売掛金。'),
            '支払期限を過ぎているのはどのお客様か、どのくらい遅れているか、誰が催促を担当しているか。',
          ),
          p(
            bold('在庫。'),
            '長く残っている商品はどれか。仕入代金は支払い済みなのに、まだ回収できていない状態です。',
          ),
          p(bold('資産の購入。'), '長期の投資に、日々の運営に必要な資金を使っていないか。'),
          p(bold('借入返済と納税の日程。'), '特定の日に集中しやすい支払いですが、事前に把握できます。'),
        ),
        h2('まずは13週間の資金繰り表から'),
        p(
          '複雑なソフトは必要ありません。今後三か月の入金と支払いの予定を週ごとに表計算ソフトにまとめるだけで、資金が不足しそうな週が見えてきます。毎週月曜日に更新し、実績と予定を比べ、差が出た理由を記録しましょう。',
        ),
        h2('取り組む順番'),
        steps(
          '期限を過ぎた売掛金を回収し、請求書と支払関連書類を早めに送る。',
          'お客様や仕入先と支払条件を見直す。',
          '追加で仕入れる前に、動きの遅い在庫を減らす。',
          '長期の資産には長期の資金を充てる。',
          'そのうえで、資金繰り表から必要な金額と期間を割り出し、短期借入を検討する。',
        ),
        callout(
          bold('毎月、経理担当者に聞きたい質問。'),
          '今月の利益は今どこにあるのか。口座、お客様、在庫、それとも機械でしょうか。',
        ),
        p(
          '今の報告書でこの質問に答えられない場合は、',
          link('ご相談ください', '/lien-he'),
          '。報告書の作り方を一緒に見直します。',
        ),
      ),
    },
  },
];

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }),
});
try {
  const now = Date.now();
  for (const [index, { vi, en, ja, ...fields }] of NEWS.entries()) {
    const slug = slugify(vi.title);
    if (await prisma.article.findUnique({ where: { slug }, select: { id: true } })) {
      console.log(`Đã có, bỏ qua: ${slug}`);
      continue;
    }
    await prisma.article.create({
      data: {
        ...fields,
        ...vi,
        slug,
        status: 'PUBLISHED',
        wasPublished: true,
        // Cách nhau một phút để giữ đúng thứ tự khai báo
        publishedAt: new Date(now - index * 60_000),
        translations: {
          create: [
            { lang: 'en', ...en },
            { lang: 'ja', ...ja },
          ],
        },
      },
    });
    console.log(`Đã đăng: ${slug}`);
  }
} finally {
  await prisma.$disconnect();
}
