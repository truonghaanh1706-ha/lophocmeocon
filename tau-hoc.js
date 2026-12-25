'use strict';
/* ===================== CHUYẾN TÀU HÔM NAY =====================
   Mỗi ngày một chuyến: 4 ga (khởi động → học → vui chơi → vận động) rồi về bến, khoảng 10 phút.
   Bé chỉ cần bấm một nút to ở mỗi ga; web tự chọn bài theo tuổi (S.age, bố mẹ đổi trong ⚙️).
   S.train: d = ngày của chuyến đang đi, p = số ga đã qua, last = ngày được đóng dấu gần nhất, n = tổng số dấu. */
S.train = Object.assign({ d: 0, p: 0, last: 0, n: 0 }, S.train);
if (![3, 4, 5].includes(S.age)) S.age = 0; // 0 = chưa chọn
const trainDay = () => Math.floor((Date.now() - new Date().getTimezoneOffset() * 60000) / 864e5); // tính lại mỗi lần: máy để mở qua đêm vẫn sang chuyến mới
const trainP = () => S.train.d === trainDay() ? S.train.p : 0;

// tàu: đầu máy có mèo lái + 2 toa chở các bạn (khung 330×130)
const inSvg = (s, x, y, w) => s.replace('<svg ', `<svg x="${x}" y="${y}" width="${w}" height="${w * 1.07}" `);
function trainSvg() {
  const wh = (x, r = 13) => `<g class="whl" style="transform-origin:${x}px ${112 - r + 13}px"><circle cx="${x}" cy="${125 - r}" r="${r}" fill="#3B2F4A"/><circle cx="${x}" cy="${125 - r}" r="${r * .5}" fill="#FFD95A"/><path d="M${x - r * .8} ${125 - r}H${x + r * .8}M${x} ${125 - r * 1.8}V${125 - r * .2}" stroke="#FFF7E6" stroke-width="2.5"/></g>`;
  const car = (x, c, d, who) => `${inSvg(who, x + 15, 12, 58)}<rect x="${x}" y="58" width="88" height="46" rx="10" fill="${c}" stroke="${d}" stroke-width="3"/><path d="M${x + 8} 72h72" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".6"/>${wh(x + 22)}${wh(x + 66)}`;
  return `<svg viewBox="0 0 330 130" class="trsvg"><path d="M84 96h20M184 96h22" stroke="#5B5470" stroke-width="6"/>
    ${car(4, '#FF9FC4', '#D9608F', hero('life'))}${car(102, '#7FD6A2', '#3E9E68', hero('english'))}
    ${inSvg(petCat('chao'), 207, 6, 64)}<path d="M200 60V30M272 60V34" stroke="#A32C20" stroke-width="6"/><path d="M192 26Q236-6 280 26Z" fill="#F0573E" stroke="#A32C20" stroke-width="3" stroke-linejoin="round"/>
    <rect x="200" y="60" width="74" height="44" rx="8" fill="#4DA8F2" stroke="#1F6FC0" stroke-width="3"/><rect x="262" y="66" width="58" height="38" rx="14" fill="#4DA8F2" stroke="#1F6FC0" stroke-width="3"/>
    <path d="M292 66l-5-26h22l-5 26Z" fill="#FFD23F" stroke="#D99A00" stroke-width="3" stroke-linejoin="round"/><circle cx="318" cy="84" r="6" fill="#FFF3B0" stroke="#D99A00" stroke-width="2.5"/>
    ${wh(222, 16)}${wh(258, 13)}${wh(298, 13)}<g class="puff" fill="#fff"><circle cx="298" cy="28" r="9"/><circle cx="298" cy="28" r="12"/><circle cx="298" cy="28" r="8"/></g></svg>`;
}
const toot = () => [[466, 587, 0, .3], [466, 587, .4, .7]].forEach(([a, b, t, d]) => { tone(a, d, t, 'square', .05); tone(b, d, t, 'square', .05); });
const chug = n => range(0, n).forEach(i => BAND.play('lac', .3, .9 + i * .24));

