'use strict';
/* ===================== VỪA MỘT MÀN HÌNH (iPhone, iPad, quay ngang/dọc) =====================
   Màn chi tiết (bài học, câu hỏi, tập tô, phim, trò chơi): tự thu nhỏ cho nằm gọn, không phải kéo.
   Trang chủ và các màn danh sách (LISTS): vẫn kéo lên xuống như thường. */
(() => {
  const root = document.documentElement;
  const LISTS = '.tiles, .grp, .gcards, .advmap, .petshop, .pals';
  const LIVE = '.sky, .field, .timer';  // thay đổi liên tục trong lúc chơi, không cần đo lại
  const MIN = .5;                       // nhỏ hơn mức này thì khó đọc → cho kéo
  let body = null, last = 1;            // trong cùng một câu hỏi chỉ thu nhỏ thêm, không phóng to lại (đỡ giật)

  function fit(fresh) {
    const area = document.getElementById('area');
    root.style.setProperty('--vh', window.innerHeight + 'px');
    if (area) { area.style.transform = ''; area.style.width = ''; }
    const on = !!area && !area.querySelector(LISTS);
    root.classList.toggle('fit', on);
    if (!on) { body = null; return; }
    const q = area.querySelector('.q-body') || area.firstElementChild;
    if (fresh || q !== body) { body = q; last = 1; }
    const W = area.offsetWidth, H = window.innerHeight - area.offsetTop;
    const ok = s => { area.style.width = W / s + 'px'; return area.offsetHeight * s <= H && area.scrollWidth * s <= W + 1; };
    let s = last;
    if (!ok(s)) {
      let lo = MIN, hi = s;
      if (!ok(lo)) { area.style.width = ''; root.classList.remove('fit'); return; }
      for (let i = 0; i < 7; i++) { const m = (lo + hi) / 2; if (ok(m)) lo = m; else hi = m; }
      s = lo; ok(s);
    }
    last = s;
    if (s < 1) area.style.transform = `scale(${s})`; else area.style.width = '';
  }

  new MutationObserver(list => {
    if (list.some(m => !(m.target.closest && m.target.closest(LIVE)))) fit();
  }).observe(document.getElementById('app'), { childList: true, subtree: true });
  let raf = 0;
  const again = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => fit(true)); };
  window.addEventListener('resize', again);
  window.addEventListener('orientationchange', () => { again(); setTimeout(again, 350); }); // iOS báo kích thước mới hơi trễ
  if (document.fonts) { document.fonts.ready.then(again); document.fonts.addEventListener?.('loadingdone', again); }
  fit(true);
})();
