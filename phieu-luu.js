'use strict';
/* ===================== PHIÊU LƯU GIẢI CỨU =====================
   Lũ chuột tinh nghịch nhốt 8 bạn mèo siêu nhân trên 8 hòn đảo. Mỗi đảo: 3 chặng (mỗi chặng 3 câu) + đấu chuột trùm.
   Đấu trùm: mỗi câu đúng, mèo con tung một ngôi sao làm chuột mất 1 tim. Trả lời sai không bị phạt gì.
   Hết tim, chuột xin lỗi, bạn mèo siêu nhân được cứu và đảo tiếp theo mở ra.
   Câu hỏi lấy từ chính các bài đã có (Luyện tập, Tư duy, Chữ cái, Kỹ năng sống, Tiếng Anh, Cộng trừ).
   S.adv.p = số chặng đã qua (mỗi đảo 4 chặng, chặng thứ 4 là trùm). */
S.adv = Object.assign({ p: 0, seen: 0, wins: 0 }, S.adv);
const advBind = (list, ctx) => list.map(g => ({ name: g.name, run: (area, done) => g.run(area, done, ctx) }));
const advPick = (list, names) => { const l = list.filter(g => names.includes(g.id || g.name)); return l.length ? l : list; };
const advLife = { name: 'Kỹ năng sống', run(area, done) { // một câu hỏi bất kỳ của các bài kỹ năng sống
  const q = pick(pick(LIFE).q), opts = shuffle(q.slice(1).map((o, j) => ({ h: `${o[0]}<small>${o[1]}</small>`, ok: j === 0, label: o[1] })));
  ask(area, { text: q[0], speak: `${q[0]} ${opts.map(o => o.label).join(', hay ')}?`, opts, done }).opts.classList.add('lifeq');
} };
const ADV = [
  { k: 'learn', n: 'Đảo Số', c: '#FF9A6B', pool: () => advBind(advPick(PRACTICE, ['count', 'listen', 'same', 'group', 'more', 'tap', 'feed']), { lo: 1, hi: 5 }) },
  { k: 'practice', n: 'Đảo Tinh Mắt', c: '#35C2AB', pool: () => advBind(advPick(LOGIC, ['Bạn nào bị thiếu?', 'Bóng của ai', 'Tìm chỗ khác', 'Tìm hình khác loại', 'To – nhỏ', 'Màu sắc']), {}) },
  { k: 'abc', n: 'Đảo Chữ', c: '#F5B041', pool: () => advBind(ABC_GAMES, { pool: ABC.slice(0, 6) }) },
  { k: 'logic', n: 'Đảo Tia Chớp', c: '#9B7FE0', pool: () => advBind(advPick(LOGIC, ['Quy luật', 'Phân loại', 'Đi cùng nhau', 'Chuyện gì tiếp theo?', 'Bạn nào trốn mất?', 'Đủ hay thiếu?']), {}) },
  { k: 'life', n: 'Đảo Trái Tim', c: '#F27FB0', pool: () => [advLife] },
  { k: 'english', n: 'Đảo Trái Đất', c: '#4FA8E8', pool: () => { const g = enQuiz(dayNow()); return [{ name: g.name, run: g.run }]; } },
  { k: 'math', n: 'Đảo Cộng Trừ', c: '#EE6A5F', pool: () => advBind(advPick(MATH, ['add', 'sub']), { max: 5 }) },
  { k: 'game', n: 'Đảo Ngôi Sao', c: '#5ECF8E', pool: () => [0, 1, 2, 3, 4].flatMap(i => ADV[i].pool()) }
];
const ADV_N = ADV.length * 4;
const advIsl = () => Math.min(ADV.length, Math.floor(S.adv.p / 4)); // đảo đang chơi (= số bạn đã cứu)

