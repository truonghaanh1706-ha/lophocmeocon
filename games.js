'use strict';
/* ===================== TRÒ CHƠI =====================
   Luật: mỗi sticker mới (10 ⭐) = 1 lượt chơi. Vào chơi phải trả lời đúng 2 câu ôn bài,
   mỗi lượt chơi giới hạn S.gmin phút (bố mẹ chọn trong ⚙️). */
const earned = () => Math.floor(S.stars / 10);
if (S.gUsed === undefined) { S.gUsed = earned() - 1; save(); } // tặng sẵn 1 lượt đầu tiên
if (![1, 2, 3].includes(S.gmin)) S.gmin = 2;
const tickets = () => Math.max(0, earned() + (S.gGift || 0) - S.gUsed);
const needStars = () => 10 - S.stars % 10;

function gameTile() {
  const t = tickets();
  return `<button class="m-game" id="m7">${tileIc('game', '🎮')}<span class="gt">Trò chơi
    <small>${t ? `🎟️ Con có ${t} lượt chơi · ${GAMES.length} trò chơi vui` : `🔒 Học thêm ${needStars()} ⭐ nữa là có lượt chơi`}</small></span></button>`;
}

const GAMES = [
  { id: 'puzzle', ic: '🧩', name: 'Xếp hình', d: 'Chạm 2 mảnh để đổi chỗ', run: puzzleGame },
  { id: 'paint', ic: '🖍️', name: 'Tô màu', d: 'Chọn màu rồi chạm vào tranh', run: paintGame },
  { id: 'pop', ic: '🎈', name: 'Bắn bóng', d: 'Bắn đúng bóng có màu được gọi', run: popGame },
  { id: 'memory', ic: '🃏', name: 'Lật thẻ', d: 'Tìm 2 thẻ con vật giống nhau', run: memoryGame },
  { id: 'mole', ic: '🐭', name: 'Mèo bắt chuột', d: 'Chạm nhanh vào chú chuột', run: moleGame },
  { id: 'catch', ic: '🧺', name: 'Hứng quả', d: 'Kéo giỏ hứng quả rơi', run: catchGame },
  { id: 'shadow', ic: '🌑', name: 'Tìm bóng', d: 'Chọn cái bóng đúng', run: shadowGame }
];

function gamesMenu() {
  const area = frame('Trò chơi', 'game', home);
  const t = tickets(), need = needStars();
  area.innerHTML = (t
    ? `<div class="gate on"><span class="gcat">${pose('game')}</span><div><b>🎟️ Con có ${t} lượt chơi</b>
        <small>Mỗi lượt ${S.gmin} phút. Trả lời đúng 2 câu ôn bài là được chơi!</small></div></div>`
    : `<div class="gate"><span class="gcat">${pose('ngu')}</span><div><b>🔒 Hết lượt chơi rồi</b>
        <small>Con học thêm ${need} ⭐ nữa để có sticker mới và thêm 1 lượt chơi nhé!</small>
        <div class="tvbar"><i style="width:${(10 - need) * 10}%"></i></div></div></div>`)
    + `<div class="gcards">${GAMES.map((g, i) => `<button class="gcard g-${g.id} ${t ? '' : 'lock'}" data-i="${i}">
        <span class="big">${g.ic}</span><b>${g.name}</b><small>${g.d}</small></button>`).join('')}</div>`
    + (t ? '' : `<button class="cta" id="learn">📚 Đi học để có lượt chơi</button>`);
  if (!t) { $('#learn').onclick = home; later(() => say(`Con học thêm ${VI_NUM[need]} ngôi sao nữa là được chơi nhé!`), 300); }
  area.querySelectorAll('.gcard').forEach(b => b.onclick = () => {
    if (!tickets()) { boop(); return say('Con cần có sticker mới để được chơi nhé!'); }
    gateQuiz(GAMES[+b.dataset.i]);
  });
}

