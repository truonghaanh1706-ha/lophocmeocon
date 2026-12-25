'use strict';
/* ===================== THI VỚI BỐ MẸ =====================
   Hai người cùng một màn hình: bé bên trái, bố mẹ bên phải, cùng một câu hỏi.
   Ai chọn đúng trước thì mèo của người đó leo lên 1 bậc; lên 5 bậc trước là thắng.
   Bố mẹ phải chờ vài giây mới được bấm (chọn ở màn hình chuẩn bị) để bé có lợi thế.
   Máy không có màn hình chạm: bé dùng chuột, bố mẹ bấm phím 1 2 3. */
if (![0, 2, 4].includes(S.dw)) S.dw = 2;          // bố mẹ chờ mấy giây
if (!['num', 'abc', 'mix'].includes(S.dk)) S.dk = 'mix'; // thi bài gì
const DUEL_WIN = 5;
const DUEL_Q = {
  count() { const [lo, hi] = RANGES[S.r], c = { lo: Math.min(lo, 6), hi: Math.min(hi, 10) }, n = N(c), [e, name] = pick(ITEMS);
    return { text: `Có mấy ${name}?`, speak: `Có mấy ${name}?`, stage: objs(e, n), opts: near(n, c).map(x => ({ h: numH(x), ok: x === n })) }; },
  find() { const [lo, hi] = RANGES[S.r], c = { lo, hi }, n = N(c);
    return { text: `Số <b>${VI_NUM[n]}</b> ở đâu?`, speak: `Số ${VI_NUM[n]} ở đâu?`, stage: '', opts: near(n, c).map(x => ({ h: numH(x), ok: x === n })) }; },
  letter() { const L = pick(ABC), o = shuffle([L, ...sample(ABC.filter(x => x !== L), 2)]);
    // không hiện "lờ", "đờ"… lên màn hình: nhìn mặt chữ là lộ đáp án. Chỉ hiện khi máy không có giọng đọc tiếng Việt.
    return { text: noVi() ? `Chữ <b>${L[2]}</b> ở đâu?` : 'Nghe xem, chữ nào đây?', speak: `Chữ ${L[2]} ở đâu?`, stage: '', opts: o.map(x => ({ h: `<span class="num c${ABC.indexOf(x) % 6}">${x[0]}</span>`, ok: x === L })) }; },
  word() { const L = pick(ABC), o = shuffle([L, ...sample(ABC.filter(x => x[3] !== L[3]), 2)]);
    return { text: `Đâu là <b>${L[4]}</b>?`, speak: `Đâu là ${L[4]}?`, stage: '', opts: o.map(x => ({ h: x[3], ok: x === L })) }; }
};
const duelQ = () => DUEL_Q[pick(S.dk === 'num' ? ['count', 'find'] : S.dk === 'abc' ? ['letter', 'word'] : ['count', 'find', 'letter', 'word'])]();

