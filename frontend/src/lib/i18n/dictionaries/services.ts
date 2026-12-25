import type { Dictionary } from '../translator';

/** Nội dung các trang dịch vụ. Bản dịch cũng cần kế toán trưởng duyệt như bản tiếng Việt. */
export const services: Dictionary = {
  // Mô tả ngắn
  'Ghi sổ, kê khai và lập báo cáo hằng tháng thay cho phòng kế toán.': [
    'Monthly bookkeeping, tax filing and reporting in place of an accounting department.',
    '経理部門に代わり、毎月の記帳・申告・報告書作成を行います。',
  ],
  'chưa có phòng kế toán hoặc muốn giao trọn việc này ra ngoài.': [
    'you have no accounting department, or want to outsource it entirely.',
    '経理部門がない、または経理をすべて外部に任せたい場合。',
  ],
  'Kê khai và nộp hồ sơ thuế đúng hạn, đúng quy định hiện hành.': [
    'Tax returns prepared and filed on time, in line with current rules.',
    '現行の規定に沿って、期限どおりに税務申告を行います。',
  ],
  'đã có người ghi sổ, cần người chịu trách nhiệm phần thuế.': [
    'you already have a bookkeeper and need someone responsible for tax.',
    '記帳担当者はいるが、税務の責任者が必要な場合。',
  ],
  'Lập và giải trình báo cáo tài chính cuối năm.': [
    'Year-end financial statements, prepared and explained.',
    '年度末の財務諸表を作成し、内容をご説明します。',
  ],
  'cần báo cáo để nộp, vay vốn hoặc làm việc với nhà đầu tư.': [
    'you need statements for filing, borrowing or working with investors.',
    '提出、融資、投資家対応のために財務諸表が必要な場合。',
  ],
  'Chuẩn bị hồ sơ, rà soát rủi ro và làm việc cùng cơ quan thuế.': [
    'Preparing the file, reviewing risks and working with the tax authority.',
    '書類の準備、リスクの確認、税務当局への対応を行います。',
  ],
  'kết thúc năm tài chính hoặc nhận quyết định kiểm tra.': [
    'your financial year is ending, or you have received a tax audit decision.',
    '会計年度が終わるとき、または税務調査の決定を受けた場合。',
  ],
  'Tư vấn loại hình, đăng ký và thiết lập thuế ban đầu.': [
    'Advice on company type, registration and initial tax setup.',
    '会社形態のご相談、登記、最初の税務手続きを行います。',
  ],
  'chuẩn bị mở công ty và chưa rõ thủ tục.': [
    'you are about to open a company and are unsure of the procedure.',
    '会社を設立予定で、手続きがよくわからない場合。',
  ],
  'Dòng tiền, chi phí và kế hoạch vốn dựa trên số liệu thật.': [
    'Cash flow, costs and funding plans based on real figures.',
    '実際の数字に基づき、資金繰り、費用、資金計画を検討します。',
  ],
  'muốn kiểm soát chi phí, dòng tiền hoặc lập kế hoạch vốn.': [
    'you want to control costs and cash flow, or plan your funding.',
    '費用や資金繰りを管理したい、または資金計画を立てたい場合。',
  ],
  'Tìm và khắc phục sai sót trước kỳ thanh tra, kiểm tra thuế.': [
    'Finding and fixing errors before a tax inspection or audit.',
    '税務査察・調査の前に、誤りを見つけて修正します。',
  ],
  'vừa đổi kế toán hoặc nghi ngờ số liệu cũ.': [
    'you have just changed accountants, or doubt past figures.',
    '会計担当者が交代した直後、または過去の数字に不安がある場合。',
  ],
  'Giải đáp và hỗ trợ các vấn đề pháp lý liên quan đến thuế.': [
    'Answers and support on legal matters related to tax.',
    '税に関する法的な問題にお答えし、対応を支援します。',
  ],
  'có vướng mắc với cơ quan thuế và cần căn cứ pháp lý.': [
    'you have an issue with the tax authority and need a legal basis.',
    '税務当局との間に問題があり、法的根拠が必要な場合。',
  ],

  // Trang danh sách dịch vụ
  'Tám dịch vụ kế toán, thuế và tư vấn tài chính: từ ngày thành lập doanh nghiệp đến kỳ quyết toán thuế.': [
    'Eight accounting, tax and financial advisory services, from company formation to annual tax finalization.',
    '会社設立から年次税務確定申告まで、会計・税務・財務の8つのサービスをご紹介します。',
  ],
  'Tám dịch vụ, từ ngày thành lập đến kỳ quyết toán': [
    'Eight services, from formation to tax finalization',
    '設立から確定申告まで、8つのサービス',
  ],
  'Chọn một việc cần làm ngay, hoặc giao trọn phần kế toán và thuế cho chúng tôi.': [
    'Pick one task you need done now, or hand all of your accounting and tax work to us.',
    '今すぐ必要な業務だけでも、会計と税務のすべてでもお任せいただけます。',
  ],
  'Phù hợp khi': ['Right for you when', 'こんな方に'],
  'Chưa chắc mình cần dịch vụ nào?': [
    'Not sure which service you need?',
    'どのサービスが必要かお迷いですか？',
  ],
  'Tôi sắp mở công ty': ['I am about to open a company', 'これから会社を設立する'],
  'Tôi đã có kế toán nội bộ': ['I already have an in-house accountant', '社内に会計担当者がいる'],
  'Tôi sắp làm việc với đoàn kiểm tra thuế': ['I am about to face a tax audit', 'まもなく税務調査を受ける'],
  'Tôi cần vay vốn hoặc gọi vốn': ['I need a loan or investment', '融資や出資を受けたい'],
  'Kể cho chúng tôi việc đang vướng': ['Tell us what is holding you up', 'お困りのことをお聞かせください'],
  'Chỉ cần tên và số điện thoại. Chuyên viên sẽ gọi lại và gợi ý dịch vụ phù hợp, kể cả khi bạn chưa cần đến chúng tôi.':
    [
      'We only need your name and phone number. A specialist will call back and suggest the right service, even if you do not need us yet.',
      'お名前と電話番号だけで結構です。担当者がお電話し、適したサービスをご提案します。まだご依頼の必要がない場合も、その旨をお伝えします。',
    ],

  // Khung trang chi tiết
  'Nhận báo giá': ['Get a quote', '見積りを依頼する'],
  'Nhận báo giá {service}': ['Get a quote for {service}', '{service}のお見積り'],
  'Xem quy trình': ['See the process', '進め方を見る'],
  'Để lại thông tin, chúng tôi gọi lại để hỏi thêm về tình hình của doanh nghiệp rồi gửi báo giá bằng văn bản.':
    [
      'Leave your details. We will call to learn more about your business, then send a written quote.',
      'ご連絡先をお残しください。お電話で会社の状況を伺い、書面でお見積りをお送りします。',
    ],
  'Thường đi cùng dịch vụ này': ['Often combined with this service', 'あわせて利用されるサービス'],
  'Trong trang này': ['On this page', 'このページの内容'],
  'Tổng quan': ['Overview', '概要'],
  'Tổng quan dịch vụ': ['Service overview', 'サービスの概要'],
  'Vấn đề và giải pháp': ['Problems and solutions', '課題と解決策'],
  'Vấn đề thường gặp và cách chúng tôi xử lý': [
    'Common problems and how we handle them',
    'よくある課題と私たちの対応',
  ],
  'Vấn đề thường gặp': ['Common problem', 'よくある課題'],
  'Giải pháp của chúng tôi': ['Our solution', '私たちの解決策'],
  'Quy trình triển khai': ['How we work', '進め方'],
  'Lợi ích': ['Benefits', 'メリット'],
  'Bạn nhận được gì': ['What you get', '得られるもの'],
  'Câu hỏi thường gặp': ['Frequently asked questions', 'よくあるご質問'],
  'Kiểm tra và ký hồ sơ kế toán': ['Checking and signing accounting documents', '会計書類の確認と署名'],
  'Các tòa nhà văn phòng nhìn từ dưới lên': ['Office towers seen from below', '下から見上げたオフィスビル群'],

  // Dùng chung giữa các dịch vụ
  'Phí dịch vụ được tính thế nào?': ['How is the fee calculated?', '料金はどのように決まりますか？'],
  'Phí phụ thuộc vào khối lượng hồ sơ và mức độ phức tạp. Bạn nhận báo giá bằng văn bản sau khi chúng tôi xem hồ sơ.':
    [
      'The fee depends on the volume and complexity of your records. You receive a written quote after we review them.',
      '資料の量と複雑さによって決まります。資料を拝見したあと、書面でお見積りをお渡しします。',
    ],
  'Thông tin của công ty tôi được bảo mật thế nào?': [
    'How is my company information kept confidential?',
    '会社の情報はどのように守られますか？',
  ],
  'Cam kết bảo mật được ký cùng hợp đồng. Hồ sơ chỉ mở cho người trực tiếp phụ trách.': [
    'A confidentiality commitment is signed with the contract. Only the people directly in charge can open your records.',
    '契約とあわせて秘密保持の誓約を取り交わします。資料を閲覧できるのは直接の担当者だけです。',
  ],
  'Công việc theo từng kỳ': ['Work in each period', '期間ごとの業務'],
  'Công việc theo giai đoạn': ['Work at each stage', '段階ごとの業務'],

  // Kế toán trọn gói
  'Chúng tôi ghi sổ, kê khai và lập báo cáo thay cho phòng kế toán. Bạn gửi chứng từ, nhận lại sổ sách sạch và con số dễ hiểu.':
    [
      'We keep the books, file returns and prepare reports in place of an accounting department. You send documents and get back clean books and figures that are easy to understand.',
      '経理部門に代わって記帳、申告、報告書の作成を行います。証憑をお送りいただくだけで、整った帳簿とわかりやすい数字をお返しします。',
    ],
  'Dịch vụ dành cho doanh nghiệp chưa có phòng kế toán, hoặc muốn giao trọn phần việc này để tập trung kinh doanh. Chúng tôi phụ trách từ chứng từ hằng ngày đến báo cáo tài chính và quyết toán cuối năm.':
    [
      'This service is for businesses without an accounting department, or those that want to hand it over and focus on the business. We cover everything from daily documents to year-end financial statements and tax finalization.',
      '経理部門のない会社や、経理をすべて任せて事業に集中したい会社のためのサービスです。日々の証憑から、年度末の財務諸表と確定申告まで担当します。',
    ],
  'Hóa đơn, chứng từ thiếu hoặc thất lạc': [
    'Missing or lost invoices and documents',
    '請求書や証憑の不足・紛失',
  ],
  'Kiểm tra chứng từ ngay khi nhận và báo phần còn thiếu trong tháng, không để dồn đến cuối năm.': [
    'We check documents as they arrive and report what is missing within the month, instead of leaving it until year-end.',
    '受け取り時に証憑を確認し、不足分はその月のうちにお知らせします。年度末まで溜めません。',
  ],
  'Nộp tờ khai trễ hạn': ['Late tax returns', '申告の遅れ'],
  'Lập lịch kê khai riêng cho doanh nghiệp và nhắc trước mỗi hạn nộp.': [
    'We set up a filing schedule for your business and remind you before each deadline.',
    '会社専用の申告スケジュールを作成し、期限の前にお知らせします。',
  ],
  'Kế toán nghỉ việc, không ai nắm sổ sách': [
    'The accountant left and nobody knows the books',
    '会計担当者が退職し、帳簿を把握する人がいない',
  ],
  'Tiếp nhận hồ sơ cũ, đối chiếu số dư và lưu theo một cấu trúc thống nhất.': [
    'We take over the old records, reconcile balances and file everything in one consistent structure.',
    '過去の資料を引き継ぎ、残高を照合し、統一した構成で保管します。',
  ],
  'Cuối năm mới biết lãi hay lỗ': [
    'You only find out at year-end whether you made a profit',
    '年度末になるまで損益がわからない',
  ],
  'Gửi báo cáo định kỳ kèm phần giải thích ngắn bằng ngôn ngữ dễ hiểu.': [
    'We send regular reports with a short explanation in plain language.',
    '定期的に報告書をお送りし、わかりやすい言葉で簡潔にご説明します。',
  ],
  'Hằng tháng': ['Every month', '毎月'],
  'Nhận và kiểm tra hóa đơn, chứng từ': [
    'Receive and check invoices and documents',
    '請求書・証憑の受領と確認',
  ],
  'Ghi sổ, theo dõi công nợ và tiền': [
    'Bookkeeping, tracking balances and cash',
    '記帳、債権債務と現預金の管理',
  ],
  'Tính lương, bảo hiểm': ['Payroll and insurance', '給与・保険の計算'],
  'Kê khai thuế nếu thuộc diện khai tháng': [
    'Tax filing, if you file monthly',
    '月次申告対象の場合の税務申告',
  ],
  'Hằng quý': ['Every quarter', '四半期ごと'],
  'Kê khai thuế nếu thuộc diện khai quý': [
    'Tax filing, if you file quarterly',
    '四半期申告対象の場合の税務申告',
  ],
  'Đối chiếu công nợ, hàng tồn kho': ['Reconcile balances and inventory', '債権債務・在庫の照合'],
  'Gửi báo cáo tình hình tài chính': ['Send a financial position report', '財政状況の報告'],
  'Hằng năm': ['Every year', '毎年'],
  'Kiểm kê, khóa sổ': ['Stocktake and closing the books', '棚卸しと決算締め'],
  'Lập báo cáo tài chính': ['Prepare financial statements', '財務諸表の作成'],
  'Lập hồ sơ quyết toán thuế': ['Prepare the tax finalization file', '税務確定申告書類の作成'],
  'Lưu trữ hồ sơ, chứng từ': ['Archive records and documents', '資料・証憑の保管'],
  'Tiếp nhận hồ sơ': ['Handover of records', '資料の引き継ぎ'],
  'Nhận sổ sách, tờ khai và tài khoản thuế hiện có qua biên bản bàn giao.': [
    'We receive your existing books, returns and tax accounts under a handover record.',
    '現在の帳簿、申告書、税務アカウントを引継書に基づいてお預かりします。',
  ],
  'Rà soát ban đầu': ['Initial review', '初回レビュー'],
  'Đối chiếu số dư, liệt kê sai sót và việc cần xử lý trước.': [
    'We reconcile balances and list errors and priorities.',
    '残高を照合し、誤りと優先して対応すべき事項を一覧にします。',
  ],
  'Thống nhất lịch làm việc': ['Agree on a schedule', 'スケジュールの合意'],
  'Chốt ngày gửi chứng từ, ngày nhận báo cáo và người liên hệ hai bên.': [
    'We fix the dates for sending documents and receiving reports, and the contacts on both sides.',
    '証憑の送付日、報告書の受領日、双方の連絡担当者を決めます。',
  ],
  'Ghi sổ và kê khai': ['Bookkeeping and filing', '記帳と申告'],
  'Thực hiện công việc theo tháng và quý, gửi bạn duyệt trước khi nộp.': [
    'We do the monthly and quarterly work and send it for your approval before filing.',
    '月次・四半期の業務を行い、提出前にご確認いただきます。',
  ],
  'Báo cáo và trao đổi': ['Reports and discussion', '報告と打ち合わせ'],
  'Gửi báo cáo, giải thích số liệu và nhắc hạn của kỳ kế tiếp.': [
    'We send reports, explain the figures and remind you of the next deadlines.',
    '報告書をお送りし、数字をご説明して、次の期限をお知らせします。',
  ],
  'Không phải tự nhớ hạn nộp': ['No deadlines to remember', '期限を覚えておく必要がありません'],
  'Mỗi kỳ khai đều có lịch và người theo dõi.': [
    'Every filing has a schedule and someone tracking it.',
    'すべての申告に予定と担当者があります。',
  ],
  'Chi phí biết trước': ['Known costs', '費用が事前にわかる'],
  'Phí theo khối lượng công việc đã thống nhất trong hợp đồng.': [
    'Fees follow the workload agreed in the contract.',
    '料金は契約で合意した業務量に基づきます。',
  ],
  'Số liệu dùng được ngay': ['Figures you can use right away', 'すぐに使える数字'],
  'Báo cáo đủ rõ để quyết định giá bán, chi phí, tuyển dụng.': [
    'Reports are clear enough to decide on prices, costs and hiring.',
    '価格、費用、採用の判断に使える明確な報告書です。',
  ],
  'Sẵn sàng khi bị kiểm tra': ['Ready for an audit', '税務調査への備え'],
  'Hồ sơ lưu theo kỳ, tìm lại được khi cơ quan thuế yêu cầu.': [
    'Records are filed by period and can be found when the tax authority asks.',
    '資料は期間ごとに保管し、税務当局の求めに応じて取り出せます。',
  ],
  'Công ty mới lập, chưa có doanh thu thì có cần kế toán không?': [
    'Does a new company with no revenue need accounting?',
    '設立したばかりで売上がなくても、会計は必要ですか？',
  ],
  'Thông thường vẫn cần. Doanh nghiệp vẫn phải lưu sổ sách, và nhiều loại hồ sơ thuế vẫn phải nộp dù chưa phát sinh doanh thu. Chúng tôi sẽ kiểm tra nghĩa vụ cụ thể theo hồ sơ của bạn.':
    [
      'Usually, yes. A company still has to keep books, and many tax filings are required even without revenue. We will check your specific obligations based on your records.',
      '通常は必要です。売上がなくても帳簿の保管義務があり、多くの税務書類の提出も求められます。具体的な義務は、お客様の資料に基づいて確認します。',
    ],
  'Phí phụ thuộc vào ngành nghề, số lượng hóa đơn và số lao động. Bạn nhận báo giá bằng văn bản sau khi chúng tôi xem hồ sơ.':
    [
      'The fee depends on your industry, number of invoices and number of employees. You receive a written quote after we review your records.',
      '業種、請求書の件数、従業員数によって決まります。資料を拝見したあと、書面でお見積りをお渡しします。',
    ],
  'Đang có kế toán nội bộ thì chuyển giao ra sao?': [
    'How does the handover work if we have an in-house accountant?',
    '社内に会計担当者がいる場合、引き継ぎはどうなりますか？',
  ],
  'Hai bên lập biên bản bàn giao sổ sách, tờ khai và số dư. Chúng tôi rà soát trước khi nhận trách nhiệm cho kỳ tiếp theo.':
    [
      'Both sides sign a handover record covering books, returns and balances. We review them before taking responsibility for the next period.',
      '帳簿、申告書、残高について双方で引継書を作成します。内容を確認したうえで、次の期間から責任を引き受けます。',
    ],
  'Tôi gửi chứng từ bằng cách nào?': ['How do I send documents?', '証憑はどのように送ればよいですか？'],

  // Kế toán thuế
  'Bạn giữ người ghi sổ, chúng tôi phụ trách phần thuế: kiểm tra hóa đơn, lập tờ khai, nộp đúng hạn và lưu lại bằng chứng đã nộp.':
    [
      'You keep your bookkeeper and we take care of tax: checking invoices, preparing returns, filing on time and keeping proof of submission.',
      '記帳は社内のまま、税務は私たちが担当します。請求書の確認、申告書の作成、期限内の提出、提出記録の保管まで行います。',
    ],
  'Dịch vụ dành cho doanh nghiệp đã có người ghi sổ nhưng chưa có người chuyên về thuế. Chúng tôi nhận số liệu theo kỳ, kiểm tra điều kiện khấu trừ và chi phí, lập tờ khai để bạn duyệt rồi nộp qua hệ thống điện tử.':
    [
      'This service is for businesses that have a bookkeeper but no tax specialist. We receive your figures each period, check deduction and expense conditions, prepare returns for your approval and file them electronically.',
      '記帳担当者はいるものの税務の専門家がいない会社のためのサービスです。期間ごとに数字を受け取り、控除や費用の要件を確認し、申告書を作成してご承認後に電子申告します。',
    ],
  'Không chắc mình phải nộp những tờ khai nào': [
    'Not sure which returns you must file',
    'どの申告書を提出すべきかわからない',
  ],
  'Lập danh sách nghĩa vụ thuế theo hồ sơ đăng ký và hoạt động thực tế của doanh nghiệp.': [
    'We list your tax obligations based on your registration and actual operations.',
    '登録内容と実際の事業活動に基づき、税務上の義務を一覧にします。',
  ],
  'Hóa đơn đầu vào sai thông tin': ['Purchase invoices with wrong details', '仕入請求書の記載誤り'],
  'Kiểm tra hóa đơn trước khi kê khai và báo ngay phần cần bên bán xử lý.': [
    'We check invoices before filing and tell you right away what the seller needs to fix.',
    '申告前に請求書を確認し、売り手に対応を求める点をすぐにお知らせします。',
  ],
  'Số trên tờ khai lệch với sổ kế toán': [
    'Returns do not match the accounting books',
    '申告書と会計帳簿の数字が合わない',
  ],
  'Đối chiếu hai bên mỗi kỳ và ghi lại lý do của từng khoản chênh lệch.': [
    'We reconcile the two each period and record the reason for every difference.',
    '毎期両者を照合し、差異ごとに理由を記録します。',
  ],
  'Quy định đổi mà không ai theo dõi': [
    'Rules change and nobody keeps track',
    '規定の変更を誰も追っていない',
  ],
  'Cập nhật thay đổi có ảnh hưởng đến doanh nghiệp và nói rõ việc cần làm.': [
    'We tell you about changes that affect your business and what you need to do.',
    '会社に影響する変更をお知らせし、必要な対応を明確にお伝えします。',
  ],
  'Trước hạn nộp': ['Before the deadline', '期限前'],
  'Nhắc lịch gửi hóa đơn, bảng lương': [
    'Remind you to send invoices and payroll',
    '請求書・給与表の送付時期のお知らせ',
  ],
  'Kiểm tra hóa đơn đầu vào, đầu ra': ['Check purchase and sales invoices', '仕入・売上請求書の確認'],
  'Báo phần còn thiếu hoặc sai': ['Report what is missing or wrong', '不足や誤りのお知らせ'],
  'Khi kê khai': ['When filing', '申告時'],
  'Lập tờ khai theo tháng hoặc quý': ['Prepare monthly or quarterly returns', '月次・四半期の申告書の作成'],
  'Giải thích số thuế phát sinh': ['Explain the tax due', '発生した税額の説明'],
  'Gửi bạn duyệt rồi mới nộp': ['File only after your approval', 'ご承認をいただいてから提出'],
  'Sau khi nộp': ['After filing', '提出後'],
  'Lưu thông báo tiếp nhận': ['Keep the filing receipts', '受理通知の保管'],
  'Theo dõi số thuế còn phải nộp': ['Track tax still payable', '未納税額の管理'],
  'Lập hồ sơ khai bổ sung khi cần': ['Prepare amended returns when needed', '必要に応じた修正申告書の作成'],
  'Xem hồ sơ thuế hiện có': ['Review your tax records', '現在の税務資料の確認'],
  'Kiểm tra đăng ký thuế, các tờ khai đã nộp và số thuế còn treo.': [
    'We check your tax registration, past returns and outstanding tax.',
    '税務登録、提出済みの申告書、未処理の税額を確認します。',
  ],
  'Lập danh sách nghĩa vụ': ['List the obligations', '義務の一覧化'],
  'Thống nhất loại tờ khai, kỳ khai và người duyệt.': [
    'We agree on the returns, filing periods and approver.',
    '申告書の種類、申告期間、承認者を決めます。',
  ],
  'Nhận số liệu theo kỳ': ['Receive figures each period', '期間ごとの数字の受領'],
  'Bạn hoặc kế toán nội bộ gửi hóa đơn, bảng lương theo lịch.': [
    'You or your in-house accountant send invoices and payroll on schedule.',
    'お客様または社内の担当者が、予定に沿って請求書と給与表を送付します。',
  ],
  'Lập và nộp tờ khai': ['Prepare and file returns', '申告書の作成と提出'],
  'Gửi bản nháp để duyệt, nộp điện tử và gửi lại thông báo tiếp nhận.': [
    'We send a draft for approval, file electronically and send you the receipt.',
    '案をご確認いただき、電子申告後に受理通知をお送りします。',
  ],
  'Tổng kết kỳ': ['Period summary', '期間のまとめ'],
  'Nêu số thuế đã nộp, rủi ro cần xử lý và hạn của kỳ sau.': [
    'We summarize tax paid, risks to address and the next deadlines.',
    '納付済みの税額、対応すべきリスク、次の期限をお伝えします。',
  ],
  'Biết trước số thuế phải nộp': ['Know your tax in advance', '納税額が事前にわかる'],
  'Bạn có thời gian chuẩn bị tiền trước hạn.': [
    'You have time to prepare the money before the deadline.',
    '期限までに資金を準備する時間があります。',
  ],
  'Có người chịu trách nhiệm rõ ràng': ['Clear responsibility', '責任の所在が明確'],
  'Mỗi tờ khai có người lập và người kiểm tra.': [
    'Every return has a preparer and a reviewer.',
    'すべての申告書に作成者と確認者がいます。',
  ],
  'Ít phải khai bổ sung': ['Fewer amended returns', '修正申告が減る'],
  'Sai sót được phát hiện trước khi nộp.': ['Errors are found before filing.', '提出前に誤りを発見します。'],
  'Hồ sơ tra lại được': ['Traceable records', '後から確認できる資料'],
  'Tờ khai và thông báo tiếp nhận được lưu theo từng kỳ.': [
    'Returns and receipts are stored by period.',
    '申告書と受理通知を期間ごとに保管します。',
  ],
  'Công ty tôi khai thuế theo tháng hay theo quý?': [
    'Does my company file monthly or quarterly?',
    '当社の申告は月次ですか、四半期ですか？',
  ],
  'Tùy loại thuế, quy mô doanh thu và thời điểm bắt đầu hoạt động. Chúng tôi kiểm tra theo hồ sơ đăng ký và thông báo của cơ quan thuế trước khi lập lịch.':
    [
      'It depends on the tax, your revenue and when you started operating. We check your registration and notices from the tax authority before setting the schedule.',
      '税目、売上規模、事業開始時期によって異なります。登録内容と税務当局の通知を確認してから予定を立てます。',
    ],
  'Không phát sinh hóa đơn thì có phải nộp tờ khai không?': [
    'Do I have to file if there were no invoices?',
    '請求書が発生していなくても申告は必要ですか？',
  ],
  'Nhiều trường hợp vẫn phải nộp. Chúng tôi xem nghĩa vụ cụ thể của doanh nghiệp để không bỏ sót.': [
    'In many cases, yes. We check your specific obligations so nothing is missed.',
    '多くの場合は必要です。漏れがないよう、会社ごとの義務を確認します。',
  ],
  'Tờ khai đã nộp bị sai thì xử lý thế nào?': [
    'What if a filed return is wrong?',
    '提出した申告書に誤りがあった場合は？',
  ],
  'Xác định kỳ và chỉ tiêu bị sai, tính lại số thuế rồi lập hồ sơ khai bổ sung theo quy định hiện hành.': [
    'We identify the period and items that are wrong, recalculate the tax and prepare an amended return under current rules.',
    '誤りのある期間と項目を特定し、税額を再計算して、現行の規定に沿って修正申告書を作成します。',
  ],

  // Báo cáo tài chính
  'Chúng tôi kiểm tra số liệu, lập bộ báo cáo và giải thích từng phần quan trọng, để bạn tự tin khi nộp hoặc khi ngồi trước ngân hàng.':
    [
      'We check the figures, prepare the statements and explain each important part, so you are confident when filing or sitting in front of a bank.',
      '数字を確認し、財務諸表を作成し、重要な点をご説明します。提出や銀行との面談に自信を持って臨めます。',
    ],
  'Dịch vụ dành cho doanh nghiệp cần một bộ báo cáo tài chính lập đúng chế độ kế toán đang áp dụng. Chúng tôi đối chiếu số liệu trước khi lập báo cáo, ghi rõ các điều chỉnh và chuẩn bị phần giải trình cho người đọc.':
    [
      'This service is for businesses that need financial statements prepared under the applicable accounting regime. We reconcile figures first, document every adjustment and prepare explanations for readers.',
      '適用される会計制度に沿った財務諸表が必要な会社のためのサービスです。作成前に数字を照合し、修正内容を明記し、読み手向けの説明資料を用意します。',
    ],
  'Số dư trên sổ không khớp thực tế': ['Book balances do not match reality', '帳簿残高が実際と合わない'],
  'Đối chiếu ngân hàng, công nợ, hàng tồn kho và tài sản trước khi khóa sổ.': [
    'We reconcile bank accounts, balances, inventory and assets before closing the books.',
    '決算締めの前に、銀行、債権債務、在庫、資産を照合します。',
  ],
  'Báo cáo lập xong nhưng không ai giải thích được': [
    'The statements are done but nobody can explain them',
    '財務諸表はあるが、誰も説明できない',
  ],
  'Kèm bản tóm tắt các biến động lớn và nguyên nhân.': [
    'We include a summary of major changes and their causes.',
    '大きな変動とその原因の要約を添えます。',
  ],
  'Ngân hàng yêu cầu bổ sung nhiều lần': [
    'The bank keeps asking for more',
    '銀行から何度も追加資料を求められる',
  ],
  'Xem trước yêu cầu của bên nhận và chuẩn bị tài liệu đi kèm.': [
    'We review what the recipient requires and prepare supporting documents.',
    '提出先の要件を事前に確認し、添付資料を準備します。',
  ],
  'Số liệu năm nay không so được với năm trước': [
    'This year cannot be compared with last year',
    '前年と比較できない',
  ],
  'Kiểm tra cách phân loại giữa hai năm và ghi chú phần thay đổi.': [
    'We check how items were classified in both years and note the changes.',
    '両年度の分類方法を確認し、変更点を注記します。',
  ],
  'Bộ hồ sơ bạn nhận được': ['The documents you receive', 'お渡しする書類'],
  'Báo cáo': ['Statements', '財務諸表'],
  'Báo cáo tình hình tài chính': ['Statement of financial position', '財政状態計算書'],
  'Báo cáo kết quả kinh doanh': ['Income statement', '損益計算書'],
  'Báo cáo lưu chuyển tiền tệ nếu áp dụng': [
    'Cash flow statement, if applicable',
    'キャッシュ・フロー計算書（該当する場合）',
  ],
  'Bản thuyết minh': ['Notes to the statements', '注記'],
  'Tài liệu đối chiếu': ['Reconciliation documents', '照合資料'],
  'Bảng cân đối số phát sinh': ['Trial balance', '試算表'],
  'Chi tiết công nợ, tồn kho, tài sản': [
    'Details of balances, inventory and assets',
    '債権債務・在庫・資産の明細',
  ],
  'Danh sách bút toán điều chỉnh': ['List of adjusting entries', '修正仕訳の一覧'],
  'Phần giải thích': ['Explanations', '説明資料'],
  'Tóm tắt các biến động lớn': ['Summary of major changes', '大きな変動の要約'],
  'Chỉ số ngân hàng thường quan tâm': ['Ratios banks usually look at', '銀行が重視する指標'],
  'Điểm cần cải thiện trong năm tới': ['Points to improve next year', '来年度の改善点'],
  'Xác định mục đích': ['Define the purpose', '目的の確認'],
  'Báo cáo để nộp, để vay hay để gọi vốn sẽ cần tài liệu đi kèm khác nhau.': [
    'Statements for filing, borrowing or fundraising need different supporting documents.',
    '提出用、融資用、資金調達用で必要な添付資料が異なります。',
  ],
  'Nhận sổ sách': ['Receive the books', '帳簿の受領'],
  'Tiếp nhận sổ kế toán, sao kê và các biên bản đối chiếu.': [
    'We receive accounting books, bank statements and reconciliation records.',
    '会計帳簿、銀行明細、照合記録をお預かりします。',
  ],
  'Đối chiếu và điều chỉnh': ['Reconcile and adjust', '照合と修正'],
  'Kiểm tra số dư, đề xuất bút toán và chờ bạn đồng ý.': [
    'We check balances, propose entries and wait for your approval.',
    '残高を確認し、仕訳を提案して、ご承認をお待ちします。',
  ],
  'Lập báo cáo': ['Prepare the statements', '財務諸表の作成'],
  'Hoàn thiện bộ báo cáo và gửi bạn đọc trước khi ký.': [
    'We complete the statements and send them to you before signing.',
    '財務諸表を完成させ、署名前にご確認いただきます。',
  ],
  'Giải trình': ['Explain', '説明対応'],
  'Trao đổi về số liệu và hỗ trợ trả lời câu hỏi của bên nhận.': [
    'We go through the figures and help answer questions from the recipient.',
    '数字についてご説明し、提出先からの質問への回答を支援します。',
  ],
  'Số liệu có căn cứ': ['Figures with evidence', '根拠のある数字'],
  'Mỗi con số lớn đều dẫn được về chứng từ hoặc biên bản.': [
    'Every major figure can be traced to a document or record.',
    '主要な数字はすべて証憑や記録までたどれます。',
  ],
  'Người đọc hiểu nhanh': ['Quick to understand', 'すぐに理解できる'],
  'Phần tóm tắt nói rõ điều gì đã thay đổi và vì sao.': [
    'The summary says what changed and why.',
    '何がなぜ変わったのかを要約で明確にします。',
  ],
  'Chuẩn bị sớm cho quyết toán': ['Early preparation for tax finalization', '確定申告の早めの準備'],
  'Sai lệch được xử lý trước khi lập hồ sơ thuế.': [
    'Differences are resolved before the tax file is prepared.',
    '税務書類を作成する前に差異を解消します。',
  ],
  'Dùng lại cho năm sau': ['Reusable next year', '翌年も活用できる'],
  'Bảng đối chiếu được lưu làm điểm bắt đầu của kỳ tiếp theo.': [
    'Reconciliations are kept as the starting point for the next period.',
    '照合表は次の期間の出発点として保管します。',
  ],
  'Báo cáo tài chính có bắt buộc kiểm toán không?': [
    'Must financial statements be audited?',
    '財務諸表の監査は義務ですか？',
  ],
  'Chỉ một số loại hình doanh nghiệp thuộc diện bắt buộc. Chúng tôi kiểm tra theo loại hình của bạn và nói rõ nếu cần đơn vị kiểm toán độc lập.':
    [
      'Only certain types of company are required to. We check your type and tell you if you need an independent auditor.',
      '義務となるのは一部の会社形態のみです。お客様の形態を確認し、独立した監査法人が必要な場合は明確にお伝えします。',
    ],
  'Sổ sách chưa đầy đủ có lập được báo cáo không?': [
    'Can statements be prepared from incomplete books?',
    '帳簿が不完全でも作成できますか？',
  ],
  'Cần bổ sung phần thiếu trước. Nếu sai sót nhiều, chúng tôi đề nghị rà soát sổ sách rồi mới lập báo cáo.': [
    'The missing parts must be completed first. If there are many errors, we recommend a bookkeeping review before preparing the statements.',
    'まず不足分を補う必要があります。誤りが多い場合は、先に帳簿レビューをお勧めします。',
  ],
  'Mất bao lâu để hoàn thành?': ['How long does it take?', '完成までどのくらいかかりますか？'],
  'Tùy số lượng giao dịch và tình trạng hồ sơ. Thời gian cụ thể được ghi trong đề xuất sau khi xem sổ sách.':
    [
      'It depends on the number of transactions and the state of your records. The exact timing is stated in our proposal after we see the books.',
      '取引件数と資料の状態によります。帳簿を拝見したあと、提案書に具体的な期間を記載します。',
    ],

  // Quyết toán thuế
  'Chúng tôi rà soát số liệu cả năm, chỉ ra khoản dễ bị loại, lập hồ sơ quyết toán và cùng bạn làm việc với cơ quan thuế khi có yêu cầu.':
    [
      'We review the full year, point out items likely to be disallowed, prepare the finalization file and work with the tax authority alongside you when asked.',
      '年間の数字を見直し、否認されやすい項目を指摘し、確定申告書類を作成します。求めがあれば、税務当局への対応もご一緒します。',
    ],
  'Dịch vụ dành cho doanh nghiệp cần lập hồ sơ quyết toán cuối năm, hoặc vừa nhận quyết định kiểm tra. Phần quan trọng nhất là rà soát trước: khoản nào thiếu căn cứ thì bổ sung hoặc điều chỉnh khi còn kịp.':
    [
      'This service is for businesses that need a year-end finalization file or have just received an audit decision. The most important part is reviewing early: items without support are documented or adjusted while there is still time.',
      '年度末の確定申告が必要な会社や、税務調査の決定を受けた会社のためのサービスです。最も重要なのは事前の見直しです。根拠の足りない項目は、間に合ううちに補うか修正します。',
    ],
  'Không biết khoản chi nào có thể bị loại': [
    'Not knowing which expenses may be disallowed',
    'どの費用が否認されるかわからない',
  ],
  'Rà soát theo nhóm chi phí và xếp mức rủi ro để xử lý phần lớn trước.': [
    'We review expenses by group and rank the risks so the biggest are handled first.',
    '費用をグループごとに確認し、リスクの大きいものから対応します。',
  ],
  'Doanh thu trên hóa đơn lệch với sổ': [
    'Invoiced revenue does not match the books',
    '請求書の売上と帳簿が合わない',
  ],
  'Đối chiếu theo từng tháng và lập bảng giải thích chênh lệch.': [
    'We reconcile month by month and prepare a table explaining the differences.',
    '月ごとに照合し、差異の説明表を作成します。',
  ],
  'Thiếu hợp đồng, biên bản đi kèm hóa đơn': [
    'Missing contracts or records behind invoices',
    '請求書に対応する契約書や記録がない',
  ],
  'Lập danh sách tài liệu cần bổ sung, có người phụ trách và thời hạn.': [
    'We list the documents to add, each with an owner and a deadline.',
    '補うべき書類を、担当者と期限を付けて一覧にします。',
  ],
  'Lúng túng khi đoàn kiểm tra đặt câu hỏi': [
    'Struggling with the auditors’ questions',
    '調査官の質問にうまく答えられない',
  ],
  'Chuẩn bị trước hồ sơ, người trả lời và phần giải trình bằng văn bản.': [
    'We prepare the files, the person who answers and the written explanations in advance.',
    '資料、回答者、書面での説明を事前に準備します。',
  ],
  'Rà soát': ['Review', '見直し'],
  'Đối chiếu hóa đơn, sổ và tờ khai': ['Reconcile invoices, books and returns', '請求書・帳簿・申告書の照合'],
  'Kiểm tra chi phí, tiền lương, tài sản': ['Check expenses, payroll and assets', '費用・給与・資産の確認'],
  'Lập bảng rủi ro kèm cách xử lý': ['Prepare a risk table with solutions', '対応策付きのリスク表の作成'],
  'Lập hồ sơ': ['Preparing the file', '書類の作成'],
  'Tính lại nghĩa vụ thuế cả năm': ['Recalculate tax for the full year', '年間の納税額の再計算'],
  'Lập hồ sơ quyết toán': ['Prepare the finalization file', '確定申告書類の作成'],
  'Gửi bạn duyệt và nộp điện tử': ['Send for approval and file electronically', 'ご承認後に電子申告'],
  'Khi kiểm tra': ['During an audit', '税務調査時'],
  'Sắp xếp hồ sơ theo yêu cầu': ['Arrange files as requested', '求めに応じた資料の整理'],
  'Soạn văn bản giải trình': ['Draft written explanations', '説明文書の作成'],
  'Cùng làm việc với cơ quan thuế': ['Work with the tax authority alongside you', '税務当局への対応に同席'],
  'Nhận dữ liệu cả năm': ['Receive the full-year data', '年間データの受領'],
  'Sổ sách, hóa đơn, tờ khai và các thông báo của cơ quan thuế.': [
    'Books, invoices, returns and notices from the tax authority.',
    '帳簿、請求書、申告書、税務当局からの通知です。',
  ],
  'Đánh giá rủi ro': ['Assess the risks', 'リスクの評価'],
  'Trao đổi các khoản đáng chú ý và số thuế có thể thay đổi.': [
    'We discuss notable items and how your tax could change.',
    '注意すべき項目と、税額が変わる可能性についてご説明します。',
  ],
  'Bổ sung và điều chỉnh': ['Complete and adjust', '補足と修正'],
  'Hoàn thiện chứng từ, điều chỉnh sổ hoặc khai bổ sung khi cần.': [
    'We complete documents, adjust the books or file amended returns when needed.',
    '証憑を整え、必要に応じて帳簿の修正や修正申告を行います。',
  ],
  'Lập và nộp hồ sơ': ['Prepare and file', '作成と提出'],
  'Bạn duyệt số liệu cuối cùng trước khi nộp.': [
    'You approve the final figures before filing.',
    '提出前に最終の数字をご承認いただきます。',
  ],
  'Theo dõi sau nộp': ['Follow up', '提出後のフォロー'],
  'Lưu hồ sơ và hỗ trợ khi cơ quan thuế có yêu cầu.': [
    'We keep the records and support you if the tax authority has requests.',
    '資料を保管し、税務当局から求めがあれば対応を支援します。',
  ],
  'Không bất ngờ về số thuế': ['No tax surprises', '税額に驚かない'],
  'Bạn biết mức dự kiến trước khi nộp hồ sơ.': [
    'You know the expected amount before filing.',
    '提出前に見込み額がわかります。',
  ],
  'Hồ sơ có thứ tự': ['Organized files', '整理された資料'],
  'Tài liệu được đánh dấu theo từng khoản mục.': [
    'Documents are labeled by item.',
    '書類を項目ごとに整理して表示します。',
  ],
  'Có người đi cùng': ['Someone by your side', '専門家が同行'],
  'Bạn không phải tự trả lời các câu hỏi chuyên môn.': [
    'You do not have to answer technical questions alone.',
    '専門的な質問にお一人で答える必要はありません。',
  ],
  'Kinh nghiệm cho năm sau': ['Lessons for next year', '翌年に活かせる改善'],
  'Mỗi điểm yếu trong quy trình chứng từ đều có đề xuất khắc phục.': [
    'Every weak point in your document process comes with a suggested fix.',
    '証憑管理の弱点ごとに改善策をご提案します。',
  ],
  'Nên bắt đầu chuẩn bị quyết toán từ khi nào?': [
    'When should we start preparing?',
    'いつから準備を始めるべきですか？',
  ],
  'Càng sớm càng dễ, tốt nhất là trước khi năm tài chính kết thúc. Khi đó vẫn còn thời gian bổ sung hợp đồng, biên bản và đối chiếu công nợ.':
    [
      'The earlier the easier, ideally before the financial year ends. There is still time then to add contracts and records and reconcile balances.',
      '早いほど楽になります。会計年度の終了前が理想です。契約書や記録を補い、債権債務を照合する時間があります。',
    ],
  'Các năm trước do đơn vị khác làm thì có nhận không?': [
    'Do you take over if another firm handled earlier years?',
    '過去の年度を他社が担当していても依頼できますか？',
  ],
  'Có thể. Chúng tôi rà soát hồ sơ cũ trước và ghi rõ phạm vi trách nhiệm trong hợp đồng.': [
    'Yes. We review the old records first and state the scope of responsibility in the contract.',
    '可能です。まず過去の資料を確認し、責任の範囲を契約書に明記します。',
  ],
  'Dịch vụ có cam kết không bị xử phạt không?': [
    'Do you guarantee there will be no penalties?',
    '罰則を受けないことを保証しますか？',
  ],
  'Không. Kết quả phụ thuộc vào hồ sơ thực tế và quyết định của cơ quan thuế. Chúng tôi cam kết chỉ ra rủi ro đã phát hiện và cách xử lý.':
    [
      'No. The outcome depends on your actual records and the decision of the tax authority. We do commit to pointing out the risks we find and how to handle them.',
      'いいえ。結果は実際の資料と税務当局の判断によります。発見したリスクとその対応方法をお伝えすることをお約束します。',
    ],

  // Thành lập doanh nghiệp
  'Chúng tôi giúp bạn chọn loại hình phù hợp, chuẩn bị hồ sơ đăng ký và làm xong phần thuế ban đầu, để công ty có thể xuất hóa đơn đúng cách.':
    [
      'We help you choose the right company type, prepare the registration file and complete the initial tax setup, so your company can issue invoices properly.',
      '適した会社形態の選択、登記書類の準備、最初の税務手続きまで支援し、正しく請求書を発行できる状態にします。',
    ],
  'Dịch vụ dành cho người sắp mở công ty hoặc chuyển từ hộ kinh doanh. Chúng tôi trao đổi về người góp vốn, ngành nghề và kế hoạch hoạt động trước, sau đó mới chọn loại hình và lập hồ sơ.':
    [
      'This service is for people about to open a company or convert from a household business. We first discuss investors, business lines and plans, and only then choose the company type and prepare the file.',
      'これから会社を設立する方や、個人事業から法人化する方のためのサービスです。まず出資者、業種、事業計画を伺い、そのうえで会社形態を選び書類を作成します。',
    ],
  'Phân vân giữa các loại hình doanh nghiệp': ['Undecided between company types', '会社形態で迷っている'],
  'So sánh trách nhiệm, cách góp vốn và việc quản lý theo tình huống của bạn.': [
    'We compare liability, capital contribution and management for your situation.',
    'お客様の状況に合わせて、責任、出資方法、管理体制を比較します。',
  ],
  'Chọn ngành nghề thiếu hoặc sai mã': ['Missing or wrong business line codes', '業種コードの漏れや誤り'],
  'Rà soát hoạt động dự kiến và lưu ý ngành nghề có điều kiện.': [
    'We review your planned activities and flag conditional business lines.',
    '予定する事業を確認し、条件付き業種についてお知らせします。',
  ],
  'Có giấy đăng ký nhưng chưa biết làm gì tiếp': [
    'Registered, but unsure what comes next',
    '登記後に何をすべきかわからない',
  ],
  'Lập danh sách việc sau thành lập kèm thứ tự và thời hạn.': [
    'We list post-formation tasks with their order and deadlines.',
    '設立後の作業を、順序と期限を付けて一覧にします。',
  ],
  'Quên nghĩa vụ thuế trong thời gian đầu': [
    'Forgetting tax obligations early on',
    '設立当初の税務義務を忘れてしまう',
  ],
  'Lập lịch kê khai từ ngày đầu hoạt động.': [
    'We set up a filing schedule from day one.',
    '事業開始日から申告スケジュールを作成します。',
  ],
  'Trước khi đăng ký': ['Before registration', '登記前'],
  'Chọn loại hình, tên và địa chỉ': ['Choose the type, name and address', '形態・商号・住所の決定'],
  'Thống nhất vốn và người góp vốn': ['Agree on capital and investors', '資本金と出資者の確定'],
  'Xác định ngành nghề kinh doanh': ['Define the business lines', '業種の確定'],
  'Đăng ký': ['Registration', '登記'],
  'Soạn hồ sơ và điều lệ': ['Draft the file and charter', '書類と定款の作成'],
  'Nộp hồ sơ, theo dõi kết quả': ['Submit the file and track the result', '書類の提出と結果の確認'],
  'Bổ sung khi có yêu cầu': ['Add documents when requested', '求めに応じた追加提出'],
  'Sau thành lập': ['After formation', '設立後'],
  'Chữ ký số, tài khoản ngân hàng': ['Digital signature and bank account', '電子署名と銀行口座'],
  'Đăng ký thuế và hóa đơn điện tử': ['Tax registration and e-invoices', '税務登録と電子インボイス'],
  'Lập lịch kê khai đầu tiên': ['Set up the first filing schedule', '最初の申告スケジュールの作成'],
  'Trao đổi kế hoạch': ['Discuss the plan', '計画の打ち合わせ'],
  'Hỏi về sản phẩm, người góp vốn và quy mô dự kiến.': [
    'We ask about your products, investors and planned size.',
    '商品、出資者、予定規模について伺います。',
  ],
  'Đề xuất loại hình': ['Recommend a company type', '会社形態のご提案'],
  'Nêu ưu điểm, hạn chế và phần việc phải làm của từng lựa chọn.': [
    'We set out the advantages, limits and work involved in each option.',
    '選択肢ごとに利点、制約、必要な作業をご説明します。',
  ],
  'Soạn và nộp hồ sơ': ['Draft and submit the file', '書類の作成と提出'],
  'Bạn kiểm tra thông tin, ký và chúng tôi theo dõi đến khi có kết quả.': [
    'You check the details and sign, and we follow it through to the result.',
    '内容をご確認・ご署名いただき、結果が出るまで私たちが対応します。',
  ],
  'Thiết lập ban đầu': ['Initial setup', '初期設定'],
  'Hoàn thành chữ ký số, thuế, hóa đơn và các đăng ký liên quan.': [
    'We complete the digital signature, tax, invoices and related registrations.',
    '電子署名、税務、請求書、関連する登録を済ませます。',
  ],
  'Bàn giao': ['Handover', '引き渡し'],
  'Giao hồ sơ gốc, danh sách tài khoản và lịch nghĩa vụ sắp tới.': [
    'You receive the original file, a list of accounts and a calendar of upcoming obligations.',
    '書類の原本、アカウント一覧、今後の義務の予定表をお渡しします。',
  ],
  'Chọn đúng ngay từ đầu': ['Right from the start', '最初から適切な選択'],
  'Giảm việc phải thay đổi đăng ký sau vài tháng.': [
    'Less need to change your registration a few months later.',
    '数か月後の登記変更を減らせます。',
  ],
  'Biết đủ việc cần làm': ['Know everything to be done', 'やるべきことがすべてわかる'],
  'Danh sách sau thành lập có thời hạn rõ ràng.': [
    'The post-formation list has clear deadlines.',
    '設立後の一覧には明確な期限があります。',
  ],
  'Hoạt động đúng quy định': ['Operate in compliance', '規定に沿った事業運営'],
  'Hóa đơn và thuế được thiết lập trước giao dịch đầu tiên.': [
    'Invoices and tax are set up before the first transaction.',
    '最初の取引の前に請求書と税務の準備を整えます。',
  ],
  'Có người hỏi khi vướng': ['Someone to ask', '相談できる相手がいる'],
  'Đầu mối phụ trách tiếp tục hỗ trợ trong giai đoạn đầu.': [
    'Your contact continues to support you in the early stage.',
    '担当者が初期段階も引き続きサポートします。',
  ],
  'Nên mở công ty hay đăng ký hộ kinh doanh?': [
    'Should I open a company or register a household business?',
    '会社設立と個人事業の登録、どちらがよいですか？',
  ],
  'Tùy quy mô, nhu cầu xuất hóa đơn, số người góp vốn và mức trách nhiệm bạn muốn nhận. Chúng tôi so sánh theo kế hoạch cụ thể của bạn.':
    [
      'It depends on size, invoicing needs, the number of investors and the liability you want to take on. We compare the options against your plan.',
      '規模、請求書発行の必要性、出資者の数、負いたい責任の範囲によります。具体的な計画に沿って比較します。',
    ],
  'Vốn điều lệ bao nhiêu là phù hợp?': [
    'How much charter capital is right?',
    '定款資本金はいくらが適切ですか？',
  ],
  'Nên dựa trên nhu cầu vốn thật và khả năng góp đủ đúng hạn. Một số ngành nghề có yêu cầu riêng về vốn.': [
    'Base it on your real funding needs and your ability to contribute in full on time. Some business lines have their own capital requirements.',
    '実際の資金需要と、期限内に全額を払い込めるかどうかを基準にします。業種によっては資本金の要件があります。',
  ],
  'Cần chuẩn bị giấy tờ gì?': ['What documents do I need?', 'どのような書類が必要ですか？'],
  'Giấy tờ định danh của người góp vốn, địa chỉ trụ sở và thông tin ngành nghề. Danh sách đầy đủ được gửi sau buổi trao đổi đầu tiên.':
    [
      'Identity documents of the investors, the head office address and details of your business lines. We send the full list after the first meeting.',
      '出資者の身分証明書、本店所在地、業種の情報です。最初の打ち合わせのあとに詳しい一覧をお送りします。',
    ],

  // Tư vấn tài chính
  'Chúng tôi đọc số liệu cùng bạn, tìm chỗ tiền đang kẹt và lập kế hoạch vài tháng tới đủ cụ thể để làm theo.':
    [
      'We read the figures with you, find where cash is stuck and draw up a plan for the coming months that is specific enough to follow.',
      '一緒に数字を読み、資金が滞っている箇所を見つけ、実行できる具体的な数か月の計画を立てます。',
    ],
  'Dịch vụ dành cho chủ doanh nghiệp cần quyết định dựa trên con số: giá bán, tuyển người, mở thêm điểm hay vay vốn. Chúng tôi bắt đầu từ sổ sách hiện có, sau đó lập mô hình đơn giản mà bạn tự cập nhật được.':
    [
      'This service is for owners who need to decide based on numbers: pricing, hiring, opening new locations or borrowing. We start from your existing books and build a simple model you can update yourself.',
      '価格、採用、出店、借入などを数字に基づいて判断したい経営者のためのサービスです。現在の帳簿から始め、ご自身で更新できる簡単なモデルを作成します。',
    ],
  'Có lãi trên sổ nhưng thiếu tiền': [
    'Profitable on paper but short of cash',
    '帳簿上は黒字なのに資金が足りない',
  ],
  'Tách lợi nhuận khỏi dòng tiền, chỉ ra tiền đang nằm ở công nợ hay hàng tồn.': [
    'We separate profit from cash flow and show whether cash is tied up in receivables or inventory.',
    '利益と資金の流れを分け、資金が売掛金と在庫のどちらに滞っているかを示します。',
  ],
  'Không rõ sản phẩm nào thật sự có lãi': [
    'Unclear which products really make money',
    'どの商品が本当に利益を出しているかわからない',
  ],
  'Phân bổ chi phí và tính biên lợi nhuận theo nhóm sản phẩm hoặc khách hàng.': [
    'We allocate costs and calculate margins by product or customer group.',
    '費用を配賦し、商品群や顧客群ごとの利益率を計算します。',
  ],
  'Chi phí tăng dần mà không ai để ý': ['Costs creep up unnoticed', '費用が気づかないうちに増えている'],
  'Đặt ngân sách theo nhóm và so sánh thực tế mỗi tháng.': [
    'We set budgets by group and compare them with actuals every month.',
    'グループごとに予算を設定し、毎月実績と比較します。',
  ],
  'Cần vay vốn nhưng chưa có kế hoạch': ['Need a loan but have no plan', '借入が必要だが計画がない'],
  'Lập dự báo dòng tiền và phương án trả nợ dựa trên giả định rõ ràng.': [
    'We prepare a cash flow forecast and repayment plan based on clear assumptions.',
    '明確な前提に基づき、資金繰り予測と返済計画を作成します。',
  ],
  'Nội dung tư vấn': ['What we advise on', 'ご相談の内容'],
  'Dòng tiền': ['Cash flow', '資金繰り'],
  'Dự báo thu chi theo tuần hoặc tháng': ['Weekly or monthly cash forecast', '週次・月次の収支予測'],
  'Theo dõi công nợ quá hạn': ['Tracking overdue receivables', '延滞債権の管理'],
  'Mức tiền dự phòng cần giữ': ['Cash reserve to keep', '確保すべき予備資金'],
  'Lợi nhuận': ['Profit', '利益'],
  'Biên lợi nhuận theo nhóm': ['Margin by group', 'グループ別の利益率'],
  'Điểm hòa vốn': ['Break-even point', '損益分岐点'],
  'Ngân sách và so sánh thực tế': ['Budget versus actuals', '予算と実績の比較'],
  'Kế hoạch vốn': ['Funding plan', '資金計画'],
  'Nhu cầu vốn theo kịch bản': ['Funding needs by scenario', 'シナリオ別の資金需要'],
  'So sánh các nguồn vốn': ['Comparing funding sources', '資金調達手段の比較'],
  'Tài liệu làm việc với bên cho vay': ['Documents for lenders', '貸し手向けの資料'],
  'Nghe mục tiêu': ['Listen to your goal', '目標の確認'],
  'Xác định quyết định bạn cần đưa ra và thời điểm.': [
    'We identify the decision you need to make and when.',
    '必要な判断とその時期を明確にします。',
  ],
  'Kiểm tra số liệu': ['Check the figures', '数字の確認'],
  'Đánh giá sổ sách có đủ tin cậy để phân tích hay chưa.': [
    'We assess whether the books are reliable enough to analyze.',
    '帳簿が分析に足る信頼性を備えているか評価します。',
  ],
  'Phân tích': ['Analyze', '分析'],
  'Tìm nguyên nhân chính và trình bày bằng vài con số trọng tâm.': [
    'We find the main causes and present them with a few key figures.',
    '主な原因を見つけ、要点となるいくつかの数字で示します。',
  ],
  'Lập phương án': ['Prepare options', '選択肢の作成'],
  'So sánh kịch bản, nêu giả định và rủi ro.': [
    'We compare scenarios and state the assumptions and risks.',
    'シナリオを比較し、前提とリスクを示します。',
  ],
  'Theo dõi': ['Follow up', 'フォローアップ'],
  'Gặp định kỳ để so kết quả với kế hoạch và điều chỉnh.': [
    'We meet regularly to compare results with the plan and adjust.',
    '定期的にお会いし、結果を計画と比べて調整します。',
  ],
  'Quyết định có căn cứ': ['Decisions with evidence', '根拠のある判断'],
  'Mỗi phương án đi kèm con số và giả định.': [
    'Every option comes with figures and assumptions.',
    'すべての選択肢に数字と前提を添えます。',
  ],
  'Nhìn trước điểm thiếu tiền': ['See cash gaps coming', '資金不足を事前に把握'],
  'Có thời gian đàm phán thay vì xử lý gấp.': [
    'You have time to negotiate instead of rushing.',
    '慌てて対処せず、交渉する時間が持てます。',
  ],
  'Biết nên cắt chi phí ở đâu': ['Know where to cut costs', '削るべき費用がわかる'],
  'Giữ phần tạo ra doanh thu, giảm phần không hiệu quả.': [
    'Keep what brings in revenue, reduce what does not work.',
    '売上を生む部分は残し、効果のない部分を減らします。',
  ],
  'Công cụ dùng tiếp được': ['Tools you can keep using', '使い続けられるツール'],
  'Bảng theo dõi được bàn giao kèm hướng dẫn.': [
    'Tracking sheets are handed over with instructions.',
    '管理表を使い方の説明とともにお渡しします。',
  ],
  'Doanh nghiệp nhỏ có cần tư vấn tài chính không?': [
    'Does a small business need financial advice?',
    '小さな会社にも財務アドバイスは必要ですか？',
  ],
  'Có ích khi bạn chuẩn bị quyết định lớn hoặc thường xuyên thiếu tiền dù bán được hàng. Phạm vi có thể chỉ gồm một vấn đề cụ thể.':
    [
      'It helps when you face a big decision or are often short of cash despite good sales. The scope can be a single issue.',
      '大きな決断を控えているときや、売れているのに資金が不足しがちなときに役立ちます。一つの課題だけでもご依頼いただけます。',
    ],
  'Sổ sách chưa chuẩn thì có tư vấn được không?': [
    'Can you advise if our books are not in order?',
    '帳簿が整っていなくても相談できますか？',
  ],
  'Có, nhưng cần chỉnh phần ảnh hưởng đến kết luận trước. Chúng tôi nói rõ mức tin cậy của số liệu trong báo cáo.':
    [
      'Yes, but the parts that affect the conclusions must be corrected first. Our report states how reliable the figures are.',
      '可能ですが、結論に影響する部分は先に修正が必要です。報告書には数字の信頼度を明記します。',
    ],
  'Có bảo đảm vay được vốn không?': [
    'Do you guarantee we will get a loan?',
    '融資が受けられることを保証しますか？',
  ],
  'Không. Quyết định thuộc về bên cho vay. Chúng tôi giúp số liệu và kế hoạch rõ ràng, đúng thực tế.': [
    'No. The decision belongs to the lender. We help make your figures and plan clear and true to reality.',
    'いいえ。決定するのは貸し手です。数字と計画を明確で実態に即したものにするお手伝いをします。',
  ],

  // Rà soát sổ sách
  'Chúng tôi kiểm tra độc lập sổ sách và tờ khai của các kỳ đã qua, xếp thứ tự rủi ro và cùng bạn xử lý từng phần.':
    [
      'We independently check the books and returns of past periods, rank the risks and work through them with you.',
      '過去の帳簿と申告書を独立した立場で確認し、リスクに優先順位を付け、一つずつ一緒に対処します。',
    ],
  'Dịch vụ dành cho doanh nghiệp vừa đổi kế toán, chuẩn bị làm việc với cơ quan thuế hoặc không chắc số liệu cũ có đúng không. Bạn nhận một báo cáo dễ đọc: sai ở đâu, ảnh hưởng thế nào, nên sửa gì trước.':
    [
      'This service is for businesses that have just changed accountants, are preparing to meet the tax authority or are unsure whether past figures are right. You receive a readable report: what is wrong, what it affects and what to fix first.',
      '会計担当者が交代した会社、税務当局への対応を控えた会社、過去の数字に不安のある会社のためのサービスです。どこが誤りで、どう影響し、何から直すべきかを読みやすい報告書でお渡しします。',
    ],
  'Người cũ nghỉ mà không bàn giao': [
    'The previous accountant left without a handover',
    '前任者が引き継ぎなしで退職した',
  ],
  'Dựng lại hồ sơ từ hóa đơn, sao kê và dữ liệu trên hệ thống thuế.': [
    'We rebuild the records from invoices, bank statements and data in the tax system.',
    '請求書、銀行明細、税務システムのデータから資料を復元します。',
  ],
  'Công nợ, hàng tồn âm hoặc treo lâu': [
    'Negative or long-outstanding balances and inventory',
    '債権債務や在庫のマイナス・長期滞留',
  ],
  'Truy về giao dịch gốc và đề xuất cách điều chỉnh có căn cứ.': [
    'We trace the original transactions and propose supported adjustments.',
    '元の取引までさかのぼり、根拠のある修正方法を提案します。',
  ],
  'Tờ khai và sổ kế toán không khớp': ['Returns and books do not match', '申告書と会計帳簿が一致しない'],
  'Đối chiếu theo từng kỳ, tính ảnh hưởng đến số thuế.': [
    'We reconcile period by period and calculate the effect on tax.',
    '期間ごとに照合し、税額への影響を計算します。',
  ],
  'Không biết nên sửa từ đâu': ['Not knowing where to start', 'どこから直せばよいかわからない'],
  'Xếp lỗi theo mức ảnh hưởng và thời hạn xử lý.': [
    'We rank errors by impact and deadline.',
    '影響の大きさと期限に応じて誤りを並べます。',
  ],
  'Phạm vi rà soát': ['Scope of the review', 'レビューの範囲'],
  'Chứng từ': ['Documents', '証憑'],
  'Hóa đơn đầu vào, đầu ra': ['Purchase and sales invoices', '仕入・売上の請求書'],
  'Hợp đồng, biên bản, phiếu thu chi': [
    'Contracts, records, receipts and payment vouchers',
    '契約書、記録、入出金伝票',
  ],
  'Bảng lương và bảo hiểm': ['Payroll and insurance records', '給与表と保険'],
  'Sổ kế toán': ['Accounting books', '会計帳簿'],
  'Tiền, công nợ, tồn kho': ['Cash, balances, inventory', '現預金、債権債務、在庫'],
  'Tài sản, chi phí trả trước': ['Assets and prepaid expenses', '資産、前払費用'],
  'Doanh thu và giá vốn': ['Revenue and cost of sales', '売上と原価'],
  'Hồ sơ thuế': ['Tax records', '税務資料'],
  'Tờ khai các kỳ': ['Returns for each period', '各期間の申告書'],
  'Quyết toán đã nộp': ['Finalizations already filed', '提出済みの確定申告'],
  'Thông báo của cơ quan thuế': ['Notices from the tax authority', '税務当局からの通知'],
  'Chốt phạm vi': ['Fix the scope', '範囲の確定'],
  'Thống nhất số năm, khoản mục và mục đích rà soát.': [
    'We agree on the years, items and purpose of the review.',
    '対象の年数、項目、目的を決めます。',
  ],
  'Thu thập hồ sơ': ['Collect the records', '資料の収集'],
  'Nhận dữ liệu qua biên bản và liệt kê phần còn thiếu.': [
    'We receive data under a record and list what is missing.',
    '受領書に基づいてデータを受け取り、不足分を一覧にします。',
  ],
  'Kiểm tra': ['Check', '確認'],
  'Đối chiếu ba nguồn: chứng từ, sổ kế toán và tờ khai.': [
    'We compare three sources: documents, books and returns.',
    '証憑、会計帳簿、申告書の三つを照合します。',
  ],
  'Báo cáo kết quả': ['Report the results', '結果の報告'],
  'Trình bày lỗi, mức ảnh hưởng và phương án xử lý.': [
    'We present the errors, their impact and how to handle them.',
    '誤り、その影響、対処方法をご説明します。',
  ],
  'Khắc phục': ['Fix', '是正'],
  'Điều chỉnh sổ, bổ sung chứng từ hoặc khai bổ sung nếu bạn yêu cầu.': [
    'We adjust the books, add documents or file amended returns at your request.',
    'ご依頼に応じて、帳簿の修正、証憑の補足、修正申告を行います。',
  ],
  'Biết đúng tình trạng': ['Know where you stand', '現状を正しく把握'],
  'Một báo cáo rõ ràng thay cho cảm giác không yên tâm.': [
    'A clear report instead of a nagging doubt.',
    '漠然とした不安が、明確な報告書に変わります。',
  ],
  'Xử lý đúng thứ tự': ['Fix things in the right order', '正しい順序で対処'],
  'Phần rủi ro lớn được giải quyết trước.': [
    'The biggest risks are resolved first.',
    'リスクの大きい部分から解決します。',
  ],
  'Người mới tiếp quản dễ hơn': ['An easier start for the next accountant', '後任者が引き継ぎやすい'],
  'Số dư đầu kỳ đã được kiểm tra và ghi chú.': [
    'Opening balances are checked and annotated.',
    '期首残高は確認済みで、注記も付いています。',
  ],
  'Chủ động trước kỳ kiểm tra': ['Prepared for an audit', '税務調査に先手を打つ'],
  'Hồ sơ và phần giải trình được chuẩn bị sẵn.': [
    'Files and explanations are ready in advance.',
    '資料と説明を事前に用意します。',
  ],
  'Rà soát khác kiểm toán ở điểm nào?': [
    'How is a review different from an audit?',
    'レビューと監査はどう違いますか？',
  ],
  'Rà soát giúp doanh nghiệp tìm và sửa sai sót nội bộ, không đưa ra ý kiến kiểm toán độc lập cho bên thứ ba.':
    [
      'A review helps you find and fix errors internally. It does not give an independent audit opinion to third parties.',
      'レビューは社内の誤りを見つけて直すためのもので、第三者に向けた独立監査意見を表明するものではありません。',
    ],
  'Nên rà soát bao nhiêu năm?': ['How many years should be reviewed?', '何年分をレビューすべきですか？'],
  'Thường bắt đầu từ các năm chưa được kiểm tra thuế hoặc từ lúc đổi kế toán. Chúng tôi đề xuất phạm vi sau khi xem hồ sơ ban đầu.':
    [
      'Usually from the years not yet audited by the tax authority, or from when the accountant changed. We suggest a scope after an initial look at your records.',
      '通常は、税務調査を受けていない年度、または会計担当者が交代した時点から始めます。最初に資料を拝見したうえで範囲をご提案します。',
    ],
  'Phát hiện sai sót thì có bắt buộc sửa ngay không?': [
    'Must errors be fixed right away?',
    '誤りが見つかったら、すぐに直す必要がありますか？',
  ],
  'Chúng tôi nêu nghĩa vụ và hệ quả của từng lỗi để bạn quyết định. Một số trường hợp nên khai bổ sung sớm.':
    [
      'We explain the obligation and consequence of each error so you can decide. In some cases an amended return should be filed early.',
      '誤りごとに義務と影響をご説明しますので、ご判断ください。早めの修正申告をお勧めする場合もあります。',
    ],

  // Tư vấn pháp lý về thuế
  'Chúng tôi tìm quy định áp dụng cho tình huống của bạn, giải thích bằng lời dễ hiểu và soạn văn bản khi cần làm việc với cơ quan thuế.':
    [
      'We find the rules that apply to your situation, explain them in plain words and draft documents when you need to deal with the tax authority.',
      'お客様の状況に適用される規定を調べ、わかりやすくご説明し、税務当局への対応が必要なときは文書を作成します。',
    ],
  'Dịch vụ dành cho doanh nghiệp gặp tình huống chưa rõ cách áp dụng quy định, nhận thông báo cần trả lời, hoặc muốn kiểm tra ảnh hưởng thuế trước khi ký hợp đồng. Ý kiến tư vấn được viết thành văn bản, có dẫn căn cứ.':
    [
      'This service is for businesses unsure how a rule applies, that have received a notice to answer, or that want to check the tax effect before signing a contract. Our advice is given in writing with its legal basis.',
      '規定の適用方法が不明な場合、回答が必要な通知を受けた場合、契約前に税務上の影響を確認したい場合のためのサービスです。助言は根拠を示して書面でお渡しします。',
    ],
  'Nhận thông báo mà không hiểu phải làm gì': [
    'Received a notice and unsure what to do',
    '通知を受けたが、何をすべきかわからない',
  ],
  'Giải thích nội dung, thời hạn trả lời và các lựa chọn.': [
    'We explain what it says, the deadline to respond and your options.',
    '内容、回答期限、選択肢をご説明します。',
  ],
  'Mỗi người hiểu quy định một kiểu': ['Everyone reads the rule differently', '規定の解釈が人によって異なる'],
  'Dẫn điều khoản đang có hiệu lực và nêu rõ điểm còn khác nhau.': [
    'We cite the provisions in force and point out where views differ.',
    '現行の条項を示し、見解が分かれる点を明確にします。',
  ],
  'Ký hợp đồng rồi mới thấy phát sinh thuế': [
    'Discovering a tax cost after signing',
    '契約後に税負担が判明した',
  ],
  'Xem trước điều khoản có ảnh hưởng đến thuế và đề xuất cách viết rõ hơn.': [
    'We review clauses that affect tax beforehand and suggest clearer wording.',
    '税に影響する条項を事前に確認し、より明確な表現を提案します。',
  ],
  'Không đồng ý với kết luận kiểm tra': [
    'Disagreeing with an audit conclusion',
    '税務調査の結論に同意できない',
  ],
  'Đánh giá căn cứ, soạn giải trình và nêu thủ tục khiếu nại theo quy định.': [
    'We assess the grounds, draft an explanation and set out the appeal procedure under the rules.',
    '根拠を検討し、説明文書を作成し、規定に沿った不服申立ての手続きをご案内します。',
  ],
  'Nội dung hỗ trợ': ['What we help with', 'サポートの内容'],
  'Hỏi đáp': ['Questions and answers', '質疑応答'],
  'Xác định quy định áp dụng': ['Identify the applicable rules', '適用される規定の確認'],
  'Trả lời bằng văn bản': ['Answer in writing', '書面での回答'],
  'Cập nhật khi quy định thay đổi': ['Update you when rules change', '規定変更時のお知らせ'],
  'Giao dịch': ['Transactions', '取引'],
  'Ảnh hưởng thuế của hợp đồng': ['Tax effect of contracts', '契約の税務上の影響'],
  'Giao dịch với bên nước ngoài': ['Transactions with foreign parties', '海外との取引'],
  'Thay đổi cơ cấu doanh nghiệp': ['Changes in company structure', '組織再編'],
  'Làm việc với cơ quan thuế': ['Dealing with the tax authority', '税務当局への対応'],
  'Soạn công văn hỏi hoặc trả lời': ['Draft inquiry or reply letters', '照会・回答文書の作成'],
  'Chuẩn bị hồ sơ giải trình': ['Prepare explanation files', '説明資料の準備'],
  'Theo dõi thời hạn phản hồi': ['Track response deadlines', '回答期限の管理'],
  'Nghe tình huống': ['Listen to the situation', '状況の確認'],
  'Thu thập tài liệu và làm rõ câu hỏi cần trả lời.': [
    'We collect documents and clarify the question to be answered.',
    '資料を集め、答えるべき問いを明確にします。',
  ],
  'Tra cứu căn cứ': ['Research the legal basis', '根拠の調査'],
  'Tìm văn bản đang có hiệu lực và hướng dẫn liên quan.': [
    'We find the regulations in force and related guidance.',
    '現行の法令と関連する指針を調べます。',
  ],
  'Phân tích phương án': ['Analyze the options', '選択肢の分析'],
  'Nêu từng lựa chọn, rủi ro và chi phí thuế.': [
    'We set out each option with its risks and tax cost.',
    '選択肢ごとにリスクと税負担を示します。',
  ],
  'Gửi ý kiến tư vấn': ['Send our advice', '助言の提出'],
  'Văn bản ngắn gọn, có kết luận và căn cứ.': [
    'A short document with a conclusion and its basis.',
    '結論と根拠を記した簡潔な文書です。',
  ],
  'Hỗ trợ thực hiện': ['Help you act on it', '実行の支援'],
  'Soạn công văn, hoàn thiện hồ sơ và theo dõi kết quả.': [
    'We draft letters, complete the file and follow the result.',
    '文書を作成し、資料を整え、結果を確認します。',
  ],
  'Có căn cứ để quyết định': ['A basis for your decision', '判断の根拠'],
  'Kết luận đi kèm điều khoản cụ thể.': [
    'Conclusions come with specific provisions.',
    '結論には具体的な条項を添えます。',
  ],
  'Trả lời đúng hạn': ['Replies on time', '期限内の回答'],
  'Thời hạn của từng thông báo đều được theo dõi.': [
    'The deadline of every notice is tracked.',
    'すべての通知の期限を管理します。',
  ],
  'Phát hiện rủi ro trước khi ký': ['Spot risks before signing', '契約前にリスクを発見'],
  'Vấn đề thuế được xem xét cùng lúc với thương mại.': [
    'Tax is considered together with the commercial terms.',
    '商取引の条件とあわせて税務も検討します。',
  ],
  'Dễ trao đổi nội bộ': ['Easy to share internally', '社内で共有しやすい'],
  'Văn bản viết để người không chuyên cũng hiểu.': [
    'Written so that non-specialists can understand.',
    '専門家でなくても理解できる文書です。',
  ],
  'Có tư vấn một câu hỏi riêng lẻ không?': [
    'Can I ask a single question?',
    '一つの質問だけでも相談できますか？',
  ],
  'Có. Bạn mô tả tình huống, chúng tôi báo phạm vi và phí trước khi bắt đầu.': [
    'Yes. You describe the situation, and we tell you the scope and fee before starting.',
    'はい。状況をお聞かせいただければ、開始前に範囲と料金をお知らせします。',
  ],
  'Ý kiến tư vấn có thay cho trả lời của cơ quan thuế không?': [
    'Does your advice replace a reply from the tax authority?',
    '助言は税務当局の回答の代わりになりますか？',
  ],
  'Không. Với vấn đề còn nhiều cách hiểu, chúng tôi đề xuất gửi văn bản hỏi cơ quan có thẩm quyền.': [
    'No. Where a matter can be read in several ways, we recommend a written inquiry to the competent authority.',
    'いいえ。解釈が分かれる問題については、所轄官庁への書面による照会をお勧めします。',
  ],
  'Công ty có đại diện doanh nghiệp tại tòa án không?': [
    'Do you represent businesses in court?',
    '裁判で会社を代理してもらえますか？',
  ],
  'Cách gửi được thống nhất khi bắt đầu hợp đồng, theo cách doanh nghiệp của bạn đang lưu chứng từ. Người phụ trách sẽ hướng dẫn cụ thể.':
    [
      'We agree on the method when the contract starts, based on how your business stores its documents. The person in charge will guide you.',
      '送付方法は、契約開始時に貴社の書類の保管方法に合わせて決めます。担当者が具体的にご案内します。',
    ],
  'Việc tranh tụng cần luật sư hoặc tổ chức hành nghề luật phụ trách. Chúng tôi hỗ trợ phần số liệu, sổ sách và hồ sơ thuế liên quan.':
    [
      'Litigation must be handled by a lawyer or a law practice. We support the related figures, books and tax files.',
      '訴訟は弁護士または法律事務所が担当する必要があります。当社は関連する数値、帳簿、税務書類の面でサポートします。',
    ],
};
