'use strict';
/* ===================== TẬP TÔ NÉT + CHỮ CÁI TIẾNG VIỆT =====================
   Bé rê ngón tay theo nét: mèo con chạy theo ngón tay tới ăn con cá ở cuối nét.
   Mỗi chữ/số là một danh sách nét (đường SVG) trong khung rộng 200, cao 310; đường kẻ chân chữ ở y = 240. */
if (!S.abc) S.abc = {};   // chữ cái đã tô xong
if (!S.tr) S.tr = {};     // số đã tô xong

const GLYPH = (() => {
  // dấu của ă â ê ô ơ ư: bản hoa (cao) và bản thường (thấp)
  const breve = y => `M72 ${y}Q100 ${y + 36} 128 ${y}`, hat = y => `M70 ${y + 26}L100 ${y}L130 ${y + 26}`;
  const G = {
    0: ['M100 60C28 60 28 240 100 240C172 240 172 60 100 60Z'],
    1: ['M65 100L105 60V240'],
    2: ['M55 105C55 45 145 45 145 105C145 150 80 195 52 240H150'],
    3: ['M58 85C75 45 142 50 142 102C142 135 115 146 90 146C125 146 150 160 150 193C150 250 70 255 50 208'],
    4: ['M110 60L45 185H158', 'M122 125V240'],
    5: ['M65 60V140C95 115 150 130 150 182C150 250 75 255 50 215', 'M65 60H142'],
    6: ['M130 62C75 85 52 140 52 185C52 258 148 258 148 187C148 125 65 125 54 175'],
    7: ['M50 60H150L85 240'],
    8: ['M140 95C125 45 60 50 60 98C60 150 148 145 148 195C148 255 52 255 52 195C52 145 140 150 140 95'],
    9: ['M146 110C140 45 52 45 52 115C52 180 138 175 146 110C150 170 130 220 90 240'],
    A: ['M100 60L45 240', 'M100 60L155 240', 'M66 175H134'],
    B: ['M55 60V240', 'M55 60H95C150 60 150 145 95 145H55', 'M55 145H100C165 145 165 240 100 240H55'],
    C: ['M152 95C135 50 45 45 45 150C45 255 135 250 152 205'],
    D: ['M50 60V240', 'M50 60H85C180 60 180 240 85 240H50'],
    E: ['M55 60V240', 'M55 60H145', 'M55 150H130', 'M55 240H145'],
    G: ['M152 95C135 50 45 45 45 150C45 255 152 250 152 190V160H108'],
    H: ['M50 60V240', 'M150 60V240', 'M50 150H150'],
    I: ['M100 60V240'],
    K: ['M55 60V240', 'M145 60L55 160', 'M88 124L150 240'],
    L: ['M60 60V240H145'],
    M: ['M40 60V240', 'M40 60L100 180L160 60', 'M160 60V240'],
    N: ['M50 60V240', 'M50 60L150 240', 'M150 60V240'],
    O: ['M100 60C20 60 20 240 100 240C180 240 180 60 100 60Z'],
    P: ['M55 60V240', 'M55 60H95C160 60 160 155 95 155H55'],
    Q: ['M100 60C20 60 20 240 100 240C180 240 180 60 100 60Z', 'M115 195L160 250'],
    R: ['M55 60V240', 'M55 60H95C158 60 158 150 95 150H55', 'M95 150L150 240'],
    S: ['M145 90C130 45 55 50 55 100C55 150 148 145 148 195C148 255 60 250 50 205'],
    T: ['M40 60H160', 'M100 60V240'],
    U: ['M50 60V175C50 262 150 262 150 175V60'],
    V: ['M45 60L100 240L155 60'],
    X: ['M50 60L150 240', 'M150 60L50 240'],
    Y: ['M45 60L100 150', 'M155 60L100 150V240'],
    a: ['M145 165C130 120 52 120 52 185C52 250 130 250 145 205', 'M145 130V240'],
    b: ['M55 60V240', 'M55 165C70 120 150 120 150 185C150 250 70 250 55 205'],
    c: ['M145 155C125 118 52 122 52 185C52 248 125 252 145 215'],
    d: ['M145 165C130 120 50 120 50 185C50 250 130 250 145 205', 'M145 60V240'],
    e: ['M55 185H145C145 112 55 112 55 185C55 255 125 252 143 218'],
    g: ['M145 165C130 120 50 120 50 185C50 250 130 250 145 205', 'M145 130V250C145 302 75 300 58 270'],
    h: ['M55 60V240', 'M55 170C75 120 145 120 145 175V240'],
    i: ['M100 130V240', 'M100 88V90'],
    k: ['M60 60V240', 'M135 130L60 195', 'M88 171L142 240'],
    l: ['M100 60V240'],
    m: ['M30 130V240', 'M30 165C45 120 100 120 100 170V240', 'M100 165C115 120 170 120 170 170V240'],
    n: ['M55 130V240', 'M55 170C75 120 145 120 145 175V240'],
    o: ['M100 130C34 130 34 240 100 240C166 240 166 130 100 130Z'],
    p: ['M55 130V295', 'M55 165C70 120 150 120 150 185C150 250 70 250 55 205'],
    q: ['M145 165C130 120 50 120 50 185C50 250 130 250 145 205', 'M145 130V295'],
    r: ['M70 130V240', 'M70 170C80 135 110 125 138 138'],
    s: ['M138 155C125 122 62 124 62 158C62 188 142 180 142 212C142 250 70 248 58 216'],
    t: ['M95 75V205C95 240 120 245 140 232', 'M60 130H135'],
    u: ['M55 130V195C55 255 130 250 145 200', 'M145 130V240'],
    v: ['M50 130L100 240L150 130'],
    x: ['M52 130L148 240', 'M148 130L52 240'],
    y: ['M50 130L100 235', 'M150 130L85 290']
  };
  const plus = (b, m) => [...G[b], m];
  return Object.assign(G, {
    'Ă': plus('A', breve(18)), 'Â': plus('A', hat(14)), 'Đ': plus('D', 'M22 150H88'), 'Ê': plus('E', hat(14)), 'Ô': plus('O', hat(14)),
    'Ơ': plus('O', 'M146 92Q184 86 170 48'), 'Ư': plus('U', 'M150 100Q188 92 174 54'),
    'ă': plus('a', breve(82)), 'â': plus('a', hat(80)), 'đ': plus('d', 'M106 92H176'), 'ê': plus('e', hat(80)), 'ô': plus('o', hat(80)),
    'ơ': plus('o', 'M142 158Q180 152 166 116'), 'ư': plus('u', 'M145 160Q182 154 168 118')
  });
})();

