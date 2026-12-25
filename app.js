'use strict';
/* ===================== Tiện ích & trạng thái ===================== */
const app = document.getElementById('app');
const $ = s => document.querySelector(s);
const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = a => a[rnd(0, a.length - 1)];
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = rnd(0, i);[a[i], a[j]] = [a[j], a[i]]; } return a; };
const sample = (a, n) => shuffle(a).slice(0, n);
const range = (s, k) => Array.from({ length: k }, (_, i) => s + i);

// Các nhóm số để ôn: bé học từng nhóm nhỏ trước
const RANGES = [[1, 5], [6, 10], [1, 10], [11, 15], [16, 20], [11, 20], [1, 20]];
const GROUPS = [[1, 5], [6, 10], [11, 15], [16, 20]];

const today = Math.floor((Date.now() - new Date().getTimezoneOffset() * 60000) / 864e5);
let saved = {};
try { saved = JSON.parse(localStorage.getItem(SAVE_KEY) || '{}'); } catch (e) { }
const S = Object.assign({ stars: 0, r: 0, len: 5, sound: true, music: true, mic: 1, rate: 0.7, ico: 'noto', txt: 'nunito', bg: 'meadow', bgIn: 'sky', mr: 1, first: today, done: {}, life: {}, lv: {}, lf: {} }, saved);
if (!RANGES[S.r]) S.r = 0;
if (!S.masV) { S.masc = 'balo'; S.masV = 1; } // linh vật chính: Mèo đi học
if (!MASCOTS.some(m => m[0] === S.masc)) S.masc = 'balo';
if (!S.bgV) { S.bg = 'forest'; S.bgV = 1; } // nền trang chủ mới: Rừng mèo
if (!S.fontV) { S.txt = 'nunito'; S.fontV = 1; } // bố mẹ đã chọn Nunito
if (!['toy', 'board', 'hero', 'emoji'].includes(S.hic) || S.hicV !== 2) { S.hic = 'toy'; S.hicV = 2; } // hình các ô trang chủ
// Bộ Noto là font màu COLRv1 (kèm bảng SVG ~20 MB): iPhone/iPad/Safari vẽ ra ô trống → dùng Twemoji (COLRv0, máy nào cũng vẽ được).
// Hỏi thẳng hãng trình duyệt vì mọi trình duyệt/webview trên iPhone đều là nhân Apple; máy khác thì hỏi có hỗ trợ COLRv1 không.
const NOTO_OK = !/^Apple/.test(navigator.vendor) && !!window.CSS && CSS.supports('font-tech(color-COLRv1)');
if (S.ico === 'noto' && !NOTO_OK) S.ico = 'twemoji';
if (![5, 10, 20][S.mr]) S.mr = 1;
if (!BGS.some(b => b[0] === S.bg)) S.bg = 'meadow';
if (!BGS.some(b => b[0] === S.bgIn)) S.bgIn = 'sky';
const save = () => { try { localStorage.setItem(SAVE_KEY, JSON.stringify(S)); } catch (e) { } };
save();
const applyTheme = () => { document.body.dataset.ico = S.ico; document.body.dataset.txt = S.txt; };
applyTheme();

let tok = 0; // đổi màn hình thì các hẹn giờ cũ tự bỏ
const later = (fn, ms) => { const t = tok; setTimeout(() => { if (t === tok) fn(); }, ms); };
let streak = 0;

/* ===================== Âm thanh ===================== */
const synth = window.speechSynthesis;
let voices = [];
const loadVoices = () => { voices = synth ? synth.getVoices() : []; };
if (synth) { loadVoices(); synth.onvoiceschanged = () => { loadVoices(); const w = $('#warn'); if (w) w.outerHTML = warnHTML(); }; }
const langOf = v => v.lang.replace('_', '-').toLowerCase();
// Ưu tiên giọng tự nhiên: Edge có HoaiMy (Natural), Chrome có Google Tiếng Việt; giọng "Microsoft An" của Windows đọc rất máy móc
const RANK = {
  vi: n => (/HoaiMy/i.test(n) ? 100 : 0) + (/Natural|Online|Neural/i.test(n) ? 50 : 0) + (/Google/i.test(n) ? 30 : 0) + (/NamMinh/i.test(n) ? 10 : 0),
  en: n => (/Ana\b/i.test(n) ? 100 : 0) + (/Natural|Online|Neural/i.test(n) ? 50 : 0) + (/Google US/i.test(n) ? 30 : 0) + (/Jenny|Aria/i.test(n) ? 10 : 0)
};
const voicesOf = l => voices.filter(v => langOf(v).startsWith(l) && (l !== 'en' || /en-us|en-gb/.test(langOf(v)))).sort((a, b) => RANK[l](b.name) - RANK[l](a.name));
const voiceFor = l => { const list = voicesOf(l); return (l === 'vi' && list.find(v => v.name === S.voice)) || list[0]; };
const isNatural = v => v && /Natural|Online|Neural|Google/i.test(v.name);
// tạo câu đọc: giọng máy (không tự nhiên) thì nâng cao giọng một chút cho mềm, dễ nghe hơn
function utter(text, lang, rate) {
  const u = new SpeechSynthesisUtterance(text), v = voiceFor(lang);
  u.lang = lang === 'vi' ? 'vi-VN' : 'en-US';
  if (v) u.voice = v;
  u.rate = rate || (lang === 'vi' ? S.rate : 0.8);
  u.pitch = isNatural(v) ? 1 : 1.25;
  return u;
}
const noVi = () => voices.length > 0 && !voiceFor('vi');

// file tiếng: bản một-file nhúng sẵn trong GIONG_DATA, bản thường đọc từ thư mục giong/
const fileSrc = f => (typeof GIONG_DATA !== 'undefined' && GIONG_DATA[f]) || 'giong/' + f;
// lời khen, lời mèo nói đã thu sẵn có cảm xúc (giong/khen.js, tạo bằng giong/tao-khen.py): tìm đúng nguyên văn câu
const khenOf = t => typeof KHEN !== 'undefined' && KHEN[t];
// file hay dùng (lời khen, vỗ tay) được nạp sẵn trong warm để bé trả lời đúng là phát ngay, không bị trễ
const warm = {};
const audioOf = f => new Audio(fileSrc(f)); // luôn tạo mới: tua lại phần tử cũ không chạy được trên mọi máy chủ; warm chỉ để trình duyệt giữ sẵn file
function say(text, lang = 'vi', rate) {
  if (!S.sound) return;
  const file = lang === 'vi' && khenOf(text);
  if (!file) return tts(text, lang, rate);
  hush();
  const a = clip = audioOf(file), id = nid;
  const fail = () => { if (clip === a) clip = null; if (id === nid) tts(text, lang, rate); }; // hỏng file → trình duyệt đọc thay
  a.onended = () => { if (clip === a) clip = null; }; a.onerror = fail;
  a.play().catch(() => { if (clip === a) fail(); });
}
function tts(text, lang = 'vi', rate) {
  if (!S.sound || !synth) return;
  hush();
  const v = voiceFor(lang);
  if (lang === 'vi' && !v && voices.length) return; // không có giọng Việt: im lặng còn hơn đọc sai
  const id = nid, scr = tok, live = () => id === nid && scr === tok; // false: đã bị câu khác thay, hoặc đã sang màn hình khác
  const reo = !rate && text.length < 45 && /!\s*$/.test(text); // câu reo ngắn: cao giọng, nhanh hơn
  // Đọc từng câu một, nghỉ một nhịp giữa các câu: máy đọc liền "Số một. Một con gấu" thành "số một một con gấu", bé không kịp nghe
  const parts = (text.match(/[^.?!…]+[.?!…]*/g) || [text]).map(s => s.trim()).filter(Boolean);
  let lv = null; // giọng có sẵn trong máy, dùng thay khi giọng "Online" không đọc được
  const speak = i => {
    if (!live()) return;
    if (i >= parts.length) { ttsBusy = false; return; }
    let ok = false;
    const mk = () => {
      const u = ttsU = utter(parts[i], lang, rate); // giữ lại trong ttsU: Chrome dọn mất câu đang đọc thì không báo đọc xong
      if (lv) { u.voice = lv; u.pitch = 1.25; }
      if (reo) { u.pitch = Math.min(2, u.pitch + .3); u.rate = Math.min(1.2, u.rate * 1.25); }
      u.onend = () => { if (live()) setTimeout(() => speak(i + 1), reo ? 200 : 450); };
      return u;
    };
    const u = mk();
    // giọng "Online" cần mạng: báo lỗi, hoặc quá 4,5 giây chưa đọc, thì đọc lại bằng giọng có sẵn trong máy
    const local = () => {
      if (ok || !live()) return; ok = true;
      lv = v && !v.localService && voicesOf(lang).find(x => x.localService); if (!lv) { ttsBusy = false; return; }
      u.onend = u.onerror = null; synth.cancel(); synth.speak(mk());
    };
    u.onstart = () => { ok = true; };
    u.onerror = e => { if (e.error === "interrupted" || e.error === "canceled") ok = true; else local(); };
    setTimeout(local, 4500);
    synth.speak(u);
  };
  ttsBusy = true; speak(0);
}
let ttsU, ttsBusy = false; // ttsBusy: máy đang đọc dở một lời (kể cả quãng nghỉ giữa hai câu)
let ac;
function tone(f, d, when = 0, type = 'sine', vol = .15, dest) {
  if (!S.sound) return;
  try {
    ac = ac || new (window.AudioContext || window.webkitAudioContext)();
    const o = ac.createOscillator(), g = ac.createGain(), s = ac.currentTime + when;
    o.type = type; o.frequency.value = f; o.connect(g); g.connect(dest || ac.destination);
    g.gain.setValueAtTime(vol, s); g.gain.exponentialRampToValueAtTime(.001, s + d);
    o.start(s); o.stop(s + d);
  } catch (e) { }
}
// tiếng mèo kêu "meo" tổng hợp bằng WebAudio
function meow(when = 0, pitch = 1) {
  if (!S.sound) return;
  try {
    ac = ac || new (window.AudioContext || window.webkitAudioContext)();
    const o = ac.createOscillator(), f = ac.createBiquadFilter(), g = ac.createGain(), s = ac.currentTime + when;
    o.type = 'sawtooth'; f.type = 'bandpass'; f.frequency.value = 1300; f.Q.value = 2.5;
    o.frequency.setValueAtTime(520 * pitch, s); o.frequency.linearRampToValueAtTime(860 * pitch, s + .18); o.frequency.linearRampToValueAtTime(560 * pitch, s + .55);
    g.gain.setValueAtTime(.0001, s); g.gain.exponentialRampToValueAtTime(.35, s + .06); g.gain.exponentialRampToValueAtTime(.001, s + .6);
    o.connect(f); f.connect(g); g.connect(ac.destination); o.start(s); o.stop(s + .62);
  } catch (e) { }
}
const melody = (notes, gap = .1, type = 'sine') => notes.forEach((f, i) => tone(f, i === notes.length - 1 ? .45 : .18, i * gap, type));
const JINGLES = [[523, 659, 784], [659, 784, 1047], [587, 740, 880, 1175], [784, 988, 1175], [523, 784, 659, 1047]];
const jingle = () => melody(pick(JINGLES), .1, pick(['sine', 'triangle']));
const fanfare = () => { melody([523, 523, 659, 784, 659, 784, 1047], .13, 'triangle'); melody([262, 262, 330, 392, 330, 392, 523], .13); };
const ding = () => melody([660, 880], .12);
const boop = () => tone(220, .22, 0, 'triangle', .1);
const tick = () => tone(520, .08);
// tiếng vỗ tay tự tạo (dùng khi chưa có file hoan hô thu sẵn): nhiều người vỗ, mỗi người một nhịp
const clapBuf = {};
function clapSynth(d) {
  try {
    ac = ac || new (window.AudioContext || window.webkitAudioContext)();
    const sr = ac.sampleRate, N = Math.floor(sr * d);
    let b = clapBuf[d];
    if (!b) {
      b = clapBuf[d] = ac.createBuffer(1, N, sr); const y = b.getChannelData(0), L = Math.floor(sr * .03);
      for (let c = 0; c < 14; c++) {
        let t = Math.random() * .25; const r = 3.4 + Math.random() * 2, g = .5 + Math.random() * .5;
        while (t < d) { const i0 = Math.floor(t * sr); for (let i = 0; i < L && i0 + i < N; i++) y[i0 + i] += (Math.random() * 2 - 1) * Math.exp(-i / (sr * .005)) * g; t += (.85 + Math.random() * .3) / r; }
      }
      for (let i = 0; i < N; i++) y[i] *= Math.min(1, i / (sr * .1)) * Math.min(1, (N - i) / (sr * .6)) * .14;
    }
    const s = ac.createBufferSource(), f = ac.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 1700; f.Q.value = .7;
    s.buffer = b; s.connect(f); f.connect(ac.destination); s.start();
  } catch (e) { }
}
// hoan hô: big = cả nhóm bạn cùng hô "Hoan hô!" (đúng nhiều câu liền, xong một lượt, thắng trùm); thường = vỗ tay ngắn
let cheerA = null;
function cheer(big) {
  if (!S.sound) return;
  const H = typeof HOANHO !== 'undefined' && HOANHO, f = H && (big ? H.to && pick(H.to) : H.nho);
  if (!f) return clapSynth(big ? 2.4 : 1.3);
  if (cheerA) cheerA.pause();
  const a = cheerA = audioOf(f); a.volume = big ? .8 : .55;
  let bad = false; const fail = () => { if (!bad) { bad = true; clapSynth(big ? 2.4 : 1.3); } };
  a.onerror = fail; a.play().catch(fail);
}
const RETRY = ['Thử lại nhé', 'Không sao, con thử lại nhé', 'Gần đúng rồi, con thử lại nào'];
setTimeout(() => { // nạp sẵn sau khi trang đã hiện (bản một-file đã có sẵn tiếng trong bộ nhớ, nạp thêm chỉ làm nghẽn lúc mở)
  if (typeof GIONG_DATA !== 'undefined') return;
  const H = typeof HOANHO !== 'undefined' ? [HOANHO.nho, ...(HOANHO.to || [])] : [];
  [...PRAISE.vi, ...RETRY].map(khenOf).concat(H).filter(Boolean).forEach(f => { const a = new Audio(); a.preload = 'auto'; a.src = fileSrc(f); warm[f] = a; });
}, 1200);
let lastPraise = '';
const praise = lang => { let t; do { t = pick(PRAISE[lang]); } while (t === lastPraise); return lastPraise = t; };
const PRAISE = { vi: ['Giỏi quá!', 'Đúng rồi!', 'Tuyệt vời!', 'Hay lắm!', 'Con giỏi lắm!', 'Chính xác!', 'Xuất sắc!', 'A! Đúng rồi!', 'Tuyệt quá đi!', 'Con thông minh quá!', 'Siêu quá!'], en: ['Great job!', 'Well done!', 'Yes! Very good!', 'Awesome!'] };