// 2 câu ôn bài trước khi chơi (lấy từ Luyện tập và Cộng trừ)
function gateQuiz(g, n = 2) {
  const area = frame('Ôn bài trước khi chơi', 'game', gamesMenu);
  area.innerHTML = `<div class="gate on slim"><span class="gcat">${pose('luyentap')}</span><div><b>Trả lời đúng ${n} câu để chơi ${g.name}!</b></div></div><div class="dots"></div>`;
  const [lo, hi] = RANGES[S.r], pc = { lo, hi }, mc = { max: MR[S.mr] };
  const pool = shuffle([[P.count, pc], [P.next, pc], [P.more, pc], [P.same, pc], [MATH[0], mc], [MATH[1], mc], [MATH[3], mc]]);
  let i = 0; streak = 0;
  const step = () => {
    area.querySelector('.dots').innerHTML = range(0, n).map(k => `<i class="${k < i ? 'd' : k === i ? 'c' : ''}"></i>`).join('');
    if (i >= n) {
      S.gUsed++; save();
      fanfare(); celebrate({ icon: pose('game'), label: 'Chơi thôi!', big: true }); say('Giỏi quá! Mình chơi thôi!');
      return later(() => runGame(g), 1800);
    }
    const [q, ctx] = pool[i];
    q.run(area, () => { i++; step(); }, ctx);
  };
  step();
}

function runGame(g) {
  const area = frame(g.name, 'game', gamesMenu);
  area.innerHTML = `<div class="timer"><div class="tbar"><i></i></div><span>⏰</span></div><div class="gbody"></div>`;
  const total = S.gmin * 60000, t0 = Date.now(), my = tok, bar = area.querySelector('.tbar i'), lab = area.querySelector('.timer span');
  const tickT = () => {
    if (my !== tok) return clearInterval(iv);
    const left = Math.max(0, total - (Date.now() - t0)), sec = Math.ceil(left / 1000);
    bar.style.width = (left / total * 100) + '%';
    lab.textContent = `⏰ ${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`;
    area.querySelector('.timer').classList.toggle('warn', left <= 15000);
    if (left <= 0) { clearInterval(iv); timeUp(g); }
  };
  const iv = setInterval(tickT, 250); tickT();
  g.run(area.querySelector('.gbody'), my);
}

function timeUp(g) {
  const area = frame('Hết giờ chơi', 'game', home);
  const t = tickets();
  area.innerHTML = `<div class="reward"><span class="big catbig">${pose('ngu')}</span><h2>Hết giờ chơi rồi!</h2>
    <p class="hint">${t ? `Con còn ${t} lượt chơi.` : `Học thêm ${needStars()} ⭐ nữa là con có lượt chơi mới.`}</p>
    <div class="row">${t ? `<button class="pill pri" id="more">🎮 Chơi lượt tiếp</button>` : ''}
      <button class="pill ${t ? '' : 'pri'}" id="study">📚 Đi học</button><button class="pill" id="hm">🏠 Về nhà</button></div></div>`;
  melody([784, 659, 523], .16, 'triangle');
  later(() => say(t ? 'Hết giờ rồi! Con còn lượt chơi nữa đấy.' : 'Hết giờ chơi rồi! Mình cùng học tiếp để có lượt chơi mới nhé!'), 400);
  if (t) $('#more').onclick = gamesMenu;
  $('#study').onclick = home; $('#hm').onclick = home;
  restCheck(4500);
}

