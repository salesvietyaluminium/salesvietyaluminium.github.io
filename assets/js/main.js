/* ==========================================================
   Nhôm Việt Ý – Phòng Kinh doanh · main.js
   ========================================================== */

/* ---- CẤU HÌNH: sửa ở đây ---------------------------------
   salesEmail   : email nhận yêu cầu báo giá
   formEndpoint : để trống = form mở ứng dụng email (mailto).
                  Muốn nhận form tự động, đăng ký Formspree /
                  Getform / Google Apps Script rồi dán URL vào đây.
------------------------------------------------------------ */
const CONFIG = {
  salesEmail: 'ngoc.vietyaluminum@gmail.com',
  formEndpoint: 'https://formspree.io/f/xjyranre'
};

/* ---- Bản dịch tiếng Anh (tiếng Việt lấy từ HTML) ---------- */
const EN = {
  _title: 'Viet Y Aluminium – Aluminium Extrusion, Finishing & Machining | Sales',
  _desc: 'Sales Department of Viet Y Aluminium Co., Ltd (VIT Group): extruded aluminium profiles, powder coating, anodizing, woodgrain film, CNC machining. 5,500 t/year capacity, ISO 9001:2015, exporting to the US, EU and Japan.',
  skip: 'Skip to content',
  brandSub: 'Sales Department',
  navAbout: 'About', navProducts: 'Products', navCapability: 'Capability', navStandards: 'Standards',
  navProcess: 'How to order', navNews: 'News', navContact: 'Contact',
  ctaQuote: 'Get a quote',
  heroEyebrow: 'A VIT Group member · Since 2016',
  heroTitle: 'Aluminium profiles &amp; <span>turnkey</span> aluminium processing for factories and projects',
  heroLead: 'One partner for the whole chain: die design, extrusion, powder coating – anodizing – woodgrain film, CNC machining and finished assembly. Exporting to the US, EU and Japan.',
  ctaQuoteLong: 'Send a drawing – get a quote',
  ctaCapability: 'See our capability',
  stat1: 'tons/year extrusion capacity', stat2: 'extrusion lines 4″ · 5″ · 6″ · 8″', stat3: 'factory area in Hanoi',
  stat4: 'staff, engineers and workers', stat5: 'years, maximum powder-coating warranty',
  aboutKicker: 'About Viet Y Aluminium',
  aboutTitle: 'Industrial aluminium manufacturer with a closed-loop process',
  aboutP1: 'Viet Y Aluminium Co., Ltd was founded in June 2016 as a member of VIT Group. The factory is located in Nguyen Khe Industrial Cluster, Hanoi, with easy access to northern industrial zones and export ports.',
  aboutP2: 'We control the entire process from billet to finished product, ensuring consistent quality across shipments and optimised cost. Our products serve mechanical engineering, electronics, construction, energy, automotive, shipbuilding and railway industries.',
  tl2016: 'Company founded, factory starts operation',
  tl2017: 'ISO 9001:2015 certified',
  tl2021: 'Powder coating certified with up to 25-year warranty; exports expanded to the US and Japan',
  tl2023: 'Film-coated aluminium products certified',
  whyTitle: 'Why customers choose us',
  why1t: 'Closed loop, single point of contact',
  why1d: 'Die – extrusion – surface finishing – machining – assembly in one factory. You deal with one supplier only.',
  why2t: 'Export experience',
  why2d: 'Supplying the US, EU and Japan; partners in South Korea, Taiwan and China.',
  why3t: 'Certified quality',
  why3d: 'ISO 9001:2015, EN 755-9, RoHS, REACH. Powder coating warranty up to 25 years.',
  why4t: 'Engineers who start from your drawing',
  why4d: 'Management with 20+ years in the industry; technical team advises on alloy, profile design and cost optimisation.',
  prodKicker: 'Products',
  prodTitle: 'Aluminium product range',
  prodSub: 'Made to your drawing or chosen from our existing dies. Click “Request price” to send an enquiry to our Sales team.',
  p1t: 'Industrial &amp; interior aluminium',
  p1d: 'Blind systems, toilet partitions, air-filter frames, cleanrooms, conveyors, motor housings, electronic enclosures.',
  p2t: 'Residential &amp; construction aluminium',
  p2d: 'Profiles for housing, factories, façades, railings, ceilings and partitions.',
  p3t: 'Window &amp; door systems',
  p3d: 'Casement and sliding doors and windows; durable, corrosion resistant, wide range of colours and woodgrain finishes.',
  p4t: 'Solar aluminium',
  p4d: 'Frames, rails, clamps and mounting accessories for solar panels: lightweight, strong, corrosion resistant.',
  p5t: 'Heat sinks',
  p5d: 'Extruded heat sinks to drawing or sample, alloys 6063 and 6061, for electronics and LED lighting.',
  p6t: 'Transportation &amp; bridge aluminium',
  p6d: 'Lighting poles, signage, bridge railings, structures for vehicles, railcars and shipbuilding.',
  p7t: 'Finished products (OEM/ODM)',
  p7d: 'Components, sub-assemblies and finished household goods combining aluminium with wood, plastic and steel to international standards.',
  ask: 'Request price', seeModels: 'View models',
  pCustomT: 'Have your own drawing?',
  pCustomD: 'Send PDF, DWG or STEP files. Our engineers will advise on alloy, profile and die design, and send you a quote.',
  ctaSendDrawing: 'Send a drawing',
  finishTitle: 'Surface finishes',
  f1t: 'Mill finish', f1d: 'Natural surface after extrusion',
  f2t: 'Powder coating', f2d: '5,000 t/year · up to 25-year warranty',
  f3t: 'Anodizing', f3d: '2,500 t/year · corrosion resistant, colour-fast',
  f4t: 'Woodgrain film', f4d: '1,500 t/year · the look of real wood',
  capKicker: 'Production capability',
  capTitle: 'Ready for large orders and demanding specifications',
  c1t: 'Die design &amp; making', c1d: 'Precision dies designed and made for complex technical requirements.',
  c2t: 'Aluminium extrusion',
  c2l1: '4 lines: 4″, 5″, 6″, 8″', c2l2: 'Total capacity 5,500 tons/year', c2l3: 'Alloys 6063, 6061 and on request', c2l4: 'Imported machinery, closed-loop process',
  c3t: 'Surface finishing',
  c3l1: 'Powder coating: 5,000 t/year', c3l2: 'Anodizing: 2,500 t/year', c3l3: 'Woodgrain film: 1,500 t/year',
  c4t: 'Precision machining',
  c4l1: 'CNC machining centres', c4l2: 'Laser cutting, laser welding', c4l3: 'Stamping, bending, pressing, drilling, milling', c4l4: 'Sub-assembly and finished goods',
  stdKicker: 'Standards &amp; certificates',
  stdTitle: 'Quality documents ready for your team',
  stdSub: 'Download the documents directly for your purchasing or QA department.',
  s1d: 'Quality management system, certified since 2017.', onRequest: 'Copy available on request',
  s2d: 'European standard for dimensional tolerances of extruded profiles.',
  s3d: 'Free of restricted hazardous substances – required for the EU market.',
  s4d: 'Compliant with EU chemical regulations.',
  s5t: 'Certificate of conformity', s5d: 'Product conformity certification.',
  s6t: 'Extruded aluminium standard', s6d: 'Internal standard for extruded aluminium profiles.',
  s7t: 'Coating – film – anodizing standard', s7d: 'Internal standard for powder-coated, film-coated and anodized aluminium.',
  s8t: 'Need other documents?', s8d: 'Ask our Sales team which documents are available for your order.', s8n: 'Contact us →',
  procKicker: 'How to order',
  procTitle: 'From drawing to delivery in 5 steps',
  st1t: 'Send your request', st1d: 'Drawing (PDF, DWG, STEP) or physical sample, quantity and desired finish.',
  st2t: 'Consulting &amp; quotation', st2d: 'Engineers review the design, recommend alloy and the optimal solution, then send a quote.',
  st3t: 'Die making &amp; sample approval', st3d: 'We make the die, run samples and send them for your approval before mass production.',
  st4t: 'Production &amp; QC', st4d: 'Produced under ISO 9001:2015, with dimensional and surface checks on every batch.',
  st5t: 'Packing &amp; delivery', st5d: 'Packed to your requirements, delivered domestically or exported.',
  mkKicker: 'Markets', mkTitle: 'Our products are used in',
  mk1: 'United States', mk2: 'European Union', mk3: 'Japan', mk4: 'South Korea', mk5: 'Taiwan', mk6: 'China', mk7: 'Vietnam',
  newsKicker: 'News', newsTitle: 'Latest articles', allNews: 'All articles',
  catCompany: 'Company', catCapability: 'Capability', catTech: 'Technical', catService: 'Services', readMore: 'Read article',
  ctKicker: 'Contact',
  ctTitle: 'Get a quote for your project',
  ctSub: 'Fill in the form or contact us directly. If you have a drawing, attach it by email, WhatsApp or WeChat for a more accurate quote.',
  ctFactory: 'Factory',
  ctAddress: 'Lot CN11, Nguyen Khe Industrial Cluster (Phase 2), Phuc Thinh Commune, Hanoi, Vietnam',
  ctMap: 'Directions on Google Maps',
  fmTitle: 'Request for quotation',
  fmName: 'Full name *', errName: 'Please enter your name',
  fmCompany: 'Company',
  fmPhone: 'Phone *', errPhone: 'Phone number is not valid',
  errEmail: 'Email is not valid',
  fmProduct: 'Product of interest', fmChoose: '— Select a product —', fmOther: 'Other / to drawing',
  fmQty: 'Estimated quantity', fmQtyPh: 'e.g. 2 tons/month',
  fmMsg: 'Your requirements', fmMsgPh: 'Profile code, alloy, finish, colour, required delivery date...',
  fmSubmit: 'Send quote request',
  fmNote: 'Your details are used only to reply to your enquiry. The form is delivered through Formspree.',
  footerSub: 'Viet Y Aluminium Co., Ltd · VIT Group',
  slogan: '“Trust begins with quality”',
  footerLinks: 'Quick links', footerCorp: 'Corporate website', footerContact: 'Contact',
  rights: 'Sales Department.', toTop: 'Back to top ↑',
  mbCall: 'Call', mbQuote: 'Quote'
};