const TR_FISH = `<g class="tr-fish"><path d="M10 0L24-10V10Z" fill="#3D9BF0"/><ellipse rx="16" ry="10" fill="#5AB0F0" stroke="#2E86E0" stroke-width="2"/><circle cx="-8" cy="-2" r="2.2" fill="#2B2238"/></g>`;
const TR_COL = ['#F0573E', '#2B9BE8', '#2FB36A', '#E79A12', '#8E6FD8', '#E8508F'];

// Vẽ khung tô vào box. text: '3', '12', 'Ă'… ; xong hết các nét thì gọi onDone
function traceBox(box, text, onDone) {
  const NS = 'http://www.w3.org/2000/svg', chars = [...text], STEP = 172, W = 200 + (chars.length - 1) * STEP;
  const col = TR_COL[(text.charCodeAt(0) + text.length) % TR_COL.length];
  const list = chars.flatMap((ch, i) => GLYPH[ch].map(d => ({ d, dx: i * STEP })));
  const each = f => list.map((s, i) => `<g transform="translate(${s.dx},0)">${f(s, i)}</g>`).join('');
  box.innerHTML = `<div class="trace"><svg viewBox="0 0 ${W} 310" role="img" aria-label="Tô ${text}">
      <path d="M8 60H${W - 8}M8 240H${W - 8}" class="tr-line"/><path d="M8 150H${W - 8}" class="tr-line dash"/>
      ${each(s => `<path d="${s.d}" class="tr-bg"/>`)}${each((s, i) => `<path d="${s.d}" class="tr-ink" data-i="${i}" stroke="${col}"/>`)}<g opacity=".5">${each((s, i) => `<path d="${s.d}" class="tr-show" data-s="${i}" stroke="${col}"/>`)}</g>${each(s => `<path d="${s.d}" class="tr-mid"/>`)}
      <g class="tr-end">${TR_FISH}</g><g class="tr-cat">${nestCat()}</g></svg></div>
    <button class="pill tr-demo">👀 Xem mèo tô mẫu</button>`;
  const svg = box.querySelector('svg'), cat = svg.querySelector('.tr-cat'), end = svg.querySelector('.tr-end');
  const strokes = list.map((s, i) => {
    const el = svg.querySelector(`.tr-ink[data-i="${i}"]`), len = el.getTotalLength(), n = Math.max(1, Math.ceil(len / 4));
    const pts = Array.from({ length: n + 1 }, (_, k) => { const p = el.getPointAtLength(len * k / n); return [p.x + s.dx, p.y]; });
    el.style.strokeDasharray = `${len} ${len + 60}`; el.style.strokeDashoffset = len; el.style.visibility = 'hidden';
    const show = svg.querySelector(`.tr-show[data-s="${i}"]`); // nét mực của phần tô mẫu
    show.style.strokeDasharray = `${len} ${len + 60}`; show.style.visibility = 'hidden';
    return { el, show, len, n, pts };
  });
  const put = (g, p) => g.setAttribute('transform', `translate(${p[0]},${p[1]})`);
  const WIN = 10, TOL = 36; // chỉ nhìn trước 40 đơn vị → bé phải đi theo nét, không tắt ngang được
  let si = 0, k = 0, prev = null, demoId = 0, over = false;
  const paint = () => {
    const s = strokes[si];
    s.el.style.visibility = k > 0 ? 'visible' : 'hidden'; s.el.style.strokeDashoffset = s.len * (1 - k / s.n);
    put(cat, s.pts[k]);
  };
  const fish = s => { put(end, s.pts[s.n]); end.style.display = s.len < 10 ? 'none' : ''; };
  const begin = () => { k = 0; paint(); fish(strokes[si]); };
  const strokeDone = () => {
    k = strokes[si].n; paint(); tone(660 + si * 90, .15, 0, 'triangle');
    if (++si < strokes.length) { prev = null; begin(); }
    else { over = true; end.style.display = 'none'; svg.classList.add('ok'); box.querySelector('.tr-demo').style.visibility = 'hidden'; onDone(); }
  };
  const feel = p => { // ngón tay đang ở p: tìm điểm gần nhất ở phía trước trong nét hiện tại
    const s = strokes[si]; let best = -1, bd = TOL;
    for (let j = k; j <= Math.min(s.n, k + WIN); j++) { const d = Math.hypot(s.pts[j][0] - p[0], s.pts[j][1] - p[1]); if (d <= bd) { bd = d; best = j; } }
    if (best < 0) return;
    if (best > k) { k = best; paint(); }
    if (k >= s.n - 3) strokeDone();
  };
  const at = e => { const r = svg.getBoundingClientRect(), z = Math.min(r.width / W, r.height / 310); return [(e.clientX - r.left - (r.width - W * z) / 2) / z, (e.clientY - r.top - (r.height - 310 * z) / 2) / z]; }; // tự tính: Safari tính getScreenCTM sai khi khung bị thu nhỏ
  // dừng tô mẫu: xoá nét mẫu, mèo về lại chỗ bé đang tô
  const stopDemo = () => { demoId++; strokes.forEach(s => { s.show.style.visibility = 'hidden'; }); if (!over) { paint(); fish(strokes[si]); } };
  // iPhone/iPad: chặn hẳn việc kéo trang khi bé đang tô (nếu không, Safari huỷ nét đang viết)
  ['touchstart', 'touchmove'].forEach(t => svg.parentNode.addEventListener(t, e => { if (e.cancelable) e.preventDefault(); }, { passive: false }));
  svg.onpointerdown = e => { if (over) return; e.preventDefault(); stopDemo(); try { svg.setPointerCapture(e.pointerId); } catch (x) { } prev = at(e); feel(prev); };
  svg.onpointermove = e => {
    if (over || !prev) return;
    const p = at(e), n = Math.max(1, Math.ceil(Math.hypot(p[0] - prev[0], p[1] - prev[1]) / 8)), a = prev; prev = p; // rê nhanh vẫn tính đủ đường đi
    for (let i = 1; i <= n && !over && prev; i++) feel([a[0] + (p[0] - a[0]) * i / n, a[1] + (p[1] - a[1]) * i / n]);
  };
  svg.onpointerup = svg.onpointercancel = () => { prev = null; };
  // tô mẫu: mèo chạy theo các nét còn lại, đi tới đâu nét mực hiện ra tới đó
  const demo = () => {
    stopDemo();
    const id = ++demoId, my = tok; let a = si, j = 0;
    const run = () => {
      if (id !== demoId || my !== tok) return;
      const s = strokes[a];
      if (!j) fish(s);
      s.show.style.visibility = 'visible'; s.show.style.strokeDashoffset = s.len * (1 - j / s.n); put(cat, s.pts[j]);
      if (j < strokes[a].n) { j = Math.min(strokes[a].n, j + 1); return setTimeout(run, 24); }
      if (++a < strokes.length) { j = 0; return setTimeout(run, 350); }
      setTimeout(() => { if (id === demoId && my === tok) stopDemo(); }, 1100);
    };
    run();
  };
  box.querySelector('.tr-demo').onclick = () => { if (!over) demo(); };
  begin(); stopDemo(); later(() => { if (!prev && !si && !k) demo(); }, 900);
}
const nestCat = () => pose('chao').replace('<svg', '<svg x="-25" y="-34" width="50" height="54"');