/* ---------- Tranh dùng chung (SVG thuần, không phụ thuộc font) ---------- */
const nest = (svg, x, y, w, h, extra = '') => svg.replace('<svg', `<svg x="${x}" y="${y}" width="${w}" height="${h}" ${extra}`);
const PICS = [
  () => `<rect width="300" height="300" fill="#9AD8FF"/><rect y="150" width="300" height="150" fill="#DFF6FF"/>${nest(SVG.rainbow, 30, 40, 240, 120)}${nest(SVG.sun, 220, 10, 70, 70)}
    ${nest(SVG.cloud(), 10, 20, 90, 45)}<ellipse cx="80" cy="320" rx="190" ry="110" fill="#7ED386"/><ellipse cx="260" cy="330" rx="150" ry="110" fill="#5FC46E"/>
    ${nest(SVG.tree, 10, 130, 80, 110)}${nest(SVG.cat, 110, 160, 110, 100)}${nest(SVG.flower('#F26D6D'), 230, 225, 30, 45)}${nest(SVG.flower('#FFD95A'), 262, 240, 26, 40)}${nest(SVG.flower('#FF9FD0'), 85, 250, 26, 40)}`,
  () => `<rect width="300" height="300" fill="#A8E0FF"/>${nest(SVG.sun, 20, 15, 70, 70)}${nest(SVG.cloud(), 180, 25, 100, 50)}
    ${nest(SVG.boat, 150, 95, 110, 110)}${nest(SVG.wave('#7CCBF2'), 0, 180, 300, 40)}<rect y="210" width="300" height="90" fill="#4FB0E8"/>
    ${nest(SVG.fish('#FFA94D'), 30, 225, 70, 40)}${nest(SVG.fish('#FFD95A'), 150, 250, 60, 34)}${nest(SVG.fish('#FF9FD0'), 220, 220, 60, 34)}`,
  () => `<rect width="300" height="300" fill="#2A2766"/>${nest(SVG.moon, 200, 20, 80, 80)}${nest(SVG.planet, 10, 40, 130, 87)}${nest(SVG.rocket, 120, 130, 90, 135, 'transform="rotate(15 165 200)"')}
    ${[[30, 180, 24, '#FFD95A'], [240, 150, 20, '#fff'], [60, 250, 18, '#fff'], [250, 240, 26, '#FFD95A'], [150, 20, 16, '#fff']].map(([x, y, w, c]) => nest(SVG.star(c), x, y, w, w)).join('')}`,
  () => `<rect width="300" height="300" fill="#FFE1EE"/><rect y="200" width="300" height="100" fill="#FFF1C9"/>${nest(SVG.balloon('#F26D6D'), 20, 20, 60, 130)}${nest(SVG.balloon('#5AB0F0'), 80, 50, 50, 110)}
    ${nest(SVG.balloon('#FFD95A'), 225, 25, 60, 130)}${nest(SVG.cat, 90, 150, 130, 118)}${nest(SVG.star('#9B7FE0'), 240, 200, 40, 40)}${nest(SVG.star('#FFA94D'), 20, 220, 34, 34)}`
];
// dùng nháy đơn vì chuỗi này nằm trong thuộc tính style="..."
const picURL = i => "url('data:image/svg+xml;utf8," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300">${PICS[i]()}</svg>`).replace(/'/g, '%27') + "')";

/* ---------- 1. Xếp hình: chạm 2 mảnh để đổi chỗ ---------- */
function puzzleGame(box, my) {
  let round = 0, pi = rnd(0, PICS.length - 1);
  const next = () => {
    if (my !== tok) return;
    const n = round < 1 ? 2 : 3, url = picURL(pi);
    let order = range(0, n * n);
    while (order.every((v, k) => v === k)) order = shuffle(order);
    box.innerHTML = `<div class="pzwrap"><div class="pz" style="grid-template-columns:repeat(${n},1fr);grid-template-rows:repeat(${n},1fr)"></div>
      <div class="pzside"><div class="pzprev" style="background-image:${url}"></div><small>Hình mẫu</small></div></div>`;
    const grid = box.querySelector('.pz');
    let sel = null;
    const draw = () => {
      grid.innerHTML = order.map((v, k) => `<button data-k="${k}" class="${v === k ? 'ok' : ''}" style="background-image:${url};background-size:${n * 100}% ${n * 100}%;background-position:${v % n / (n - 1) * 100}% ${Math.floor(v / n) / (n - 1) * 100}%"></button>`).join('');
    };
    draw();
    grid.onclick = e => {
      const b = e.target.closest('button'); if (!b) return;
      const k = +b.dataset.k;
      if (sel === null) { sel = k; b.classList.add('sel'); tick(); return; }
      if (sel !== k) { [order[sel], order[k]] = [order[k], order[sel]]; }
      sel = null; draw();
      if (order[k] === k) ding(); else tick();
      if (order.every((v, j) => v === j)) {
        grid.classList.add('done'); fanfare(); celebrate({ icon: '🧩', label: 'Xếp xong rồi!', big: true }); say('Giỏi quá! Con xếp xong rồi!');
        round++; pi = (pi + 1) % PICS.length; later(next, 2600);
      }
    };
    say(round === 0 ? 'Con chạm vào hai mảnh để đổi chỗ, xếp cho giống hình mẫu nhé!' : 'Thêm một bức tranh nữa nào!');
  };
  next();
}