// chú chuột tinh nghịch. mood: bad (đeo mặt nạ, cười gian) | dizzy (chóng mặt) | sorry (xin lỗi). king: đội vương miện
function mouse(o = {}) {
  const c = o.c || '#B5B1C6', d = '#7E7A92', m = o.mood || 'bad';
  const eyes = m === 'dizzy' ? `<path d="M44 62l12 12M56 62L44 74M84 62l12 12M96 62L84 74" stroke="#3B2F4A" stroke-width="4" stroke-linecap="round"/>`
    : m === 'sorry' ? `<circle cx="52" cy="68" r="8" fill="#3B2F4A"/><circle cx="88" cy="68" r="8" fill="#3B2F4A"/><circle cx="55" cy="65" r="3" fill="#fff"/><circle cx="91" cy="65" r="3" fill="#fff"/><path d="M40 54l14 2M100 54l-14 2" stroke="${d}" stroke-width="3.5" stroke-linecap="round"/>`
    : `<path d="M22 58q48-16 96 0v16q-48-12-96 0Z" fill="#3B2F4A"/><ellipse cx="52" cy="68" rx="9" ry="7" fill="#fff"/><ellipse cx="88" cy="68" rx="9" ry="7" fill="#fff"/><circle cx="54" cy="69" r="4" fill="#3B2F4A"/><circle cx="86" cy="69" r="4" fill="#3B2F4A"/><path d="M40 52l16 6M100 52l-16 6" stroke="#3B2F4A" stroke-width="4" stroke-linecap="round"/>`;
  const mouth = m === 'dizzy' ? `<ellipse cx="70" cy="98" rx="6" ry="7" fill="#7A3B4A"/>` : m === 'sorry' ? `<path d="M62 98q8-6 16 0" stroke="#3B2F4A" stroke-width="3" fill="none" stroke-linecap="round"/>`
    : `<path d="M56 93q16 14 30-4" stroke="#3B2F4A" stroke-width="3" fill="none" stroke-linecap="round"/><rect x="65" y="94" width="9" height="9" rx="2" fill="#fff" stroke="${d}" stroke-width="1.5"/>`;
  return `<svg viewBox="0 0 140 150"><path d="M98 134q36 4 34-24q-2-16-16-12" stroke="#F4A7B9" stroke-width="6" fill="none" stroke-linecap="round"/>
    <ellipse cx="70" cy="120" rx="34" ry="27" fill="${c}" stroke="${d}" stroke-width="3"/><ellipse cx="70" cy="126" rx="20" ry="17" fill="#F5F0FA"/>
    <ellipse cx="54" cy="144" rx="12" ry="6" fill="#F4A7B9" stroke="${d}" stroke-width="2.5"/><ellipse cx="86" cy="144" rx="12" ry="6" fill="#F4A7B9" stroke="${d}" stroke-width="2.5"/>
    <circle cx="32" cy="38" r="26" fill="${c}" stroke="${d}" stroke-width="3"/><circle cx="32" cy="38" r="15" fill="#F9C1D0"/><circle cx="108" cy="38" r="26" fill="${c}" stroke="${d}" stroke-width="3"/><circle cx="108" cy="38" r="15" fill="#F9C1D0"/>
    <ellipse cx="70" cy="72" rx="46" ry="40" fill="${c}" stroke="${d}" stroke-width="3"/><ellipse cx="70" cy="90" rx="21" ry="14" fill="#F5F0FA"/>
    ${eyes}<ellipse cx="70" cy="83" rx="6.5" ry="4.5" fill="#F2718A"/>${mouth}<path d="M48 88l-20-4M48 94l-20 4M92 88l20-4M92 94l20 4" stroke="${d}" stroke-width="2" stroke-linecap="round"/>
    <circle cx="42" cy="114" r="9" fill="${c}" stroke="${d}" stroke-width="2.5"/><circle cx="98" cy="114" r="9" fill="${c}" stroke="${d}" stroke-width="2.5"/>
    ${o.king ? `<path d="M44 34L48 8L60 22L70 4L80 22L92 8L96 34Z" fill="#FFD23F" stroke="#C9930A" stroke-width="3" stroke-linejoin="round"/><circle cx="70" cy="24" r="4" fill="#E2574C"/>` : ''}
    ${m === 'dizzy' ? SPARK(24, 20, .8, '#FFD23F') + SPARK(118, 14, .7, '#FFD23F') + SPARK(70, 6, .6, '#FF9FD0') : ''}</svg>`;
}
const MOUSE_C = ['#B5B1C6', '#C9B79A', '#A9C4D6', '#BDB0DA', '#D9B3C0', '#A8CDB8', '#C8C0A0', '#8E8AA6'];
const advMouse = (i, mood) => mouse({ c: MOUSE_C[i], mood, king: i === ADV.length - 1 });
// hòn đảo nhỏ (hình nền cho ô trên bản đồ)
const islandSvg = c => `<svg viewBox="0 0 220 120" class="islsvg"><ellipse cx="110" cy="92" rx="106" ry="24" fill="#8FD9FF"/><ellipse cx="110" cy="90" rx="92" ry="19" fill="#C9EEFF"/><ellipse cx="110" cy="84" rx="80" ry="18" fill="#FFE2A0"/><ellipse cx="110" cy="78" rx="62" ry="13" fill="${c}"/>
  <path d="M176 80Q172 46 186 30" stroke="#A9773F" stroke-width="7" fill="none" stroke-linecap="round"/><g fill="#4FB85A"><path d="M186 30Q166 18 148 30Q168 28 186 30Z"/><path d="M186 30Q178 8 158 6Q174 16 186 30Z"/><path d="M186 30Q198 10 214 14Q198 18 186 30Z"/><path d="M186 30Q204 26 212 40Q198 32 186 30Z"/></g></svg>`;