// một câu "tô nét" dùng được trong play()
const traceQ = (text, label, speak) => ({ name: 'Tập tô', run(area, done) {
  const p = prompt(area, label, speak);
  p.opts.remove(); p.stage.classList.add('trstage');
  traceBox(p.stage, text, () => finish(done, 'vi', 300));
} });
const traceNumQ = n => traceQ(String(n), `Con tô số <b>${n}</b> nào! Đưa mèo đi ăn cá nhé`, `Con tô số ${VI_NUM[n]} nào! Đưa mèo đi ăn cá nhé!`);

function traceNum(n) {
  const to = k => ({ label: `Tô số ${k}`, fn: () => traceNum(k) });
  play({
    nav: { prev: n > 1 && to(n - 1), next: n < 20 && to(n + 1) },
    name: `Tập tô số ${n}`, seq: [traceNumQ(n)], endText: `Con đã tô được số ${n}!`, endSay: `Giỏi lắm! Con đã tô được số ${VI_NUM[n]}!`,
    onEnd() { S.tr[n] = 1; save(); }, after: { label: `🎯 Luyện tập số ${n} ▶`, fn: () => drill(n) }
  }, 'learn', () => learnNum(n));
}
// thêm vào mục Luyện tập (và các lượt ôn trộn)
PRACTICE.push({ id: 'trace', ic: '✍🏻', name: 'Tập tô số', run(area, done, c) { traceNumQ(N(c)).run(area, done); } });
P.trace = PRACTICE[PRACTICE.length - 1];

