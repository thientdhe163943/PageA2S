// Tạo lại toàn bộ trang từ noi-dung.json. Chạy: node noi-dung/tao-trang.js
// Sửa điện thoại, email, địa chỉ, dịch vụ, bài viết trong noi-dung.json rồi chạy lại.
const fs = require('fs'), path = require('path');
const { company: c, services, news } = JSON.parse(fs.readFileSync(path.join(__dirname, 'noi-dung.json'), 'utf8'));
const out = path.join(__dirname, '..', 'public');
const V = '7';
const esc = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const digits = s => s.replace(/\D/g, '');
const tel = `tel:${digits(c.phone)}`, zalo = `https://zalo.me/${digits(c.zalo)}`;
const map = `https://www.google.com/maps/dir/?api=1&amp;destination=${encodeURIComponent(c.address)}`;
const LOGO_ALT = 'Asia Accounting Service — Trung thực, Tận tâm, Chính xác';

const ICONS = {
  book: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19a2 2 0 0 0 2 2h13M9 8h6M9 12h4"/>',
  percent: '<path d="M6 3h9l4 4v14H6z"/><path d="m9.5 16 5-5"/><circle cx="9.8" cy="11.3" r=".9"/><circle cx="14.2" cy="15.7" r=".9"/>',
  chart: '<path d="M4 4v16h16"/><path d="M8 16v-4M12 16V8M16 16v-6"/>',
  check: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V2.8h6V4M8.5 13l2.5 2.5 4.5-5"/>',
  building: '<path d="M5 21V4h9v17M14 9h5v12M3 21h18M8 8h3M8 12h3M8 16h3"/>',
  trend: '<path d="m3 17 6-6 4 4 8-9"/><path d="M15 6h6v6"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 5 5M8.5 11h5"/>',
  scale: '<path d="M12 3v18M7 21h10M5 7h14M5 7l-3 7a3.2 3.2 0 0 0 6 0zM19 7l-3 7a3.2 3.2 0 0 0 6 0z"/>',
  phone: '<path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z"/>',
  chat: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12h5"/>',
  pin: '<path d="M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
};
const icon = (n, s = 24) => `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n]}</svg>`;
const btn = (href, text, ghost) => `<a class="asa-btn${ghost ? ' asa-btn-ghost' : ''}" href="${href}">${text} <span aria-hidden="true">→</span></a>`;
const img = (n, alt, w = 1600, h = 900, extra = 'loading="lazy"') => `<img src="/brand/asa/${n}.jpg" alt="${esc(alt)}" width="${w}" height="${h}" decoding="async" ${extra}>`;

// Ảnh minh họa cho từng dịch vụ
const PHOTO = {
  'ke-toan-tron-goi': ['spreadsheet', 'Ghi sổ kế toán trên máy tính'], 'ke-toan-thue': ['calculator', 'Tính số liệu thuế bằng máy tính bấm tay'],
  'bao-cao-tai-chinh': ['dashboard', 'Biểu đồ báo cáo tài chính trên máy tính'], 'quyet-toan-thue': ['sign', 'Kiểm tra và ký hồ sơ'],
  'thanh-lap-doanh-nghiep': ['towers', 'Các tòa nhà văn phòng nhìn từ dưới lên'], 'tu-van-tai-chinh': ['coins', 'Các chồng tiền xu cao dần'],
  'ra-soat-so-sach': ['binders', 'Kệ hồ sơ, chứng từ kế toán'], 'tu-van-phap-ly-thue': ['room', 'Phòng họp có cửa kính lớn'],
};

const CSS = ['/assets/css/opensekai.css', '/assets/css/azure-products.css', '/assets/css/support-chat.css', '/assets/css/company-logo.css', '/assets/css/neural-home.css', '/brand/reference/fonts.css', '/assets/css/button-refinements.css', '/assets/css/brand-blue-theme.css'];
const JS = ['azure-pages', 'azure-products', 'header-scroll', 'linked-pages', 'support-chat'];

