/* Trang mã sản phẩm: tải ảnh khi cuộn tới, tìm mã, phóng to, hỏi giá.
   Mỗi file assets/img/ma/ma-N.jpg chứa 16 hình (4 x 4), CSS chỉ hiện đúng một ô. */
(function () {
  const $ = s => document.querySelector(s);
  const $$ = s => [...document.querySelectorAll(s)];
  const isEn = () => document.documentElement.lang === 'en';
  const label = card => isEn() ? card.dataset.ne : card.dataset.n;

  /* ---------- Ảnh ---------- */
  const sheets = {};
  function load(n) {
    return sheets[n] = sheets[n] || new Promise(done => {
      const src = 'assets/img/ma/ma-' + n + '.jpg';
      (function attempt(k) {
        const im = new Image();
        im.onload = () => done('url("' + im.src + '")');
        im.onerror = () => { if (k < 4) setTimeout(() => attempt(k + 1), 1500 * k); };
        im.src = k > 1 ? src + '?r=' + k : src;
      })(1);
    });
  }
  const show = el => load(el.dataset.s).then(u => { el.style.backgroundImage = u; });
  const pics = $$('button.cat-img');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { show(e.target); io.unobserve(e.target); }
    }), { rootMargin: '400px 0px' });
    pics.forEach(p => io.observe(p));
  } else pics.forEach(show);

  /* ---------- Tìm mã ---------- */
  const key = s => s.toLowerCase().replace(/đ/g, 'd').normalize('NFD').replace(/[^a-z0-9]/g, '');
  const q = $('#cat-q');
  q.addEventListener('input', () => {
    const k = key(q.value);
    let n = 0;
    $$('.cat-card').forEach(c => { c.hidden = !c.dataset.k.includes(k); if (!c.hidden) n++; });
    $$('.cat-sub, .cat-group').forEach(s => { s.hidden = !s.querySelector('.cat-card:not([hidden])'); });
    $$('.cat-subnav').forEach(s => { s.hidden = !!k; s.style.display = k ? 'none' : ''; });
    $('#cat-none').hidden = n > 0;
  });

  /* ---------- Hỏi giá: sang form ở trang chủ, điền sẵn mã ---------- */
  function ask(card) {
    location.href = './?ma=' + encodeURIComponent(label(card)) + '&nhom=' + card.querySelector('.cat-ask').dataset.p + '#lien-he';
  }

  /* ---------- Phóng to ---------- */
  const zoom = $('#cat-zoom');
  let current = null;
  document.addEventListener('click', e => {
    const card = e.target.closest('.cat-card');
    if (!card) return;
    if (e.target.closest('.cat-ask')) return ask(card);
    const pic = e.target.closest('.cat-img');
    if (!pic) return;
    current = card;
    const big = $('#cat-zoom-i');
    big.dataset.s = pic.dataset.s;
    big.style.backgroundImage = pic.style.backgroundImage;
    big.style.backgroundPosition = pic.style.backgroundPosition;
    big.setAttribute('aria-label', label(card));
    $('#cat-zoom-t').textContent = label(card);
    $('#cat-zoom-ask').hidden = !card.querySelector('.cat-ask');
    $('#cat-zoom-ask').style.display = card.querySelector('.cat-ask') ? '' : 'none';
    zoom.showModal();
  });
  $('#cat-zoom-ask').addEventListener('click', () => ask(current));
  $('#cat-zoom-x').addEventListener('click', () => zoom.close());
  zoom.addEventListener('click', e => { if (e.target === zoom) zoom.close(); });
})();