/* ---------- Bài của từng ga, theo tuổi ---------- */
const TRAIN_SET = {
  3: { num: ['count', 'listen', 'same', 'tap', 'feed'], c: { lo: 1, hi: 5 }, n: 4, logic: ['Màu sắc', 'To – nhỏ', 'Bóng của ai', 'Tìm hình khác loại'], play: 2 },
  4: { num: ['count', 'listen', 'group', 'more', 'tap', 'feed'], c: { lo: 1, hi: 10 }, n: 5, logic: ['Bóng của ai', 'Bạn nào trốn mất?', 'Đi cùng nhau', 'Tìm chỗ khác', 'Bạn nào bị thiếu?', 'Lật hình ghi nhớ', 'Vị trí', 'So sánh', 'Nặng – nhẹ'], play: 3 },
  5: { num: ['next', 'order', 'more', 'count'], c: { lo: 1, hi: 20 }, n: 6, logic: ['Quy luật', 'Phân loại', 'Chuyện gì tiếp theo?', 'Đủ hay thiếu?', 'Tìm chỗ khác', 'Lật hình ghi nhớ'], play: 3 }
};
function trainLearn() {
  const T = TRAIN_SET[ageNow()], a = ageNow(), num = k => advBind(sample(advPick(PRACTICE, T.num), k), T.c);
  const abc = k => advBind(sample(a === 5 ? ABC_GAMES : ABC_GAMES.filter(g => /Nghe|Hình/.test(g.name)), k), { pool: a === 5 ? ABC : ABC.slice(0, 12) });
  if (a === 3) return [...num(3), advLife];
  if (a === 4) return [...num(3), ...abc(1), advLife];
  return [...num(2), ...advBind(advPick(MATH, ['add', 'sub']), { max: 5 }), ...abc(1), enQuiz(dayNow())];
}
const STOPS = [
  { ic: '🥁', n: 'Khởi động', say: 'Tu tu! Chuyến tàu hôm nay khởi hành! Ga đầu tiên, mình gõ nhạc cùng mèo nhé!', seq: () => [echoGame(echoLen()), echoGame(echoLen())] },
  { ic: '📚', n: 'Học', say: 'Tu tu! Đến ga học rồi! Mình vào học cùng mèo nhé!', seq: trainLearn },
  { ic: '🧩', n: 'Vui chơi', say: 'Tu tu! Đến ga vui chơi rồi! Mình vào chơi nhé!', seq: () => { const T = TRAIN_SET[ageNow()]; return shuffle([...advBind(sample(advPick(LOGIC, T.logic), T.play - 1), {}), ageNow() > 3 && rnd(0, 1) ? rhymeQ : marketQ]); } },
  { ic: '🤸🏻', n: 'Vận động', say: 'Tu tu! Đến ga vận động rồi! Mình đứng dậy nào!', seq: () => movePick(3) }
];
const STAMPS = ['🐰', '🐸', '🐥', '🐼', '🦊', '🐨', '🦁'];

function trainTile() {
  const p = trainP(), end = p >= STOPS.length;
  return `<button class="m-train" id="m13"><span class="trpic">${trainSvg()}</span><span class="gt">Chuyến tàu hôm nay
    <small>${end ? '✅ Hôm nay tàu đã về bến rồi!' : p ? `Ga tiếp theo: ${STOPS[p].ic} ${STOPS[p].n}` : 'Bấm vào đây để lên tàu!'}</small>
    <span class="trdots">${STOPS.map((s, i) => `<i class="${i < p ? 'd' : i === p ? 'c' : ''}">${s.ic}</i>`).join('')}</span></span></button>`;
}

/* ---------- Chọn tuổi (tàu hỏi lần đầu; đổi lúc nào cũng được bằng nút 🎂 ở trang chủ hoặc trong ⚙️) ---------- */
function setAge(a) { S.age = a; S.all = 0; save(); }
function askAge(next) {
  const area = frame('Con mấy tuổi?', 'train', home);
  const cake = n => `<svg viewBox="0 0 120 110"><g>${range(0, n).map(i => { const x = 60 + (i - (n - 1) / 2) * 17; return `<rect x="${x - 4}" y="26" width="8" height="26" rx="3" fill="${['#5AB0F0', '#FFB938', '#3CC47C', '#B58CFF', '#FF7A59'][i]}"/><path d="M${x} 8q9 11 0 17q-9-6 0-17Z" fill="#FFB020"/>`; }).join('')}</g>
    <path d="M14 58Q14 48 26 48H94Q106 48 106 58V96Q106 104 98 104H22Q14 104 14 96Z" fill="#FFD9A8"/><path d="M14 58Q14 48 26 48H94Q106 48 106 58V66q-8 12-15 0q-8 12-15 0q-8 12-16 0q-8 12-15 0q-8 12-16 0q-8 12-15 0Z" fill="#FF8FB8"/></svg>`;
  area.innerHTML = `<div class="agebox"><h2>Con mấy tuổi rồi nhỉ?</h2><div class="ages">${[3, 4, 5].map(n => `<button data-a="${n}" class="${n === S.age ? 'on' : ''}">${cake(n)}<b class="c${n}">${n}</b><small>tuổi</small></button>`).join('')}</div>
    <p class="hint">Bố mẹ chọn giúp bé: web sẽ chọn bài vừa sức và gọn bớt trang chủ. Đổi lúc nào cũng được ở trang chủ.</p>
    ${KIDS.list.length < 2 ? '<div class="row"><button class="pill" id="kadd">➕ Nhà có thêm bé</button></div>' : ''}</div>`;
  if ($('#kadd')) $('#kadd').onclick = () => { tick(); kidForm(); };
  area.onclick = e => { const b = e.target.closest('[data-a]'); if (!b) return; setAge(+b.dataset.a); ding(); next(); };
  later(() => say('Con mấy tuổi rồi nhỉ?'), 300);
}