const cta = () => `<section class="asa-cta"><div class="asa-wrap"><div><h2>Bạn cần người lo phần sổ sách, thuế?</h2><p>Gọi hoặc nhắn Zalo cho chúng tôi. Bạn nhận phạm vi công việc và báo giá bằng văn bản trước khi ký.</p></div><div class="asa-actions"><a class="asa-btn asa-btn-white" href="${tel}">${icon('phone', 18)} ${esc(c.phone)}</a><a class="asa-btn asa-btn-line" href="/contact">Gửi yêu cầu tư vấn</a></div></div></section>`;

function page(file, { title, desc, image = 'building', body, noCta }) {
  const full = file === 'index' ? title : `${title} | ${c.name}`;
  const html = `<!doctype html>
<html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(full)}</title><meta name="description" content="${esc(desc)}"><meta property="og:title" content="${esc(full)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:type" content="website"><meta property="og:locale" content="vi_VN"><meta property="og:image" content="/brand/asa/${image}.jpg"><meta name="twitter:card" content="summary_large_image">
${CSS.map(h => `<link rel="stylesheet" href="${h}?v=${V}">`).join('')}<link rel="icon" type="image/png" sizes="32x32" href="/brand/tab-logo-asa-32.png"><link rel="shortcut icon" href="/favicon.ico?v=asa-1"><link rel="apple-touch-icon" href="/apple-touch-icon.png?v=asa-1"><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Exo+2:wght@600;700;800&amp;display=swap"><link rel="stylesheet" href="/assets/css/azure-theme.css?v=${V}"><link rel="stylesheet" href="/assets/css/asa.css?v=${V}">
${JS.map(j => `<script defer src="/assets/js/${j}.js?v=${V}"></script>`).join('')}${file === 'contact' ? `<script defer src="/assets/js/contact.js?v=${V}"></script>` : ''}</head>
<body class="asa-page"><a href="#page-main" class="skip">Đến nội dung</a>
<header class="neural-header"><div class="header-inner"><a class="brand" href="/" aria-label="Asia Accounting Service — Trang chủ"><img class="company-logo-full" src="/brand/asia-accounting-logo-ngang.webp" alt="${LOGO_ALT}" width="1103" height="216"></a><nav class="main-nav" id="main-navigation" aria-label="Điều hướng chính"><a class="header-home-link" href="/">Trang chủ</a><a href="/about">Về chúng tôi</a><div class="products-nav"><button type="button" id="products-toggle" class="products-toggle" aria-expanded="false" aria-controls="products-menu">Dịch vụ <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="m2 4 4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.5"></path></svg></button><div id="products-menu" class="products-menu" hidden><div class="products-menu-grid">${services.map(s => `<a href="/services/${s.slug}" class="menu-product"><span class="menu-product-icon">${icon(s.icon, 22)}</span><span class="menu-product-copy"><strong>${esc(s.name)}</strong><span>${esc(s.short)}</span></span></a>`).join('')}</div><div class="products-menu-footer"><a href="/services">Xem tất cả dịch vụ →</a></div></div></div><a href="/news">Tin tức</a><a href="/contact">Liên hệ</a></nav><div class="header-actions"><a class="asa-header-call" href="${tel}" aria-label="Gọi ${esc(c.phone)}">${icon('phone', 17)}<span>${esc(c.phone)}</span></a><button class="mobile-toggle" type="button" aria-label="Mở menu" aria-expanded="false" aria-controls="main-navigation"><span></span><span></span><span></span></button></div></div></header>
<main id="page-main" class="asa-main">${body}${noCta ? '' : cta()}</main>
<footer class="home-footer" id="site-contact"><div class="home-container"><div class="home-footer-grid"><div class="home-footer-brand"><a class="brand" href="/"><img class="company-logo-full company-logo-footer" src="/brand/asia-accounting-logo.webp" alt="${LOGO_ALT}" width="1084" height="748"></a><p>${esc(c.description)}</p><a class="home-footer-cta" href="/contact">Liên hệ tư vấn <span aria-hidden="true">→</span></a></div><div><h3>Dịch vụ</h3>${services.map(s => `<a href="/services/${s.slug}">${esc(s.name)}</a>`).join('')}</div><div><h3>Khám phá</h3><a href="/about">Về chúng tôi</a><a href="/services">Tất cả dịch vụ</a><a href="/news">Tin tức</a><a href="/contact">Liên hệ</a></div><div><h3>Liên hệ</h3><a href="${tel}">Điện thoại: ${esc(c.phone)}</a><a href="${zalo}" target="_blank" rel="noopener">Zalo: ${esc(c.zalo)}</a>${c.email ? `<a href="mailto:${esc(c.email)}">${esc(c.email)}</a>` : ''}<p>${esc(c.workingHours)}</p><a href="${map}" target="_blank" rel="noopener">Chỉ đường đến văn phòng →</a></div></div><div class="home-footer-bottom"><span class="footer-legal">© 2026 ${esc(c.legalName)}<small>MST: ${c.taxCode} · Địa chỉ: ${esc(c.address)}</small></span><a href="/privacy">Chính sách bảo mật</a><a href="/terms">Điều khoản sử dụng</a><a href="#page-main">Về đầu trang ↑</a></div></div></footer>
</body></html>
`;
  const f = path.join(out, file + '.html');
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, html);
}