/* ===================== Hiệu ứng thưởng ===================== */
function celebrate(o = {}) {
  document.querySelector('.fx')?.remove();
  const d = document.createElement('div'); d.className = 'fx';
  let h = o.bare ? '' : `<div class="sticker${o.big ? ' big' : ''}">${o.icon || pose(pick(['dung', 'dung', 'sao', 'tim']))}${o.label ? `<small>${o.label}</small>` : ''}</div>`;
  for (let i = 0; i < (o.big ? 28 : 14); i++)
    h += `<i style="left:${rnd(2, 94)}%;animation-delay:${rnd(0, 6) / 10}s;font-size:${rnd(22, 42)}px">${pick(CONFETTI)}</i>`;
  if (o.big) for (let i = 0; i < 6; i++) // pháo hoa
    h += `<u class="boom" style="left:${rnd(8, 92)}%;top:${rnd(8, 55)}%;--c:${pick(['#FF5C8A', '#FFC21A', '#4FB7FF', '#5FD07A', '#B58CFF'])};animation-delay:${i * .22}s"></u>`;
  if (!o.quiet) { // hàng mèo siêu nhân nhảy lên cổ vũ ở mép dưới
    const fans = sample(HEROES, o.big ? 4 : 2).map(x => hero(x[0])); fans.splice(fans.length / 2, 0, pose('dung'));
    h += `<div class="crowd${o.big ? ' big' : ''}">${fans.map((f, i) => `<b style="animation-delay:${i * .06}s">${f}</b>`).join('')}${o.big ? '<em>Hoan hô!</em>' : ''}</div>`;
  }
  d.innerHTML = h; document.body.append(d);
  setTimeout(() => d.remove(), o.big ? 2600 : 2000);
}
const stickerCount = () => Math.min(STICKERS.length, Math.floor(S.stars / 10));
function addStar() {
  S.stars++; save();
  const s = $('#st');
  if (s) { s.textContent = S.stars; const p = s.parentNode; p.classList.remove('bump'); void p.offsetWidth; p.classList.add('bump'); }
  if (typeof eggOnStar === 'function') eggOnStar(); // mốc 5, 15, 25…: có trứng mới
  if (S.stars % 10 === 0 && S.stars / 10 <= STICKERS.length) { // sticker mới
    setTimeout(() => { fanfare(); celebrate({ icon: STICKERS[S.stars / 10 - 1], label: 'Sticker mới! +1 lượt chơi 🎮', big: true }); }, 150);
  }
}

/* ===================== Khung màn hình ===================== */
// Màn hình bên trong có nền riêng (chọn trong ⚙️); trang chủ tự vẽ nền của nó
// Trang chủ dài, nhiều hình động: hình nào ra khỏi màn hình thì tạm dừng, cuộn tới lại chạy tiếp
let offObs = null;
function restOffscreen() {
  if (!window.IntersectionObserver) return;
  offObs = new IntersectionObserver(list => list.forEach(x => x.target.classList.toggle('offscr', !x.isIntersecting)), { rootMargin: '100px' });
  app.querySelectorAll('.scene > *, .hero .mascot, .menu > button').forEach(e => offObs.observe(e));
}
// đang cuộn thì cảnh nền đứng im, dành sức cho việc cuộn; ngừng tay một chút là chuyển động lại
let holdT = 0;
window.addEventListener('scroll', () => {
  const s = $('.scene'); if (!s) return;
  if (!holdT) s.classList.add('hold');
  clearTimeout(holdT); holdT = setTimeout(() => { holdT = 0; $('.scene')?.classList.remove('hold'); }, 180);
}, { passive: true });
function show(html, isHome) {
  if (offObs) { offObs.disconnect(); offObs = null; }
  if (!isHome) stopMusic(); // rời trang chủ → tắt nhạc
  document.body.className = isHome ? 'home bg-' + S.bg : 'inner bg-' + S.bgIn;
  tok++; hush(); closePanel();
  app.innerHTML = (isHome ? '' : scene(S.bgIn, true)) + html; window.scrollTo(0, 0);
  if (isHome) restOffscreen();
}
const BARPOSE = { adv: 'dung', duel: 'cup', dir: 'sao', eggs: 'tim', learn: 'hocso', practice: 'luyentap', logic: 'tuduy', math: 'congtru', english: 'tienganh', life: 'kynang', game: 'game', abc: 'doc', pet: 'tim' };
function frame(title, cls, back) {
  // màn cấp 1: quay lại cũng chính là về trang chủ → chỉ cần nút 🏠
  show(`<header class="bar ${cls}">${back === home ? '' : '<button class="ic" id="back" aria-label="Quay lại">◀</button>'}<button class="ic" id="gohome" aria-label="Về trang chủ">🏠</button><h1>${title}</h1>
    <span class="barcat">${pose(BARPOSE[cls] || 'doc')}</span><div class="stars">⭐ <b id="st">${S.stars}</b></div></header><main id="area"></main>`);
  if ($('#back')) $('#back').onclick = back;
  $('#gohome').onclick = () => home();
  return $('#area');
}
const warnHTML = () => noVi()
  ? `<div class="warn" id="warn">🔇 Máy này chưa có giọng đọc tiếng Việt nên phần đọc câu hỏi sẽ im lặng (tiếng Anh vẫn đọc). Mở bằng Microsoft Edge, hoặc cài giọng Việt trong Settings › Time &amp; language › Speech.</div>`
  : `<div id="warn"></div>`;

const tileIc = (k, e) => S.hic === 'toy' ? `<span class="big toy">${TOY(k)}</span>` : S.hic === 'board' ? `<span class="big tboard">${board(k)}</span>` : S.hic === 'hero' ? `<span class="big badge cat"><i>${hero(k)}</i></span>` : `<span class="big badge"><i>${e}</i></span>`;
// số ô thay đổi theo tuổi và bề ngang: hàng nào thiếu ô thì ô cuối hàng giãn ra cho kín
function fillMenu() {
  const m = $('.menu'); if (!m || !m.clientWidth) return;
  const list = [...m.children]; list.forEach(b => { b.style.gridColumn = ''; });
  const end = Math.max(...list.map(b => b.offsetLeft + b.offsetWidth)), rows = {};
  list.filter(b => b.offsetWidth).forEach(b => { const r = rows[b.offsetTop]; if (!r || b.offsetLeft > r.offsetLeft) rows[b.offsetTop] = b; });
  const cols = getComputedStyle(m).gridTemplateColumns.split(' ').length, left = Math.min(...list.filter(b => b.offsetWidth).map(b => b.offsetLeft));
  Object.values(rows).filter(b => b.offsetLeft + b.offsetWidth < end - 8).forEach(b => { b.style.gridColumn = `${Math.round((b.offsetLeft - left) / (end - left) * cols) + 1} / -1`; });
}
window.addEventListener('resize', fillMenu);
function home(mode) {
  const k = stickerCount(), toNext = 10 - S.stars % 10;
  show(`<div class="homewrap">${scene(S.bg)}<div class="homein"><header class="hero">
      <div class="stars">⭐ <b>${S.stars}</b></div><button id="mus" aria-label="Bật tắt nhạc" class="${S.music ? '' : 'off'}">🎵</button><button id="set" aria-label="Cài đặt cho bố mẹ">⚙️</button>
      <div class="mascot">${S.masc === 'balo' ? petCat('chao') : mascot(S.masc)}</div><h1>Lớp học mèo con</h1><p>Hôm nay mình học gì nào?</p>
      <button id="ageb" aria-label="Đổi bé hoặc đổi tuổi">${kidChip()}</button></header>
    ${warnHTML()}${seasonBanner()}${bedBanner()}
    <nav class="menu${S.age && !S.all ? ' a' + S.age : ''}">
      ${trainTile()}${advTile()}
      <button class="m-learn" id="m1">${tileIc('learn', '🔢')}Học số<small>Học từng số · luyện tập số</small></button>
      <button class="m-abc" id="m8">${tileIc('abc', '✍🏻')}Học chữ<small>29 chữ: nghe, tô nét, chơi</small></button>
      <button class="m-logic" id="m3">${tileIc('logic', '🧩')}Tư duy<small>Quan sát, phán đoán, ghi nhớ</small></button>
      <button class="m-math" id="m6">${tileIc('math', '➕')}Cộng trừ<small>Cộng, trừ, so sánh &gt; &lt; =</small></button>
      <button class="m-english" id="m4">${tileIc('english', '🔤')}Tiếng Anh<small>3 từ + 3 câu mỗi ngày</small></button>
      <button class="m-life" id="m5">${tileIc('life', '🌱')}Kỹ năng sống<small>${LIFE.length} phim ngắn có câu hỏi</small></button>
      <button class="m-pet" id="m9"><span class="big toy petic">${petCat('tim')}</span>Nhà của mèo<small>🪙 ${coins()} xu · cho mèo ăn, mặc đồ</small></button>
      ${gardenTile()}${marketTile()}${drawTile()}${moveTile()}${bandTile()}${nookTile()}${duelTile()}${dirTile()}${eggTile()}
      ${gameTile()}
    </nav>
    ${S.age === 3 || S.age === 4 ? `<div class="row allrow"><button class="pill" id="all">${S.all ? `🐣 Chỉ hiện ô hợp ${S.age} tuổi` : '👀 Hiện tất cả các ô'}</button></div>` : ''}
    <section class="shelf"><h2>🎁 Bộ sưu tập sticker của con (${k}/${STICKERS.length})</h2>
      <div class="stk">${STICKERS.map((s, i) => `<span class="${i < k ? '' : 'lock'}">${i < k ? s : '❔'}</span>`).join('')}</div>
      ${k < STICKERS.length ? `<p class="hint">Còn ${toNext} ⭐ nữa là con có sticker mới!</p>` : `<p class="hint">Con đã sưu tập đủ rồi! 🏆</p>`}</section></div></div>`, true);
  $('#m1').onclick = learnMenu;
  $('#m3').onclick = () => gameMenu('Tư duy', 'logic', LOGIC, home);
  $('#m4').onclick = () => english();
  $('#m5').onclick = lifeMenu;
  $('#m6').onclick = mathMenu;
  $('#m7').onclick = gamesMenu;
  $('#m8').onclick = abcMenu;
  $('#m9').onclick = petHome;
  $('#m0').onclick = advMap; $('#m10').onclick = duelHome; $('#m11').onclick = dirHome.bind(null, 0, {}); $('#m12').onclick = eggHome;
  $('#m13').onclick = () => trainHome(); $('#m14').onclick = moveHome; $('#m15').onclick = bandHome;
  $('#m16').onclick = gardenHome; $('#m17').onclick = marketHome; $('#m18').onclick = drawHome; $('#m19').onclick = nookHome; bindBanners(); fillMenu();
  if ($('#all')) $('#all').onclick = () => { S.all = S.all ? 0 : 1; save(); tick(); home('quiet'); };
  $('#set').onclick = settings;
  $('#ageb').onclick = () => { tick(); kidOpen(); };
  $('#mus').onclick = () => { S.music = !S.music; save(); $('#mus').classList.toggle('off', !S.music); if (S.music) homeMusic(); else stopMusic(); };
  $('.mascot').onclick = () => { meow(); later(() => say(pick(CAT_LINES)), 500); };
  app.querySelectorAll('.menu button').forEach((b, i) => b.addEventListener('pointerdown', () => tone([523, 587, 659, 784, 880, 988, 1047][i % 7], .12, 0, 'triangle', .12)));
  // rê chuột / chọn bằng phím Tab vào ô nào thì đọc tên ô đó (đọc lại sau 1,5 giây nếu rê lại cùng ô)
  let lastName = '', lastAt = 0;
  const readName = b => {
    const name = ((b.querySelector('.gt') || b).childNodes ? [...(b.querySelector('.gt') || b).childNodes] : []).filter(n => n.nodeType === 3).map(n => n.textContent).join(' ').trim();
    if (!name || !audioOK || Date.now() < greetEnd || (name === lastName && Date.now() - lastAt < 1500)) return;
    lastName = name; lastAt = Date.now(); say(name);
  };
  app.querySelectorAll('.menu button').forEach(b => {
    b.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') readName(b); });
    b.addEventListener('focus', () => readName(b));
  });
  if (!S.music || !S.sound) stopMusic();
  else if (mode !== 'quiet') homeSound();
  else homeMusic();
  restCheck(600);
}