/* ---------- 2. Tô màu ---------- */
const R = (tag, attrs) => `<${tag} class="rg" ${attrs}/>`;
const LN = d => `<path class="ln" d="${d}"/>`;
const PAGES = [
  // mèo con
  () => R('rect', 'width="300" height="300"') + R('path', 'd="M205 235Q272 232 262 168Q258 148 244 160Q252 214 200 214Z"') + R('ellipse', 'cx="150" cy="228" rx="62" ry="55"')
    + R('ellipse', 'cx="122" cy="276" rx="20" ry="11"') + R('ellipse', 'cx="178" cy="276" rx="20" ry="11"')
    + R('path', 'd="M90 112L98 42L142 86Z"') + R('path', 'd="M210 112L202 42L158 86Z"') + R('ellipse', 'cx="150" cy="122" rx="74" ry="60"')
    + R('path', 'd="M98 176Q150 198 202 176L200 188Q150 210 100 188Z"') + R('circle', 'cx="150" cy="200" r="9"')
    + R('ellipse', 'cx="124" cy="114" rx="11" ry="14"') + R('ellipse', 'cx="176" cy="114" rx="11" ry="14"') + R('path', 'd="M142 136H158L150 146Z"')
    + LN('M150 146Q150 158 138 158M150 146Q150 158 162 158M70 128L112 136M70 146L112 144M230 128L188 136M230 146L188 144'),
  // ngôi nhà
  () => R('rect', 'width="300" height="232"') + R('rect', 'y="232" width="300" height="68"') + R('circle', 'cx="252" cy="52" r="28"')
    + R('path', 'd="M28 76a18 18 0 0 1 30-14a20 20 0 0 1 36 6a14 14 0 0 1 0 28H32a12 12 0 0 1-4-20Z"') + R('rect', 'x="186" y="64" width="24" height="50"')
    + R('path', 'd="M56 142L150 68L244 142Z"') + R('rect', 'x="74" y="142" width="152" height="98"') + R('path', 'd="M132 240V196a18 18 0 0 1 36 0V240Z"')
    + R('rect', 'x="88" y="160" width="34" height="30"') + R('rect', 'x="178" y="160" width="34" height="30"')
    + R('rect', 'x="262" y="196" width="14" height="46"') + R('circle', 'cx="269" cy="184" r="24"') + LN('M105 160V190M88 175H122M195 160V190M178 175H212'),
  // cá
  () => R('rect', 'width="300" height="300"') + R('path', 'd="M0 256Q75 236 150 256T300 250V300H0Z"') + R('path', 'd="M40 262Q24 222 44 190Q60 160 44 128Q72 160 60 196Q48 226 58 260Z"')
    + R('path', 'd="M216 150L276 104L264 150L276 196Z"') + R('path', 'd="M118 108Q150 62 188 110Z"') + R('path', 'd="M140 192Q150 222 176 196Z"')
    + R('ellipse', 'cx="150" cy="150" rx="76" ry="50"') + R('path', 'd="M162 104Q180 150 162 196Q146 150 162 104Z"')
    + R('circle', 'cx="106" cy="140" r="13"') + R('circle', 'cx="72" cy="80" r="10"') + R('circle', 'cx="56" cy="50" r="7"') + R('circle', 'cx="80" cy="28" r="5"')
    + `<circle class="ln" cx="103" cy="140" r="5"/>` + LN('M78 160Q86 166 94 160'),
  // bông hoa
  () => R('rect', 'width="300" height="300"') + R('path', 'd="M146 222V140H154V222Z"') + R('path', 'd="M150 196Q108 164 96 188Q118 210 150 200Z"') + R('path', 'd="M150 176Q192 144 204 168Q182 190 150 180Z"')
    + range(0, 6).map(k => { const a = k * Math.PI / 3; return R('circle', `cx="${150 + 36 * Math.cos(a)}" cy="${100 + 36 * Math.sin(a)}" r="26"`); }).join('')
    + R('circle', 'cx="150" cy="100" r="22"') + R('path', 'd="M112 232H188L178 290H122Z"') + R('rect', 'x="102" y="218" width="96" height="18" rx="6"'),
  // con bướm
  () => R('rect', 'width="300" height="300"')
    + ['', 'transform="translate(300 0) scale(-1 1)"'].map(t => `<g ${t}>` + R('path', 'd="M148 142Q60 36 46 110Q44 164 148 152Z"') + R('path', 'd="M148 158Q66 168 84 228Q112 254 148 168Z"')
      + R('circle', 'cx="96" cy="112" r="15"') + R('circle', 'cx="108" cy="202" r="11"') + '</g>').join('')
    + R('ellipse', 'cx="150" cy="162" rx="11" ry="52"') + R('circle', 'cx="150" cy="106" r="15"') + LN('M145 94Q130 60 116 56M155 94Q170 60 184 56')
    + `<circle class="ln" cx="116" cy="56" r="5"/><circle class="ln" cx="184" cy="56" r="5"/>`
];
const PALETTE = ['#F26D6D', '#FFA94D', '#FFD95A', '#69C779', '#2BB5A0', '#5AB0F0', '#9B7FE0', '#FF9FD0', '#9B6B43', '#3B2F4A', '#ffffff'];
function paintGame(box, my) {
  let pg = rnd(0, PAGES.length - 1), col = PALETTE[0];
  const load = () => {
    box.innerHTML = `<div class="paint"><svg viewBox="0 0 300 300">${PAGES[pg]()}</svg>
      <div class="pal">${PALETTE.map(c => `<button data-c="${c}" style="background:${c}" class="${c === col ? 'on' : ''}" aria-label="màu"></button>`).join('')}</div>
      <div class="row"><button class="pill" id="pnew">🖼️ Tranh khác</button><button class="pill" id="pclr">🧽 Xoá hết</button></div></div>`;
    const svg = box.querySelector('svg'); let praised = false;
    svg.onclick = e => {
      const r = e.target.closest('.rg'); if (!r) return;
      r.style.fill = col; tick();
      const all = [...svg.querySelectorAll('.rg')];
      if (!praised && all.every(x => x.style.fill && x.style.fill !== 'rgb(255, 255, 255)')) {
        praised = true; fanfare(); celebrate({ icon: '🎨', label: 'Đẹp quá!', big: true }); say('Tranh của con đẹp quá!');
      }
    };
    box.querySelector('.pal').onclick = e => {
      const b = e.target.closest('button'); if (!b) return;
      col = b.dataset.c; box.querySelectorAll('.pal button').forEach(x => x.classList.toggle('on', x === b)); tick();
    };
    $('#pnew').onclick = () => { pg = (pg + 1) % PAGES.length; load(); };
    $('#pclr').onclick = () => { svg.querySelectorAll('.rg').forEach(x => x.style.fill = ''); praised = false; };
  };
  load();
  say('Con chọn màu, rồi chạm vào bức tranh để tô nhé!');
}