const crumb = (...items) => `<nav class="asa-crumb" aria-label="Đường dẫn"><a href="/">Trang chủ</a>${items.map(([t, h]) => ` <span aria-hidden="true">/</span> ${h ? `<a href="${h}">${esc(t)}</a>` : `<span aria-current="page">${esc(t)}</span>`}`).join('')}</nav>`;
const intro = (cr, h1, lead, extra = '') => `<section class="asa-intro"><div class="asa-wrap">${cr}<h1>${h1}</h1><p class="asa-lead">${lead}</p>${extra}</div></section>`;
const serviceCards = list => `<div class="asa-grid asa-grid-4">${list.map(s => `<a class="asa-card" href="/services/${s.slug}"><span class="asa-icon">${icon(s.icon, 26)}</span><h3>${esc(s.name)}</h3><p>${esc(s.short)}</p><span class="asa-more">Tìm hiểu thêm →</span></a>`).join('')}</div>`;
const newsCards = list => `<div class="asa-grid asa-grid-3">${list.map(a => `<a class="asa-news" href="/news/${a.slug}">${img(a.cover, '')}<span class="asa-tag">${esc(a.category)}</span><h3>${esc(a.title)}</h3><p>${esc(a.summary)}</p><span class="asa-more">Đọc bài →</span></a>`).join('')}</div>`;
const pairs = (list, cls = 'asa-pairs') => `<dl class="${cls}">${list.map(([t, d]) => `<div><dt>${esc(t)}</dt><dd>${esc(d)}</dd></div>`).join('')}</dl>`;
const steps = list => `<ol class="asa-steps">${list.map(([t, d]) => `<li><h3>${esc(t)}</h3><p>${esc(d)}</p></li>`).join('')}</ol>`;