/* ===================== Cài đặt (bố mẹ) ===================== */
function closePanel() { const o = $('.overlay'); if (o) o.remove(); }
function settings() {
  closePanel();
  const o = document.createElement('div'); o.className = 'overlay';
  const seg = (key, vals) => `<div class="seg">${vals.map(([v, t]) => `<button data-k="${key}" data-v="${v}" class="${String(S[key]) === String(v) ? 'on' : ''}">${t}</button>`).join('')}</div>`;
  o.innerHTML = `<div class="panel"><h2>⚙️ Dành cho bố mẹ</h2>
    <label>Tuổi của bé <small>(để chọn bài vừa sức)</small></label>${seg('age', [[3, '3 tuổi'], [4, '4 tuổi'], [5, '5 tuổi']])}
    <label>Số câu mỗi lượt chơi</label>${seg('len', [[3, '3 câu'], [5, '5 câu'], [10, '10 câu']])}
    <label>Tốc độ đọc đề bài (tiếng Việt)</label>${seg('rate', [[0.55, '🐢 Rất chậm'], [0.7, 'Chậm'], [0.9, 'Vừa']])}
    <label>Giọng đọc tiếng Việt</label>${voiceSeg()}
    <label>Âm thanh</label>${seg('sound', [[true, '🔊 Bật'], [false, '🔇 Tắt']])}
    <label>Bé trả lời bằng giọng nói 🎤</label>${typeof micSeg === 'function' ? micSeg(seg) : ''}
    <label>Nhạc nền trang chủ</label>${seg('music', [[true, '🎵 Bật'], [false, 'Tắt']])}
    <label>Trang trí và quà theo mùa <small>(Tết, Trung thu, Giáng sinh)</small></label>${seg('sea', [[1, '🎉 Bật'], [0, 'Tắt']])}
    <label>Nhắc bé nghỉ mắt sau</label>${seg('rest', [[0, 'Tắt'], [15, '15 phút'], [20, '20 phút'], [30, '30 phút']])}
    <label>Bộ icon</label>${seg('ico', ICONSETS.filter(x => x[0] !== 'noto' || NOTO_OK).map(x => [x[0], x[1]]))}
    <label>Font chữ <small>(mỗi nút viết bằng chính font đó)</small></label><div class="seg fontseg">${FONTS.map(([v, t]) => `<button data-k="txt" data-v="${v}" class="txt-${v} ${S.txt === v ? 'on' : ''}">${t}<i>Ăn 123</i></button>`).join('')}</div>
    <label>Linh vật mèo trên trang chủ</label><div class="seg mascseg">${MASCOTS.map(([v, t]) => `<button data-k="masc" data-v="${v}" class="${S.masc === v ? 'on' : ''}">${mascot(v)}<i>${t}</i></button>`).join('')}</div>
    <label>Hình các ô ở trang chủ</label>${seg('hic', [['toy', 'Đồ chơi'], ['board', 'Bảng đen'], ['emoji', 'Biểu tượng'], ['hero', 'Mèo siêu nhân']])}
    <label>Nền trang chủ</label>${seg('bg', BGS)}
    <label>Nền các màn hình học</label>${seg('bgIn', BGS)}
    <p class="hint"><a href="chon-hinh.html">🎨 Mở trang xem mẫu icon &amp; nền</a></p>
    <p class="hint">Nhóm số để ôn (1–5, 6–10…) chọn ngay trong Học số › Luyện tập.</p>
    <label>Thời gian mỗi lượt chơi game</label>${seg('gmin', [[1, '1 phút'], [2, '2 phút'], [3, '3 phút']])}
    <div class="row" style="justify-content:flex-start;margin-top:10px"><button class="pill" id="gift">🎟️ Tặng con 1 lượt chơi</button><span class="hint" style="margin:0">Đang có ${tickets()} lượt</span></div>
    <div class="row"><button class="pill" id="rs">Đặt lại từ đầu</button><button class="pill pri" id="cl">Xong</button></div></div>`;
  document.body.append(o);
  o.onclick = e => {
    const b = e.target.closest('button'); if (e.target === o) return home('quiet');
    if (!b) return;
    if (b.id === 'cl') return home('quiet');
    if (b.id === 'gift') { S.gGift = (S.gGift || 0) + 1; save(); ding(); return settings(); }
    if (b.id === 'rs') { if (!confirm('Xóa hết sao, sticker, bài đã học, nhà của mèo, vườn cây và tranh vẽ để làm lại từ đầu?')) return; S.stars = 0; S.done = {}; S.life = {}; S.lv = {}; S.lf = {}; S.gUsed = -1; S.gGift = 0; S.abc = {}; S.tr = {}; S.gv = {}; S.pet = PET_NEW(); S.egg = { open: 0, got: [], out: [] }; S.adv = { p: 0, seen: 0, wins: 0 }; S.dir = 0; S.train = { d: 0, p: 0, last: 0, n: 0 }; S.garden = GARDEN_NEW(); S.feel = []; S.seaDay = 0; ART = []; artSave(); save(); return home(); }
    if (b.dataset.voice !== undefined) { S.voice = b.dataset.voice; save(); settings(); return say('Ngày xưa, có một bạn mèo con rất ngoan. Bạn luôn rửa tay trước khi ăn.'); }
    const k = b.dataset.k, v = b.dataset.v;
    S[k] = (k === 'sound' || k === 'music') ? v === 'true' : (k === 'ico' || k === 'bg' || k === 'bgIn' || k === 'txt' || k === 'hic' || k === 'masc') ? v : +v; if (k === 'age') S.all = 0; save(); applyTheme(); home('quiet'); settings();
    if (k === 'rate') say('Con đếm xem, có mấy quả táo?');
  };
}

function voiceSeg() {
  const list = voicesOf('vi'), cur = voiceFor('vi');
  if (!list.length) return `<p class="hint">Máy chưa có giọng đọc tiếng Việt. Hãy mở web bằng Microsoft Edge.</p>`;
  const nice = n => n.replace(/^(Microsoft|Google)\s*/, '').replace(/\s*-\s*Vietnamese.*$/i, '').replace(/\(Vietnam\)/i, '').trim();
  return `<div class="seg">${list.map(v => `<button data-voice="${v.name}" class="${cur && cur.name === v.name ? 'on' : ''}">${/HoaiMy/i.test(v.name) ? '👩🏻 ' : /NamMinh|\bAn\b/i.test(v.name) ? '👨🏻 ' : '🗣️ '}${nice(v.name)}${isNatural(v) ? ' ✨' : ''}</button>`).join('')}</div>
    <p class="hint">Bấm vào một giọng để nghe thử.${list.some(isNatural) ? ' ✨ là giọng tự nhiên (cần mạng).' : ' Máy này chỉ có giọng máy. Mở web bằng <b>Microsoft Edge</b> (có mạng) để có giọng <b>HoaiMy</b> đọc tự nhiên, dễ nghe hơn nhiều.'}</p>`;
}

/* ===================== Thành phần câu hỏi ===================== */
const numH = n => `<span class="num c${n % 6}">${n}</span>`;
function objs(e, n, tag = 'span') {
  const size = n <= 5 ? 's1' : n <= 10 ? 's2' : 's3';
  return `<div class="objs ${size}" style="grid-template-columns:repeat(${Math.min(n, 5)},auto)">${`<${tag}>${e}</${tag}>`.repeat(n)}</div>`;
}
// Các lựa chọn số gần đáp án, nằm trong nhóm số đang ôn
function near(n, c, k = 3) {
  let lo = c.lo, hi = c.hi;
  if (hi - lo + 1 < k) { lo = Math.max(1, Math.min(lo, hi - k + 1)); hi = Math.max(hi, lo + k - 1); }
  const s = new Set([n]); let guard = 0;
  while (s.size < k && ++guard < 400) { const x = n + rnd(-3, 3); if (x >= lo && x <= hi) s.add(x); }
  return shuffle([...s]);
}
const N = c => c.n || rnd(c.lo, c.hi); // số của câu hỏi: số đang học, hoặc ngẫu nhiên trong nhóm
function prompt(area, text, speak, lang = 'vi') {
  area.querySelector('.q-body')?.remove();
  const d = document.createElement('div'); d.className = 'q-body';
  d.innerHTML = `<div class="prompt"><button class="spk" aria-label="Nghe lại">🔊</button><span>${text}</span></div><div class="stage"></div><div class="opts"></div>`;
  area.append(d);
  d.querySelector('.spk').onclick = () => say(speak, lang);
  later(() => say(speak, lang), 250);
  return { stage: d.querySelector('.stage'), opts: d.querySelector('.opts') };
}
function finish(done, lang = 'vi', delay = 0) {
  later(() => {
    streak++;
    const big = streak % 3 === 0;
    if (big) { // đúng 3 câu liền: cả nhóm hô "Hoan hô!" trước, rồi mới khen
      fanfare(); cheer(true); celebrate({ icon: pose('dung'), label: `${streak} câu liên tiếp!`, big: true });
      later(() => say(lang === 'en' ? 'Amazing! You are on fire!' : `Tuyệt vời! Đúng ${streak} câu liên tiếp!`, lang), 900);
    } else { jingle(); cheer(); celebrate(); later(() => say(praise(lang), lang), 150); }
    later(done, big ? 4200 : 1900); // đủ lâu để lời khen thu sẵn nói hết trước khi đọc câu hỏi mới
  }, delay);
}
function wrong(b) { streak = 0; b.classList.remove('no'); void b.offsetWidth; b.classList.add('no'); boop(); catTip('sai', 'Thử lại nhé!'); later(() => say(pick(RETRY)), 200); }
// mèo nhỏ ló ra ở góc màn hình, nói một câu ngắn
function catTip(p, text) {
  document.querySelector('.cattip')?.remove();
  const d = document.createElement('div'); d.className = 'cattip';
  d.innerHTML = `${pose(p)}<b>${text}</b>`; document.body.append(d);
  setTimeout(() => d.remove(), 1700);
}
function mkBtn(html, cls = '') { const b = document.createElement('button'); b.innerHTML = html; if (cls) b.className = cls; return b; }

