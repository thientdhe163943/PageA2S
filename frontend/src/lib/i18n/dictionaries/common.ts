import type { Dictionary } from '../translator';

/**
 * Chữ mà component chạy trên trình duyệt cần: menu, form, danh sách bài, băng ảnh. Phần này đi kèm mọi trang, nên chữ
 * chỉ dùng khi dựng trên server thì để ở `pages.ts` hoặc `services.ts`.
 */
export const common: Dictionary = {
  Email: ['Email', 'メールアドレス'],
  Video: ['Video', '動画'],

  // Menu
  'Trang chủ': ['Home', 'ホーム'],
  'Giới thiệu': ['About', '会社案内'],
  'Dịch vụ': ['Services', 'サービス'],
  'Ngành nghề': ['Industries', '対応業種'],
  'Tin tức': ['News', 'お知らせ'],
  'Liên hệ': ['Contact', 'お問い合わせ'],
  'Kế toán, thuế và tư vấn tài chính cho mọi giai đoạn của doanh nghiệp.': [
    'Accounting, tax and financial advice for every stage of your business.',
    '会社のあらゆる段階を支える、会計・税務・財務のサービスです。',
  ],
  'Mỗi ngành có loại chứng từ, cơ cấu chi phí và rủi ro thuế riêng.': [
    'Every industry has its own documents, cost structure and tax risks.',
    '業種ごとに、証憑の種類も費用の構成も税務リスクも異なります。',
  ],
  'Menu chính': ['Main menu', 'メインメニュー'],
  'Menu điện thoại': ['Mobile menu', 'モバイルメニュー'],
  'Mở menu': ['Open menu', 'メニューを開く'],
  'Đóng menu': ['Close menu', 'メニューを閉じる'],
  'Mở danh sách {name}': ['Open {name} list', '{name}の一覧を開く'],
  'Chọn ngôn ngữ': ['Choose language', '言語を選ぶ'],
  'Đăng ký tư vấn': ['Book a consultation', '相談を申し込む'],
  'Tư vấn': ['Advice', 'ご相談'],
  'Gọi {phone}': ['Call {phone}', '電話する {phone}'],

  // Tên dịch vụ
  'Kế toán trọn gói': ['Full-service accounting', '記帳・会計の一括代行'],
  'Kế toán thuế': ['Tax accounting', '税務会計'],
  'Báo cáo tài chính': ['Financial reporting', '財務諸表の作成'],
  'Quyết toán thuế': ['Annual tax finalization', '年次税務確定申告'],
  'Thành lập doanh nghiệp': ['Company formation', '会社設立'],
  'Tư vấn tài chính doanh nghiệp': ['Business financial advisory', '企業財務アドバイザリー'],
  'Rà soát sổ sách': ['Bookkeeping review', '帳簿レビュー'],
  'Tư vấn pháp lý về thuế': ['Tax law advisory', '税法アドバイザリー'],

  // Ngành nghề
  'Thương mại': ['Trading', '商業・卸小売'],
  'Hàng tồn kho và giá vốn': ['Inventory and cost of goods sold', '在庫と売上原価'],
  'Công nợ khách hàng, nhà cung cấp': ['Customer and supplier balances', '売掛金・買掛金の管理'],
  'Chiết khấu và hàng bán trả lại': ['Discounts and sales returns', '値引きと売上返品'],
  'Sản xuất': ['Manufacturing', '製造業'],
  'Tính giá thành sản phẩm': ['Product costing', '製品原価の計算'],
  'Định mức nguyên vật liệu': ['Standard material usage', '原材料の標準使用量'],
  'Sản phẩm dở dang, khấu hao máy móc': [
    'Work in progress and machinery depreciation',
    '仕掛品と機械の減価償却',
  ],
  'Xây dựng': ['Construction', '建設業'],
  'Chi phí theo từng công trình': ['Costs per project', '工事ごとの原価'],
  'Doanh thu theo khối lượng nghiệm thu': ['Revenue by accepted work volume', '検収済み出来高に応じた売上'],
  'Nhà thầu phụ, nhân công thời vụ': ['Subcontractors and seasonal labor', '下請業者と臨時作業員'],
  'Công nghệ': ['Technology', 'IT・テクノロジー'],
  'Doanh thu thuê bao và dự án': [
    'Subscription and project revenue',
    'サブスクリプションとプロジェクトの売上',
  ],
  'Chi phí phát triển sản phẩm': ['Product development costs', '製品開発費'],
  'Giao dịch với đối tác nước ngoài': ['Transactions with foreign partners', '海外取引先との取引'],
  'Doanh thu nhận trước': ['Revenue received in advance', '前受収益'],
  'Chi phí nhân sự': ['Staff costs', '人件費'],
  'Chi phí thiếu hóa đơn, chứng từ': ['Expenses without invoices or documents', '請求書・証憑のない費用'],
  'Nhà hàng và khách sạn': ['Restaurants and hotels', '飲食店・ホテル'],
  'Hóa đơn từ máy tính tiền': ['Invoices issued from cash registers', 'レジから発行する電子インボイス'],
  'Nguyên liệu tươi và hao hụt': ['Fresh ingredients and wastage', '生鮮食材とロス'],
  'Lao động bán thời gian': ['Part-time staff', 'パート・アルバイト'],
  'Doanh nghiệp vừa và nhỏ': ['Small and medium-sized businesses', '中小企業'],
  'Tách tiền công ty và tiền cá nhân': ['Separating company and personal money', '会社と個人の資金の区分'],
  'Lịch kê khai theo tháng hoặc quý': [
    'Monthly or quarterly filing schedule',
    '月次・四半期の申告スケジュール',
  ],
  'Dòng tiền ngắn hạn': ['Short-term cash flow', '短期の資金繰り'],
  'Chúng tôi hiểu ngành của bạn trước khi mở sổ sách': [
    'We learn your industry before we open the books',
    '帳簿を開く前に、まず業種を理解します',
  ],
  'Mỗi ngành có loại chứng từ, cơ cấu chi phí và rủi ro thuế riêng. Công việc được sắp xếp theo đúng đặc thù đó.':
    [
      'Every industry has its own documents, cost structure and tax risks. We organize the work around them.',
      '業種ごとに、証憑の種類も費用の構成も税務リスクも異なります。その特性に合わせて業務を組み立てます。',
    ],
  '{industry}: việc cần theo dõi sát': ['{industry}: what to watch closely', '{industry}：特に注意すべき点'],

  'Xem chi tiết': ['View details', '詳しく見る'],
  'Xem chi tiết ngành {name}': ['View details: {name}', '詳しく見る：{name}'],

  // Băng ảnh trang chủ
  'Kê khai thuế': ['Tax filing', '税務申告'],
  'Hóa đơn, chứng từ': ['Invoices and receipts', '請求書・証憑'],
  'Ghi sổ kế toán': ['Bookkeeping', '記帳'],
  'Lưu trữ hồ sơ': ['Record keeping', '書類の保管'],
  'Tư vấn tài chính': ['Financial advice', '財務アドバイス'],
  'Hợp đồng dịch vụ': ['Service contracts', 'サービス契約'],
  'Đối chiếu số liệu': ['Reconciliation', '数値の照合'],
  'băng ảnh': ['carousel', 'カルーセル'],
  'Công việc kế toán: {names}. Kéo hoặc dùng phím mũi tên trái, phải để xem.': [
    'Accounting work: {names}. Drag, or use the left and right arrow keys to browse.',
    '会計業務：{names}。ドラッグ、または左右の矢印キーで操作できます。',
  ],
  'Xem thẻ trước': ['Previous card', '前のカード'],
  'Xem thẻ sau': ['Next card', '次のカード'],
  'Chạy tiếp': ['Resume', '再生'],
  'Tạm dừng': ['Pause', '一時停止'],

  // Phản hồi khách hàng
  'Khách hàng nói về chúng tôi': ['What our clients say', 'お客様の声'],
  'Đánh giá trước': ['Previous testimonial', '前の声'],
  'Đánh giá sau': ['Next testimonial', '次の声'],
  '{index} trên {total}': ['{index} of {total}', '{index} / {total}'],

  // Đối tác
  'Đối tác trong hệ sinh thái Asia Group': [
    'Our partners in the Asia Group ecosystem',
    'Asia Groupのパートナー企業',
  ],

  // Form tư vấn
  'Họ và tên': ['Full name', 'お名前'],
  'Số điện thoại': ['Phone number', '電話番号'],
  '(không bắt buộc)': ['(optional)', '（任意）'],
  'Dịch vụ quan tâm': ['Service of interest', 'ご希望のサービス'],
  'Chưa rõ, cần tư vấn': ['Not sure yet, I need advice', '未定（相談したい）'],
  'Bạn đang cần hỗ trợ việc gì?': ['What do you need help with?', 'どのようなことでお困りですか？'],
  'Gửi yêu cầu tư vấn': ['Send request', '相談を申し込む'],
  'Đang gửi…': ['Sending…', '送信中…'],
  'Thông tin chỉ dùng để liên hệ tư vấn.': [
    'We only use your details to contact you about your request.',
    'ご入力の情報は、ご相談への連絡にのみ使用します。',
  ],
  'Chính sách bảo mật': ['Privacy policy', 'プライバシーポリシー'],
  'Điều khoản sử dụng': ['Terms of use', '利用規約'],
  'Đã nhận yêu cầu của bạn': ['We have received your request', 'お申し込みを受け付けました'],
  'Chuyên viên sẽ gọi lại cho bạn. Nếu cần gấp, hãy gọi {phone}.': [
    'A specialist will call you back. If it is urgent, call {phone}.',
    '担当者から折り返しお電話します。お急ぎの場合は {phone} までお電話ください。',
  ],
  'Gửi yêu cầu khác': ['Send another request', '別の相談を送る'],
  'Nhập họ và tên để chúng tôi tiện xưng hô.': [
    'Enter your name so we know how to address you.',
    'お名前を入力してください。',
  ],
  'Nhập số điện thoại để chúng tôi gọi lại.': [
    'Enter a phone number so we can call you back.',
    '折り返しのお電話のため、電話番号を入力してください。',
  ],
  'Số ngoài Việt Nam: nhập kèm mã quốc gia, ví dụ +81.': [
    'Outside Vietnam: include the country code, for example +81.',
    'ベトナム国外の番号は、国番号（例：+81）から入力してください。',
  ],
  'Số điện thoại chưa đúng, ví dụ 0901 234 567 hoặc +81 90 1234 5678.': [
    'Enter a valid phone number, for example 0901 234 567 or +81 90 1234 5678.',
    '電話番号を正しく入力してください（例：0901 234 567、+81 90 1234 5678）。',
  ],
  'Email cần có dạng ten@congty.vn.': [
    'Enter an email address like name@company.com.',
    'メールアドレスは name@company.com の形式で入力してください。',
  ],

  // Thông báo từ máy chủ
  'Dịch vụ không hợp lệ.': ['This service is not valid.', 'サービスの選択が正しくありません。'],
  'Nội dung tối đa 2000 ký tự.': ['Use no more than 2,000 characters.', '2,000文字以内で入力してください。'],
  'Dữ liệu không hợp lệ.': ['Some of the details are not valid.', '入力内容に誤りがあります。'],
  'Bạn thao tác quá nhanh. Vui lòng thử lại sau.': [
    'Too many requests. Please try again later.',
    'リクエストが多すぎます。しばらくしてからもう一度お試しください。',
  ],
  'Dịch vụ tạm thời không sẵn sàng.': [
    'The service is temporarily unavailable.',
    'サービスは一時的にご利用いただけません。',
  ],
  'Có lỗi xảy ra. Vui lòng thử lại sau.': [
    'Something went wrong. Please try again later.',
    'エラーが発生しました。しばらくしてからもう一度お試しください。',
  ],
  'Không kết nối được máy chủ. Vui lòng thử lại.': [
    'Could not reach the server. Please try again.',
    'サーバーに接続できませんでした。もう一度お試しください。',
  ],

  // Tin tức
  'Tin tức thuế': ['Tax news', '税務ニュース'],
  'Kiến thức kế toán': ['Accounting know-how', '会計の知識'],
  'Chính sách doanh nghiệp': ['Business policy', '企業向け政策'],
  'Phân tích chuyên môn': ['Expert analysis', '専門家の分析'],
  'Đang tải bài viết…': ['Loading articles…', '記事を読み込んでいます…'],
  'Chưa tải được bài viết.': ['The articles could not be loaded.', '記事を読み込めませんでした。'],
  'Thử lại': ['Try again', '再試行'],
  'Chuyên mục này chưa có bài viết.': [
    'There are no articles in this category yet.',
    'このカテゴリーにはまだ記事がありません。',
  ],
  'Bài viết đầu tiên đang được biên tập.': [
    'Our first article is being edited.',
    '最初の記事を準備しています。',
  ],
  'Trong lúc chờ, bạn có thể gửi câu hỏi để chuyên viên trả lời trực tiếp.': [
    'In the meantime, you can send a question and a specialist will answer you directly.',
    'それまでの間、ご質問をお送りいただければ担当者が直接お答えします。',
  ],
  'Đang tải…': ['Loading…', '読み込み中…'],
  'Chưa có bài viết nào khớp. Hãy thử từ khóa ngắn hơn.': [
    'No matching articles. Try a shorter keyword.',
    '該当する記事がありません。短いキーワードでお試しください。',
  ],
  'Xem thêm': ['Read more', '続きを読む'],
  'Xem thêm bài viết': ['Show more articles', '記事をもっと見る'],
  '{minutes} phút đọc': ['{minutes} min read', '{minutes}分で読めます'],

  // Trang báo lỗi
  'Trang này chưa tải được': ['This page could not be loaded', 'このページを読み込めませんでした'],
  'Hệ thống đang gặp sự cố tạm thời. Bạn thử tải lại sau ít phút, hoặc liên hệ với chúng tôi nếu cần gấp.': [
    'We are having a temporary problem. Reload in a few minutes, or contact us if it is urgent.',
    '一時的な問題が発生しています。数分後に再読み込みしていただくか、お急ぎの場合はご連絡ください。',
  ],
  'Tải lại': ['Reload', '再読み込み'],
};