// ---------- Trang chủ
page('index', {
  title: `${c.name} | Dịch vụ kế toán, thuế cho doanh nghiệp`, desc: c.description, noCta: false,
  body: `<section class="asa-hero"><div class="asa-wrap asa-hero-grid"><div><img class="asa-hero-logo" src="/brand/asia-accounting-logo-white.webp" alt="${LOGO_ALT}" width="1084" height="748" fetchpriority="high"><h1>Bạn lo kinh doanh, <span>chúng tôi lo con số</span></h1><p>Kế toán, thuế và tư vấn tài chính cho doanh nghiệp thuộc nhiều ngành nghề tại Việt Nam.</p><div class="asa-actions"><a class="asa-btn asa-btn-white" href="/contact">Liên hệ tư vấn <span aria-hidden="true">→</span></a><a class="asa-btn asa-btn-line" href="/services">Xem dịch vụ</a></div></div>
<div class="asa-hero-art"><div class="asa-hero-main">${img('calculator', 'Kế toán viên tính số liệu bên bàn làm việc', 1600, 900, 'fetchpriority="high"')}</div><div class="asa-hero-sub">${img('dashboard', 'Báo cáo tài chính trên màn hình máy tính', 1600, 900, '')}</div>${[['book', 'Sổ sách'], ['percent', 'Khai thuế'], ['chart', 'Báo cáo'], ['check', 'Quyết toán']].map(([i, t], n) => `<span class="asa-chip asa-chip-${n + 1}">${icon(i, 22)}${t}</span>`).join('')}</div></div></section>
<section class="asa-sec"><div class="asa-wrap"><h2>Dịch vụ kế toán và thuế</h2><p class="asa-lead">Chọn trọn gói hoặc chỉ phần việc doanh nghiệp đang cần.</p>${serviceCards(services)}</div></section>
<section class="asa-sec asa-tint"><div class="asa-wrap asa-split"><figure>${img('building', 'Tòa nhà Asia Group tại Vĩnh Yên, nơi đặt văn phòng công ty', 1884, 1036)}<figcaption>Văn phòng tại Asia Group Building, Vĩnh Yên, Phú Thọ</figcaption></figure><div><h2>Vì sao doanh nghiệp chọn chúng tôi</h2>${pairs([['Đội ngũ chuyên môn', 'Kế toán viên có chuyên môn trực tiếp phụ trách hồ sơ của bạn.'], ['Quy trình minh bạch', 'Biết trước từng bước, từng hạn nộp và người chịu trách nhiệm.'], ['Bảo mật thông tin', 'Cam kết bảo mật bằng văn bản trước khi nhận hồ sơ.'], ['Chi phí hợp lý', 'Báo giá theo khối lượng công việc, thống nhất trước khi ký.']], 'asa-list')}${btn('/about', 'Về chúng tôi', 1)}</div></div></section>
<section class="asa-sec"><div class="asa-wrap"><h2>Sáu bước làm việc</h2>${steps([['Tiếp nhận thông tin', 'Bạn mô tả nhu cầu qua điện thoại hoặc Zalo.'], ['Phân tích nhu cầu', 'Xem hồ sơ, sổ sách hiện có và rủi ro thuế.'], ['Đề xuất giải pháp', 'Nhận phạm vi công việc và báo giá bằng văn bản.'], ['Ký kết hợp đồng', 'Ký hợp đồng cùng cam kết bảo mật.'], ['Triển khai dịch vụ', 'Gửi chứng từ theo lịch, chúng tôi ghi sổ và kê khai.'], ['Báo cáo định kỳ', 'Nhận báo cáo, được giải thích số liệu và nhắc hạn.']])}</div></section>
<section class="asa-sec asa-tint"><div class="asa-wrap"><div class="asa-head"><h2>Tin tức thuế, kế toán</h2><a class="asa-more" href="/news">Xem tất cả →</a></div>${newsCards(news.slice(0, 3))}</div></section>`,
});