// Câu hỏi chọn 1 đáp án: opts = [{h: html, ok: true/false}]
// opts có thêm v (con số của đáp án) thì bé trả lời được bằng giọng nói; okSay: câu đọc lên khi bé trả lời đúng
function ask(area, { text, speak, lang = 'vi', stage = '', opts, done, okSay }) {
  const p = prompt(area, text, speak || text, lang);
  p.stage.innerHTML = stage;
  if (!stage) p.stage.style.minHeight = '24px';
  choices(p, opts, () => { if (okSay) say(okSay, lang); finish(done, lang, okSay ? 1400 : 0); });
  return p;
}
// Gắn các nút đáp án vào p.opts; chọn đúng thì khoá nút và gọi onOk
function choices(p, opts, onOk) {
  opts.forEach(o => {
    const b = o.b = mkBtn(o.h);
    b.onclick = () => {
      if (o.ok) { b.classList.add('ok'); p.opts.querySelectorAll('button').forEach(x => x.disabled = true); onOk(); }
      else wrong(b);
    };
    p.opts.append(b);
  });
  if (opts.some(o => o.v != null) && typeof voiceAnswer === 'function') voiceAnswer(p, opts);
}
// đáp án là các con số: chạm vào số, hoặc nói to con số đó
const numOpts = (list, n) => list.map(x => ({ h: numH(x), ok: x === n, v: x }));
// Đồ vật chạm để đếm
function countables(box, e, n, onAll) {
  box.innerHTML = objs(e, n, 'button');
  let k = 0;
  box.querySelectorAll('button').forEach(b => b.onclick = () => {
    if (b.classList.contains('on')) return;
    k++; b.classList.add('on'); b.dataset.k = k; tick(); say(String(k));
    if (k === n && onAll) onAll();
  });
}

/* ===================== Vòng chơi ===================== */
const tilesHTML = list => `<div class="tiles"><button class="tile mix" data-i="-1"><span class="big">🎲</span>Trộn tất cả</button>` +
  list.map((g, i) => `<button class="tile" data-i="${i}"><span class="big">${g.ic}</span>${g.name}</button>`).join('') + `</div>`;

function gameMenu(title, cls, list, back) {
  const area = frame(title, cls, back);
  area.innerHTML = tilesHTML(list);
  const me = () => gameMenu(title, cls, list, back);
  area.onclick = e => {
    const b = e.target.closest('.tile'); if (!b) return;
    const i = +b.dataset.i;
    play(i < 0 ? { name: 'Trộn tất cả', mix: list } : list[i], cls, me);
  };
}
// Học số và Học chữ: mỗi mục một hàng thẻ, bấm để đổi phần
const HUB = {
  num: [['learn', '🔢', 'Học số', () => learnMenu()], ['practice', '🎯', 'Luyện tập', () => practiceMenu()]],
  abc: [['abc', '🔤', 'Chữ cái', () => abcMenu()], ['ltc', '🎯', 'Luyện tập', () => abcPractice()]]
};
const hubTabs = (h, on) => `<nav class="hub ${h}">${HUB[h].map(([k, ic, t, , age], i) => k !== on && age > S.age && S.age && !S.all ? '' : `<button data-hub="${h}-${i}" class="${k === on ? 'on' : ''}"><span>${ic}</span>${t}</button>`).join('')}</nav>`;
const bindHub = area => area.querySelectorAll('[data-hub]').forEach(b => { b.onclick = e => { e.stopPropagation(); tick(); const [h, i] = b.dataset.hub.split('-'); HUB[h][i][3](); }; });
function practiceMenu() {
  const area = frame('Học số', 'learn', home);
  const [lo, hi] = RANGES[S.r];
  area.innerHTML = hubTabs('num', 'practice') + `<div class="rangebox"><b>Con ôn nhóm số nào?</b>
      <div class="chips">${RANGES.map(([a, b], i) => `<button data-r="${i}" class="${i === S.r ? 'on' : ''}">${a} – ${b}</button>`).join('')}</div></div>` + tilesHTML(PRACTICE);
  area.onclick = e => {
    const c = e.target.closest('[data-r]'), b = e.target.closest('.tile');
    if (c) { S.r = +c.dataset.r; save(); tick(); return practiceMenu(); }
    if (!b) return;
    const i = +b.dataset.i;
    play(i < 0 ? { name: `Ôn số ${lo} – ${hi}`, mix: PRACTICE } : PRACTICE[i], 'learn', practiceMenu, { lo, hi });
  };
  bindHub(area);
}
// nút sang bài trước / bài sau: game.nav = {prev, next}, mỗi bên {label, fn} hoặc không có
const navBtn = (nav, k, cls = '') => nav && nav[k] ? `<button class="pill ${cls}" data-nav="${k}">${k === 'prev' ? '◀ ' : ''}${nav[k].label}${k === 'next' ? ' ▶' : ''}</button>` : '';
const bindNav = (area, nav) => area.querySelectorAll('[data-nav]').forEach(b => { b.onclick = nav[b.dataset.nav].fn; });
// game: 1 trò | {mix: [...]} chọn ngẫu nhiên | {seq: [...]} chơi lần lượt.  ctx: {lo, hi, n}
function play(game, cls, back, ctx = {}) {
  const total = game.seq ? game.seq.length : (game.total || S.len);
  const area = frame(game.name, cls, back);
  area.innerHTML = game.nav ? `<div class="qnav"><span>${navBtn(game.nav, 'prev')}</span><div class="dots"></div><span>${navBtn(game.nav, 'next')}</span></div>` : `<div class="dots"></div>`;
  bindNav(area, game.nav);
  let i = 0, last = null; streak = 0;
  const step = () => {
    if (i >= total) return reward(game, cls, back, ctx);
    area.querySelector('.dots').innerHTML = range(0, total).map(k => `<i class="${k < i ? 'd' : k === i ? 'c' : ''}"></i>`).join('');
    let g = game;
    if (game.seq) g = game.seq[i];
    else if (game.mix) { do { g = pick(game.mix); } while (g === last && game.mix.length > 1); }
    last = g;
    g.run(area, () => { i++; addStar(); step(); }, ctx);
  };
  step();
}
function reward(game, cls, back, ctx) {
  if (game.onEnd) game.onEnd();
  const area = frame(game.name, cls, back), nx = game.nav && game.nav.next;
  area.innerHTML = `<div class="reward"><span class="big catbig">${pose('cup')}</span><h2>${game.endText || 'Giỏi lắm!'}</h2>
    <div class="medals">${'⭐'.repeat(Math.min(10, game.seq ? game.seq.length : (game.total || S.len)))}</div>
    <p class="hint">Con đang có ⭐ ${S.stars} ngôi sao · 🎁 ${stickerCount()} sticker</p>
    ${game.nav ? `<div class="row">${navBtn(game.nav, 'prev')}${navBtn(game.nav, 'next', 'pri')}</div>` : ''}
    <div class="row">${game.after ? `<button class="pill ${nx ? '' : 'pri'}" id="aft">${game.after.label}</button>` : ''}
      <button class="pill ${game.after || nx ? '' : 'pri'}" id="again">🔁 Chơi lại</button><button class="pill" id="other">📋 Quay lại</button><button class="pill" id="hm">🏠 Về nhà</button></div></div>`;
  fanfare(); cheer(true); celebrate({ icon: pose('sao'), big: true });
  later(() => say(game.en ? 'Great job! You did it!' : (game.endSay || 'Giỏi lắm! Con được thêm sao rồi!'), game.en ? 'en' : 'vi'), 1300);
  $('#again').onclick = () => play(game, cls, back, ctx);
  $('#other').onclick = back; $('#hm').onclick = home;
  if (game.after) $('#aft').onclick = game.after.fn;
  bindNav(area, game.nav);
  restCheck(4500); // vừa xong một lượt: lúc hợp để nghỉ mắt
}

/* ===================== LUYỆN TẬP SỐ ===================== */
const PRACTICE = [
  { id: 'count', ic: '🍎', name: 'Đếm và chọn số', run(area, done, c) {
      const n = N(c), [e, name] = pick(ITEMS);
      ask(area, { text: `Có mấy ${name}?`, speak: `Con đếm xem, có mấy ${name}?`, stage: objs(e, n),
        opts: numOpts(near(n, c), n), done });
  } },
  { id: 'listen', ic: '👂🏻', name: 'Nghe và chọn số', run(area, done, c) {
      const n = N(c);
      const p = ask(area, { text: noVi() ? `Số <b>${VI_NUM[n]}</b> ở đâu?` : 'Nghe và chọn số đúng', speak: `Số ${VI_NUM[n]} ở đâu?`,
        stage: `<button class="spk" style="width:110px;height:110px;font-size:56px">👂🏻</button>`,
        opts: near(n, c).map(x => ({ h: numH(x), ok: x === n })), done });
      p.stage.querySelector('button').onclick = () => say(`Số ${VI_NUM[n]}`);
  } },
  { id: 'same', ic: '🪞', name: 'Tìm số giống nhau', run(area, done, c) {
      const n = N(c);
      const mic = typeof micCan === 'function' && micCan(); // nghe được bé nói: không đọc sẵn tên số, để bé tự đọc
      ask(area, mic ? { text: 'Đây là số mấy?', speak: 'Đây là số mấy? Con nói to, hoặc chạm vào số giống như vậy nhé', okSay: `Số ${VI_NUM[n]}`,
          stage: `<span class="huge c${n % 6}">${n}</span>`, opts: numOpts(near(n, c, 4), n), done }
        : { text: 'Tìm số giống số này', speak: `Đây là số ${VI_NUM[n]}. Con tìm số giống như vậy nhé`,
          stage: `<span class="huge c${n % 6}">${n}</span>`, opts: near(n, c, 4).map(x => ({ h: numH(x), ok: x === n })), done });
  } },
  { id: 'group', ic: '🧺', name: 'Chọn nhóm đúng', run(area, done, c) {
      const n = N(c), [e, name] = pick(ITEMS);
      ask(area, { text: `Nhóm nào có ${n} ${name}?`, speak: `Nhóm nào có ${VI_NUM[n]} ${name}?`, stage: `<span class="huge c${n % 6}">${n}</span>`,
        opts: near(n, c).map(x => ({ h: objs(e, x), ok: x === n })), done }).opts.classList.add('wide');
  } },
  { id: 'more', ic: '⚖️', name: 'Nhiều hơn – ít hơn', run(area, done, c) {
      const a = N(c), b = pick(near(a, c).filter(x => x !== a));
      const more = Math.random() < .6, [e] = pick(ITEMS), win = more ? Math.max(a, b) : Math.min(a, b);
      ask(area, { text: more ? 'Bên nào <b>nhiều hơn</b>?' : 'Bên nào <b>ít hơn</b>?', speak: more ? 'Bên nào nhiều hơn?' : 'Bên nào ít hơn?',
        opts: shuffle([a, b]).map(x => ({ h: objs(e, x), ok: x === win })), done }).opts.classList.add('wide');
  } },
  { id: 'next', ic: '➡️', name: 'Số tiếp theo', run(area, done, c) {
      const n = c.n || rnd(Math.max(c.lo, 2), c.hi), before = range(Math.max(1, n - 3), n - Math.max(1, n - 3));
      ask(area, { text: 'Số nào đứng tiếp theo?', speak: `${before.map(x => VI_NUM[x]).join(', ')}. Số nào tiếp theo?`,
        stage: `<div class="seq">${before.map(numH).join('')}<span class="q">?</span></div>`,
        opts: numOpts(near(n, c), n), done });
  } },
  { id: 'tap', ic: '👆🏻', name: 'Chạm để đếm', run(area, done, c) {
      const n = N(c), [e, name] = pick(ITEMS);
      const p = prompt(area, `Chạm vào từng ${name} để đếm`, `Con chạm vào từng ${name} để đếm nhé`);
      // đếm xong thì bé tự chọn số vừa đếm được (số ghi trên từng con vẫn còn để bé nhìn lại)
      countables(p.stage, e, n, () => later(() => {
        const q = `Con đếm được mấy ${name}? Con chọn số nhé`;
        const head = p.stage.parentNode.querySelector('.prompt');
        head.querySelector('span').innerHTML = `Có tất cả mấy ${name}?`;
        head.querySelector('.spk').onclick = () => say(q);
        say(q);
        choices(p, numOpts(near(n, c), n), () => { say(`Có tất cả ${VI_NUM[n]} ${name}`); finish(done, 'vi', 1500); });
      }, 700));
  } },
  { id: 'order', ic: '🎈', name: 'Xếp số theo thứ tự', run(area, done, c) {
      const k = Math.min(5, c.hi - c.lo + 1), s = rnd(c.lo, c.hi - k + 1); let exp = s;
      const p = prompt(area, 'Chạm các số từ bé đến lớn', `Con chạm các số theo thứ tự từ bé đến lớn nhé. Bắt đầu từ số ${VI_NUM[s]}`);
      p.stage.style.minHeight = '24px'; p.opts.classList.add('balloons');
      shuffle(range(s, k)).forEach(n => {
        const b = mkBtn(numH(n));
        b.onclick = () => {
          if (n !== exp) return wrong(b);
          b.classList.add('ok'); b.disabled = true; tick(); say(VI_NUM[n]); exp++;
          if (exp === s + k) finish(done, 'vi', 800);
        };
        p.opts.append(b);
      });
  } },
  { id: 'feed', ic: '🐰', name: 'Cho bạn ăn', run(area, done, c) {
      const n = N(c), [who, wn, food, fn] = pick(FEEDERS);
      const round = () => {
        const p = prompt(area, `Cho ${wn} ăn <b>${n}</b> ${fn}`, `Con cho ${wn} ăn ${VI_NUM[n]} ${fn} nhé`);
        let k = 0;
        p.stage.innerHTML = `<div class="feed${n > 10 ? ' many' : ''}"><span class="who">${who}</span> ${numH(n)}<div class="plate"></div>
          <div class="pool">${`<button>${food}</button>`.repeat(n + rnd(1, 3))}</div></div>`;
        const plate = p.stage.querySelector('.plate');
        p.stage.querySelectorAll('.pool button').forEach(b => b.onclick = () => { b.remove(); plate.append(food); k++; tick(); say(String(k)); });
        const go = mkBtn('✔ Xong rồi', 'go');
        go.onclick = () => {
          if (k === n) { go.disabled = true; plate.style.borderColor = 'var(--ok)'; return finish(done); }
          streak = 0; boop(); say(k > n ? 'Nhiều quá rồi. Mình làm lại nhé' : 'Chưa đủ. Mình đếm lại nhé'); go.disabled = true; later(round, 1800);
        };
        p.opts.append(go);
      };
      round();
  } }
];
const P = Object.fromEntries(PRACTICE.map(g => [g.id, g]));