/* ---------- Đường tàu ---------- */
// moved: vừa xong một ga → tàu chạy từ ga trước tới ga này
function trainHome(moved) {
  if (!S.age) return askAge(trainHome);
  if (S.train.d !== trainDay()) { S.train.d = trainDay(); S.train.p = 0; save(); }
  const p = S.train.p, go = moved === true;
  if (p >= STOPS.length) return trainEnd(false);
  const area = frame('Chuyến tàu hôm nay', 'train', home), s = STOPS[p];
  area.innerHTML = trackH(go ? p - 1 : p, p) + `<button class="cta trgo" id="trgo"><span>${s.ic}</span>${p ? 'Vào ga' : 'Lên tàu'}: ${s.n}</button>`;
  bindStops(area, p);
  $('#trgo').onclick = () => { tick(); trainStation(p); };
  toot();
  if (go) { chug(9); later(() => moveTrain(area, p), 120); }
  later(() => say(s.say), 1100);
  if (go) restCheck(7000); // giữa hai ga là lúc hợp để nghỉ mắt; chuyến tàu vẫn được nhớ
}
const stopX = i => 10 + i * 20; // % theo bề ngang: 4 ga + bến
function trackH(at, p) {
  return `<div class="track"><i class="sun"></i><i class="cl a"></i><i class="cl b"></i><div class="hills"></div><div class="trn" style="--x:${stopX(at)}">${trainSvg()}</div><div class="rail"></div>
    <div class="stops">${[...STOPS, { ic: '🏡', n: 'Bến' }].map((s, i) => `<button data-i="${i}" class="${i < p ? 'dn' : i === p ? 'cur' : ''}"><span>${s.ic}</span><small>${s.n}</small></button>`).join('')}</div></div>`;
}
const moveTrain = (area, i) => { const t = area.querySelector('.trn'); if (t) { t.classList.add('run'); t.style.setProperty('--x', stopX(i)); later(() => t.classList.remove('run'), 2600); } };
function bindStops(area, p) {
  area.querySelector('.stops').onclick = e => {
    const b = e.target.closest('[data-i]'); if (!b) return;
    const i = +b.dataset.i;
    if (i === STOPS.length || i > p) { boop(); if (p < STOPS.length) say('Mình đi lần lượt từng ga nhé!'); return; }
    tick(); trainStation(i);
  };
}
function trainStation(i) {
  const s = STOPS[i], seq = s.seq(), area = frame(`${s.ic} Ga ${s.n}`, 'train', () => trainHome());
  area.innerHTML = `<div class="dots"></div>`; streak = 0;
  let k = 0;
  const step = () => {
    if (k >= seq.length) {
      const fresh = i === trainP() && S.train.d === trainDay();
      if (fresh) { S.train.p = i + 1; save(); }
      if (fresh && S.train.p >= STOPS.length) return trainEnd(true);
      return trainHome(fresh);
    }
    area.querySelector('.dots').innerHTML = seq.map((_, j) => `<i class="${j < k ? 'd' : j === k ? 'c' : ''}"></i>`).join('');
    seq[k].run(area, () => { k++; addStar(); step(); }, {});
  };
  step();
}
// về bến: đóng một con dấu cho hôm nay (mỗi ngày một dấu), rồi rủ bé nghỉ
function trainEnd(arrive) {
  const fresh = S.train.last !== trainDay();
  if (fresh) { S.train.last = trainDay(); S.train.n++; gardenWater(); save(); }
  const area = frame('Tàu về bến rồi!', 'train', home), n = S.train.n, k = (n - 1) % 7 + 1, end = STOPS.length;
  area.innerHTML = trackH(arrive ? end - 1 : end, end) + `<div class="ticket"><b>🎫 Vé tàu của con</b><div>${STAMPS.map((s, i) => `<span class="${i < k ? 'on' : ''}${fresh && i === k - 1 ? ' new' : ''}">${i < k ? s : i + 1}</span>`).join('')}</div>
      <small>Con đã đi ${n} chuyến tàu</small></div>
    ${S.garden.w ? '<button class="cta tgard" id="gd">💧 Ra vườn tưới cây</button>' : ''}<div class="row"><button class="pill pri" id="hm">🏠 Về nhà</button><button class="pill" id="re">🔁 Đi lại chuyến này</button></div>`;
  bindStops(area, end);
  $('#hm').onclick = () => home('quiet');
  if ($('#gd')) $('#gd').onclick = gardenHome;
  $('#re').onclick = () => { S.train.p = 0; save(); trainHome(); };
  if (arrive) {
    toot(); chug(9); later(() => moveTrain(area, end), 120);
    later(() => { fanfare(); cheer(true); celebrate({ icon: petCat('cup'), label: 'Về bến rồi!', big: true }); }, 2500);
    later(() => say('Tàu về đến bến rồi! Hôm nay con giỏi lắm! Mình cho mắt nghỉ nhé. Mai mình lại đi tàu tiếp!'), 4000);
    restCheck(13000);
  } else later(() => say('Hôm nay tàu đã về bến rồi. Mai mình lại đi tiếp nhé!'), 400);
}
Object.assign(BARPOSE, { train: 'chao', move: 'dung', band: 'game' });