// ---------- Về chúng tôi
const [y, m, d] = c.activeSince.split('-');
page('about', {
  title: 'Về chúng tôi', desc: 'Đội ngũ, cách làm việc và những điều chúng tôi cam kết khi giữ sổ sách cho doanh nghiệp.',
  body: intro(crumb(['Về chúng tôi']), 'Giữ sổ sách rõ ràng để bạn yên tâm điều hành', `${esc(c.name)} cung cấp dịch vụ kế toán, thuế và tư vấn tài chính cho doanh nghiệp tại Việt Nam.`)
  + `<section class="asa-sec asa-first"><div class="asa-wrap asa-split"><figure>${img('building', 'Tòa nhà Asia Group tại Vĩnh Yên, nơi đặt văn phòng công ty', 1884, 1036, '')}<figcaption>Asia Group Building, nơi đặt văn phòng công ty</figcaption></figure><div><h2>Câu chuyện của chúng tôi</h2>${c.story.map(p => `<p>${esc(p)}</p>`).join('')}</div></div></section>
<section class="asa-dark"><div class="asa-wrap asa-two"><div><h2>Tầm nhìn</h2><p>Trở thành đơn vị kế toán mà doanh nghiệp Việt Nam nghĩ đến đầu tiên khi cần số liệu đáng tin.</p></div><div><h2>Sứ mệnh</h2><p>Giúp chủ doanh nghiệp hiểu rõ con số của mình và làm đúng nghĩa vụ thuế, không phải lo từng kỳ hạn.</p></div></div></section>
<section class="asa-sec"><div class="asa-wrap"><h2>Bốn điều chúng tôi không thỏa hiệp</h2>${pairs([['Chính xác', 'Số liệu được đối chiếu với chứng từ gốc trước khi đưa vào báo cáo.'], ['Minh bạch', 'Rủi ro và chi phí được nói rõ ngay từ đầu, kể cả khi khó nghe.'], ['Bảo mật', 'Hồ sơ chỉ mở cho người trực tiếp phụ trách.'], ['Đồng hành', 'Không dừng ở nộp tờ khai mà giải thích con số có ý nghĩa gì.']])}</div></section>
<section class="asa-sec asa-tint"><div class="asa-wrap"><h2>Năng lực và kinh nghiệm</h2><p class="asa-lead">Số liệu do công ty tổng hợp, tính đến ${esc(c.statsAsOf)}.</p><div class="asa-stats">${c.stats.map(s => `<p><strong>${esc(s.value)}</strong>${esc(s.label)}</p>`).join('')}</div></div></section>
<section class="asa-sec"><div class="asa-wrap"><h2>Thông tin doanh nghiệp</h2>${pairs([['Tên công ty', c.legalName], ['Tên tiếng Anh', c.englishName], ['Mã số thuế', c.taxCode], ['Ngày hoạt động', `${d}/${m}/${y}`], ['Người đại diện pháp luật', c.representative], ['Cơ quan thuế quản lý', c.taxOffice], ['Địa chỉ', c.address]], 'asa-info')}</div></section>`,
});