/* ===================== CỘNG TRỪ & SO SÁNH ===================== */
const MR = [5, 10, 20]; // phạm vi
const vn = n => n === 0 ? 'không' : VI_NUM[n];
const opH = o => `<span class="op">${o}</span>`;
const eqH = (a, o, b, r) => `<div class="seq eq">${numH(a)}${opH(o)}${numH(b)}${opH('=')}${r}</div>`;
// đáp án số: 3 số gần nhau trong 0..max
const nearM = (n, max) => near(n, { lo: 0, hi: max });
// hình minh hoạ: 2 nhóm cộng lại / 1 nhóm bị bớt đi (chỉ khi số nhỏ, để bé đếm được)
// mỗi nhóm một ô riêng, có ghi số bên dưới; nhóm 0 là ô trống
const gbox = (e, n, inner) => `<div class="gbox ${n ? '' : 'empty'}">${inner || (n ? objs(e, n) : '<span class="nil">Không có</span>')}<b class="c${n % 6}">${n}</b></div>`;
const plusPic = (e, a, b) => a + b > 10 ? '' : `<div class="mpic">${gbox(e, a)}<span class="op">+</span>${gbox(e, b)}</div>`;
const minusPic = (e, a, b) => a > 10 ? '' :
  `<div class="mpic">${gbox(e, a, `<div class="objs ${a <= 5 ? 's1' : 's2'}" style="grid-template-columns:repeat(${Math.min(a, 5)},auto)">${range(0, a).map(i => `<span class="${i >= a - b ? 'gone' : ''}">${e}</span>`).join('')}</div>`)}
    <span class="op">−</span>${gbox(e, b, b ? objs(e, b) : '<span class="nil">Không bớt</span>')}</div>`;
const SIGN = { '>': 'lớn hơn', '<': 'bé hơn', '=': 'bằng' };
const signOf = (x, y) => x > y ? '>' : x < y ? '<' : '=';
const signOpts = ok => ['>', '<', '='].map(o => ({ h: `<span class="sign">${o}</span><small>${SIGN[o]}</small>`, ok: o === ok }));
const MATH = [
  { id: 'add', ic: '➕', name: 'Phép cộng', run(area, done, c) {
      const r = rnd(1, c.max), a = rnd(0, r), b = r - a, [e, name] = pick(ITEMS);
      ask(area, { text: `${a} + ${b} = ?`, speak: `${vn(a)} cộng ${vn(b)} bằng mấy?`,
        stage: eqH(a, '+', b, '<span class="q">?</span>') + plusPic(e, a, b), opts: numOpts(nearM(r, c.max), r), done });
  } },
  { id: 'sub', ic: '➖', name: 'Phép trừ', run(area, done, c) {
      const a = rnd(1, c.max), b = rnd(0, a), r = a - b, [e, name] = pick(ITEMS);
      ask(area, { text: `${a} − ${b} = ?`, speak: `Có ${vn(a)} ${name}, bớt đi ${vn(b)}. ${vn(a)} trừ ${vn(b)} bằng mấy?`,
        stage: eqH(a, '−', b, '<span class="q">?</span>') + minusPic(e, a, b), opts: numOpts(nearM(r, c.max), r), done });
  } },
  { id: 'miss', ic: '🧩', name: 'Tìm số còn thiếu', run(area, done, c) {
      const r = rnd(1, c.max), a = rnd(0, r), b = r - a, plus = Math.random() < .6;
      // cộng: a + ? = r   |   trừ: r − ? = a
      const stage = plus ? eqH(a, '+', '?', numH(r)) : eqH(r, '−', '?', numH(a));
      ask(area, { text: 'Số nào còn thiếu?', speak: plus ? `${vn(a)} cộng mấy bằng ${vn(r)}?` : `${vn(r)} trừ mấy bằng ${vn(a)}?`,
        stage: stage.replace(numH('?'), '<span class="q">?</span>'), opts: numOpts(nearM(b, c.max), b), done });
  } },
  { id: 'cmp', ic: '🐊', name: 'So sánh > < =', run(area, done, c) {
      const a = rnd(0, c.max), b = Math.random() < .25 ? a : rnd(0, c.max), [e] = pick(ITEMS), sg = signOf(a, b);
      ask(area, { text: `Điền dấu: ${a} … ${b}`, speak: `${vn(a)} và ${vn(b)}. Con chọn dấu lớn hơn, bé hơn, hay bằng?`,
        stage: `<div class="seq eq">${numH(a)}<span class="q">?</span>${numH(b)}</div>` +
          (Math.max(a, b) <= 10 ? `<div class="mpic">${gbox(e, a)}<span class="op">?</span>${gbox(e, b)}</div>` : '') +
          `<p class="hint">🐊 Miệng cá sấu luôn há về phía số lớn hơn</p>`,
        opts: signOpts(sg), done }).opts.classList.add('signs');
  } },
  { id: 'cmpx', ic: '⚖️', name: 'So sánh phép tính', run(area, done, c) {
      const r = rnd(1, c.max), a = rnd(0, r), b = r - a, plus = Math.random() < .5;
      const L = plus ? `${a} + ${b}` : `${r} − ${b}`, Lv = plus ? r : a, Lsay = plus ? `${vn(a)} cộng ${vn(b)}` : `${vn(r)} trừ ${vn(b)}`;
      const k = Math.random() < .3 ? Lv : rnd(0, c.max), sg = signOf(Lv, k);
      ask(area, { text: `Điền dấu: ${L} … ${k}`, speak: `${Lsay} so với ${vn(k)}. Con chọn dấu nào?`,
        stage: `<div class="seq eq"><span class="expr">${L.replace(/(\d+)/g, n => numH(+n)).replace(/ ([+−]) /, (_, o) => opH(o))}</span><span class="q">?</span>${numH(k)}</div>`,
        opts: signOpts(sg), done }).opts.classList.add('signs');
  } }
];
function mathMenu() {
  const area = frame('Cộng trừ', 'math', home);
  const max = MR[S.mr];
  area.innerHTML = `<div class="rangebox"><b>Con làm phép tính trong phạm vi mấy?</b>
      <div class="chips">${MR.map((m, i) => `<button data-m="${i}" class="${i === S.mr ? 'on' : ''}">Phạm vi ${m}</button>`).join('')}</div></div>` + tilesHTML(MATH);
  area.onclick = e => {
    const c = e.target.closest('[data-m]'), b = e.target.closest('.tile');
    if (c) { S.mr = +c.dataset.m; save(); tick(); return mathMenu(); }
    if (!b) return;
    const i = +b.dataset.i;
    play(i < 0 ? { name: `Cộng trừ phạm vi ${max}`, mix: MATH } : { ...MATH[i], name: `${MATH[i].name} · phạm vi ${max}` }, 'math', mathMenu, { max });
  };
}

