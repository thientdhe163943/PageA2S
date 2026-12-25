import type { Dictionary } from '../translator';

/** Chữ của các trang và component dựng trên server, trừ nội dung dịch vụ. */
export const pages: Dictionary = {
  // Khung chung
  'Tới nội dung chính': ['Skip to main content', '本文へ移動'],
  'Đường dẫn': ['Breadcrumb', 'パンくずリスト'],
  'Công ty': ['Company', '会社情報'],
  'Mã số thuế': ['Tax code', '税コード'],
  // Ở bản English và 日本語 dùng tên tiếng Anh đã đăng ký
  'Công ty TNHH Dịch vụ Kế toán Á Châu A2S': [
    'Asia Accounting Service Company Limited',
    'Asia Accounting Service Company Limited',
  ],
  'Asia Group Building 3F, Lô 787 khu đô thị Nam Vĩnh Yên, phường Vĩnh Yên, tỉnh Phú Thọ': [
    '3F Asia Group Building, Lot 787, Nam Vinh Yen Urban Area, Vinh Yen Ward, Phu Tho Province, Vietnam',
    'ベトナム フート省 ヴィンイエン坊 ナムヴィンイエン都市区 ロット787 Asia Group Building 3階',
  ],
  'Dành cho nhân viên': ['Staff login', 'スタッフ用'],
  'Trung thực - Tận tâm - Chính xác': ['Honest - Dedicated - Accurate', '誠実・献身・正確'],
  'Kế toán, thuế và tư vấn tài chính cho doanh nghiệp tại Việt Nam.': [
    'Accounting, tax and financial advice for businesses in Vietnam.',
    'ベトナムの企業向けに、会計・税務・財務のサービスを提供しています。',
  ],
  'Không tìm thấy trang': ['Page not found', 'ページが見つかりません'],
  'Đường dẫn này không còn dùng hoặc đã bị gõ nhầm.': [
    'This address is no longer in use, or it was mistyped.',
    'このアドレスは現在使われていないか、入力に誤りがあります。',
  ],
  'Về trang chủ': ['Go to the home page', 'ホームへ戻る'],

  // Mục đăng ký tư vấn
  'Chuyên viên gọi lại, hỏi thêm về ngành nghề và quy mô.': [
    'A specialist calls you back to ask about your industry and size.',
    '担当者がお電話し、業種や規模について伺います。',
  ],
  'Bạn gửi hồ sơ hiện có, nếu đã có sổ sách.': [
    'You send your existing records, if you already keep books.',
    'すでに帳簿があれば、現在の資料をお送りいただきます。',
  ],
  'Bạn nhận đề xuất và báo giá bằng văn bản.': [
    'You receive a written proposal and quote.',
    '書面でご提案とお見積りをお渡しします。',
  ],
  'Điện thoại': ['Phone', '電話'],
  'Giờ làm việc': ['Working hours', '営業時間'],

  // Trang chủ
  '{company}: dịch vụ kế toán, thuế và tư vấn tài chính': [
    '{company}: accounting, tax and financial advisory services in Vietnam',
    '{company}：ベトナムの会計・税務・財務サービス',
  ],
  'Kế toán trọn gói, kế toán thuế, báo cáo tài chính, quyết toán thuế và thành lập doanh nghiệp cho nhiều ngành nghề tại Việt Nam.':
    [
      'Full-service accounting, tax accounting, financial reporting, annual tax finalization and company formation for many industries in Vietnam.',
      '記帳代行、税務会計、財務諸表の作成、年次税務確定申告、会社設立まで、ベトナムの幅広い業種に対応します。',
    ],
  'Bạn lo kinh doanh,': ['You run the business,', '経営はお客様に、'],
  'chúng tôi lo con số': ['we take care of the numbers', '数字は私たちに'],
  'Kế toán, thuế và tư vấn tài chính cho doanh nghiệp thuộc nhiều ngành nghề tại Việt Nam.': [
    'Accounting, tax and financial advice for businesses across many industries in Vietnam.',
    'ベトナムのさまざまな業種の企業に、会計・税務・財務のサービスを提供します。',
  ],
  'Tư vấn miễn phí': ['Free consultation', '無料で相談する'],
  'Khám phá dịch vụ': ['Explore our services', 'サービスを見る'],
  'So sánh các dịch vụ': ['Compare services', 'サービスを比較する'],
  'Phòng họp nhìn ra khung cửa kính lớn': [
    'Meeting room with floor-to-ceiling windows',
    '大きなガラス窓に面した会議室',
  ],
  'Vì sao doanh nghiệp chọn chúng tôi': ['Why businesses choose us', '選ばれる理由'],
  'Đội ngũ chuyên môn': ['Qualified team', '専門知識のあるチーム'],
  'Kế toán viên có chuyên môn trực tiếp phụ trách hồ sơ của bạn.': [
    'Qualified accountants handle your records directly.',
    '専門の会計担当者が、お客様の資料を直接担当します。',
  ],
  'Quy trình minh bạch': ['Transparent process', '透明な進め方'],
  'Biết trước từng bước, từng hạn nộp và người chịu trách nhiệm.': [
    'You know every step, every deadline and who is responsible.',
    '各段階、期限、責任者が事前にわかります。',
  ],
  'Bảo mật thông tin': ['Confidentiality', '情報の保護'],
  'Cam kết bảo mật bằng văn bản trước khi nhận hồ sơ.': [
    'We sign a confidentiality commitment before receiving your records.',
    '資料をお預かりする前に、書面で秘密保持をお約束します。',
  ],
  'Chi phí hợp lý': ['Fair pricing', '納得できる料金'],
  'Báo giá theo khối lượng công việc, thống nhất trước khi ký.': [
    'Quotes are based on the workload and agreed before signing.',
    '業務量に応じてお見積りし、ご契約前に合意します。',
  ],
  'Đồng hành lâu dài': ['Long-term support', '長く続くサポート'],
  'Theo sát doanh nghiệp từ lúc thành lập đến khi mở rộng.': [
    'We stay with your business from formation to expansion.',
    '設立から事業拡大まで、継続して支援します。',
  ],
  'năm kinh nghiệm của đội ngũ': ['years of team experience', '年のチーム経験'],
  '2.000.000+': ['2,000,000+', '2,000,000+'],
  'khách hàng đã phục vụ': ['clients served', '社のお客様を支援'],
  'doanh nghiệp đang đồng hành': ['businesses we currently support', '社を現在サポート中'],
  'khách hàng hài lòng': ['of clients satisfied', 'のお客様が満足'],
  'Sáu bước, bạn luôn biết mình đang ở đâu': [
    'Six steps, and you always know where you are',
    '6つのステップで、常に現在地がわかります',
  ],
  'Tiếp nhận thông tin': ['Initial contact', 'お問い合わせ'],
  'Bạn mô tả nhu cầu qua form hoặc điện thoại.': [
    'You describe what you need by form or phone.',
    'フォームまたはお電話でご要望をお聞かせください。',
  ],
  'Phân tích nhu cầu': ['Needs analysis', 'ニーズの分析'],
  'Xem hồ sơ, sổ sách hiện có và rủi ro thuế.': [
    'We look at your current records, books and tax risks.',
    '現在の資料と帳簿、税務リスクを確認します。',
  ],
  'Đề xuất giải pháp': ['Proposal', 'ご提案'],
  'Nhận phạm vi công việc và báo giá bằng văn bản.': [
    'You receive the scope of work and a written quote.',
    '業務範囲とお見積りを書面でお渡しします。',
  ],
  'Ký kết hợp đồng': ['Contract', 'ご契約'],
  'Ký hợp đồng cùng cam kết bảo mật.': [
    'We sign the contract together with a confidentiality commitment.',
    '契約書と秘密保持の誓約を取り交わします。',
  ],
  'Triển khai dịch vụ': ['Delivery', '業務の開始'],
  'Gửi chứng từ theo lịch, chúng tôi ghi sổ và kê khai.': [
    'You send documents on schedule; we do the bookkeeping and filing.',
    '予定に沿って証憑をお送りいただき、記帳と申告を行います。',
  ],
  'Báo cáo và hỗ trợ định kỳ': ['Regular reports and support', '定期報告とサポート'],
  'Nhận báo cáo, được giải thích số liệu và nhắc hạn.': [
    'You receive reports, explanations of the figures and deadline reminders.',
    '報告書と数字の説明、期限のお知らせをお届けします。',
  ],
  'Blog và tin tức': ['Blog & news', 'ブログ・お知らせ'],
  'Tin tức mới nhất, cập nhật kịp thời': ['The latest news, right on time', '最新情報をいち早くお届けします'],
  'Tất cả bài viết': ['All articles', 'すべての記事'],
  'Trung tâm Thành phố Hồ Chí Minh lúc hoàng hôn': [
    'Central Ho Chi Minh City at dusk',
    '夕暮れのホーチミン市中心部',
  ],
  'Con số đúng mở ra': ['The right numbers lead to', '正しい数字が、'],
  'quyết định đúng': ['the right decisions', '正しい判断を導く'],
  'Cho chúng tôi biết doanh nghiệp của bạn đang ở giai đoạn nào và cần hỗ trợ việc gì.': [
    'Tell us what stage your business is at and what you need help with.',
    '会社の現在の段階と、お困りのことをお聞かせください。',
  ],

  // Giới thiệu
  'Đội ngũ, cách làm việc và những điều chúng tôi cam kết khi giữ sổ sách cho doanh nghiệp.': [
    'Our team, how we work and what we commit to when keeping your books.',
    'チームの紹介、仕事の進め方、帳簿をお預かりする際のお約束についてご案内します。',
  ],
  'Tầm nhìn': ['Vision', 'ビジョン'],
  'Trở thành đơn vị kế toán mà doanh nghiệp Việt Nam nghĩ đến đầu tiên khi cần số liệu đáng tin.': [
    'To be the first accounting firm businesses in Vietnam think of when they need figures they can trust.',
    '信頼できる数字が必要なとき、ベトナムの企業が最初に思い浮かべる会計事務所になること。',
  ],
  'Sứ mệnh': ['Mission', 'ミッション'],
  'Giúp chủ doanh nghiệp hiểu rõ con số của mình và làm đúng nghĩa vụ thuế, không phải lo từng kỳ hạn.': [
    'To help business owners understand their numbers and meet their tax obligations without worrying about each deadline.',
    '経営者が自社の数字を理解し、期限に追われることなく正しく納税義務を果たせるよう支援すること。',
  ],
  'Chính xác': ['Accuracy', '正確さ'],
  'Số liệu được đối chiếu với chứng từ gốc trước khi đưa vào báo cáo.': [
    'Figures are checked against source documents before they go into a report.',
    '報告書に載せる前に、数字を原始証憑と照合します。',
  ],
  'Minh bạch': ['Transparency', '透明性'],
  'Rủi ro và chi phí được nói rõ ngay từ đầu, kể cả khi khó nghe.': [
    'We state risks and costs clearly from the start, even when they are hard to hear.',
    '言いにくいことでも、リスクと費用は最初にはっきりお伝えします。',
  ],
  'Bảo mật': ['Confidentiality', '守秘'],
  'Hồ sơ chỉ mở cho người trực tiếp phụ trách.': [
    'Only the people directly in charge can open your records.',
    '資料を閲覧できるのは直接の担当者だけです。',
  ],
  'Đồng hành': ['Partnership', '伴走'],
  'Không dừng ở nộp tờ khai mà giải thích con số có ý nghĩa gì.': [
    'We go beyond filing returns and explain what the numbers mean.',
    '申告書の提出で終わらず、数字の意味までご説明します。',
  ],
  'Giữ sổ sách rõ ràng để bạn yên tâm điều hành': [
    'Clear books, so you can run your business with confidence',
    '明瞭な帳簿で、安心して経営に専念を',
  ],
  '{company} cung cấp dịch vụ kế toán, thuế và tư vấn tài chính cho doanh nghiệp tại Việt Nam.': [
    '{company} provides accounting, tax and financial advisory services to businesses in Vietnam.',
    '{company}は、ベトナムの企業に会計・税務・財務のサービスを提供しています。',
  ],
  'Văn phòng làm việc với khung cửa kính lớn': [
    'Office with large glass windows',
    '大きなガラス窓のあるオフィス',
  ],
  'Câu chuyện của chúng tôi': ['Our story', '私たちの歩み'],
  'Bốn điều chúng tôi không thỏa hiệp': ['Four things we do not compromise on', '決して妥協しない4つのこと'],
  'Người trực tiếp làm hồ sơ của bạn': [
    'The people who handle your records',
    'お客様の資料を直接担当するメンバー',
  ],
  'Đội ngũ gồm kế toán trưởng, chuyên viên thuế và chuyên viên tư vấn tài chính.': [
    'Our team includes chief accountants, tax specialists and financial advisors.',
    '会計主任、税務担当者、財務アドバイザーで構成されています。',
  ],
  'Đội ngũ': ['Team', 'チーム'],
  'Ảnh chân dung': ['Portrait', '顔写真'],
  'Năng lực và kinh nghiệm': ['Capability and experience', '実績と経験'],
  'Số liệu do công ty tổng hợp, tính đến {date}.': [
    'Figures compiled by the company as of {date}.',
    '{date}時点、当社調べ。',
  ],
  'tháng 12 năm 2026': ['December 2026', '2026年12月'],
  'Xem các dịch vụ': ['View our services', 'サービス一覧を見る'],
  'Thông tin doanh nghiệp': ['Company information', '会社情報'],
  'Tên công ty': ['Company name', '会社名'],
  'Tên tiếng Anh': ['English name', '英語名'],
  'Tên viết tắt': ['Short name', '略称'],
  'Ngày hoạt động': ['Operating since', '事業開始日'],
  'Người đại diện pháp luật': ['Legal representative', '法定代表者'],
  'Trần Thị Yến': ['Tran Thi Yen', 'Tran Thi Yen'],
  'Cơ quan thuế quản lý': ['Tax authority', '管轄税務署'],
  'Thuế cơ sở 8 tỉnh Phú Thọ': ['Local Tax Office No. 8, Phu Tho Province', 'フート省 第8税務署'],
  'Giấy phép và chứng chỉ': ['Licenses and certificates', '許認可と資格'],
  'Bản chụp giấy tờ': ['Copy of document', '書類の写し'],
  'Giấy chứng nhận đủ điều kiện kinh doanh dịch vụ kế toán': [
    'Certificate of eligibility to provide accounting services',
    '会計サービス事業適格証明書',
  ],
  'Chứng chỉ hành nghề kế toán': ['Accounting practice certificate', '会計業務実務資格証明書'],
  'Chứng chỉ hành nghề dịch vụ làm thủ tục về thuế': [
    'Tax procedure service practice certificate',
    '税務手続サービス実務資格証明書',
  ],
  'Gặp người sẽ phụ trách hồ sơ của bạn': [
    'Meet the person who will handle your records',
    '担当者に会ってみませんか',
  ],
  'Buổi trao đổi đầu tiên giúp hai bên hiểu nhau trước khi ký bất cứ điều gì.': [
    'A first conversation lets both sides get to know each other before signing anything.',
    '最初の面談で、契約の前にお互いを理解することができます。',
  ],

  // Liên hệ
  'Gọi điện, nhắn Zalo hoặc để lại số điện thoại để được tư vấn kế toán và thuế miễn phí.': [
    'Call, message us on Zalo or leave your phone number for a free accounting and tax consultation.',
    'お電話、Zalo、または電話番号をお残しいただければ、会計・税務の無料相談をご利用いただけます。',
  ],
  'Gọi điện': ['Call us', '電話する'],
  'Nhắn Zalo': ['Message on Zalo', 'Zaloで連絡'],
  'Gửi email': ['Send an email', 'メールを送る'],
  'Ngành nghề và quy mô': ['Your industry and size', '業種と規模'],
  'Bạn bán gì, có bao nhiêu nhân viên.': [
    'What you sell and how many employees you have.',
    '取扱商品やサービス、従業員数。',
  ],
  'Số hóa đơn mỗi tháng': ['Invoices per month', '毎月のインボイス件数'],
  'Ước lượng là đủ, cả đầu vào và đầu ra.': [
    'An estimate is enough, for both purchases and sales.',
    '仕入・売上ともに、おおよその数で構いません。',
  ],
  'Việc đang gấp nhất': ['Your most urgent issue', '最も急ぎの用件'],
  'Hạn nộp sắp tới, thông báo của cơ quan thuế hoặc sổ sách cũ.': [
    'An upcoming deadline, a notice from the tax authority or old books.',
    '近づいている期限、税務当局からの通知、過去の帳簿など。',
  ],
  'Nói chuyện với người hiểu sổ sách': [
    'Talk to people who understand the books',
    '帳簿に詳しい担当者とお話しください',
  ],
  'Gọi ngay, nhắn tin hoặc để lại số điện thoại. Chúng tôi hỏi vài câu ngắn rồi đề xuất việc nên làm trước.':
    [
      'Call, message or leave your phone number. We ask a few short questions, then suggest what to do first.',
      'お電話、メッセージ、または電話番号をお残しください。簡単な質問のあと、最初に取り組むべきことをご提案します。',
    ],
  'Đăng ký tư vấn miễn phí': ['Book a free consultation', '無料相談のお申し込み'],
  'Điền tên và số điện thoại là đủ. Chuyên viên sẽ gọi lại cho bạn.': [
    'Your name and phone number are enough. A specialist will call you back.',
    'お名前と電話番号だけで結構です。担当者から折り返しお電話します。',
  ],
  'Văn phòng': ['Office', 'オフィス'],
  'Địa chỉ': ['Address', '住所'],
  'Thứ Hai đến Thứ Bảy, 8:00 đến 17:00': ['Monday to Saturday, 8:00 to 17:00', '月曜日～土曜日 8:00～17:00'],
  'Công ty bắt đầu hoạt động từ tháng 8 năm 2024 tại Vĩnh Yên, trong hệ sinh thái Asia Group. Người trực tiếp làm hồ sơ cho bạn thuộc đội ngũ có 20 năm kinh nghiệm.':
    [
      'The company has been operating since August 2024 in Vinh Yen, within the Asia Group ecosystem. The people who handle your records belong to a team with 20 years of experience.',
      '当社はアジアグループの一員として、2024年8月にヴィンイエンで営業を開始しました。お客様の書類は、20年の経験を持つチームが直接担当します。',
    ],
  'Hiện chúng tôi đồng hành cùng hơn 20 doanh nghiệp, từ ghi sổ, khai thuế hằng kỳ đến báo cáo tài chính và quyết toán. Việc nào cũng giữ ba điều: trung thực, tận tâm, chính xác.':
    [
      'We currently work with more than 20 businesses, from bookkeeping and periodic tax filing to financial statements and finalization. Every task follows three principles: honesty, dedication and accuracy.',
      '現在、20社以上の企業様を、記帳や定期的な税務申告から財務諸表、確定申告までお手伝いしています。どの業務でも、誠実・献身・正確の三つを大切にしています。',
    ],
  'Chúng tôi giữ thông tin để liên hệ tư vấn cho đến khi không còn cần dùng, hoặc cho đến khi bạn yêu cầu xóa.':
    [
      'We keep your information to contact you about our services until it is no longer needed, or until you ask us to delete it.',
      'ご相談へのご連絡のために情報を保管し、不要になった時点、または削除のご依頼をいただいた時点まで保持します。',
    ],
  'Trước sáp nhập: phường Khai Quang, thành phố Vĩnh Yên, tỉnh Vĩnh Phúc': [
    'Before the merger: Khai Quang Ward, Vinh Yen City, Vinh Phuc Province',
    '合併前の住所：ヴィンフック省 ヴィンイエン市 カイクアン坊',
  ],
  'Chỉ đường trên Google Maps': ['Get directions on Google Maps', 'Googleマップで経路を見る'],
  'Bản đồ tới {company}': ['Map to {company}', '{company}への地図'],
  'hiện khi có địa chỉ văn phòng': [
    'shown once the office address is available',
    'オフィスの住所が決まり次第表示します',
  ],
  'Có sẵn ba thông tin này, cuộc gọi sẽ nhanh hơn': [
    'Have these three things ready for a faster call',
    '次の3点をご用意いただくと、お電話がスムーズです',
  ],

  // Chính sách bảo mật
  'Website thu thập thông tin gì khi bạn đăng ký tư vấn, dùng vào việc gì và cách yêu cầu xóa.': [
    'What this website collects when you request a consultation, how it is used and how to ask for deletion.',
    'ご相談のお申し込み時に収集する情報、その利用目的、削除のご依頼方法についてご案内します。',
  ],
  'Thông tin chúng tôi nhận': ['Information we receive', '取得する情報'],
  'Khi bạn gửi form đăng ký tư vấn, chúng tôi lưu họ tên, số điện thoại, dịch vụ quan tâm, cùng email và nội dung nếu bạn điền. Website không yêu cầu bạn tạo tài khoản.':
    [
      'When you send the consultation form, we store your name, phone number and service of interest, plus your email and message if you provide them. The website does not require you to create an account.',
      '相談フォームを送信いただくと、お名前、電話番号、ご希望のサービス、およびご入力いただいた場合はメールアドレスとご相談内容を保存します。アカウントの作成は必要ありません。',
    ],
  'Mục đích sử dụng': ['How we use it', '利用目的'],
  'Thông tin chỉ dùng để liên hệ, tìm hiểu nhu cầu và gửi đề xuất dịch vụ. Chúng tôi không bán thông tin của bạn.':
    [
      'We only use your information to contact you, understand your needs and send a service proposal. We do not sell your information.',
      'ご連絡、ご要望の把握、サービスのご提案にのみ使用します。お客様の情報を販売することはありません。',
    ],
  'Người được xem': ['Who can see it', '閲覧できる人'],
  'Chỉ nhân viên được cấp quyền trên hệ thống quản trị của công ty.': [
    'Only staff who have been given access to our administration system.',
    '当社の管理システムで権限を与えられた従業員のみです。',
  ],
  'Thời gian lưu giữ': ['How long we keep it', '保存期間'],
  'Quyền của bạn': ['Your rights', 'お客様の権利'],
  'Bạn có thể yêu cầu xem, sửa hoặc xóa thông tin đã gửi bằng cách liên hệ {contact}.': [
    'You can ask to view, correct or delete the information you sent by contacting {contact}.',
    '送信された情報の閲覧、訂正、削除は、{contact} までご依頼ください。',
  ],

  // Điều khoản sử dụng
  'Phạm vi áp dụng, cách dùng thông tin, bản quyền nội dung và bản dịch trên website.': [
    'Scope, use of information, content ownership and translations on this website.',
    '適用範囲、情報の利用、コンテンツの著作権、翻訳についてご案内します。',
  ],
  'Phạm vi áp dụng': ['Scope', '適用範囲'],
  'Điều khoản này áp dụng khi bạn xem website của {company}. Dịch vụ kế toán, thuế được thực hiện theo hợp đồng ký riêng giữa hai bên.':
    [
      'These terms apply when you use the website of {company}. Accounting and tax services are provided under a separate contract signed by both parties.',
      '本規約は、{company} のウェブサイトをご覧になる際に適用されます。会計・税務サービスは、別途締結する契約に基づいて提供します。',
    ],
  'Thông tin trên website': ['Information on this website', 'ウェブサイト上の情報'],
  'Bài viết và nội dung dịch vụ mang tính tham khảo chung, có thể chưa kịp cập nhật khi quy định thay đổi. Vui lòng hỏi chuyên viên trước khi áp dụng cho trường hợp của bạn.':
    [
      'Articles and service descriptions are general information and may not yet reflect recent rule changes. Please ask a specialist before applying them to your case.',
      '記事やサービスの説明は一般的な参考情報であり、規定の変更が反映されていない場合があります。ご自身の状況に当てはめる前に、担当者へご相談ください。',
    ],
  'Yêu cầu tư vấn qua form': ['Sending a request', '相談のお申し込み'],
  'Gửi form chưa tạo ra hợp đồng dịch vụ hay nghĩa vụ thanh toán. Vui lòng cung cấp thông tin đúng, và chỉ gửi thông tin của người khác khi họ đã đồng ý.':
    [
      'Sending the form does not create a service contract or any payment obligation. Please provide accurate information, and only send details of other people with their consent.',
      'フォームの送信によって、サービス契約や支払義務が生じることはありません。正確な情報をご入力いただき、他の方の情報は本人の同意がある場合にのみお送りください。',
    ],
  'Bản quyền nội dung': ['Content ownership', 'コンテンツの著作権'],
  'Nội dung do chúng tôi biên soạn thuộc về công ty. Bạn có thể trích dẫn kèm đường dẫn nguồn. Logo của các công ty đối tác thuộc về chủ sở hữu tương ứng.':
    [
      'Content written by us belongs to the company. You may quote it with a link to the source. Partner logos belong to their respective owners.',
      '当社が作成したコンテンツの権利は当社に帰属します。出典のリンクを添えて引用いただけます。パートナー企業のロゴは各社に帰属します。',
    ],
  'Liên kết ra ngoài': ['External links', '外部リンク'],
  'Website có liên kết tới dịch vụ của bên thứ ba như Google Maps và Zalo. Cách các bên này xử lý dữ liệu do chính sách của họ quy định.':
    [
      'This website links to third-party services such as Google Maps and Zalo. Their own policies govern how they handle data.',
      '本サイトにはGoogleマップやZaloなど第三者サービスへのリンクがあります。データの取り扱いは各社のポリシーに従います。',
    ],
  'Bản dịch': ['Translations', '翻訳'],
  'Nội dung tiếng Anh và tiếng Nhật giúp bạn dễ theo dõi. Nếu có khác biệt, bản tiếng Việt được dùng làm căn cứ.':
    [
      'The English and Japanese versions are provided for convenience. If they differ, the Vietnamese version prevails.',
      '英語版と日本語版は参考のために提供しています。内容に相違がある場合は、ベトナム語版を正とします。',
    ],
  'Thay đổi và liên hệ': ['Changes and contact', '変更とお問い合わせ'],
  'Chúng tôi có thể cập nhật điều khoản và đăng bản mới tại trang này. Nếu có câu hỏi, hãy liên hệ {contact}.':
    [
      'We may update these terms and will publish the new version on this page. If you have questions, contact {contact}.',
      '本規約は更新されることがあり、新しい版をこのページに掲載します。ご質問は {contact} までお問い合わせください。',
    ],

  // Câu hỏi thường gặp
  'Giải đáp về phí dịch vụ, bảo mật, khai thuế, báo cáo tài chính và thành lập công ty.': [
    'Answers about fees, confidentiality, tax filing, financial reporting and company formation.',
    '料金、秘密保持、税務申告、財務諸表、会社設立についてお答えします。',
  ],
  'Câu trả lời ngắn về cách làm việc, phí và từng dịch vụ, để bạn nắm trước khi gọi.': [
    'Short answers on how we work, our fees and each service, so you know before you call.',
    '業務の進め方、料金、各サービスについて、お電話の前に知っておきたいことを簡潔にまとめました。',
  ],
  'Câu hỏi chung': ['General questions', '全般'],
  'Xem dịch vụ này': ['View this service', 'このサービスを見る'],
  'Chưa thấy câu trả lời bạn cần?': ['Did not find your answer?', '答えが見つかりませんか？'],

  // Tin tức
  'Tin tức và kiến thức': ['News and insights', 'ニュース・お役立ち情報'],
  'Quy định thuế mới, kiến thức kế toán và kinh nghiệm thực tế dành cho chủ doanh nghiệp.': [
    'New tax rules, accounting know-how and practical experience for business owners.',
    '新しい税制、会計の知識、実務の経験を経営者の方にお届けします。',
  ],
  'Tất cả': ['All', 'すべて'],
  'Tìm kiếm': ['Search', '検索'],
  'Tìm bài viết': ['Search articles', '記事を検索'],
  'Kết quả tìm kiếm': ['Search results', '検索結果'],
  'Bài viết có “{query}”': ['Articles matching “{query}”', '「{query}」を含む記事'],
  'Dịch vụ của chúng tôi': ['Our services', 'サービス一覧'],
  'Chuyên mục': ['Categories', 'カテゴリー'],
  'Các bài viết thuộc chuyên mục {category}, dành cho chủ doanh nghiệp và kế toán.': [
    'Articles in {category}, for business owners and accountants.',
    '経営者と会計担当者のための「{category}」の記事一覧です。',
  ],
  'Bài viết chưa trả lời đúng trường hợp của bạn?': [
    'The articles do not cover your situation?',
    'お客様の状況に合う記事が見つかりませんか？',
  ],
  'Gửi câu hỏi, chuyên viên sẽ xem tình huống cụ thể và gọi lại.': [
    'Send your question. A specialist will look at your situation and call you back.',
    'ご質問をお送りください。担当者が具体的な状況を確認し、お電話します。',
  ],
  'Hỏi chuyên viên': ['Ask a specialist', '専門家に質問する'],
  'Bài viết này chưa có bản dịch sang ngôn ngữ bạn chọn. Dưới đây là bản tiếng Việt.': [
    'This article has not been translated into English yet. The Vietnamese version is shown below.',
    'この記事はまだ日本語に翻訳されていません。以下はベトナム語版です。',
  ],
  'Mục lục': ['Table of contents', '目次'],
  'Trong bài này': ['In this article', 'この記事の内容'],
  'Chủ đề:': ['Topics:', 'テーマ：'],
  'Bài viết cung cấp thông tin chung, không thay cho ý kiến tư vấn trong trường hợp cụ thể.': [
    'This article provides general information and does not replace advice on a specific case.',
    'この記事は一般的な情報を提供するものであり、個別の事案に対する助言に代わるものではありません。',
  ],
  'Đọc tiếp': ['Read next', '次に読む'],
  'Cần người theo dõi hạn nộp giúp bạn?': [
    'Need someone to keep track of your deadlines?',
    '申告期限の管理をお任せになりませんか？',
  ],
  'Dịch vụ kế toán thuế lập lịch riêng cho doanh nghiệp và nhắc trước mỗi kỳ khai.': [
    'Our tax accounting service sets up a schedule for your business and reminds you before each filing.',
    '税務会計サービスでは、専用のスケジュールを作成し、申告のたびに事前にお知らせします。',
  ],
};
