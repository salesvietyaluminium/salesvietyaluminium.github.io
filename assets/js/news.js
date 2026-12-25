/* Trang tin tức: danh sách + đọc bài (tin-tuc.html?bai=ID).
   Ảnh được gom trong assets/news/*.bin; mỗi ảnh chỉ tải đúng đoạn của nó. */
(function () {
  const $ = s => document.querySelector(s);
  const BASE = 'assets/news/', V = '?v=1', PAGE = 12;
  const isEn = () => document.documentElement.lang === 'en';
  const T = (vi, en) => isEn() ? en : vi;
  const key = s => s.toLowerCase().replace(/đ/g, 'd').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const day = d => d.split('-').reverse().join('/');
  const listTitle = 'Tin tức | Nhôm Việt Ý';
  let A = [], META = {}, shown = PAGE, lang = '', cur = null, listY = 0;

  async function get(url, opt, k = 1) {
    try {
      const r = await fetch(url, opt);
      if (!r.ok) throw new Error(r.status);
      return r;
    } catch (e) {
      if (k > 3) throw e;
      await new Promise(f => setTimeout(f, 1200 * k));
      return get(url, opt, k + 1);
    }
  }

  /* ---------- Ảnh ---------- */
  const urls = {};
  function picture(file, off, len) {
    const id = file + off;
    return urls[id] = urls[id] || get(BASE + file + '.bin' + V, { headers: { Range: 'bytes=' + off + '-' + (off + len - 1) } })
      .then(async r => {
        let b = await r.blob();
        if (r.status !== 206) b = b.slice(off, off + len);   // máy chủ gửi cả file thì tự cắt
        return URL.createObjectURL(new Blob([b], { type: 'image/jpeg' }));
      }).catch(() => { delete urls[id]; return ''; });
  }
  function show(img) {
    const [n, off, len] = img.dataset.r.split(',').map(Number);
    picture((img.dataset.th ? 't' : 'p') + n, off, len).then(u => { if (u) img.src = u; });
  }
  const io = 'IntersectionObserver' in window && new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { io.unobserve(e.target); show(e.target); }
  }), { rootMargin: '400px 0px' });
  const watch = root => root.querySelectorAll('img[data-r]').forEach(i => io ? io.observe(i) : show(i));

  /* ---------- Danh sách ---------- */
  function card(a) {
    const el = document.createElement('a');
    el.className = 'nw-card';
    el.href = '?bai=' + a.i;
    el.dataset.id = a.i;
    el.innerHTML = '<img alt="" width="360" height="240"><span class="nw-cap"><span class="nw-date"></span><h2></h2><span class="nw-x"></span></span>';
    if (a.c) { const i = el.firstChild; i.dataset.r = a.c.join(); i.dataset.th = 1; }
    el.querySelector('.nw-date').textContent = day(a.d) + (a.l === 'en' ? ' · English' : ' · Tiếng Việt');
    const h = el.querySelector('h2');
    h.textContent = a.t; h.lang = a.l;
    el.querySelector('.nw-x').textContent = a.x + '…';
    return el;
  }
  function found() {
    const words = key($('#nw-q').value).split(/\s+/).filter(Boolean);
    return A.filter(a => (!lang || a.l === lang) && words.every(w => a.k.includes(w)));
  }
  function render() {
    const r = found(), g = $('#nw-grid');
    g.replaceChildren(...r.slice(0, shown).map(card));
    watch(g);
    $('#nw-more').hidden = r.length <= shown;
    $('#nw-count').textContent = r.length ? r.length + T(' bài viết', r.length === 1 ? ' article' : ' articles') : T('Không có bài phù hợp.', 'No matching articles.');
  }
  $('#nw-q').addEventListener('input', () => { shown = PAGE; render(); });
  document.querySelectorAll('.nw-filter button').forEach(b => b.addEventListener('click', () => {
    lang = b.dataset.l; shown = PAGE;
    document.querySelectorAll('.nw-filter button').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    render();
  }));
  $('#nw-more').addEventListener('click', () => {
    const from = shown, r = found();
    shown += PAGE;
    const add = r.slice(from, shown).map(card);
    $('#nw-grid').append(...add);
    add.forEach(watch);
    $('#nw-more').hidden = r.length <= shown;
    if (add[0]) add[0].focus({ preventScroll: true });
  });

  /* ---------- Đọc bài ---------- */
  const chunks = {};
  const chunk = n => chunks[n] = chunks[n] || get(BASE + 'a' + n + '.json' + V).then(r => r.json()).catch(e => { delete chunks[n]; throw e; });
  function robots(off) {   // bài sao lại từ web tổng công ty: không đưa lên Google
    let m = $('meta[name="robots"]');
    if (off && !m) { m = document.createElement('meta'); m.name = 'robots'; m.content = 'noindex, follow'; document.head.append(m); }
    if (!off && m) m.remove();
  }
  function pn(a, vi, en, cls) {
    const el = document.createElement('a');
    el.href = '?bai=' + a.i; el.dataset.id = a.i; el.className = cls;
    el.innerHTML = '<small></small><span></span>';
    el.firstChild.textContent = T(vi, en);
    el.lastChild.textContent = a.t;
    return el;
  }
  async function open(id) {
    id = META.dup[id] || id;
    const n = A.findIndex(a => a.i === id);
    cur = n < 0 ? null : A[n];
    $('#list').hidden = !!cur;
    $('#art').hidden = !cur;
    robots(!!cur);
    if (!cur) { heading(); return; }
    const a = cur, b = $('#art-b');
    $('#art-t').textContent = a.t;
    $('#art-t').lang = b.lang = a.l;
    $('#art-d').textContent = day(a.d);
    b.innerHTML = '';
    b.setAttribute('aria-busy', 'true');
    frame(n);
    try {
      const c = await chunk(Math.floor(n / META.step) + 1);
      if (cur !== a) return;
      b.innerHTML = c[id];
      b.querySelectorAll('table').forEach(t => { const w = document.createElement('div'); w.className = 'nw-tbl'; t.replaceWith(w); w.append(t); });
      watch(b);
    } catch (e) {
      if (cur === a) b.textContent = T('Chưa tải được bài. Vui lòng tải lại trang.', 'Could not load the article. Please refresh the page.');
    }
    b.removeAttribute('aria-busy');
  }
  function frame(n) {
    $('#art-pn').replaceChildren(...[A[n - 1] && pn(A[n - 1], 'Bài mới hơn', 'Newer', 'nw-new'), A[n + 1] && pn(A[n + 1], 'Bài cũ hơn', 'Older', 'nw-old')].filter(Boolean));
    heading();
  }
  function heading() { document.title = cur ? cur.t + ' | ' + T('Nhôm Việt Ý', 'Viet Y Aluminium') : T(listTitle, document.documentElement.dataset.titleEn); }

  const idNow = () => new URLSearchParams(location.search).get('bai');
  document.addEventListener('click', e => {
    const l = e.target.closest('a[data-id], #nw-up');
    if (!l || e.ctrlKey || e.metaKey || e.shiftKey || e.button) return;
    e.preventDefault();
    if (!cur) listY = scrollY;
    const id = l.dataset.id;
    history.pushState(null, '', id ? '?bai=' + id : 'tin-tuc.html');
    if (id) { open(id); scrollTo({ top: 0, behavior: 'instant' }); } else { open(null); scrollTo({ top: listY, behavior: 'instant' }); }
  });
  addEventListener('popstate', () => { const id = idNow(); open(id); scrollTo({ top: id ? 0 : listY, behavior: 'instant' }); });

  new MutationObserver(() => { if (A.length) { render(); cur ? frame(A.indexOf(cur)) : heading(); } })
    .observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });

  if (idNow()) { $('#list').hidden = true; robots(true); }
  get(BASE + 'index.json' + V).then(r => r.json()).then(j => {
    META = j; A = j.a;
    A.forEach(a => { a.k = key(a.t + ' ' + a.x); });
    render();
    open(idNow());
  }).catch(() => {
    $('#list').hidden = false;
    $('#nw-count').textContent = T('Chưa tải được danh sách bài. Vui lòng tải lại trang.', 'Could not load the articles. Please refresh the page.');
  });
})();