/* ===================== TƯ DUY LOGIC ===================== */
const ANIMALS = CATS.animal.items, FRUITS = CATS.fruit.items;
const mid = x => `<span class="mid">${x}</span>`;
const LOGIC = [
  /* ---- Bài kiểu sách tư duy: quan sát & phán đoán ---- */
  { ic: '👟', name: 'Bạn nào bị thiếu?', run(area, done) {
      const [it, q] = pick(LOST), friends = sample(FRIENDS, 4), miss = rnd(0, 3);
      const p = ask(area, { text: q, speak: `Con nhìn kỹ nhé. ${q}`,
        opts: friends.map((f, i) => ({ h: `<span>${f}</span><span class="it">${i === miss ? '<i class="none"></i>' : it}</span>`, ok: i === miss })), done });
      p.opts.classList.add('four');
  } },
  { ic: '🍽️', name: 'Đủ hay thiếu?', run(area, done) {
      const [who, wn, food, fn] = pick(FEEDERS), a = rnd(2, 5), b = a + pick([-1, -1, 0, 0, 1]), enough = b >= a;
      const line = (e, k) => `<div class="line">${`<span>${e}</span>`.repeat(k)}</div>`;
      ask(area, { text: `Mỗi bạn một ${fn}. Có đủ không?`, speak: `Mỗi ${wn} ăn một ${fn}. Có đủ ${fn} cho các bạn không?`,
        stage: `<div class="lines">${line(who, a)}${line(food, b)}</div>`,
        opts: [{ h: '👍🏻<small>Đủ rồi</small>', ok: enough }, { h: '🙅🏻<small>Còn thiếu</small>', ok: !enough }], done });
  } },
  { ic: '🙈', name: 'Bạn nào trốn mất?', run(area, done) {
      const three = sample(FRIENDS, 3), gone = pick(three);
      const p = prompt(area, 'Con nhìn thật kỹ các bạn nhé 👀', 'Con nhìn thật kỹ các bạn nhé. Nhớ xong thì bấm nút nha');
      p.stage.innerHTML = `<div class="seq">${three.map(mid).join('')}</div>`;
      // bé tự bấm khi đã nhìn xong, không tự tắt
      const go = mkBtn('👀 Con nhớ rồi!', 'go');
      p.opts.append(go);
      go.onclick = () => {
        go.remove(); tick();
        p.stage.innerHTML = `<span class="huge">🙈</span>`;
        say('Úm ba la! Có một bạn trốn mất rồi');
        later(reveal, 2600);
      };
      const reveal = () => ask(area, { text: 'Bạn nào vừa trốn mất?',
        stage: `<div class="seq">${three.map(x => x === gone ? '<span class="q">?</span>' : mid(x)).join('')}</div>`,
        opts: shuffle(three).map(x => ({ h: x, ok: x === gone })), done });
  } },
  { ic: '🔍', name: 'Tìm chỗ khác', run(area, done) {
      const five = sample([...ANIMALS, ...FRUITS], 5), top = five.slice(0, 4), i = rnd(0, 3);
      const p = ask(area, { text: 'Hàng dưới có một hình <b>khác</b> hàng trên', speak: 'Hàng dưới có một hình khác hàng trên. Con tìm xem!',
        stage: `<div class="toprow">${top.map(x => `<span>${x}</span>`).join('')}</div>`,
        opts: top.map((x, k) => ({ h: k === i ? five[4] : x, ok: k === i })), done });
      p.opts.classList.add('four');
  } },
  { ic: '⏭️', name: 'Chuyện gì tiếp theo?', run(area, done) {
      const three = sample(NEXTS, 3), ans = pick(three);
      ask(area, { text: ans[2], stage: `<div class="seq">${mid(ans[0])}${mid('➡️')}<span class="q">?</span></div>`,
        opts: three.map(p => ({ h: p[1], ok: p === ans })), done });
  } },
  { ic: '🤝🏻', name: 'Đi cùng nhau', run(area, done) {
      const three = sample(PAIRS, 3), ans = pick(three);
      ask(area, { text: ans[2], stage: `<div class="seq"><span class="huge">${ans[0]}</span><span class="q">?</span></div>`,
        opts: three.map(p => ({ h: p[1], ok: p === ans })), done });
  } },
  /* ---- Quy luật, phân loại, so sánh ---- */
  { ic: '🔁', name: 'Quy luật', run(area, done) {
      const set = sample(pick([COLORS.map(c => c[0]), FRUITS, ANIMALS, ['⭐', '❤️', '🔺', '🟦', '🌙']]), 3);
      const pat = pick([[0, 1], [0, 1], [0, 0, 1], [0, 1, 1], [0, 1, 2]]);
      const seq = range(0, 6).map(i => set[pat[i % pat.length]]), ans = seq[5];
      ask(area, { text: 'Hình nào đứng tiếp theo?', speak: 'Con nhìn xem, hình nào đứng tiếp theo?',
        stage: `<div class="seq">${seq.slice(0, 5).map(x => `<span>${x}</span>`).join('')}<span class="q">?</span></div>`,
        opts: shuffle(set).map(x => ({ h: x, ok: x === ans })), done });
  } },
  { ic: '🕵🏻', name: 'Tìm hình khác loại', run(area, done) {
      const [ka, kb] = sample(Object.keys(CATS), 2), same = Math.random() < .4;
      const a = pick(CATS[ka].items), odd = pick(CATS[kb].items);
      const three = same ? [a, a, a] : sample(CATS[ka].items, 3);
      ask(area, { text: 'Hình nào khác với các bạn?', speak: 'Hình nào khác với các bạn còn lại?',
        opts: shuffle([...three.map(x => ({ h: x, ok: false })), { h: odd, ok: true }]), done });
  } },
  { ic: '🐘', name: 'To – nhỏ', run(area, done) {
      const e = pick([...ANIMALS, ...FRUITS]), big = Math.random() < .5, sizes = [38, 72, 112], win = big ? 112 : 38;
      ask(area, { text: big ? 'Hình nào <b>to nhất</b>?' : 'Hình nào <b>nhỏ nhất</b>?', speak: big ? 'Hình nào to nhất?' : 'Hình nào nhỏ nhất?',
        opts: shuffle(sizes).map(s => ({ h: `<span style="font-size:${s}px">${e}</span>`, ok: s === win })), done });
  } },
  { ic: '👤', name: 'Bóng của ai', run(area, done) {
      const three = sample([...ANIMALS, '🚗', '✈️', '🌳', '🍌', '☂️', '🦋'], 3), ans = pick(three);
      ask(area, { text: 'Đây là bóng của ai?', speak: 'Đây là bóng của ai nhỉ?', stage: `<span class="shadow">${ans}</span>`,
        opts: three.map(x => ({ h: x, ok: x === ans })), done });
  } },
  { ic: '🎨', name: 'Màu sắc', run(area, done) {
      const three = sample(COLORS, 3), ans = pick(three);
      ask(area, { text: `Đâu là <b>${ans[1]}</b>?`, speak: `Đâu là ${ans[1]}?`, opts: three.map(c => ({ h: c[0], ok: c === ans })), done });
  } },
  { ic: '🗂️', name: 'Phân loại', run(area, done) {
      const [ka, kb] = sample(Object.keys(CATS), 2), e = pick(CATS[ka].items);
      ask(area, { text: 'Hình này thuộc nhóm nào?', speak: `Đây là ${CATS[ka].n.toLowerCase()} hay ${CATS[kb].n.toLowerCase()}?`,
        stage: `<span class="huge">${e}</span>`,
        opts: shuffle([ka, kb]).map(k => ({ h: `${CATS[k].ic}<small>${CATS[k].n}</small>`, ok: k === ka })), done });
  } },
  { ic: '🃏', name: 'Lật hình ghi nhớ', total: 2, run(area, done) {
      const cards = shuffle([...sample([...ANIMALS, ...FRUITS], 3)].flatMap(x => [x, x]));
      const p = prompt(area, 'Tìm hai hình giống nhau', 'Con lật thẻ và tìm hai hình giống nhau nhé');
      p.stage.style.minHeight = '12px'; p.opts.classList.add('mem');
      let open = [], lock = false, left = 3;
      cards.forEach(c => {
        const b = mkBtn('❓', 'back');
        b.onclick = () => {
          if (lock || !b.classList.contains('back')) return;
          b.classList.remove('back'); b.textContent = c; tick(); open.push(b);
          if (open.length < 2) return;
          const [x, y] = open; open = [];
          if (x.textContent === y.textContent) {
            x.classList.add('done'); y.classList.add('done'); ding();
            if (--left === 0) finish(done, 'vi', 500);
          } else { lock = true; later(() => { [x, y].forEach(z => { z.classList.add('back'); z.textContent = '❓'; }); lock = false; }, 1000); }
        };
        p.opts.append(b);
      });
  } }
];

/* ===================== HỌC SỐ ===================== */
function learnMenu() {
  const area = frame('Học số 1 – 20', 'learn', home);
  area.innerHTML = hubTabs('num', 'learn') + `<p class="hint" style="text-align:center;margin:0 0 4px">Học từng nhóm 5 số · chạm một số để học, học xong luyện ngay · ✅ là số con đã luyện xong</p>` +
    GROUPS.map(([a, b]) => `<section class="grp"><div class="grp-h"><h2>Số ${a} – ${b}</h2><button class="pill pri" data-g="${a}-${b}">🎯 Ôn ${a} – ${b}</button></div>
      <div class="grid20">${range(a, 5).map(n => `<button data-n="${n}" class="${S.done[n] ? 'dn' : ''}">${numH(n)}</button>`).join('')}</div></section>`).join('');
  area.onclick = e => {
    const g = e.target.closest('[data-g]'), b = e.target.closest('[data-n]');
    if (g) { const [lo, hi] = g.dataset.g.split('-').map(Number); return play({ name: `Ôn số ${lo} – ${hi}`, mix: PRACTICE }, 'learn', learnMenu, { lo, hi }); }
    if (b) learnNum(+b.dataset.n);
  };
  bindHub(area);
}
// 6 bài luyện riêng cho một số vừa học
function drill(n) {
  const lo = Math.max(1, Math.min(n - 4, 18)), hi = Math.min(20, Math.max(n + 1, 3));
  play({
    name: `Luyện số ${n}`, seq: [P.same, P.listen, P.tap, P.count, P.group, n <= 10 ? P.feed : P.next],
    endText: `Con đã thuộc số ${n} rồi!`, endSay: `Giỏi lắm! Con đã thuộc số ${VI_NUM[n]} rồi!`,
    onEnd() { S.done[n] = 1; save(); },
    after: n < 20 ? { label: `Học số ${n + 1} ▶`, fn: () => learnNum(n + 1) } : null
  }, 'learn', () => learnNum(n), { lo, hi, n });
}
function learnNum(n) {
  const area = frame(`Số ${n}`, 'learn', learnMenu), [e, name] = ITEMS[(n - 1) % ITEMS.length];
  area.innerHTML = `<div class="card"><div class="huge c${n % 6}">${n}</div>
      <div class="word">${VI_NUM[n]}</div><div class="en">English: ${EN_NUM[n]}</div>
      <div class="row"><button class="spk" id="vi" aria-label="Nghe tiếng Việt">🔊</button><button class="pill" id="en">🇬🇧 ${EN_NUM[n]}</button></div></div>
    <div class="card" style="margin-top:14px"><div id="cnt"></div><p class="hint">Chạm vào từng ${name} để đếm cùng bé</p></div>
    <button class="cta" id="trn" style="background:var(--abc)">✍🏻 Tập tô số ${n}<small>Đưa mèo con đi theo nét${S.tr[n] ? ' · ✅ đã tô xong' : ''}</small></button>
    <button class="cta still" id="dr">🎯 Luyện tập số ${n}<small>6 bài để con nhớ số ${n}${S.done[n] ? ' · ✅ đã luyện xong' : ''}</small></button>
    <div class="row"><button class="pill" id="pv" ${n === 1 ? 'disabled' : ''}>◀ Số ${n - 1}</button>
      <button class="pill" id="nx" ${n === 20 ? 'disabled' : ''}>Số ${n + 1} ▶</button></div>`;
  const intro = () => say(`Số ${VI_NUM[n]}. ${VI_NUM[n]} ${name}`);
  countables($('#cnt'), e, n, () => later(() => { jingle(); celebrate(); later(() => say(`Có tất cả ${VI_NUM[n]} ${name}. Mình luyện tập số ${VI_NUM[n]} nhé!`), 300); }, 700));
  $('#vi').onclick = intro; $('#en').onclick = () => say(EN_NUM[n], 'en', 0.7);
  $('#trn').onclick = () => traceNum(n);
  $('#dr').onclick = () => drill(n);
  $('#pv').onclick = () => learnNum(n - 1); $('#nx').onclick = () => learnNum(n + 1);
  later(intro, 300);
}