// ---------- Dịch vụ
page('services', {
  title: 'Dịch vụ', desc: 'Kế toán trọn gói, kế toán thuế, báo cáo tài chính, quyết toán và tư vấn cho doanh nghiệp.', image: 'spreadsheet',
  body: intro(crumb(['Dịch vụ']), 'Dịch vụ kế toán, thuế và tư vấn tài chính', 'Cho mọi giai đoạn của doanh nghiệp, từ lúc thành lập đến khi mở rộng.')
  + `<section class="asa-sec asa-first"><div class="asa-wrap asa-rows">${services.map(s => `<article class="asa-row"><a href="/services/${s.slug}" tabindex="-1" aria-hidden="true">${img(PHOTO[s.slug][0], '')}</a><div><h2><a href="/services/${s.slug}">${esc(s.name)}</a></h2><p>${esc(s.short)}</p><p class="asa-fit"><strong>Phù hợp khi</strong> ${esc(s.fit)}</p><a class="asa-more" href="/services/${s.slug}" aria-label="Xem chi tiết ${esc(s.name)}">Xem chi tiết →</a></div></article>`).join('')}</div></section>`,
});
for (const s of services) {
  const [ph, alt] = PHOTO[s.slug];
  page(`services/${s.slug}`, {
    title: s.name, desc: s.intro, image: ph,
    body: intro(crumb(['Dịch vụ', '/services'], [s.name]), esc(s.name), esc(s.intro), `<div class="asa-actions">${btn(`/contact?interest=${s.slug}`, 'Liên hệ tư vấn')}<a class="asa-btn asa-btn-ghost" href="${tel}">${icon('phone', 18)} ${esc(c.phone)}</a></div>`)
    + `<section class="asa-sec asa-first"><div class="asa-wrap asa-split"><figure>${img(ph, alt, 1600, 900, '')}</figure><div><h2>Tổng quan</h2><p>${esc(s.overview)}</p><p class="asa-fit"><strong>Phù hợp khi</strong> ${esc(s.fit)}</p></div></div></section>
<section class="asa-sec asa-tint"><div class="asa-wrap"><h2>Vấn đề thường gặp và cách xử lý</h2>${pairs(s.problems)}</div></section>
<section class="asa-sec"><div class="asa-wrap"><h2>${esc(s.workTitle)}</h2><div class="asa-grid asa-grid-3">${s.work.map(w => `<div class="asa-box"><h3>${esc(w.title)}</h3><ul class="asa-check">${w.items.map(i => `<li>${esc(i)}</li>`).join('')}</ul></div>`).join('')}</div></div></section>
<section class="asa-sec asa-tint"><div class="asa-wrap"><h2>Quy trình thực hiện</h2>${steps(s.steps)}</div></section>
<section class="asa-sec"><div class="asa-wrap"><h2>Lợi ích bạn nhận được</h2>${pairs(s.benefits)}</div></section>
<section class="asa-sec asa-tint"><div class="asa-wrap asa-narrow"><h2>Câu hỏi thường gặp</h2>${s.faqs.map(([q, a]) => `<details class="asa-faq"><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div></section>
<section class="asa-sec"><div class="asa-wrap"><h2>Dịch vụ liên quan</h2>${serviceCards(services.filter(x => s.related.includes(x.slug))).replace('asa-grid-4', 'asa-grid-3')}</div></section>`,
  });
}

// ---------- Tin tức
page('news', {
  title: 'Tin tức', desc: 'Tin thuế, kiến thức kế toán và báo cáo tài chính cho chủ doanh nghiệp.', image: 'receipt',
  body: intro(crumb(['Tin tức']), 'Tin tức thuế, kế toán', 'Thay đổi về thuế và kiến thức kế toán, viết cho chủ doanh nghiệp.') + `<section class="asa-sec asa-first"><div class="asa-wrap">${newsCards(news)}</div></section>`,
});
for (const a of news) page(`news/${a.slug}`, {
  title: a.title, desc: a.summary, image: a.cover,
  body: `<article>${intro(crumb(['Tin tức', '/news'], [a.category]), esc(a.title), esc(a.summary))}<div class="asa-wrap asa-narrow asa-article">${img(a.cover, '', 1600, 900, '')}${a.content}</div></article><section class="asa-sec asa-tint"><div class="asa-wrap"><h2>Bài viết khác</h2>${newsCards(news.filter(x => x !== a).slice(0, 3))}</div></section>`,
});

// ---------- Liên hệ
const field = (id, label, input, wide) => `<div class="asa-field${wide ? ' asa-field-wide' : ''}"><label for="${id}">${label}</label>${input}</div>`;
page('contact', {
  title: 'Liên hệ', desc: `Gọi hoặc nhắn Zalo ${c.phone}. ${c.workingHours}.`, noCta: true,
  body: intro(crumb(['Liên hệ']), 'Liên hệ tư vấn', 'Cho chúng tôi biết doanh nghiệp đang cần việc gì. Cách nhanh nhất là gọi điện hoặc nhắn Zalo.')
  + `<section class="asa-sec asa-first"><div class="asa-wrap asa-contact"><div><h2>Soạn yêu cầu gửi qua Zalo</h2><form id="contact-request" data-zalo="${zalo}"><p class="asa-note">Các trường có dấu * là bắt buộc.</p><div class="asa-fields">${field('contact-name', 'Họ và tên *', '<input id="contact-name" name="name" autocomplete="name" maxlength="100" required>')}${field('contact-phone', 'Số điện thoại *', '<input id="contact-phone" name="phone" type="tel" autocomplete="tel" maxlength="30" required>')}${field('contact-company', 'Doanh nghiệp', '<input id="contact-company" name="company" autocomplete="organization" maxlength="200">')}${field('contact-interest', 'Dịch vụ quan tâm', `<select id="contact-interest" name="interest"><option value="">Chưa rõ, cần tư vấn</option>${services.map(s => `<option value="${s.slug}">${esc(s.name)}</option>`).join('')}</select>`)}${field('contact-message', 'Nội dung *', '<textarea id="contact-message" name="message" rows="5" minlength="10" maxlength="2000" required aria-describedby="contact-hint"></textarea><p class="asa-note" id="contact-hint">Ví dụ: ngành nghề, số hóa đơn mỗi tháng, đang có kế toán hay chưa.</p>', 1)}</div><button class="asa-btn" type="submit">Sao chép và mở Zalo <span aria-hidden="true">→</span></button><p class="asa-note" id="contact-status" role="status">Website không tự gửi thông tin. Nội dung được sao chép để bạn dán vào khung chat Zalo.</p><textarea id="contact-draft" rows="7" readonly hidden aria-label="Nội dung yêu cầu"></textarea></form></div>
<aside class="asa-side"><h2>Liên hệ trực tiếp</h2><ul><li>${icon('phone')}<div><strong>Điện thoại</strong><a href="${tel}">${esc(c.phone)}</a></div></li><li>${icon('chat')}<div><strong>Zalo</strong><a href="${zalo}" target="_blank" rel="noopener">${esc(c.zalo)}</a></div></li><li>${icon('clock')}<div><strong>Giờ làm việc</strong>${esc(c.workingHours)}</div></li><li>${icon('pin')}<div><strong>Văn phòng</strong>${esc(c.address)}<br><small>${esc(c.formerArea)}</small><br><a href="${map}" target="_blank" rel="noopener">Chỉ đường</a></div></li></ul></aside></div></section>`,
});

// ---------- Chính sách
const legal = (file, title, desc, list) => page(file, { title, desc, noCta: true, body: intro(crumb([title]), title, desc) + `<section class="asa-sec asa-first"><div class="asa-wrap asa-narrow asa-article">${list.map(([h, p]) => `<h2>${h}</h2><p>${p}</p>`).join('')}</div></section>` });
const by = `qua số <a href="${tel}">${esc(c.phone)}</a>`;
legal('privacy', 'Chính sách bảo mật', 'Website dùng thông tin gì khi bạn liên hệ và cách yêu cầu xóa.', [
  ['Thông tin trên biểu mẫu', 'Biểu mẫu trên website chỉ soạn sẵn nội dung ngay trên máy của bạn. Website không lưu và không tự gửi họ tên, số điện thoại hay nội dung bạn nhập.'],
  ['Khi bạn nhắn Zalo hoặc gọi điện', 'Chúng tôi nhận những thông tin bạn chủ động gửi. Zalo xử lý dữ liệu theo chính sách riêng của Zalo.'],
  ['Mục đích sử dụng', 'Thông tin chỉ dùng để liên hệ, tìm hiểu nhu cầu và gửi đề xuất dịch vụ. Chúng tôi không bán thông tin của bạn.'],
  ['Quyền của bạn', `Bạn có thể yêu cầu xem, sửa hoặc xóa thông tin đã gửi ${by}.`]]);
legal('terms', 'Điều khoản sử dụng', 'Phạm vi áp dụng, cách dùng thông tin và bản quyền nội dung trên website.', [
  ['Phạm vi áp dụng', `Điều khoản này áp dụng khi bạn xem website của ${esc(c.name)}. Dịch vụ kế toán, thuế được thực hiện theo hợp đồng ký riêng giữa hai bên.`],
  ['Thông tin trên website', 'Bài viết và nội dung dịch vụ mang tính tham khảo chung, có thể chưa kịp cập nhật khi quy định thay đổi. Vui lòng hỏi chuyên viên trước khi áp dụng cho trường hợp của bạn.'],
  ['Yêu cầu tư vấn', 'Gửi yêu cầu tư vấn chưa tạo ra hợp đồng dịch vụ hay nghĩa vụ thanh toán.'],
  ['Bản quyền nội dung', 'Nội dung do chúng tôi biên soạn thuộc về công ty. Bạn có thể trích dẫn kèm đường dẫn nguồn.'],
  ['Liên kết ra ngoài', 'Website có liên kết tới Google Maps, Zalo và các trang nguồn của bài viết. Cách các bên này xử lý dữ liệu do chính sách của họ quy định.'],
  ['Thay đổi và liên hệ', `Chúng tôi có thể cập nhật điều khoản và đăng bản mới tại trang này. Nếu có câu hỏi, hãy liên hệ ${by}.`]]);
console.log('Đã tạo xong các trang.');
