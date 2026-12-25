import type { Dictionary } from '../translator';

/** Nội dung các trang ngành nghề. Bản dịch cũng cần kế toán trưởng duyệt như bản tiếng Việt. */
export const industries: Dictionary = {
  // Trang danh sách
  'Kế toán cho thương mại, sản xuất, xây dựng, công nghệ, dịch vụ, nhà hàng và khách sạn: việc cần theo dõi, chứng từ cần giữ, lỗi thường gặp.':
    [
      'Accounting for trading, manufacturing, construction, technology, services, restaurants and hotels: what to watch, which documents to keep and common mistakes.',
      '商業、製造、建設、IT、サービス、飲食・ホテル業の会計。注意すべき点、保管すべき証憑、よくある誤りをまとめました。',
    ],
  'Mỗi ngành có một cách ghi sổ riêng': [
    'Every industry keeps its books differently',
    '業種が変われば、帳簿のつけ方も変わる',
  ],
  'Chọn ngành của bạn để xem việc cần theo dõi sát, chứng từ cần giữ và lỗi thường gặp.': [
    'Choose your industry to see what to watch closely, which documents to keep and the common mistakes.',
    '業種を選ぶと、特に注意すべき点、保管すべき証憑、よくある誤りをご覧いただけます。',
  ],
  'Bốn điều chúng tôi hỏi trước khi nhận việc': [
    'Four things we ask before taking on the work',
    'お引き受けの前に伺う4つのこと',
  ],
  'Tiền về từ đâu?': ['Where does the money come from?', '売上はどこから入りますか？'],
  'Bán lẻ, bán theo hợp đồng, qua sàn hay cho khách nước ngoài. Câu trả lời quyết định cách ghi doanh thu.': [
    'Retail, contracts, online marketplaces or foreign clients. The answer decides how revenue is recorded.',
    '小売、契約販売、ECモール、海外のお客様など。その答えによって売上の計上方法が決まります。',
  ],
  'Chi phí lớn nhất là gì?': ['What is the biggest cost?', '最も大きな費用は何ですか？'],
  'Hàng hóa, nguyên liệu, nhân công hay thuê ngoài, và hiện đã có chứng từ đến đâu.': [
    'Goods, materials, labor or subcontracting, and how well it is documented today.',
    '商品、原材料、人件費、外注費のどれか、また証憑がどこまで揃っているかを伺います。',
  ],
  'Ai đang giữ chứng từ?': ['Who keeps the documents?', '証憑は誰が保管していますか？'],
  'Một người phụ trách, hay nằm rải rác ở cửa hàng, công trình, chi nhánh.': [
    'One person in charge, or scattered across shops, sites and branches.',
    '担当者が一人で管理しているか、店舗、現場、支店に分散しているかを確認します。',
  ],
  'Hạn nộp gần nhất là khi nào?': ['When is the next deadline?', '直近の提出期限はいつですか？'],
  'Chúng tôi làm trước phần gấp, rồi mới sắp xếp lại phần còn lại.': [
    'We handle the urgent part first, then put the rest in order.',
    '急ぎの部分を先に対応し、残りはその後に整理します。',
  ],
  'Không thấy ngành của bạn?': ['Cannot find your industry?', 'お客様の業種が見つかりませんか？'],
  'Để lại số điện thoại và mô tả ngắn việc kinh doanh. Chúng tôi sẽ nói rõ có phù hợp để nhận hay không.': [
    'Leave your phone number and a short description of your business. We will tell you clearly whether we are the right fit.',
    '電話番号と事業の簡単な説明をお残しください。お引き受けできるかどうかをはっきりお伝えします。',
  ],

  // Khung trang chi tiết
  'Việc cần theo dõi sát': ['What to watch closely', '特に注意すべき点'],
  'Chứng từ cần giữ': ['Documents to keep', '保管すべき証憑'],
  'Xem chứng từ cần giữ': ['See documents to keep', '保管すべき証憑を見る'],
  'Dịch vụ thường dùng trong ngành này': [
    'Services often used in this industry',
    'この業種でよく利用されるサービス',
  ],

  // Dùng chung giữa các ngành
  'Hóa đơn mua vào, bán ra': ['Purchase and sales invoices', '仕入・売上の請求書'],
  'Sao kê ngân hàng': ['Bank statements', '銀行取引明細書'],

  // Thương mại
  'Kế toán cho doanh nghiệp thương mại': ['Accounting for trading companies', '商業・卸小売業の会計'],
  'Hàng vào, hàng ra và công nợ thay đổi mỗi ngày. Chúng tôi giữ số liệu kho, hóa đơn và tiền khớp nhau để bạn biết đơn hàng nào thật sự có lãi.':
    [
      'Stock and balances change every day. We keep inventory, invoices and cash in agreement so you know which orders really make money.',
      '商品の入出庫も債権債務も毎日動きます。在庫、請求書、入出金を一致させ、本当に利益の出ている取引が分かるようにします。',
    ],
  'Chọn một phương pháp tính giá xuất kho và áp dụng nhất quán, cộng đủ chi phí vận chuyển, nhập khẩu vào giá hàng. Số trên sổ được đối chiếu với kiểm kê thực tế.':
    [
      'Choose one inventory costing method and apply it consistently, including freight and import costs in the cost of goods. Book figures are checked against physical counts.',
      '払出単価の計算方法を一つ選んで継続適用し、運賃や輸入費用も商品原価に含めます。帳簿の数量は実地棚卸と照合します。',
    ],
  'Theo dõi theo từng đối tượng và hạn thanh toán, gửi biên bản đối chiếu định kỳ để phát hiện chênh lệch sớm.':
    [
      'Track balances by partner and due date, and send regular confirmations to catch differences early.',
      '取引先ごと、支払期日ごとに管理し、定期的に残高確認書を送って差異を早期に見つけます。',
    ],
  'Mỗi chính sách bán hàng cần văn bản đi kèm và cách lập hóa đơn đúng. Thiếu một trong hai, doanh thu và thuế dễ bị lệch.':
    [
      'Every sales policy needs a written document and correct invoicing. Without either, revenue and tax can easily be misstated.',
      '販売施策ごとに、文書と正しい請求書の発行が必要です。どちらかが欠けると、売上と税額にずれが生じやすくなります。',
    ],
  'Phiếu nhập kho, phiếu xuất kho': ['Goods receipt and goods issue notes', '入庫伝票・出庫伝票'],
  'Hợp đồng, đơn đặt hàng, biên bản giao nhận': [
    'Contracts, purchase orders and delivery records',
    '契約書、発注書、受渡書',
  ],
  'Tờ khai hải quan nếu có hàng nhập khẩu': [
    'Customs declarations for imported goods',
    '輸入品がある場合は税関申告書',
  ],
  'Sao kê ngân hàng và biên bản đối chiếu công nợ': [
    'Bank statements and balance confirmations',
    '銀行取引明細書と残高確認書',
  ],
  'Kho thực tế lệch với sổ sách': ['Physical stock does not match the books', '実際の在庫と帳簿が合わない'],
  'Đối chiếu phiếu nhập, xuất với hóa đơn theo tháng, tìm nguyên nhân rồi mới điều chỉnh.': [
    'We match receipt and issue notes with invoices every month, and find the cause before adjusting.',
    '毎月、入出庫伝票と請求書を照合し、原因を突き止めてから修正します。',
  ],
  'Bán qua nhiều kênh, doanh thu không khớp': [
    'Several sales channels, revenue does not match',
    '複数の販路があり、売上が一致しない',
  ],
  'Đối chiếu báo cáo từng kênh với hóa đơn đã xuất và tiền về tài khoản.': [
    'We match each channel report with issued invoices and money received.',
    '販路ごとのレポートを、発行済みの請求書と入金額に照合します。',
  ],
  'Khách trả hàng, xử lý hóa đơn lúng túng': [
    'Goods are returned and invoicing is unclear',
    '返品時の請求書の扱いが分からない',
  ],
  'Hướng dẫn chứng từ cho từng trường hợp: trả một phần, trả toàn bộ hoặc đổi hàng.': [
    'We explain the documents for each case: partial return, full return or exchange.',
    '一部返品、全部返品、交換のそれぞれについて、必要な証憑をご案内します。',
  ],
  'Bán hàng trên sàn thương mại điện tử thì ghi doanh thu thế nào?': [
    'How is revenue from online marketplaces recorded?',
    'ECモールでの売上はどのように計上しますか？',
  ],
  'Doanh thu ghi theo giá bán cho khách, phí của sàn là chi phí riêng và cần có hóa đơn. Chúng tôi đối chiếu báo cáo của sàn với tiền thực nhận mỗi kỳ.':
    [
      'Revenue is recorded at the price paid by the customer. The marketplace fee is a separate cost and needs an invoice. We match marketplace reports with the money received each period.',
      '売上はお客様への販売価格で計上し、モールの手数料は別の費用として請求書が必要です。期ごとにモールのレポートと実際の入金額を照合します。',
    ],
  'Bao lâu nên kiểm kê kho một lần?': [
    'How often should we count stock?',
    '棚卸はどのくらいの頻度で行うべきですか？',
  ],
  'Ít nhất là trước khi khóa sổ cuối năm. Hàng có giá trị cao hoặc luân chuyển nhanh nên kiểm thường xuyên hơn.':
    [
      'At least once before the year-end close. High-value or fast-moving goods should be counted more often.',
      '少なくとも年度末の締めの前に一度行います。高額な商品や回転の速い商品は、より頻繁に行うことをお勧めします。',
    ],
  'Chồng hóa đơn, chứng từ chờ đối chiếu': [
    'A stack of invoices and documents to reconcile',
    '照合を待つ請求書と証憑の束',
  ],

  // Sản xuất
  'Kế toán cho doanh nghiệp sản xuất': ['Accounting for manufacturers', '製造業の会計'],
  'Giá thành sai thì giá bán cũng sai. Chúng tôi tập hợp chi phí theo từng sản phẩm để bạn biết đâu là mặt hàng nên làm tiếp.':
    [
      'If the product cost is wrong, the price is wrong too. We collect costs by product so you know which lines are worth continuing.',
      '原価が誤っていれば、販売価格も誤ります。製品ごとに原価を集計し、続けるべき製品が分かるようにします。',
    ],
  'Nguyên vật liệu, nhân công và chi phí chung được tập hợp theo sản phẩm hoặc đơn hàng, rồi phân bổ theo một tiêu thức giữ ổn định qua các kỳ.':
    [
      'Materials, labor and overheads are collected by product or order, then allocated on a basis that stays the same from period to period.',
      '材料費、労務費、間接費を製品または受注ごとに集計し、期を通じて一貫した基準で配賦します。',
    ],
  'Định mức do bộ phận sản xuất lập và doanh nghiệp ban hành. Mỗi kỳ so lượng dùng thực tế với định mức để giải thích phần chênh lệch.':
    [
      'Production sets the standards and the company issues them. Each period, actual usage is compared with the standard so differences can be explained.',
      '標準使用量は製造部門が作成し、会社が正式に定めます。期ごとに実際の使用量と比較し、差異を説明できるようにします。',
    ],
  'Cuối kỳ cần xác định phần việc chưa hoàn thành và tính khấu hao đúng thời gian sử dụng, vì cả hai đi thẳng vào giá thành.':
    [
      'At period end, unfinished work must be measured and depreciation charged over the correct useful life, because both go straight into product cost.',
      '期末には仕掛分を把握し、正しい耐用年数で減価償却を行います。どちらも製品原価に直接影響するためです。',
    ],
  'Hóa đơn mua nguyên vật liệu, máy móc': [
    'Invoices for materials and machinery',
    '原材料・機械の購入請求書',
  ],
  'Phiếu xuất kho theo lệnh sản xuất': ['Goods issue notes by production order', '製造指図ごとの出庫伝票'],
  'Bảng định mức nguyên vật liệu': ['Standard material usage tables', '原材料の標準使用量表'],
  'Bảng chấm công, bảng lương theo phân xưởng': [
    'Timesheets and payroll by workshop',
    '工場部門ごとの勤怠表と給与台帳',
  ],
  'Hồ sơ tài sản cố định và bảng khấu hao': [
    'Fixed asset files and depreciation schedules',
    '固定資産の資料と減価償却表',
  ],
  'Chỉ biết tổng chi phí, không biết giá thành từng sản phẩm': [
    'Total cost is known, but not the cost of each product',
    '総費用は分かるが、製品ごとの原価が分からない',
  ],
  'Thiết kế cách tập hợp chi phí theo sản phẩm hoặc đơn hàng, phù hợp với quy trình đang có.': [
    'We design cost collection by product or order that fits your current process.',
    '現在の工程に合わせて、製品別または受注別の原価集計方法を設計します。',
  ],
  'Nguyên liệu dùng vượt định mức, không có giải trình': [
    'Material usage above standard with no explanation',
    '原材料が標準使用量を超え、説明資料がない',
  ],
  'So sánh theo kỳ và lưu lý do cùng chứng từ, để giải thích được khi bị kiểm tra.': [
    'We compare each period and file the reasons with the documents, ready for an inspection.',
    '期ごとに比較し、理由を証憑とあわせて保管することで、調査の際に説明できるようにします。',
  ],
  'Bán phế liệu nhưng không ghi nhận': [
    'Scrap is sold but not recorded',
    'スクラップを売却したが記帳していない',
  ],
  'Theo dõi phế liệu thu hồi, xuất hóa đơn khi bán và ghi sổ đúng quy định.': [
    'We track recovered scrap, issue invoices on sale and record it as the rules require.',
    '回収したスクラップを管理し、売却時に請求書を発行して、規定どおりに記帳します。',
  ],
  'Gia công cho đơn vị khác thì kế toán có khác không?': [
    'Is accounting different when we process goods for others?',
    '受託加工の場合、会計処理は異なりますか？',
  ],
  'Có. Nguyên vật liệu do bên đặt gia công giao không phải tài sản của bạn, nên được theo dõi riêng và không tính vào giá trị hàng tồn kho.':
    [
      'Yes. Materials supplied by the customer are not your assets, so they are tracked separately and not included in your inventory value.',
      'はい。委託者から支給された原材料は貴社の資産ではないため、別に管理し、在庫の金額には含めません。',
    ],
  'Xưởng nhỏ có cần tính giá thành không?': [
    'Does a small workshop need product costing?',
    '小さな工場でも原価計算は必要ですか？',
  ],
  'Nên có, kể cả ở mức đơn giản. Khi ít sản phẩm, một bảng tập hợp chi phí theo tháng đã đủ để so với giá bán.':
    [
      'Yes, even in a simple form. With few products, one monthly cost sheet is enough to compare with selling prices.',
      '簡単な形でも行うことをお勧めします。製品が少なければ、月次の原価集計表が一枚あれば販売価格と比較できます。',
    ],
  'Máy tính bỏ túi trên bảng tính chi phí': [
    'A calculator on a cost worksheet',
    '原価計算表の上に置かれた電卓',
  ],

  // Xây dựng
  'Kế toán cho doanh nghiệp xây dựng': ['Accounting for construction companies', '建設業の会計'],
  'Mỗi công trình là một bài toán lãi lỗ riêng, kéo dài qua nhiều kỳ. Chúng tôi theo dõi chi phí, nghiệm thu và công nợ theo từng công trình.':
    [
      'Each project has its own profit and loss, spread over several periods. We track costs, acceptance and balances project by project.',
      '工事ごとに損益があり、複数の期にまたがります。原価、検収、債権債務を工事単位で管理します。',
    ],
  'Vật tư, nhân công, máy thi công và chi phí chung được gắn mã công trình ngay từ chứng từ gốc, để so được với dự toán.':
    [
      'Materials, labor, equipment and overheads are coded to a project from the original document, so they can be compared with the budget.',
      '資材、労務、建設機械、間接費は原始証憑の段階で工事コードを付け、予算と比較できるようにします。',
    ],
  'Thời điểm ghi doanh thu và xuất hóa đơn đi theo biên bản nghiệm thu, không theo ngày nhận tiền. Tiền tạm ứng được theo dõi riêng.':
    [
      'Revenue and invoices follow the acceptance record, not the date money arrives. Advances are tracked separately.',
      '売上計上と請求書発行の時期は、入金日ではなく検収書に従います。前受金は別に管理します。',
    ],
  'Mỗi tổ đội cần hợp đồng, bảng chấm công và chứng từ chi trả. Phần thuế thu nhập cá nhân được tính cho từng người.':
    [
      'Every crew needs contracts, timesheets and payment records. Personal income tax is calculated for each person.',
      '作業班ごとに契約書、勤怠表、支払証憑が必要です。個人所得税は一人ずつ計算します。',
    ],
  'Hợp đồng, phụ lục và dự toán': ['Contracts, appendices and budgets', '契約書、付属書、工事予算書'],
  'Biên bản nghiệm thu, hồ sơ quyết toán khối lượng': [
    'Acceptance records and final quantity statements',
    '検収書、出来高の精算資料',
  ],
  'Hóa đơn vật tư, phiếu giao hàng tại công trình': [
    'Material invoices and site delivery notes',
    '資材の請求書、現場での納品書',
  ],
  'Hợp đồng và bảng lương nhân công thời vụ': [
    'Seasonal labor contracts and payroll',
    '臨時作業員の契約書と給与台帳',
  ],
  'Hợp đồng, hóa đơn của nhà thầu phụ': ['Subcontractor contracts and invoices', '下請業者の契約書と請求書'],
  'Chi phí các công trình lẫn vào nhau': [
    'Costs of different projects are mixed together',
    '工事ごとの費用が混ざっている',
  ],
  'Đặt mã cho từng công trình và phân loại chứng từ ngay khi nhận.': [
    'We give each project a code and sort documents as soon as they arrive.',
    '工事ごとにコードを設定し、証憑は受領時に分類します。',
  ],
  'Vật tư mua tại chỗ, thiếu hóa đơn': [
    'Materials bought on site without invoices',
    '現場で購入した資材の請求書がない',
  ],
  'Báo phần thiếu trong tháng để kịp bổ sung, và nêu rõ khoản nào khó được tính vào chi phí được trừ.': [
    'We report what is missing within the month while it can still be fixed, and say which items are unlikely to be deductible.',
    '不足分を当月中にお知らせして補えるようにし、損金に認められにくい費用も明確にお伝えします。',
  ],
  'Nghiệm thu xong nhưng xuất hóa đơn chậm': [
    'Work is accepted but invoices are issued late',
    '検収後の請求書発行が遅れる',
  ],
  'Theo dõi lịch nghiệm thu của từng công trình và nhắc xuất hóa đơn đúng thời điểm.': [
    'We follow the acceptance schedule of each project and remind you to invoice on time.',
    '工事ごとの検収予定を管理し、適切な時期に請求書の発行をお知らせします。',
  ],
  'Công trình ở tỉnh khác thì khai thuế ở đâu?': [
    'Where do we file tax for a project in another province?',
    '他の省で行う工事の税務申告はどこで行いますか？',
  ],
  'Có thể phát sinh nghĩa vụ khai hoặc nộp thuế tại nơi có công trình. Chúng tôi kiểm tra theo hợp đồng và quy định hiện hành trước khi bắt đầu thi công.':
    [
      'You may have to file or pay tax where the project is located. We check this against the contract and current rules before work begins.',
      '工事の所在地で申告または納税の義務が生じる場合があります。着工前に、契約と現行の規定に基づいて確認します。',
    ],
  'Công trình kéo dài nhiều năm thì báo cáo lãi lỗ thế nào?': [
    'How is profit reported on projects lasting several years?',
    '複数年にわたる工事の損益はどう報告しますか？',
  ],
  'Doanh thu và chi phí được ghi theo phần khối lượng đã hoàn thành trong từng năm. Phần dở dang được theo dõi riêng đến khi nghiệm thu.':
    [
      'Revenue and costs are recorded for the work completed in each year. Work in progress is tracked separately until acceptance.',
      '各年に完成した出来高に応じて売上と原価を計上します。仕掛分は検収まで別に管理します。',
    ],

  // Công nghệ
  'Kế toán cho doanh nghiệp công nghệ': ['Accounting for technology companies', 'IT・テクノロジー企業の会計'],
  'Doanh thu đến từ thuê bao, dự án và khách nước ngoài, còn chi phí phần lớn là con người. Chúng tôi sắp xếp số liệu để bạn và nhà đầu tư cùng đọc được.':
    [
      'Revenue comes from subscriptions, projects and foreign clients, while most costs are people. We organize the figures so both you and investors can read them.',
      '売上はサブスクリプション、プロジェクト、海外のお客様から生まれ、費用の多くは人件費です。経営者にも投資家にも読める形に数値を整理します。',
    ],
  'Phí thuê bao được phân bổ theo thời gian sử dụng, còn dự án ghi theo phần việc khách đã nghiệm thu.': [
    'Subscription fees are spread over the period of use, while project revenue follows the work accepted by the client.',
    'サブスクリプション料金は利用期間に応じて配分し、プロジェクトはお客様が検収した部分に応じて計上します。',
  ],
  'Tách phần nghiên cứu, phần phát triển và phần vận hành, vì không phải khoản nào cũng được ghi thành tài sản.':
    [
      'Separate research, development and operations, because not every cost can be recorded as an asset.',
      'すべての費用を資産に計上できるわけではないため、研究、開発、運用を分けて管理します。',
    ],
  'Hợp đồng, chứng từ thanh toán qua ngân hàng và tỷ giá cần đủ để xác định thuế suất và nghĩa vụ thuế nhà thầu.':
    [
      'Contracts, bank payment records and exchange rates must be complete to determine the tax rate and any foreign contractor tax.',
      '税率と外国契約者税の義務を判断するには、契約書、銀行経由の支払証憑、為替レートを揃えておく必要があります。',
    ],
  'Hợp đồng phần mềm, phụ lục và biên bản nghiệm thu': [
    'Software contracts, appendices and acceptance records',
    'ソフトウェア契約書、付属書、検収書',
  ],
  'Báo cáo doanh thu từ cổng thanh toán, kho ứng dụng': [
    'Revenue reports from payment gateways and app stores',
    '決済サービスやアプリストアの売上レポート',
  ],
  'Hóa đơn dịch vụ đám mây, phần mềm, quảng cáo': [
    'Invoices for cloud services, software and advertising',
    'クラウド、ソフトウェア、広告の請求書',
  ],
  'Hợp đồng lao động, hợp đồng cộng tác viên': [
    'Employment and freelancer contracts',
    '労働契約書、業務委託契約書',
  ],
  'Chứng từ thanh toán quốc tế': ['International payment records', '海外送金の証憑'],
  'Thu tiền cả năm, ghi hết doanh thu một lần': [
    'A full year is billed and recorded as revenue at once',
    '年間料金を一括で売上に計上している',
  ],
  'Lập bảng phân bổ doanh thu theo tháng cho từng hợp đồng.': [
    'We prepare a monthly revenue schedule for each contract.',
    '契約ごとに月次の売上配分表を作成します。',
  ],
  'Mua dịch vụ nước ngoài, không rõ thuế nhà thầu': [
    'Buying foreign services, unsure about contractor tax',
    '海外サービスの購入時、外国契約者税の扱いが不明',
  ],
  'Rà từng nhà cung cấp, xác định bên nào khai và nộp thuế theo quy định hiện hành.': [
    'We review each supplier and determine who files and pays the tax under current rules.',
    '仕入先ごとに確認し、現行の規定に基づいてどちらが申告・納税するかを判断します。',
  ],
  'Chuẩn bị gọi vốn nhưng sổ sách rời rạc': [
    'Preparing to raise capital with scattered records',
    '資金調達を控えているが、帳簿がまとまっていない',
  ],
  'Rà soát số liệu cũ và lập bộ báo cáo thống nhất trước khi gửi nhà đầu tư.': [
    'We review past figures and prepare one consistent set of reports before you send them to investors.',
    '過去の数値を見直し、投資家に提出する前に統一された報告書一式を作成します。',
  ],
  'Công ty phần mềm có được ưu đãi thuế không?': [
    'Do software companies get tax incentives?',
    'ソフトウェア会社は税制優遇を受けられますか？',
  ],
  'Có thể, tùy loại sản phẩm, quy trình thực hiện và hồ sơ chứng minh. Chúng tôi đối chiếu điều kiện hiện hành với hoạt động thực tế trước khi kết luận.':
    [
      'Possibly, depending on the product, the production process and supporting records. We compare current conditions with your actual activity before giving a conclusion.',
      '製品の種類、開発工程、証明資料によっては可能です。現行の条件と実際の事業内容を照合したうえで結論をお伝えします。',
    ],
  'Trả tiền cho cộng tác viên cần giấy tờ gì?': [
    'What documents are needed to pay freelancers?',
    '業務委託先への支払いにはどのような書類が必要ですか？',
  ],
  'Thường cần hợp đồng, biên bản nghiệm thu công việc, chứng từ chuyển khoản và phần khấu trừ thuế thu nhập cá nhân nếu thuộc diện.':
    [
      'Usually a contract, a record of accepted work, proof of bank transfer and personal income tax withholding where it applies.',
      '通常は契約書、業務の検収書、振込の証憑が必要で、該当する場合は個人所得税の源泉徴収も行います。',
    ],
  'Biểu đồ số liệu trên màn hình máy tính': [
    'Charts on a laptop screen',
    'ノートパソコンの画面に表示されたグラフ',
  ],

  // Dịch vụ
  'Kế toán cho doanh nghiệp dịch vụ': ['Accounting for service companies', 'サービス業の会計'],
  'Không có kho hàng, nhưng doanh thu nhận trước và chi phí nhân sự cần được ghi đúng kỳ. Chúng tôi giúp bạn thấy hợp đồng nào đang mang lại lợi nhuận.':
    [
      'There is no warehouse, but advance revenue and staff costs must be recorded in the right period. We help you see which contracts make a profit.',
      '在庫はなくても、前受収益と人件費は正しい期に計上する必要があります。どの契約が利益を生んでいるかを見えるようにします。',
    ],
  'Tiền khách trả trước được ghi dần theo phần dịch vụ đã cung cấp, để lãi lỗ từng tháng phản ánh đúng việc đã làm.':
    [
      'Advance payments become revenue as the service is delivered, so each month shows the work actually done.',
      '前受金は提供したサービスに応じて順次売上に計上し、毎月の損益が実際の業務を反映するようにします。',
    ],
  'Lương, thưởng, phụ cấp và bảo hiểm cần khớp giữa hợp đồng, quy chế lương và số thực trả.': [
    'Salaries, bonuses, allowances and insurance must agree between contracts, the pay policy and actual payments.',
    '給与、賞与、手当、保険は、契約書、給与規程、実際の支給額が一致している必要があります。',
  ],
  'Công tác phí, tiếp khách và thuê ngoài là những khoản dễ thiếu hồ sơ. Quy định nội bộ rõ ràng giúp giữ được chi phí hợp lệ.':
    [
      'Travel, entertainment and outsourcing often lack documents. Clear internal rules help keep these expenses valid.',
      '出張費、接待費、外注費は資料が不足しがちです。社内規程を明確にすることで、費用の有効性を保てます。',
    ],
  'Hợp đồng dịch vụ và biên bản nghiệm thu': [
    'Service contracts and acceptance records',
    'サービス契約書と検収書',
  ],
  'Quy chế lương, thưởng và bảng lương': ['Salary and bonus policy, and payroll', '給与・賞与規程と給与台帳'],
  'Quy định công tác phí, giấy đi đường': [
    'Travel expense policy and travel orders',
    '出張旅費規程、出張命令書',
  ],
  'Hóa đơn thuê văn phòng, thuê ngoài': [
    'Office rent and outsourcing invoices',
    'オフィス賃料・外注費の請求書',
  ],
  'Tháng lãi lớn, tháng lỗ sâu dù công việc đều': [
    'Big profits one month and losses the next, with steady work',
    '業務量は一定なのに、月ごとの損益が大きく変動する',
  ],
  'Phân bổ doanh thu và chi phí trả trước theo đúng thời gian thực hiện hợp đồng.': [
    'We spread revenue and prepaid costs over the actual contract period.',
    '売上と前払費用を、契約の履行期間に応じて配分します。',
  ],
  'Nhiều khoản chi không đủ chứng từ': ['Many expenses lack documents', '証憑の足りない支出が多い'],
  'Lập danh sách chứng từ cần có cho từng loại chi và kiểm tra ngay trong tháng.': [
    'We list the documents needed for each type of expense and check them within the month.',
    '支出の種類ごとに必要な証憑の一覧を作成し、当月中に確認します。',
  ],
  'Không biết hợp đồng nào có lãi': [
    'Not knowing which contracts are profitable',
    'どの契約が利益を出しているか分からない',
  ],
  'Gắn thời gian nhân sự và chi phí trực tiếp vào từng hợp đồng để so sánh.': [
    'We assign staff time and direct costs to each contract so they can be compared.',
    '従業員の作業時間と直接費を契約ごとに割り当て、比較できるようにします。',
  ],
  'Khách trả tiền trước thì xuất hóa đơn khi nào?': [
    'When do we invoice an advance payment?',
    '前払いを受けた場合、請求書はいつ発行しますか？',
  ],
  'Với dịch vụ, nhiều trường hợp phải lập hóa đơn ngay khi thu tiền, trừ một số khoản đặt cọc, tạm ứng theo quy định. Chúng tôi xem hợp đồng cụ thể để xác định.':
    [
      'For services, an invoice is often required when the money is collected, except for certain deposits and advances defined by the rules. We check the contract to decide.',
      'サービス業では、規定で認められた一部の保証金や前渡金を除き、入金時に請求書の発行が必要な場合が多くあります。契約内容を確認して判断します。',
    ],
  'Công ty chỉ vài nhân viên có cần quy chế lương không?': [
    'Does a company with a few employees need a pay policy?',
    '従業員が数名の会社にも給与規程は必要ですか？',
  ],
  'Nên có. Quy chế là căn cứ cho các khoản thưởng, phụ cấp khi tính chi phí được trừ và khi làm việc với cơ quan thuế.':
    [
      'Yes, we recommend it. The policy supports bonuses and allowances when calculating deductible expenses and when working with the tax authority.',
      '作成をお勧めします。規程は、賞与や手当を損金に算入する際や、税務当局に説明する際の根拠になります。',
    ],
  'Ký hợp đồng dịch vụ': ['Signing a service contract', 'サービス契約書への署名'],

  // Nhà hàng và khách sạn
  'Kế toán cho nhà hàng và khách sạn': ['Accounting for restaurants and hotels', '飲食店・ホテルの会計'],
  'Giao dịch nhỏ nhưng nhiều, nguyên liệu dễ hỏng và nhân viên làm theo ca. Chúng tôi đối chiếu máy bán hàng, hóa đơn và tiền để số liệu cuối ngày khớp nhau.':
    [
      'Many small transactions, perishable ingredients and staff on shifts. We match the point of sale, invoices and cash so the day closes with one set of figures.',
      '少額で多数の取引、傷みやすい食材、シフト制の従業員。レジ、請求書、現金を照合し、一日の終わりに数値が一致するようにします。',
    ],
  'Dữ liệu bán hàng trên máy, hóa đơn gửi cơ quan thuế và tiền thu được phải là cùng một con số khi chốt ca.':
    [
      'Sales on the machine, invoices sent to the tax authority and money collected must show the same figure at the end of a shift.',
      'レジの売上データ、税務当局に送信した請求書、受け取った金額は、シフトの締めで同じ数値でなければなりません。',
    ],
  'Định lượng từng món và tỷ lệ hao hụt được ghi thành văn bản, rồi so với lượng mua vào mỗi kỳ.': [
    'Portions for each dish and wastage rates are written down, then compared with purchases each period.',
    'メニューごとの分量とロス率を文書にし、期ごとに仕入量と比較します。',
  ],
  'Hợp đồng, bảng chấm công theo ca và phần bảo hiểm, thuế thu nhập cá nhân cần rõ cho từng nhóm lao động.': [
    'Contracts, shift timesheets, insurance and personal income tax must be clear for each group of workers.',
    '契約書、シフトの勤怠表、保険、個人所得税を、雇用形態ごとに明確にする必要があります。',
  ],
  'Báo cáo bán hàng theo ca từ máy tính tiền': [
    'Shift sales reports from the cash register',
    'レジのシフト別売上レポート',
  ],
  'Hóa đơn, bảng kê mua nguyên liệu': [
    'Invoices and purchase lists for ingredients',
    '食材仕入の請求書と購入明細書',
  ],
  'Bảng định lượng món ăn, biên bản hủy hàng hỏng': [
    'Portion sheets and spoilage records',
    'メニューの分量表、廃棄記録',
  ],
  'Bảng chấm công theo ca, bảng lương': ['Shift timesheets and payroll', 'シフトの勤怠表、給与台帳'],
  'Báo cáo đặt phòng từ các kênh trực tuyến': [
    'Booking reports from online channels',
    'オンライン予約サイトの予約レポート',
  ],
  'Tiền cuối ngày không khớp máy bán hàng': [
    'Cash at day end does not match the point of sale',
    '一日の終わりの現金がレジと合わない',
  ],
  'Lập mẫu chốt ca thống nhất cho tiền mặt, thẻ, chuyển khoản và ứng dụng giao đồ ăn.': [
    'We set up one closing form covering cash, cards, transfers and delivery apps.',
    '現金、カード、振込、デリバリーアプリをまとめた統一の締め表を用意します。',
  ],
  'Mua thực phẩm ở chợ, không có hóa đơn': [
    'Food bought at the market without invoices',
    '市場で仕入れた食材に請求書がない',
  ],
  'Hướng dẫn lập bảng kê khi được phép và ưu tiên nhà cung cấp xuất được hóa đơn.': [
    'We show you how to prepare purchase lists where allowed, and give priority to suppliers that issue invoices.',
    '認められる場合の購入明細書の作り方をご案内し、請求書を発行できる仕入先を優先します。',
  ],
  'Doanh thu từ ứng dụng bị trừ phí, khó đối chiếu': [
    'App sales arrive net of fees and are hard to reconcile',
    'アプリの売上は手数料が差し引かれ、照合しにくい',
  ],
  'Ghi đủ doanh thu và phí của từng nền tảng, đối chiếu với tiền thực nhận.': [
    'We record full revenue and fees for each platform, then match them with the money received.',
    'プラットフォームごとに売上の総額と手数料を計上し、実際の入金額と照合します。',
  ],
  'Nhà hàng có bắt buộc dùng hóa đơn từ máy tính tiền không?': [
    'Must restaurants issue invoices from the cash register?',
    '飲食店はレジからのインボイス発行が義務ですか？',
  ],
  'Nhiều cơ sở ăn uống, lưu trú bán trực tiếp cho người tiêu dùng thuộc diện phải áp dụng. Chúng tôi kiểm tra theo loại hình và doanh thu của bạn.':
    [
      'Many food and accommodation businesses selling directly to consumers are required to. We check your business type and revenue.',
      '消費者に直接販売する飲食店や宿泊施設の多くが対象です。事業形態と売上高に基づいて確認します。',
    ],
  'Một công ty có nhiều chi nhánh thì theo dõi ra sao?': [
    'How do we handle a company with several branches?',
    '複数の支店がある場合、どのように管理しますか？',
  ],
  'Mỗi chi nhánh có mã riêng về doanh thu, kho và nhân sự, rồi tổng hợp về một bộ sổ. Nghĩa vụ khai thuế của chi nhánh được xác định theo địa điểm và cách hạch toán.':
    [
      'Each branch has its own code for revenue, stock and staff, combined into one set of books. Branch tax filing depends on location and accounting method.',
      '支店ごとに売上、在庫、人員のコードを設け、一つの帳簿に集約します。支店の申告義務は、所在地と会計処理の方式によって決まります。',
    ],
  'Máy thanh toán thẻ đang in biên lai': [
    'A card terminal printing a receipt',
    'レシートを印刷中のカード決済端末',
  ],

  // Doanh nghiệp vừa và nhỏ
  'Kế toán cho doanh nghiệp vừa và nhỏ': [
    'Accounting for small and medium-sized businesses',
    '中小企業の会計',
  ],
  'Chủ doanh nghiệp thường kiêm luôn phần sổ sách. Chúng tôi giữ phần kế toán và thuế đều đặn, còn bạn dành thời gian cho khách hàng.':
    [
      'Owners often do the books themselves. We keep accounting and tax on schedule while you spend your time on customers.',
      '経営者が自ら帳簿をつけていることも少なくありません。会計と税務は私たちが継続して担い、お客様は本業に時間を使えます。',
    ],
  'Tài khoản công ty chỉ dùng cho việc của công ty. Khoản chủ sở hữu ứng ra hoặc rút về cần chứng từ và được theo dõi riêng.':
    [
      'The company account is only for company business. Money the owner puts in or takes out needs documents and is tracked separately.',
      '会社の口座は会社の用途にのみ使います。オーナーの立替や引出しには証憑が必要で、別に管理します。',
    ],
  'Kỳ khai phụ thuộc vào loại thuế và doanh thu. Chúng tôi xác định từ đầu năm rồi nhắc trước từng hạn nộp.':
    [
      'Filing periods depend on the tax and your revenue. We settle this at the start of the year and remind you before each deadline.',
      '申告の頻度は税目と売上高によって異なります。年初に確定し、期限ごとに事前にお知らせします。',
    ],
  'Bảng thu chi dự kiến cho vài tuần tới giúp bạn thấy trước lúc thiếu tiền, thay vì biết khi đã muộn.': [
    'A cash forecast for the next few weeks shows a shortage before it happens, not after.',
    '数週間先までの資金繰り表があれば、資金不足を事前に把握できます。',
  ],
  'Giấy chứng nhận đăng ký doanh nghiệp': ['Business registration certificate', '企業登録証明書'],
  'Tài khoản thuế điện tử, chữ ký số': [
    'Online tax account and digital signature',
    '電子税務アカウント、電子署名',
  ],
  'Hợp đồng lao động, bảng lương': ['Employment contracts and payroll', '労働契約書、給与台帳'],
  'Dùng tài khoản cá nhân để thu chi cho công ty': [
    'Using a personal account for company money',
    '会社の入出金に個人口座を使っている',
  ],
  'Chuyển dần giao dịch về tài khoản công ty và lập chứng từ cho các khoản đã phát sinh.': [
    'We move transactions to the company account and document those already made.',
    '取引を会社口座へ順次移し、すでに発生した分は証憑を整えます。',
  ],
  'Quên hạn nộp vì không có người chuyên trách': [
    'Missing deadlines because no one is in charge',
    '専任者がいないため、期限を忘れてしまう',
  ],
  'Lập lịch kê khai cho cả năm và nhắc trước mỗi kỳ.': [
    'We prepare a filing calendar for the year and remind you before each one.',
    '年間の申告カレンダーを作成し、毎回事前にお知らせします。',
  ],
  'Có lãi trên sổ nhưng vẫn thiếu tiền': [
    'Profitable on paper but short of cash',
    '帳簿上は黒字なのに資金が足りない',
  ],
  'Tách lãi và dòng tiền trong báo cáo, chỉ ra tiền đang nằm ở công nợ hay hàng tồn.': [
    'Our reports separate profit from cash flow and show whether money is tied up in receivables or stock.',
    '報告書で利益とキャッシュフローを分け、資金が売掛金と在庫のどちらに滞留しているかを示します。',
  ],
  'Doanh nghiệp nhỏ có được áp dụng chế độ kế toán đơn giản hơn không?': [
    'Can small companies use simpler accounting rules?',
    '小規模企業は簡素な会計制度を適用できますか？',
  ],
  'Có chế độ riêng cho doanh nghiệp vừa và nhỏ, siêu nhỏ. Chúng tôi chọn chế độ phù hợp với quy mô và kế hoạch phát triển của bạn.':
    [
      'There are separate regimes for small, medium and micro enterprises. We choose the one that suits your size and growth plans.',
      '中小企業と零細企業には専用の会計制度があります。規模と成長計画に合った制度を選びます。',
    ],
  'Nên thuê kế toán riêng hay dùng dịch vụ?': [
    'Should we hire an accountant or use a service?',
    '経理を雇うべきか、代行サービスを使うべきか？',
  ],
  'Tùy số lượng giao dịch và mức độ cần có người tại chỗ. Khi khối lượng còn ít, thuê dịch vụ thường gọn hơn. Khi cần xử lý tại chỗ mỗi ngày, kế toán nội bộ hợp lý hơn.':
    [
      'It depends on the number of transactions and whether you need someone on site. With low volume, a service is usually simpler. If work must be handled on site every day, an in-house accountant makes more sense.',
      '取引量と、社内に担当者が必要かどうかによります。取引が少ないうちは代行の方が手軽です。毎日社内での対応が必要なら、経理担当者を置く方が合理的です。',
    ],
  'Ghi chép sổ sách bên máy tính': [
    'Bookkeeping notes beside a laptop',
    'ノートパソコンの横で帳簿をつける様子',
  ],
};