function duelTile() {
  return `<button class="m-duel" id="m10"><span class="big toy duelic"><i>${petCat('dung')}</i><i>${hero('math')}</i></span>Thi với bố mẹ<small>Hai người cùng chơi · ai nhanh hơn?</small></button>`;
}
function duelHome(quiet) {
  const area = frame('Thi với bố mẹ', 'duel', home);
  const seg = (key, list) => `<div class="chips">${list.map(([v, t]) => `<button data-k="${key}" data-v="${v}" class="${String(S[key]) === String(v) ? 'on' : ''}">${t}</button>`).join('')}</div>`;
  area.innerHTML = `<div class="duelintro"><div class="vs"><span>${petCat('dung')}<b>Bé</b></span><em>VS</em><span>${hero('math')}<b>Bố mẹ</b></span></div>
    <p>Bé bên <b>trái</b>, bố mẹ bên <b>phải</b>. Ai chọn đúng trước thì mèo leo lên một bậc. Lên đủ ${DUEL_WIN} bậc trước là thắng!</p>
    <div class="rangebox"><b>Thi bài gì?</b>${seg('dk', [['mix', 'Số và chữ'], ['num', 'Chỉ số'], ['abc', 'Chỉ chữ']])}</div>
    <div class="rangebox"><b>Bố mẹ nhường bé: chờ rồi mới được bấm</b>${seg('dw', [[0, 'Không chờ'], [2, 'Chờ 2 giây'], [4, 'Chờ 4 giây']])}</div>
    <button class="cta" id="dgo" style="background:var(--duel)">▶ Bắt đầu thi<small>Máy không có màn hình chạm: bé dùng chuột, bố mẹ bấm phím 1 · 2 · 3</small></button></div>`;
  area.onclick = e => {
    const b = e.target.closest('[data-k]'); if (!b) return;
    S[b.dataset.k] = b.dataset.k === 'dw' ? +b.dataset.v : b.dataset.v; save(); tick(); duelHome(true);
  };
  $('#dgo').onclick = duelPlay;
  if (quiet !== true) later(() => say('Con rủ bố mẹ cùng thi nhé! Ai chọn đúng trước là thắng!'), 300);
}
function duelPlay() {
  const area = frame('Thi với bố mẹ', 'duel', duelHome), my = tok;
  const steps = who => `<div class="dtrack" id="t-${who}">${range(0, DUEL_WIN).map(() => '<i></i>').join('')}</div>`;
  area.innerHTML = `<div class="duelbox"><div class="dq"></div><div class="dsides">
    <div class="dside kid" id="s-kid"><div class="dhead"><span class="dcat">${petCat('chao')}</span><b>Bé</b>${steps('kid')}</div><div class="dopts"></div></div>
    <div class="dside par" id="s-par"><div class="dhead"><span class="dcat">${hero('math')}</span><b>Bố mẹ</b>${steps('par')}</div><div class="dopts"></div><div class="dwait" hidden></div></div></div></div>`;
  const score = { kid: 0, par: 0 }, lock = { kid: 0, par: 0 }; let q = null, over = true, parBtns = [], parOpen = 0, round = 0;
  const side = w => $('#s-' + w), dq = area.querySelector('.dq'), wait = area.querySelector('.dwait');
  const track = w => side(w).querySelectorAll('.dtrack i').forEach((x, i) => x.classList.toggle('on', i < score[w]));
  const end = w => {
    const a = frame('Thi với bố mẹ', 'duel', duelHome), kid = w === 'kid';
    a.innerHTML = `<div class="reward"><span class="big catbig">${kid ? petCat('cup') : hero('math')}</span><h2>${kid ? 'Con thắng rồi! 🏆' : 'Bố mẹ thắng ván này!'}</h2>
      <p class="hint">Tỉ số: Bé ${score.kid} – ${score.par} Bố mẹ${kid ? '' : ' · Muốn nhường bé nhiều hơn, hãy chọn "Chờ 4 giây"'}</p>
      <div class="row"><button class="pill pri" id="again">🔁 Thi lại</button><button class="pill" id="other">⚙️ Đổi cách thi</button><button class="pill" id="hm">🏠 Về nhà</button></div></div>`;
    if (kid) { fanfare(); cheer(true); celebrate({ icon: petCat('cup'), label: 'Con thắng rồi!', big: true }); later(() => say('Hoan hô! Con thắng bố mẹ rồi!'), 1300); }
    else { jingle(); later(() => say('Bố mẹ thắng ván này rồi. Con thi lại nhé!'), 400); }
    $('#again').onclick = duelPlay; $('#other').onclick = duelHome; $('#hm').onclick = home;
    restCheck(4500);
  };
  const choose = (w, b, o) => {
    if (over || Date.now() < lock[w] || (w === 'par' && Date.now() < parOpen)) return;
    if (!o.ok) { // sai: bên đó phải chờ một chút (để không bấm bừa)
      lock[w] = Date.now() + (w === 'kid' ? 700 : 1500); b.classList.remove('no'); void b.offsetWidth; b.classList.add('no'); boop();
      if (w === 'kid') later(() => say(pick(RETRY)), 150);
      return;
    }
    over = true; score[w]++; b.classList.add('ok'); track(w); wait.hidden = true;
    area.querySelectorAll('.dopts button').forEach(x => x.disabled = true);
    const c = side(w).querySelector('.dcat'); c.classList.remove('hop'); void c.offsetWidth; c.classList.add('hop');
    side(w).classList.add('won');
    if (w === 'kid') { addStar(); jingle(); cheer(); celebrate({ quiet: score.kid < DUEL_WIN }); later(() => say(praise('vi')), 150); }
    else { ding(); catTip('chao', 'Bố mẹ nhanh hơn rồi!'); }
    later(() => score[w] >= DUEL_WIN ? end(w) : next(), 1900);
  };
  const fill = (w, list) => {
    const box = side(w).querySelector('.dopts'); box.innerHTML = '';
    return list.map((o, i) => { const b = mkBtn(o.h + (w === 'par' ? `<kbd>${i + 1}</kbd>` : '')); b.onclick = () => choose(w, b, o); box.append(b); return [b, o]; });
  };
  const next = () => {
    q = duelQ(); over = false; round++; const r = round;
    area.querySelectorAll('.dside').forEach(x => x.classList.remove('won'));
    dq.innerHTML = `<div class="prompt"><button class="spk" aria-label="Nghe lại">🔊</button><span>${q.text}</span></div>${q.stage ? `<div class="stage">${q.stage}</div>` : ''}`;
    dq.querySelector('.spk').onclick = () => say(q.speak);
    fill('kid', shuffle(q.opts)); parBtns = fill('par', shuffle(q.opts));
    lock.kid = lock.par = 0; parOpen = Date.now() + S.dw * 1000;
    if (S.dw) { // bố mẹ chờ: đếm ngược che các nút bên phải
      wait.hidden = false; let s = S.dw; wait.textContent = `Bố mẹ chờ ${s}…`;
      const t = setInterval(() => { if (my !== tok || r !== round || over) return clearInterval(t); s--; if (s <= 0) { wait.hidden = true; clearInterval(t); } else wait.textContent = `Bố mẹ chờ ${s}…`; }, 1000);
    } else wait.hidden = true;
    later(() => say(q.speak), 200);
  };
  // bố mẹ bấm phím 1, 2, 3 (kể cả phím số bên phải)
  const key = e => {
    if (my !== tok) return document.removeEventListener('keydown', key);
    const i = ['1', '2', '3'].indexOf(e.key); if (i < 0 || !parBtns[i]) return;
    choose('par', parBtns[i][0], parBtns[i][1]);
  };
  document.addEventListener('keydown', key);
  track('kid'); track('par'); next();
}