/* ===================== CHỮ CÁI ===================== */
// [chữ hoa, chữ thường, cách đọc, hình, từ đọc lên, tiếng đứng đầu bằng chữ đó]
const ABC = [
  ['A', 'a', 'a', '👕', 'cái áo', 'áo'], ['Ă', 'ă', 'á', '🍚', 'ăn cơm', 'ăn'], ['Â', 'â', 'ớ', '🎵', 'âm nhạc', 'âm'],
  ['B', 'b', 'bờ', '🐮', 'con bò', 'bò'], ['C', 'c', 'cờ', '🐟', 'con cá', 'cá'], ['D', 'd', 'dờ', '🍉', 'dưa hấu', 'dưa'],
  ['Đ', 'đ', 'đờ', '⏰', 'đồng hồ', 'đồng'], ['E', 'e', 'e', '👶🏻', 'em bé', 'em'], ['Ê', 'ê', 'ê', '🐸', 'con ếch', 'ếch'],
  ['G', 'g', 'gờ', '🐔', 'con gà', 'gà'], ['H', 'h', 'hờ', '🌸', 'bông hoa', 'hoa'], ['I', 'i', 'i', '🤫', 'im lặng', 'im'],
  ['K', 'k', 'ca', '🍦', 'cây kem', 'kem'], ['L', 'l', 'lờ', '🍃', 'chiếc lá', 'lá'], ['M', 'm', 'mờ', '🐱', 'con mèo', 'mèo'],
  ['N', 'n', 'nờ', '🎀', 'cái nơ', 'nơ'], ['O', 'o', 'o', '🐝', 'con ong', 'ong'], ['Ô', 'ô', 'ô', '🚗', 'ô tô', 'ô'],
  ['Ơ', 'ơ', 'ơ', '🌶️', 'quả ớt', 'ớt'], ['P', 'p', 'pờ', '🔋', 'cục pin', 'pin'], ['Q', 'q', 'cu', '🎁', 'hộp quà', 'quà'],
  ['R', 'r', 'rờ', '🐢', 'con rùa', 'rùa'], ['S', 's', 'sờ', '⭐', 'ngôi sao', 'sao'], ['T', 't', 'tờ', '🍎', 'quả táo', 'táo'],
  ['U', 'u', 'u', '👢', 'đôi ủng', 'ủng'], ['Ư', 'ư', 'ư', '🦅', 'chim ưng', 'ưng'], ['V', 'v', 'vờ', '🐘', 'con voi', 'voi'],
  ['X', 'x', 'xờ', '🚲', 'xe đạp', 'xe'], ['Y', 'y', 'i dài', '❤️', 'yêu thương', 'yêu']
];
const ABC_GROUPS = [[0, 5], [6, 11], [12, 17], [18, 23], [24, 28]];
// các chữ đọc gần giống nhau: không đặt cạnh nhau trong câu nghe
const ABC_NEAR = ['aă', 'âơ', 'ckq', 'dr', 'sx', 'iy'];
const abcH = (c, i) => `<span class="num c${i % 6}">${c}</span>`;
// chữ nhiễu: không đọc gần giống, và không nằm trong tiếng đang hỏi
function abcOthers(L, pool, k) {
  const bare = L[5].normalize('NFD').replace(/[\u0300\u0301\u0303\u0309\u0323]/g, '').normalize('NFC');
  const ok = o => o !== L && !bare.includes(o[1]) && !ABC_NEAR.some(g => g.includes(L[1]) && g.includes(o[1]));
  const near = pool.filter(ok);
  return sample(near.length >= k ? near : ABC.filter(ok), k);
}
const abcOpts = (L, c, f) => shuffle([L, ...abcOthers(L, c.pool, 2)]).map(o => ({ h: f(o), ok: o === L }));
const abcPick = c => c.one || pick(c.pool);
const ABC_GAMES = [
  { ic: '👂🏻', name: 'Nghe và chọn chữ', run(area, done, c) {
    const L = abcPick(c);
    ask(area, { text: 'Nghe xem, chữ nào đây?', speak: `Chữ ${L[2]} đâu nhỉ? Chữ ${L[2]}, ${L[4]}`, opts: abcOpts(L, c, o => abcH(o[1], ABC.indexOf(o))), done });
  } },
  { ic: '🥇', name: 'Chữ đứng đầu', run(area, done, c) {
    const L = abcPick(c);
    ask(area, { text: `Tiếng <b>“${L[5]}”</b> bắt đầu bằng chữ nào?`, speak: `${L[4]}. Tiếng ${L[5]} bắt đầu bằng chữ nào?`, stage: `<span class="mid">${L[3]}</span>`,
      opts: abcOpts(L, c, o => abcH(o[1], ABC.indexOf(o))), done });
  } },
  { ic: '🖼️', name: 'Hình nào có chữ này', run(area, done, c) {
    const L = abcPick(c);
    ask(area, { text: `Hình nào bắt đầu bằng chữ <b>${L[1]}</b>?`, speak: `Hình nào bắt đầu bằng chữ ${L[2]}?`, stage: `<span class="huge c${ABC.indexOf(L) % 6}">${L[1]}</span>`,
      opts: abcOpts(L, c, o => `${o[3]}<small>${o[4]}</small>`), done });
  } },
  { ic: '👯', name: 'Chữ hoa – chữ thường', run(area, done, c) {
    const L = abcPick(c);
    ask(area, { text: 'Chữ thường nào là bạn của chữ hoa này?', speak: `Đây là chữ ${L[2]} hoa. Con tìm chữ ${L[2]} thường nhé!`, stage: `<span class="huge c${ABC.indexOf(L) % 6}">${L[0]}</span>`,
      opts: abcOpts(L, c, o => abcH(o[1], 0)), done });
  } }
];