const MSG = {
  vi: {
    sending: 'Đang gửi...',
    ok: 'Đã gửi yêu cầu. Phòng Kinh doanh sẽ liên hệ lại với bạn sớm.',
    mailto: 'Ứng dụng email đã được mở với nội dung yêu cầu. Bấm Gửi trong email để hoàn tất.',
    fail: 'Chưa gửi được. Vui lòng gọi Ngọc +84 832 322 666 hoặc email ' + CONFIG.salesEmail + '.',
    fix: 'Vui lòng kiểm tra lại các ô được đánh dấu.',
    menuOpen: 'Mở menu', menuClose: 'Đóng menu'
  },
  en: {
    sending: 'Sending...',
    ok: 'Request sent. Our Sales team will get back to you shortly.',
    mailto: 'Your email app has opened with the request. Press Send to complete it.',
    fail: 'Could not send. Please call Ngọc +84 832 322 666 or email ' + CONFIG.salesEmail + '.',
    fix: 'Please check the highlighted fields.',
    menuOpen: 'Open menu', menuClose: 'Close menu'
  }
};

(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  let lang = 'vi';

  /* ---------- Ngôn ngữ ---------- */
  // Gắn khóa dịch cho danh sách sản phẩm trong form (value giữ nguyên tiếng Việt)
  const productKeys = ['p1t', 'p2t', 'p3t', 'p4t', 'p5t', 'p6t', 'p7t'];
  $$('#fm-product option').forEach((o, i) => {
    if (!o.hasAttribute('value')) o.value = o.textContent.trim();
    if (i >= 1 && i <= 7) o.dataset.i18n = productKeys[i - 1];
  });

  const viTitle = document.title;
  const metaDesc = $('meta[name="description"]');
  const viDesc = metaDesc ? metaDesc.content : '';
  $$('[data-i18n]').forEach(el => { el.dataset.vi = el.innerHTML; });
  $$('[data-i18n-ph], [data-ph-en]').forEach(el => { el.dataset.viPh = el.placeholder; });
  $$('[data-en]').forEach(el => { el.dataset.vi = el.innerHTML; });   // trang mã sản phẩm: bản dịch nằm ngay trong thẻ

  function setLang(next) {
    lang = next === 'en' ? 'en' : 'vi';
    document.documentElement.lang = lang;
    $$('[data-i18n]').forEach(el => {
      const v = lang === 'en' ? EN[el.dataset.i18n] : el.dataset.vi;
      if (v != null) el.innerHTML = v;
    });
    $$('[data-i18n-ph]').forEach(el => {
      el.placeholder = lang === 'en' ? (EN[el.dataset.i18nPh] || el.dataset.viPh) : el.dataset.viPh;
    });
    $$('[data-en]').forEach(el => { el.innerHTML = lang === 'en' ? el.dataset.en.replace(/&/g, '&amp;') : el.dataset.vi; });
    $$('[data-ph-en]').forEach(el => { el.placeholder = lang === 'en' ? el.dataset.phEn : el.dataset.viPh; });
    const isHome = !!$('#quote-form');
    document.title = lang !== 'en' ? viTitle : isHome ? EN._title : document.documentElement.dataset.titleEn || 'Aluminium profile codes with drawings | Viet Y Aluminium';
    if (metaDesc && isHome) metaDesc.content = lang === 'en' ? EN._desc : viDesc;
    $$('.lang-switch button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    updateToggleLabel();
    try { localStorage.setItem('lang', lang); } catch (e) {}
  }

  $$('.lang-switch button').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));

  /* ---------- Anh loi tam thoi: tu tai lai, toi da 3 lan ---------- */
  const isLocal = location.protocol === 'file:' || /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
  if (isLocal) document.documentElement.classList.add('is-local');   // chi hien ten file con thieu khi xem tren may
  function retryImage(img, n) {
    if (n > 3) return;
    setTimeout(() => {
      const probe = new Image();
      probe.onload = () => { img.loading = 'eager'; img.src = probe.src; img.parentNode.classList.remove('missing'); };
      probe.onerror = () => retryImage(img, n + 1);
      probe.src = img.getAttribute('src').split('?')[0] + '?r=' + n;
    }, 1500 * n);
  }
  $$('.ph img').forEach(img => {
    img.addEventListener('error', () => retryImage(img, 1), { once: true });
    if (img.parentNode.classList.contains('missing')) retryImage(img, 1);   // loi truoc khi script chay
  });

  /* ---------- Menu mobile ---------- */
  const nav = $('#main-nav');
  const toggle = $('.nav-toggle');
  function updateToggleLabel() {
    const open = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-label', MSG[lang][open ? 'menuClose' : 'menuOpen']);
  }
  function setMenu(open) {
    nav.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    document.documentElement.style.overflow = open ? 'hidden' : '';   // khóa cuộn trang nền, giữ header dính
    updateToggleLabel();
  }
  toggle.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  $$('a', nav).forEach(a => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); toggle.focus(); } });
  window.addEventListener('resize', () => { if (window.innerWidth > 1024 && nav.classList.contains('open')) setMenu(false); });

  /* ---------- Đánh dấu mục menu đang xem ---------- */
  const links = $$('.main-nav a[href^="#"]');
  const sections = links.map(a => $(a.getAttribute('href'))).filter(Boolean);
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (en.isIntersecting) {
          links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + en.target.id));
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(s => io.observe(s));
  }

  /* ---------- Nút "Hỏi giá" điền sẵn sản phẩm ---------- */
  const productSelect = $('#fm-product');
  $$('[data-ask]').forEach(btn => btn.addEventListener('click', () => {
    productSelect.value = btn.dataset.ask;
    $('#lien-he').scrollIntoView();
    setTimeout(() => $('#quote-form [name="name"]').focus({ preventScroll: true }), 400);
  }));

  /* ---------- Form báo giá ---------- */
  const form = $('#quote-form');
  if (!form) { start(); return; }             // trang mã sản phẩm không có form
  const status = $('.form-status', form);

  function check(input) {
    const label = input.closest('label');
    let ok = true;
    const v = input.value.trim();
    if (input.name === 'name') ok = v.length >= 2;
    if (input.name === 'phone') ok = /^[0-9+()\s.\-]{8,}$/.test(v) && v.replace(/\D/g, '').length >= 8;
    if (input.name === 'email') ok = v === '' || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
    label.classList.toggle('invalid', !ok);
    return ok;
  }
  ['name', 'phone', 'email'].forEach(n => {
    const el = form.elements[n];
    el.addEventListener('blur', () => check(el));
    el.addEventListener('input', () => { if (el.closest('label').classList.contains('invalid')) check(el); });
  });

  form.addEventListener('submit', async e => {
    e.preventDefault();
    const fields = ['name', 'phone', 'email'].map(n => form.elements[n]);
    const valid = fields.map(check).every(Boolean);
    status.className = 'form-status';
    if (!valid) {
      status.textContent = MSG[lang].fix;
      status.classList.add('fail');
      fields.find(f => f.closest('label').classList.contains('invalid')).focus();
      return;
    }
    const data = Object.fromEntries(new FormData(form).entries());
    data.language = lang;

    if (CONFIG.formEndpoint) {
      const btn = form.querySelector('[type="submit"]');
      if (btn.disabled) return;                 // đang gửi: bỏ qua lần bấm thứ hai
      btn.disabled = true;
      status.textContent = MSG[lang].sending;
      const payload = {
        _subject: 'Yêu cầu báo giá / RFQ – ' + data.name + (data.company ? ' (' + data.company + ')' : ''),
        'Họ tên': data.name,
        'Công ty': data.company || '-',
        'Điện thoại': data.phone,
        'Sản phẩm': data.product || '-',
        'Số lượng': data.qty || '-',
        'Nội dung': data.message || '-',
        'Ngôn ngữ trang': lang === 'en' ? 'English' : 'Tiếng Việt'
      };
      if (data.email) payload.email = data.email;   // có email thì Ms Ngọc bấm Trả lời là tới khách
      try {
        const res = await fetch(CONFIG.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: JSON.stringify(payload)
        });
        if (!res.ok) throw new Error(res.status);
        form.reset();
        status.textContent = MSG[lang].ok;
        status.classList.add('ok');
      } catch (err) {
        status.textContent = MSG[lang].fail;
        status.classList.add('fail');
      } finally {
        btn.disabled = false;
      }
      return;
    }

    // Chưa có máy chủ nhận form: mở ứng dụng email với nội dung soạn sẵn
    const lines = [
      'Họ tên / Name: ' + data.name,
      'Công ty / Company: ' + (data.company || '-'),
      'Điện thoại / Phone: ' + data.phone,
      'Email: ' + (data.email || '-'),
      'Sản phẩm / Product: ' + (data.product || '-'),
      'Số lượng / Quantity: ' + (data.qty || '-'),
      '',
      data.message || ''
    ];
    const subject = 'Yêu cầu báo giá / RFQ – ' + data.name + (data.company ? ' (' + data.company + ')' : '');
    window.location.href = 'mailto:' + CONFIG.salesEmail +
      '?subject=' + encodeURIComponent(subject) +
      '&body=' + encodeURIComponent(lines.join('\n'));
    status.textContent = MSG[lang].mailto;
    status.classList.add('ok');
  });

  /* ---------- Đến từ trang mã sản phẩm: điền sẵn mã vào form ---------- */
  const from = new URLSearchParams(location.search);
  const code = (from.get('ma') || '').slice(0, 100);
  if (code) {
    form.elements.message.value = code + '\n';
    const o = productSelect.options[+from.get('nhom')];
    if (o) productSelect.value = o.value;
  }
  start();

  /* ---------- Khởi động ---------- */
  function start() {
  const y = $('#year'); if (y) y.textContent = new Date().getFullYear();
  let initial = 'vi';
  const q = new URLSearchParams(location.search).get('lang');
  if (q) initial = q;
  else { try { initial = localStorage.getItem('lang') || 'vi'; } catch (e) {} }
  setLang(initial);
  }
})();