/* ---------- 3. Bắn bóng: bắn đúng bóng có màu được gọi ---------- */
const BCOL = [['#F26D6D', 'đỏ'], ['#FFD95A', 'vàng'], ['#5AB0F0', 'xanh dương'], ['#69C779', 'xanh lá'], ['#9B7FE0', 'tím'], ['#FFA94D', 'cam']];
function popGame(box, my) {
  box.innerHTML = `<div class="popbar"><span class="want"></span><span class="score">🎯 <b>0</b></span></div>
    <div class="sky"><div class="cannon"><div class="barrel"></div><div class="cbase"></div></div></div>`;
  const sky = box.querySelector('.sky'), barrel = box.querySelector('.barrel'), want = box.querySelector('.want'), scoreEl = box.querySelector('.score b');
  let target, hits = 0, score = 0, last = performance.now(), spawnT = 0;
  const balls = [];
  const setTarget = () => {
    target = pick(BCOL.filter(c => c !== target));
    want.innerHTML = `Bắn bóng màu <i style="background:${target[0]}"></i> <b>${target[1]}</b>`;
    say(`Bắn bóng màu ${target[1]}!`);
  };
  setTarget();
  const spawn = () => {
    const W = sky.clientWidth, c = Math.random() < .45 ? target : pick(BCOL);
    const el = document.createElement('button'); el.className = 'bl'; el.innerHTML = SVG.balloon(c[0]);
    const b = { el, c, x: rnd(10, Math.max(20, W - 80)), y: sky.clientHeight + 10, v: rnd(45, 80), sway: Math.random() * 6 };
    el.style.left = b.x + 'px'; sky.append(el); balls.push(b);
    el.onclick = () => shoot(b);
  };
  const shoot = b => {
    if (b.dead) return;
    const sr = sky.getBoundingClientRect(), er = b.el.getBoundingClientRect();
    const tx = er.left + er.width / 2 - sr.left, ty = er.top + er.height * .3 - sr.top, cx = sr.width / 2, cy = sr.height - 40;
    barrel.style.transform = `rotate(${Math.atan2(tx - cx, cy - ty) * 180 / Math.PI}deg)`;
    const shot = document.createElement('i'); shot.className = 'shot'; shot.style.left = cx + 'px'; shot.style.top = cy + 'px'; sky.append(shot);
    requestAnimationFrame(() => { shot.style.left = tx + 'px'; shot.style.top = ty + 'px'; });
    tone(300, .1, 0, 'square', .05);
    setTimeout(() => {
      shot.remove(); if (my !== tok || b.dead) return;
      if (b.c === target) {
        b.dead = true; b.el.classList.add('popped'); b.el.innerHTML = '<span>💥</span>'; setTimeout(() => b.el.remove(), 400);
        score++; hits++; scoreEl.textContent = score; ding();
        if (hits % 5 === 0) { celebrate({ icon: '🌟', label: `${score} quả bóng!` }); later(setTarget, 900); }
      } else { b.el.classList.remove('nope'); void b.el.offsetWidth; b.el.classList.add('nope'); boop(); say(`Đây là màu ${b.c[1]}`); }
    }, 230);
  };
  const loop = now => {
    if (my !== tok) return;
    const dt = Math.min(.05, (now - last) / 1000); last = now; spawnT -= dt;
    if (spawnT <= 0 && balls.filter(b => !b.dead).length < 7) { spawn(); spawnT = rnd(7, 12) / 10; }
    for (let k = balls.length - 1; k >= 0; k--) {
      const b = balls[k];
      if (b.dead) { balls.splice(k, 1); continue; }
      b.y -= b.v * dt;
      b.el.style.transform = `translate(${Math.sin(now / 600 + b.sway) * 8}px, ${b.y}px)`;
      if (b.y < -140) { b.el.remove(); balls.splice(k, 1); }
    }
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}

/* ---------- 4. Lật thẻ: tìm 2 thẻ con vật giống nhau ---------- */
const MEM = ['🐶', '🐱', '🐰', '🐻', '🐼', '🦊', '🐸', '🐵', '🐷', '🐮', '🦁', '🐯', '🐥', '🐙'];
function memoryGame(box, my) {
  let round = 0;
  const next = () => {
    if (my !== tok) return;
    const np = [3, 4, 6][Math.min(round, 2)], cards = shuffle(shuffle(MEM).slice(0, np).flatMap(e => [e, e]));
    box.innerHTML = `<div class="popbar"><span class="want">Tìm 2 thẻ giống nhau</span><span class="score">🃏 <b>0</b>/${np}</span></div>
      <div class="mem n${cards.length}">${cards.map((e, k) => `<button data-k="${k}"><span class="f">${e}</span><span class="b">🐾</span></button>`).join('')}</div>`;
    const sc = box.querySelector('.score b');
    let open = [], found = 0, lock = false;
    box.querySelector('.mem').onclick = e => {
      const b = e.target.closest('button');
      if (!b || lock || b.classList.contains('up')) return;
      b.classList.add('up'); tick(); open.push(b);
      if (open.length < 2) return;
      const [x, y] = open; open = [];
      if (cards[x.dataset.k] === cards[y.dataset.k]) {
        x.classList.add('ok'); y.classList.add('ok'); ding(); sc.textContent = ++found;
        if (found === np) { fanfare(); celebrate({ icon: '🃏', label: 'Tìm hết rồi!', big: true }); say('Giỏi quá! Con tìm được hết các cặp rồi!'); round++; later(next, 2600); }
      } else { lock = true; later(() => { x.classList.remove('up'); y.classList.remove('up'); lock = false; }, 900); }
    };
    say(round ? 'Thêm nhiều thẻ hơn nào!' : 'Con lật hai thẻ, tìm hai con vật giống nhau nhé!');
  };
  next();
}

/* ---------- 5. Mèo bắt chuột: chạm vào chuột vừa ló lên ---------- */
function moleGame(box, my) {
  box.innerHTML = `<div class="popbar"><span class="want">Chạm vào chú chuột 🐭</span><span class="score">🐭 <b>0</b></span></div>
    <div class="holes">${range(0, 6).map(k => `<button class="hole" data-k="${k}"><span class="mo"></span><i></i></button>`).join('')}</div>`;
  const H = [...box.querySelectorAll('.hole')], sc = box.querySelector('.score b');
  let score = 0, caught = 0, speed = 1600;
  const up = () => {
    if (my !== tok) return;
    const free = H.filter(h => !h.classList.contains('up'));
    if (free.length) {
      const h = pick(free), star = Math.random() < .15, id = String(Math.random());
      h.querySelector('.mo').textContent = star ? '⭐' : pick(['🐭', '🐭', '🐹']);
      h.dataset.s = star ? 2 : 1; h.dataset.id = id; h.classList.add('up');
      setTimeout(() => { if (h.dataset.id === id) h.classList.remove('up'); }, speed);
    }
    setTimeout(up, speed * rnd(45, 75) / 100);
  };
  box.querySelector('.holes').onclick = e => {
    const h = e.target.closest('.hole');
    if (!h) return;
    if (!h.classList.contains('up')) return boop();
    h.classList.remove('up'); h.dataset.id = '';
    score += +h.dataset.s; caught++; sc.textContent = score; ding();
    h.classList.add('hit'); setTimeout(() => h.classList.remove('hit'), 400);
    if (caught % 10 === 0) { meow(0, 1.2); celebrate({ icon: pose('dung'), label: `${score} điểm!` }); speed = Math.max(900, speed - 150); }
  };
  say('Mèo con đi bắt chuột! Chuột ló lên ở đâu, con chạm vào ngay nhé!');
  later(up, 1200);
}

/* ---------- 6. Hứng quả: kéo giỏ để hứng quả rơi ---------- */
const FALL_FR = ['🍎', '🍌', '🍇', '🍓', '🍊', '🍉', '🍐', '🍒'];
function catchGame(box, my) {
  box.innerHTML = `<div class="popbar"><span class="want">Kéo giỏ 🧺 hứng quả rơi</span><span class="score">🧺 <b>0</b></span></div>
    <div class="field"><div class="tree-top"></div><div class="basket">🧺</div></div>`;
  const F = box.querySelector('.field'), bk = box.querySelector('.basket'), sc = box.querySelector('.score b');
  let bx = F.clientWidth / 2, score = 0, last = performance.now(), spawnT = .5, fall = 110;
  const items = [];
  const moveTo = cx => { const r = F.getBoundingClientRect(); bx = Math.max(40, Math.min(r.width - 40, cx - r.left)); bk.style.left = bx + 'px'; };
  F.onpointerdown = e => { F.setPointerCapture(e.pointerId); moveTo(e.clientX); };
  F.onpointermove = e => moveTo(e.clientX);
  moveTo(F.getBoundingClientRect().left + bx);
  const loop = now => {
    if (my !== tok) return;
    const dt = Math.min(.05, (now - last) / 1000); last = now; spawnT -= dt;
    const W = F.clientWidth, Hh = F.clientHeight;
    if (spawnT <= 0) {
      const el = document.createElement('span'); el.className = 'fr'; el.textContent = pick(FALL_FR);
      const it = { el, x: rnd(30, Math.max(40, W - 30)), y: 40, v: fall * rnd(85, 120) / 100, r: rnd(-30, 30) };
      F.append(el); items.push(it); spawnT = rnd(10, 16) / 10;
    }
    for (let k = items.length - 1; k >= 0; k--) {
      const it = items[k];
      it.y += it.v * dt;
      it.el.style.transform = `translate(${it.x - 22}px, ${it.y}px) rotate(${it.r + it.y / 4}deg)`;
      if (it.y > Hh - 100 && it.y < Hh - 50 && Math.abs(it.x - bx) < 56) {
        it.el.remove(); items.splice(k, 1); score++; sc.textContent = score; ding();
        bk.classList.remove('got'); void bk.offsetWidth; bk.classList.add('got');
        if (score % 8 === 0) { celebrate({ icon: '🧺', label: `${score} quả!` }); fall = Math.min(220, fall + 20); }
      } else if (it.y > Hh) { it.el.remove(); items.splice(k, 1); }
    }
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
  say('Quả chín rơi rồi! Con kéo cái giỏ sang trái, sang phải để hứng quả nhé!');
}

/* ---------- 7. Tìm bóng: chọn cái bóng đúng của đồ vật ---------- */
const SHAPES = [['🐘', 'con voi'], ['🦒', 'hươu cao cổ'], ['🐢', 'con rùa'], ['🐟', 'con cá'], ['🦋', 'con bướm'], ['🐌', 'con ốc sên'], ['🐇', 'con thỏ'],
  ['🐓', 'con gà trống'], ['🦀', 'con cua'], ['🐙', 'bạch tuộc'], ['🦕', 'khủng long'], ['🐝', 'con ong'], ['🦉', 'con cú'], ['🐬', 'cá heo'],
  ['🚗', 'ô tô'], ['🚁', 'trực thăng'], ['🚲', 'xe đạp'], ['⛵', 'thuyền buồm'], ['🌳', 'cái cây'], ['🍄', 'cây nấm'], ['⭐', 'ngôi sao'],
  ['🍌', 'quả chuối'], ['🦔', 'con nhím'], ['🎸', 'đàn ghi ta'], ['🏠', 'ngôi nhà'], ['🚀', 'tên lửa']];
function shadowGame(box, my) {
  let n = 0, bag = shuffle(SHAPES);
  const next = () => {
    if (my !== tok) return;
    if (!bag.length) bag = shuffle(SHAPES);
    const it = bag.pop(), k = n < 4 ? 3 : 4, opts = shuffle([it, ...shuffle(SHAPES.filter(s => s !== it)).slice(0, k - 1)]);
    box.innerHTML = `<div class="popbar"><span class="want">Bóng của ${it[1]} đâu nhỉ?</span><span class="score">🌑 <b>${n}</b></span></div>
      <div class="shd"><div class="shd-main">${it[0]}</div><div class="shd-opts">${opts.map(o => `<button data-e="${o[0]}"><span>${o[0]}</span></button>`).join('')}</div></div>`;
    box.querySelector('.shd-opts').onclick = e => {
      const b = e.target.closest('button');
      if (!b || b.classList.contains('ok')) return;
      if (b.dataset.e === it[0]) {
        b.classList.add('ok'); ding(); n++;
        if (n % 5 === 0) { fanfare(); celebrate({ icon: '🌟', label: `Tìm được ${n} cái bóng!` }); }
        say(`Đúng rồi! Đây là bóng của ${it[1]}`); later(next, 1600);
      } else { b.classList.remove('nope'); void b.offsetWidth; b.classList.add('nope'); boop(); }
    };
    say(n ? `Bóng của ${it[1]} đâu nhỉ?` : `Con tìm cái bóng giống hình nhé! Bóng của ${it[1]} đâu nhỉ?`);
  };
  next();
}


home();