function advTile() {
  const i = advIsl(), all = S.adv.p >= ADV_N, a = ADV[Math.min(i, ADV.length - 1)];
  return `<button class="m-adv" id="m0"><span class="advpic">${islandSvg(a.c)}<i class="me">${petCat('dung')}</i><i class="foe${all ? ' free' : ''}">${all ? hero('game') : advMouse(Math.min(i, ADV.length - 1))}</i></span>
    <span class="gt">Phiêu lưu giải cứu<small>${all ? '🏆 Con đã cứu được cả 8 bạn mèo siêu nhân!' : `🏝️ ${a.n} · đã cứu ${i}/8 bạn mèo siêu nhân`}</small></span></button>`;
}
function advMap() {
  const area = frame('Phiêu lưu giải cứu', 'adv', home), cur = advIsl(), all = S.adv.p >= ADV_N;
  area.innerHTML = `<div class="advteam"><b>Đội của con</b><span>${petCat('chao')}</span>${ADV.slice(0, cur).map(a => `<span>${hero(a.k)}</span>`).join('')}${ADV.slice(cur).map(() => `<span class="q">?</span>`).join('')}</div>
    <div class="advmap">${ADV.map((a, i) => {
      const st = i < cur ? 'dn' : i === cur ? 'cur' : 'lock', name = HEROES.find(h => h[0] === a.k)[1];
      return `<button class="isl ${st}" data-i="${i}"><span class="ipic">${islandSvg(a.c)}<i class="cage${i < cur ? ' open' : ''}">${hero(a.k)}</i>${i === cur ? `<i class="boat">${petCat('dung')}</i>` : ''}</span>
        <b>${i + 1}. ${a.n}</b><small>${i < cur ? `✅ Đã cứu ${name}` : i === cur ? `▶ Chặng ${S.adv.p % 4 + 1}/4 · cứu ${name}` : '🔒 Chưa tới'}</small></button>`;
    }).join('')}</div>
    ${all ? `<div class="row"><button class="pill pri" id="ar">🔁 Phiêu lưu lại từ đầu</button></div>` : ''}`;
  area.querySelector('.advmap').onclick = e => {
    const b = e.target.closest('.isl'); if (!b) return;
    if (+b.dataset.i > cur) { boop(); return say('Con cứu bạn ở đảo trước đã nhé!'); }
    tick(); advIsland(+b.dataset.i);
  };
  if ($('#ar')) $('#ar').onclick = () => { S.adv.p = 0; save(); advMap(); };
  area.querySelector('.isl.cur')?.scrollIntoView({ block: 'center' });
  if (!S.adv.seen) { // lần đầu: kể chuyện
    const o = document.createElement('div'); o.className = 'overlay';
    o.innerHTML = `<div class="panel advintro"><div class="pic"><i>${advMouse(0)}</i><i class="cage">${hero('learn')}</i></div><h2>Ôi không!</h2>
      <p>Lũ chuột tinh nghịch đã nhốt <b>8 bạn mèo siêu nhân</b> trên 8 hòn đảo rồi! Con giúp mèo con đi giải cứu các bạn nhé!</p><button class="cta still" id="ago" style="background:var(--adv)">⛵ Lên đường!</button></div>`;
    document.body.append(o);
    later(() => say('Ôi không! Lũ chuột tinh nghịch đã nhốt các bạn mèo siêu nhân rồi! Con giúp mèo con đi giải cứu các bạn nhé!'), 400);
    $('#ago').onclick = () => { S.adv.seen = 1; save(); closePanel(); hush(); fanfare(); };
  } else if (all) later(() => say('Con đã cứu được tất cả các bạn mèo siêu nhân! Con đúng là siêu nhân nhí!'), 400);
}
function advIsland(i) {
  const a = ADV[i], area = frame(a.n, 'adv', advMap), cur = advIsl(), done = i < cur ? 4 : S.adv.p % 4, saved = i < cur;
  const name = HEROES.find(h => h[0] === a.k)[1];
  area.innerHTML = `<div class="islhead" style="--c:${a.c}"><i class="cage${saved ? ' open' : ''}">${hero(a.k)}</i>${saved ? '' : `<i class="foe">${advMouse(i)}</i>`}
      <p>${saved ? `Con đã cứu được <b>${name}</b> rồi! Con có thể chơi lại các chặng.` : `<b>${name}</b> đang bị nhốt! Con vượt qua 3 chặng, rồi đấu với chuột trùm nhé!`}</p></div>
    <div class="nodes">${[0, 1, 2, 3].map(j => `<button class="node ${j < done ? 'dn' : j === done ? 'cur' : 'lock'}${j === 3 ? ' bossn' : ''}" data-j="${j}"><span class="big">${j === 3 ? advMouse(i) : ['⛳', '🚩', '🏁'][j]}</span>${j === 3 ? 'Đấu trùm' : `Chặng ${j + 1}`}
      <small>${j < done ? '✅ Đã qua' : j === done ? '▶ Chơi ngay' : '🔒'}</small></button>`).join('')}</div>`;
  area.querySelector('.nodes').onclick = e => {
    const b = e.target.closest('.node'); if (!b) return;
    const j = +b.dataset.j;
    if (j > done) { boop(); return say('Con qua chặng trước đã nhé!'); }
    tick(); j === 3 ? advBoss(i) : advStage(i, j);
  };
  if (!saved) later(() => say('Con vượt qua ba chặng, rồi đấu với chuột trùm nhé!'), 300);
}
const advDone = (i, j) => { if (i * 4 + j === S.adv.p) { S.adv.p++; save(); } };
function advStage(i, j) {
  const a = ADV[i];
  play({ name: `${a.n} · Chặng ${j + 1}`, mix: a.pool(), total: 3, endText: 'Con qua chặng này rồi!', endSay: 'Giỏi lắm! Con qua chặng này rồi!', onEnd: () => advDone(i, j),
    after: { label: j < 2 ? `Chặng ${j + 2} ▶` : '🐭 Đấu trùm ▶', fn: () => j < 2 ? advStage(i, j + 1) : advBoss(i) } }, 'adv', () => advIsland(i));
}
function advBoss(i) {
  const a = ADV[i], last = i === ADV.length - 1, HP = last ? 7 : 5, pool = a.pool(), back = () => advIsland(i);
  const area = frame(`${a.n} · Đấu trùm`, 'adv', back);
  area.innerHTML = `<div class="boss" style="--c:${a.c}"><div class="bme">${petCat('dung')}</div><i class="shot">⭐</i>
    <div class="bfoe"><i class="cage">${hero(a.k)}</i><div class="bmouse">${advMouse(i)}</div><b class="bsay" hidden></b></div><div class="bhp"></div></div>`;
  const boss = area.querySelector('.boss'), mo = area.querySelector('.bmouse'), bub = area.querySelector('.bsay');
  let hp = HP, lastG = null; streak = 0;
  const hearts = () => { area.querySelector('.bhp').innerHTML = `<span>${last ? 'Vua Chuột' : 'Chuột trùm'}</span>` + range(0, HP).map(k => `<i class="${k < hp ? '' : 'off'}">❤️</i>`).join(''); };
  const step = () => {
    let g; do { g = pick(pool); } while (g === lastG && pool.length > 1); lastG = g;
    g.run(area, () => { // trả lời đúng: mèo con tung sao, chuột mất 1 tim
      addStar(); hp--; area.querySelector('.q-body')?.remove();
      boss.classList.remove('hit'); void boss.offsetWidth; boss.classList.add('hit');
      tone(700, .12, 0, 'square', .06); tone(1100, .1, .12, 'square', .06); tone(1500, .16, .24, 'triangle', .12);
      later(() => { mo.innerHTML = advMouse(i, 'dizzy'); bub.textContent = pick(['Ối!', 'Á á!', 'Chóng mặt quá!', 'Ui da!']); bub.hidden = false; boop(); hearts(); }, 450);
      later(() => { if (hp > 0) { mo.innerHTML = advMouse(i); bub.hidden = true; step(); } else win(); }, 1500);
    });
  };
  const win = () => {
    advDone(i, 3); const name = HEROES.find(h => h[0] === a.k)[1], end = S.adv.p >= ADV_N;
    if (end) { S.adv.wins++; save(); }
    const ar = frame(a.n, 'adv', advMap);
    ar.innerHTML = `<div class="reward advwin"><div class="pic"><i>${petCat('cup')}</i><i class="free">${hero(a.k)}</i><i class="sorry">${advMouse(i, 'sorry')}</i></div>
      <h2>${end ? 'Con đã cứu được cả 8 bạn! 🏆' : `Con đã cứu được ${name}!`}</h2><p class="hint">Chuột con xin lỗi và hứa không nghịch nữa.</p>
      <div class="row"><button class="pill pri" id="an">${end ? '🗺️ Xem bản đồ' : '⛵ Đi đảo tiếp theo ▶'}</button><button class="pill" id="hm">🏠 Về nhà</button></div></div>`;
    fanfare(); cheer(true); celebrate({ icon: hero(a.k), label: 'Được cứu rồi!', big: true });
    later(() => say(end ? 'Con đã cứu được tất cả các bạn mèo siêu nhân! Con đúng là siêu nhân nhí!' : 'Hoan hô! Con đã cứu được bạn mèo siêu nhân rồi! Chuột con xin lỗi và hứa không nghịch nữa.'), 1300);
    $('#an').onclick = advMap; $('#hm').onclick = home;
    restCheck(6000);
  };
  hearts();
  say('Chuột trùm đây rồi! Con trả lời đúng để mèo con tung sao nhé!');
  later(step, 4600);
}