/* ===================== TIẾNG ANH ===================== */
const dayNow = () => Math.max(0, today - S.first) % LESSONS.length; // bài của hôm nay (ngày 1 = lần đầu mở)
function english(day = dayNow()) {
  const L = LESSONS[day], isToday = day === dayNow(), last = LESSONS.length - 1;
  const area = frame(`Tiếng Anh · Bài ${day + 1}`, "english", home);
  area.innerHTML = `<h2>${isToday ? "🌞 Bài hôm nay" : "📖 Bài " + (day + 1)}: ${L.t} — 3 từ mới</h2>
    <div class="words">${L.w.map((w, i) => `<button class="wcard" data-w="${i}"><span class="big">${w[1]}</span><b>${w[0]}</b><small>${w[2]}</small></button>`).join("")}</div>
    <p class="hint" style="text-align:center">Chạm vào hình để nghe · bé nhắc lại theo</p>
    <h2>💬 3 mẫu câu</h2>
    ${L.s.map((s, i) => `<div class="sent"><button class="spk" data-s="${i}" aria-label="Nghe">🔊</button><div><b>${s[0]}</b><small>${s[1]}</small></div>
      <button class="spk slow" data-s="${i}" data-slow="1" aria-label="Nghe chậm">🐢</button></div>`).join("")}
    <button class="cta" id="quiz" style="background:var(--english)">🎮 Chơi ôn tập bài này<small>Nghe từ và chọn hình đúng</small></button>
    <div class="row"><button class="pill" id="pv" ${day === 0 ? "disabled" : ""}>◀ Bài trước</button>
      <button class="pill pri" id="all">📚 Tất cả ${LESSONS.length} bài</button>
      <button class="pill" id="nx" ${day === last ? "disabled" : ""}>Bài sau ▶</button></div>
    <p class="hint" style="text-align:center">Mỗi ngày trang này tự mở một bài mới; bố mẹ có thể xem trước hoặc ôn lại bất kỳ bài nào.</p>`;
  area.onclick = e => {
    const w = e.target.closest("[data-w]"), s = e.target.closest("[data-s]");
    if (w) say(L.w[+w.dataset.w][0], "en", 0.7);
    if (s) say(L.s[+s.dataset.s][0], "en", s.dataset.slow ? 0.5 : 0.85);
  };
  $("#pv").onclick = () => english(day - 1); $("#nx").onclick = () => english(day + 1);
  $("#all").onclick = englishList;
  $("#quiz").onclick = () => play(enQuiz(day), "english", () => english(day));
}
function englishList() {
  const area = frame("Tiếng Anh · Tất cả bài", "english", () => english()), t = dayNow();
  area.innerHTML = `<div class="tiles">${LESSONS.map((L, i) => `<button class="tile ${i === t ? "mix" : ""}" data-i="${i}">
    <span class="big">${L.w[0][1]}</span>Bài ${i + 1}${i === t ? " 🌞" : ""}<br><small>${L.t}</small></button>`).join("")}</div>`;
  area.onclick = e => { const b = e.target.closest(".tile"); if (b) english(+b.dataset.i); };
}
function enQuiz(day) {
  // từ của bài này + 2 bài trước đó để ôn
  const pool = [0, 1, 2].filter(d => day - d >= 0).flatMap(d => LESSONS[day - d].w);
  const cur = LESSONS[day];
  return { name: 'Ôn tiếng Anh', en: true, run(area, done) {
      if (Math.random() < .3) {
        const ans = pick(cur.w);
        return ask(area, { text: `Which one is <b>${ans[0]}</b>?`, speak: `Which one is ${ans[0]}?`, lang: 'en',
          opts: shuffle(cur.w).map(w => ({ h: `${w[1]}`, ok: w === ans })), done });
      }
      const ans = pick(Math.random() < .7 ? cur.w : pool);
      const others = sample(pool.filter(w => w[1] !== ans[1]), 2);
      ask(area, { text: `Where is the <b>${ans[0]}</b>?`, speak: ans[0], lang: 'en',
        opts: shuffle([ans, ...others]).map(w => ({ h: w[1], ok: w === ans })), done });
  } };
}