function abcMenu() {
  const area = frame('Học chữ', 'abc', home), n = ABC.filter(L => S.abc[L[1]]).length;
  area.innerHTML = hubTabs('abc', 'abc') + `<p class="hint" style="text-align:center;margin:0 0 4px">Chạm một chữ để nghe và tập tô · ✅ là chữ con đã tô xong (${n}/${ABC.length})</p>` +
    ABC_GROUPS.map(([a, b], g) => `<section class="grp"><div class="grp-h"><h2>${ABC[a][0]} – ${ABC[b][0]}</h2><button class="pill pri" data-g="${g}">🎯 Ôn ${ABC[a][0]} – ${ABC[b][0]}</button></div>
      <div class="grid20 gridabc">${range(a, b - a + 1).map(i => `<button data-n="${i}" class="${S.abc[ABC[i][1]] ? 'dn' : ''}">${abcH(ABC[i][0] + `<i>${ABC[i][1]}</i>`, i)}</button>`).join('')}</div></section>`).join('');
  area.onclick = e => {
    const g = e.target.closest('[data-g]'), b = e.target.closest('[data-n]');
    if (g) { const [x, y] = ABC_GROUPS[+g.dataset.g]; return play({ name: `Ôn chữ ${ABC[x][0]} – ${ABC[y][0]}`, mix: ABC_GAMES }, 'abc', abcMenu, { pool: ABC.slice(x, y + 1) }); }
    if (b) abcLearn(+b.dataset.n);
  };
  bindHub(area);
}
function abcPractice() {
  const area = frame('Học chữ', 'abc', home), all = ABC_GROUPS.length, r = S.ar ?? 0, [x, y] = ABC_GROUPS[r] || [0, ABC.length - 1], nm = `${ABC[x][0]} – ${ABC[y][0]}`;
  area.innerHTML = hubTabs('abc', 'ltc') + `<div class="rangebox"><b>Con ôn nhóm chữ nào?</b>
      <div class="chips">${[...ABC_GROUPS.map(([a, b]) => `${ABC[a][0]} – ${ABC[b][0]}`), 'Tất cả'].map((t, i) => `<button data-r="${i}" class="${i === Math.min(r, all) ? 'on' : ''}">${t}</button>`).join('')}</div></div>` + tilesHTML(ABC_GAMES);
  area.onclick = e => {
    const c = e.target.closest('[data-r]'), b = e.target.closest('.tile');
    if (c) { S.ar = +c.dataset.r; save(); tick(); return abcPractice(); }
    if (!b) return;
    const i = +b.dataset.i;
    play(i < 0 ? { name: `Ôn chữ ${nm}`, mix: ABC_GAMES } : ABC_GAMES[i], 'abc', abcPractice, { pool: ABC.slice(x, y + 1) });
  };
  bindHub(area);
}
function abcLearn(i) {
  const L = ABC[i], area = frame(`Chữ ${L[0]}`, 'abc', abcMenu), last = ABC.length - 1;
  area.innerHTML = `<div class="card"><div class="huge c${i % 6} abcbig">${L[0]} ${L[1]}</div>
      <div class="row"><button class="spk" id="vi" aria-label="Nghe đọc chữ">🔊</button></div></div>
    <button class="card abcpic" id="pic"><span class="mid">${L[3]}</span><span class="word">${L[4].split(' ').map(w => w === L[5] ? `<b class="c${i % 6}">${w[0]}</b>${w.slice(1)}` : w).join(' ')}</span></button>
    <button class="cta" id="tr" style="background:var(--abc)">✍🏻 Tập tô chữ ${L[0]} ${L[1]}<small>Tô chữ hoa rồi chữ thường${S.abc[L[1]] ? ' · ✅ đã tô xong' : ''}</small></button>
    <button class="cta still" id="qz">🎯 Chơi ôn chữ ${L[0]}<small>4 câu hỏi vui</small></button>
    <div class="row"><button class="pill" id="pv" ${i === 0 ? 'disabled' : ''}>◀ ${i ? 'Chữ ' + ABC[i - 1][0] : 'Chữ trước'}</button>
      <button class="pill" id="nx" ${i === last ? 'disabled' : ''}>${i < last ? 'Chữ ' + ABC[i + 1][0] : 'Chữ sau'} ▶</button></div>`;
  const intro = () => say(`Chữ ${L[2]}. ${L[4]}`);
  $('#vi').onclick = intro; $('#pic').onclick = () => say(L[4]);
  $('#tr').onclick = () => abcTrace(i); $('#qz').onclick = () => abcQuiz(i);
  $('#pv').onclick = () => abcLearn(i - 1); $('#nx').onclick = () => abcLearn(i + 1);
  later(intro, 300);
}
function abcTrace(i) {
  const L = ABC[i], q = (c, t) => traceQ(c, `Con tô chữ <b>${c}</b> ${t} nào!`, `Con tô chữ ${L[2]} ${t} nào! Đưa mèo đi ăn cá nhé!`);
  const to = k => ({ label: `Tô chữ ${ABC[k][0]}`, fn: () => abcTrace(k) });
  play({
    nav: { prev: i > 0 && to(i - 1), next: i < ABC.length - 1 && to(i + 1) },
    name: `Tập tô chữ ${L[0]}`, seq: [q(L[0], 'hoa'), q(L[1], 'thường')], endText: `Con đã tô được chữ ${L[0]}!`, endSay: `Giỏi lắm! Con đã tô được chữ ${L[2]}!`,
    onEnd() { S.abc[L[1]] = 1; save(); }, after: { label: `🎯 Ôn chữ ${L[0]} ▶`, fn: () => abcQuiz(i) }
  }, 'abc', () => abcLearn(i));
}
function abcQuiz(i) {
  const g = ABC_GROUPS.find(([a, b]) => i >= a && i <= b);
  play({
    name: `Ôn chữ ${ABC[i][0]}`, seq: ABC_GAMES, endText: `Con nhớ chữ ${ABC[i][0]} rồi!`, endSay: `Giỏi lắm! Con nhớ chữ ${ABC[i][2]} rồi!`,
    after: i < ABC.length - 1 ? { label: `Học chữ ${ABC[i + 1][0]} ▶`, fn: () => abcLearn(i + 1) } : null
  }, 'abc', () => abcLearn(i), { pool: ABC.slice(g[0], g[1] + 1), one: ABC[i] });
}