/* ===================== KỸ NĂNG SỐNG ===================== */
function lifeMenu() {
  const area = frame("Kỹ năng sống", "life", home);
  area.innerHTML = `<p class="hint" style="text-align:center;margin:0 0 10px">Chọn một phim để xem · xem xong con trả lời 3 câu hỏi · ✅ là bài con đã làm xong</p>
    <div class="tiles">${LIFE.map((L, i) => `<button class="tile ${S.life[i] ? "dn" : ""}" data-i="${i}"><span class="big">${L.ic}</span>Bài ${i + 1}${L.yt ? " 📺" : ""}<br><small>${L.t}</small></button>`).join("")}</div>`;
  area.onclick = e => { const b = e.target.closest(".tile"); if (b) lifeWatch(+b.dataset.i); };
}
// ===== Lồng tiếng phim: người kể + giọng nhân vật (nam/nữ), mỗi câu một ngữ điệu =====
let nid = 0; // tăng mỗi khi dừng đọc → các câu đang chờ tự huỷ
let clip = null; // file tiếng đang phát
const hush = () => { nid++; ttsBusy = false; if (typeof micAbort === "function") micAbort(); if (clip) { clip.onended = clip.onerror = null; clip.pause(); clip = null; } if (synth) synth.cancel(); };
// file tiếng thu sẵn có cảm xúc (thư mục giong/, tạo bằng giong/tao-giong.py); câu nào chưa thu thì trình duyệt tự đọc
const clipOf = P => (typeof GIONG !== 'undefined' && GIONG[(P.role || 'n') + '|' + P.t]) || (!P.role && khenOf(P.t));
const FEM_V = /HoaiMy|Google|Linh|Mai|Female|Nữ/i, MALE_V = /NamMinh|\bAn\b|Male|Nam\b/i;
// giọng theo giới tính: ưu tiên giọng tự nhiên; thiếu thì dùng giọng người kể (đổi tông để khác đi)
function voiceG(g) {
  const list = voicesOf('vi'), re = g === 'f' ? FEM_V : MALE_V, other = g === 'f' ? MALE_V : FEM_V;
  return list.find(v => re.test(v.name) && !other.test(v.name)) || voiceFor('vi');
}
const wre = s => new RegExp('(?<!\\p{L})(?:' + s + ')(?!\\p{L})', 'iu');
// vai: g = giới tính giọng, p = độ cao, r = tốc độ (nhân với tốc độ đọc)
const ROLES = {
  boy: { g: 'm', p: 1.35, r: 1.05 }, girl: { g: 'f', p: 1.4, r: 1.05 },
  mom: { g: 'f', p: 1.1, r: .92 }, teacher: { g: 'f', p: 1.15, r: .95 }, grandma: { g: 'f', p: .9, r: .85 },
  dad: { g: 'm', p: .95, r: .95 }, man: { g: 'm', p: .8, r: .9 }
};
const WHO = [
  [wre('mẹ'), 'mom'], [wre('cô'), 'teacher'], [wre('bà'), 'grandma'], [wre('bố'), 'dad'], [wre('chú|bác|ông'), 'man'],
  [wre('Thỏ|Mèo|Sóc|Nai|Vịt|Gà'), 'girl'], [wre('Gấu|Cún|Hổ|Heo|Khỉ|Voi|Chó|Lợn'), 'boy'], [wre('bạn(?!\\s+(?:Thỏ|Mèo|Sóc|Nai|Vịt|Gà|Gấu|Cún|Hổ|Heo|Khỉ|Voi|Chó|Lợn))|bé|con'), 'main']
];
// ai đang nói: vai xuất hiện sớm nhất trong vế câu dẫn ("Bạn Gấu đưa ô tô cho bạn Mèo:" → Gấu)
function whoSays(lead, main) {
  let best = null, at = 1e9;
  for (const [re, k] of WHO) { const m = re.exec(lead); if (m && m.index < at) { at = m.index; best = k; } }
  if (best === 'main' && /Gấu Trúc/i.test(lead)) best = 'boy';
  return best === 'main' || !best ? main : best;
}
// nhân vật chính của phim = con vật được nhắc đến đầu tiên
function mainOf(all) {
  const g = wre('Thỏ|Mèo|Sóc|Nai|Vịt|Gà').exec(all), b = wre('Gấu|Cún|Hổ|Heo|Khỉ|Voi|Chó|Lợn').exec(all);
  return g && (!b || g.index < b.index) ? 'girl' : 'boy';
}
// cảm xúc theo nội dung câu
function mood(s) {
  let p = 0, r = 0;
  if (/!$/.test(s)) { p += .1; r += .04; }
  if (/\?$/.test(s)) p += .08;
  if (/^(Ôi|Ồ|Ơ|A|Ối|Oa|Ô)\b/u.test(s)) p += .08;
  if (/đau|buồn|khóc|ốm|sợ|tức|đổ|ngã|bẩn|hắt xì|tiếc|lạc/i.test(s)) { p -= .08; r -= .1; }
  if (/vui|giỏi|ngon|thích|yêu|cười|tuyệt|sạch|thơm|cảm ơn|khen/i.test(s)) { p += .07; r += .02; }
  return { p, r };
}
const sentences = t => t.match(/[^.!?…]+[.!?…]*\s*/g)?.map(s => s.trim()).filter(Boolean) || [t];
// chia lời kể thành các đoạn: lời người kể (từng câu) và lời thoại trong “...”
function scriptOf(text, main) {
  const out = [], re = /“([^”]+)”/g; let last = 0, m;
  const nar = s => sentences(s).forEach(x => /\p{L}/u.test(x) && out.push({ t: x, role: null }));
  while ((m = re.exec(text))) {
    const before = text.slice(last, m.index);
    const lead = before.split(/[.!?]\s+/).pop();
    nar(before.replace(/:\s*$/, '.'));
    const role = whoSays(lead, main);
    sentences(m[1]).forEach(x => out.push({ t: x, role }));
    last = re.lastIndex;
  }
  nar(text.slice(last));
  return out;
}
// Đọc lời kể rồi gọi cb khi đọc xong (không có giọng đọc thì chờ theo độ dài câu)
function narrate(text, cb, all) {
  const t = tok; let fired = false;
  const fin = () => { if (fired || t !== tok) return; fired = true; setTimeout(() => { if (t === tok) cb(); }, 800); };
  hush();
  const my = nid, parts = scriptOf(text, mainOf(all || text)), base = voiceFor('vi'), tts = synth && !noVi(),
    rec = scriptOf(all || text, mainOf(all || text)).every(clipOf); // chỉ dùng giọng thu khi cả phim đã đủ câu, để không đổi giọng giữa chừng
  if (!S.sound || (!tts && !rec)) return setTimeout(fin, Math.max(4500, text.length * 80));
  const step = i => {
    if (my !== nid || t !== tok) return;
    if (i >= parts.length) return fin();
    const P = parts[i], R = P.role && ROLES[P.role], file = rec && clipOf(P), v = R ? voiceG(R.g) : base, md = mood(P.t);
    // ngắt nghỉ: lâu hơn khi đổi người nói
    const next = parts[i + 1], gap = !next ? 0 : next.role !== P.role ? 450 : 250;
    let done = false; const go = () => { if (done) return; done = true; setTimeout(() => step(i + 1), gap); };
    const speak = () => {
    if (done || my !== nid) return;
    if (!tts) return setTimeout(go, P.t.length * 80);
    const u = new SpeechSynthesisUtterance(P.t);
    u.lang = 'vi-VN'; if (v) u.voice = v;
    const robot = !R && !isNatural(v) ? .15 : 0; // người kể là giọng máy: nâng tông cho mềm
    u.pitch = Math.max(.5, Math.min(2, (R ? R.p : 1.05) + robot + md.p));
    u.rate = Math.max(.4, S.rate * .95 * (R ? R.r : 1) * (1 + md.r));
    u.onend = go; u.onerror = go;
    synth.speak(u);
    setTimeout(go, P.t.length * 250 + 5000); // phòng khi trình duyệt không báo đọc xong
    };
    if (!file) return speak();
    const a = clip = new Audio(fileSrc(file));
    a.playbackRate = Math.max(.7, Math.min(1.4, S.rate / .7)); // file thu ở tốc độ mặc định 0.7
    let bad = false; const fail = () => { if (bad) return; bad = true; if (clip === a) clip = null; speak(); }; // hỏng file → trình duyệt đọc thay
    a.onended = go; a.onerror = fail;
    a.play().catch(() => { if (clip === a) fail(); });
  };
  step(0);
}
function lifeQuiz(i) {
  const L = LIFE[i];
  play({
    name: L.t, endText: "Con nhớ bài rất giỏi!", endSay: "Giỏi lắm! Con nhớ bài rất giỏi!",
    seq: L.q.map(q => ({ run(area, done) {
      const opts = shuffle(q.slice(1).map((o, j) => ({ h: `${o[0]}<small>${o[1]}</small>`, ok: j === 0, label: o[1] })));
      ask(area, { text: q[0], speak: `${q[0]} ${opts.map(o => o.label).join(", hay ")}?`, opts, done }).opts.classList.add("lifeq");
    } })),
    onEnd() { S.life[i] = 1; save(); },
    after: i < LIFE.length - 1 ? { label: `Xem bài ${i + 2} ▶`, fn: () => lifeWatch(i + 1) } : null
  }, "life", () => lifeWatch(i));
}
const LOCALV = {};
function lifeWatch(i) {
  const L = LIFE[i], area = frame(`Bài ${i + 1} · ${L.t}`, "life", lifeMenu);
  // Video riêng của gia đình: chép file vào thư mục video/ với tên bai-1.mp4, bai-2.mp4... là web tự dùng
  const V = L.v || LOCALV[i] || null;
  if (!L.v && LOCALV[i] === undefined) {
    const my = tok, src = `video/bai-${i + 1}.mp4`, pv = document.createElement("video");
    pv.preload = "metadata";
    pv.onloadedmetadata = () => { LOCALV[i] = src; if (tok === my) lifeWatch(i); };
    pv.onerror = () => { LOCALV[i] = null; };
    pv.src = src;
  }
  const cta = `<button class="cta" id="lq" style="background:var(--life)">🎯 Trả lời 3 câu hỏi<small>Xem xong phim rồi mình cùng trả lời nhé</small></button>`;
  const vids = L.yt || [], art = (typeof CARTOON !== "undefined" && CARTOON[i]) || null, sel = S.lv[i] === undefined ? (art ? -1 : 0) : S.lv[i];
  const setSel = v => { S.lv[i] = v; save(); lifeWatch(i); };
  // Một bài có thể có nhiều phim tự vẽ (CARTOON_ALT trong cartoon.js) để bố mẹ chọn
  const alt = (typeof CARTOON_ALT !== "undefined" && CARTOON_ALT[i]) || [];
  const films = [{ t: "Phim 1", sc: L.s.map((x, j) => ({ e: x[0], t: x[1], a: art && art[j] })) }].concat(alt.map(f => ({ t: f.t, sc: f.s.map(x => ({ e: "", a: x[0], t: x[1] })) })));
  const fi = Math.min(S.lf[i] || 0, films.length - 1), SC = films[fi].sc, n = SC.length;
  if (V || (vids.length && sel >= 0)) { // video thật
    const cur = V ? null : vids[Math.min(sel, vids.length - 1)];
    const m = V && /(?:youtu\.be\/|v=|embed\/)([\w-]{6,})/.exec(V), id = cur ? cur[0] : m && m[1];
    const blocked = location.protocol === "file:" && !!id; // YouTube không phát khi mở web trực tiếp từ file
    area.innerHTML = `<div class="tv real">${blocked ? `<div class="tvmsg">📺<b>Để xem video, hãy mở web bằng file mo-web.bat</b><small>Đóng trang này, vào thư mục web và bấm đúp file <u>mo-web.bat</u>. Hoặc bấm "Mở trên YouTube" bên dưới.</small></div>` : id ? `<iframe src="https://www.youtube-nocookie.com/embed/${id}?rel=0&modestbranding=1&playsinline=1" allow="autoplay; encrypted-media; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>` : `<video src="${V}" controls playsinline></video>`}</div>` +
      (cur ? `<div class="vinfo"><b>${cur[1]}</b><small>Kênh YouTube: ${cur[2]}</small></div>
      <div class="row">${vids.length > 1 ? `<button class="pill" id="vn">🔀 Video khác (${Math.min(sel, vids.length - 1) + 1}/${vids.length})</button>` : ""}
        <a class="pill" target="_blank" rel="noopener" href="https://www.youtube.com/watch?v=${cur[0]}">↗ Mở trên YouTube</a><button class="pill" id="va">🎞 Xem hoạt cảnh</button></div>
` : "") + cta;
    if ($("#vn")) $("#vn").onclick = () => setSel((Math.min(sel, vids.length - 1) + 1) % vids.length);
    if ($("#va")) $("#va").onclick = () => setSel(-1);
    $("#lq").onclick = () => lifeQuiz(i);
    return;
  }
  area.innerHTML = `<div class="tv"><div class="tv-e"></div><div class="tv-n"></div></div>
    <div class="tvbar"><i></i></div><div class="cap"></div>
    <div class="row"><button class="pill" id="tp">⏮ Cảnh trước</button><button class="pill pri" id="pp"></button><button class="pill" id="tn">Cảnh sau ⏭</button>${films.length > 1 ? `<button class="pill" id="fn">🎬 Phim khác (đang xem ${fi + 1}/${films.length})</button>` : ""}${vids.length ? `<button class="pill" id="vv">📺 Xem video thật</button>` : ""}</div>${cta}`;
  const tv = area.querySelector(".tv"), tvE = area.querySelector(".tv-e"), cap = area.querySelector(".cap"), bar = area.querySelector(".tvbar i"), pp = $("#pp");
  let k = 0, playing = true, rid = 0, ended = false;
  const draw = () => {
    tv.className = "tv bgk" + (k % 5);
    const old = tv.querySelector("svg.ct"); if (old) old.remove();
    if (SC[k].a) tv.insertAdjacentHTML("afterbegin", SC[k].a);
    tvE.innerHTML = SC[k].a ? "" : SC[k].e.split(" ").map((e, j) => `<span style="animation-delay:${j * .3}s, ${j * .3 + .6}s">${e}</span>`).join("");
    area.querySelector(".tv-n").textContent = `${k + 1} / ${n}`;
    cap.textContent = SC[k].t; bar.style.width = (k + 1) / n * 100 + "%";
    pp.textContent = ended ? "🔁 Xem lại" : playing ? "⏸ Dừng" : "▶ Xem tiếp";
    $("#tp").disabled = k === 0; $("#tn").disabled = k === n - 1;
    $("#lq").classList.toggle("quiet", !ended);
  };
  const go = () => {
    const my = ++rid; draw();
    if (!playing) return;
    narrate(SC[k].t, () => {
      if (my !== rid || !playing) return;
      if (k < n - 1) { k++; go(); }
      else { playing = false; ended = true; rid++; draw(); jingle(); later(() => say("Hết phim rồi! Con trả lời câu hỏi nhé"), 300); }
    }, SC.map(x => x.t).join(" "));
  };
  pp.onclick = () => {
    if (ended) { ended = false; k = 0; playing = true; return go(); }
    playing = !playing; if (!playing) { rid++; hush(); draw(); } else go();
  };
  $("#tp").onclick = () => { if (k > 0) { k--; ended = false; playing = true; go(); } };
  $("#tn").onclick = () => { if (k < n - 1) { k++; ended = false; playing = true; go(); } };
  $("#lq").onclick = () => lifeQuiz(i);
  if ($("#vv")) $("#vv").onclick = () => setSel(0);
  if ($("#fn")) $("#fn").onclick = () => { S.lf[i] = (fi + 1) % films.length; save(); lifeWatch(i); };
  later(go, 300);
}
/* ===================== Âm thanh trang chủ ===================== */
// Trình duyệt chỉ cho phát tiếng sau lần chạm đầu tiên → lần đầu mở web sẽ chào khi bé chạm vào màn hình
const GREETS = ['Meo meo! Chào con! Hôm nay mình học gì nào?', 'Meo! Mèo con chào bạn nhỏ! Con chọn một bài nhé!', 'Chào con yêu! Mình cùng học thật vui nào!'];
const CAT_LINES = ['Meo meo! Con giỏi lắm!', 'Meo! Mình cùng học nhé!', 'Meo meo! Mèo con thích con lắm!', 'Meo! Con chạm vào một ô để học nhé!'];
let audioOK = false, musicOn = 0, greetEnd = 0; // greetEnd: đang chào thì không đọc tên ô nằm sẵn dưới con trỏ
function homeSound() {
  if (!audioOK || $('#rest, #sleep')) return;
  homeMusic();                       // nhạc bật ngay khi vào trang chủ
  meow(.2); meow(.9, 1.15);
  later(() => say(pick(GREETS)), 1500);
}
// nhạc nền vui, nhỏ nhẹ, tự tắt khi rời trang chủ
const TUNE = [[523, 659, 784, 659, 587, 659, 523, 0, 523, 587, 659, 784, 880, 784, 659, 0], [698, 659, 587, 523, 587, 659, 784, 0, 880, 784, 659, 587, 523, 587, 523, 0]];
const BASS = [[131, 196, 175, 196], [175, 131, 196, 131]];
// nhạc đi qua 1 bộ chỉnh âm lượng riêng → rời trang chủ là tắt ngay, không còn nốt nào kêu sót
let mg = null;
function stopMusic() {
  musicOn++;
  if (mg && ac) { const g = mg; g.gain.setTargetAtTime(0, ac.currentTime, .05); setTimeout(() => g.disconnect(), 400); }
  mg = null;
}
function homeMusic() {
  if (!audioOK || $('#rest, #sleep') || !S.music || !S.sound || !document.body.classList.contains('home') || mg) return;
  try { mg = ac.createGain(); mg.gain.value = 1; mg.connect(ac.destination); } catch (e) { return; }
  const id = ++musicOn, beat = .3, out = mg;
  let bar = 0, t = ac.currentTime + .05;
  const play = () => {
    if (id !== musicOn || mg !== out) return;
    const ph = bar % 2, at = t - ac.currentTime;
    TUNE[ph].forEach((f, i) => f && tone(f, .26, at + i * beat, 'triangle', .035, out));
    BASS[ph].forEach((f, i) => tone(f, beat * 3.6, at + i * beat * 4, 'sine', .05, out));
    bar++; t += TUNE[ph].length * beat;
    setTimeout(play, Math.max(0, (t - ac.currentTime - 1) * 1000)); // xếp trước 1 giây cho nhạc liền mạch
  };
  play();
}
// Mở bộ nhạc (AudioContext) có thể chặn cả trang vài giây trên máy chậm → KHÔNG mở lúc tải trang, chỉ mở khi sắp có nhạc.
const APPLE = /iPhone|iPad|iPod/.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
function wakeAc() { try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); } catch (e) { } }
// thử phát một tiếng im lặng: trình duyệt cho phép thì mèo chào luôn, không thì hiện cửa lớp
const HUSH_WAV = 'data:audio/wav;base64,UklGRjQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YRAAAACAgICAgICAgICAgICAgICA';
function tryAutoplay() {
  if (!S.sound) return;
  new Audio(HUSH_WAV).play().then(() => {
    if (audioOK) return;
    audioOK = true; $('#door')?.remove();
    if (!document.body.classList.contains('home') || $('#rest, #sleep')) return;
    greetEnd = Date.now() + 4000; say(pick(GREETS)); setTimeout(() => { wakeAc(); homeMusic(); }, 700);
  }).catch(() => { });
}
// lần chạm đầu tiên (bất kỳ đâu) mở khoá âm thanh và bật nhạc
document.addEventListener('pointerdown', e => {
  if (audioOK || e.target.closest('#door')) return; // cửa lớp tự lo phần tiếng
  audioOK = true;
  try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); ac.resume(); } catch (e) { }
  // chạm vào ô menu / mèo / nút thì để nút đó tự phát tiếng; chạm chỗ trống thì mèo chào
  if (!document.body.classList.contains('home') || $('.overlay')) return;
  if (e.target.closest('.menu button, .mascot, #set, #mus')) homeMusic(); // chỉ nhạc, không chào
  else homeSound();
}, true);
// trình duyệt chặn tiếng tự phát → hiện "cửa lớp" kín màn hình: bé chạm một cái là mèo chào và có nhạc ngay
function showDoor() {
  if (audioOK || !S.sound || $('.overlay') || $('#rest') || !document.body.classList.contains('home')) return;
  const d = document.createElement('button'); d.id = 'door'; d.className = 'overlay';
  d.innerHTML = `<span class="doorcat">${petCat('chao')}</span><b>Chạm vào mèo để vào lớp nhé!</b><i>👆🏻</i>`;
  d.onclick = () => { // phải phát ngay trong lần chạm thì điện thoại, iPad mới cho kêu
    audioOK = true; greetEnd = Date.now() + 4000; d.remove(); if (APPLE) wakeAc(); // iPhone, iPad chỉ cho mở nhạc ngay trong lần chạm
    say(pick(GREETS)); setTimeout(() => { wakeAc(); homeMusic(); }, APPLE ? 0 : 700); // lời chào trước; bộ nhạc mở sau vì có máy mất vài giây
  };
  document.body.append(d);
}
window.addEventListener('load', () => { tryAutoplay(); setTimeout(showDoor, 400); });
// home() được gọi ở cuối games.js (sau khi nạp xong phần trò chơi)
