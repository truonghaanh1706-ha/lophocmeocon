'use strict';
/* ===================== BAN NHẠC MÈO =====================
   Sáu bạn mèo, mỗi bạn một nhạc cụ, tiếng tạo ngay trên máy (WebAudio, không cần mạng).
   1. Gõ tự do: gõ nhạc cụ và phím đàn màu, bật nhịp đệm, nghe lại bài vừa gõ.
   2. Gõ theo mèo: mèo gõ một chuỗi, bé gõ lại. Sai thì nghe lại, sai 2 lần thì mèo chỉ chỗ.
   3. Tai thính: to – nhỏ, nhanh – chậm, cao – thấp, tiếng của nhạc cụ nào. */
const BAND = (() => {
  const ctx = () => { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); return ac; };
  let nb;
  // tiếng ồn ngắn (trống lắc, da trống): lọc quanh tần số f
  const noise = (d, f, type, vol, at) => {
    const c = ctx();
    if (!nb) { nb = c.createBuffer(1, c.sampleRate, c.sampleRate); const y = nb.getChannelData(0); for (let i = 0; i < y.length; i++) y[i] = Math.random() * 2 - 1; }
    const s = c.createBufferSource(), q = c.createBiquadFilter(), g = c.createGain(), t = c.currentTime + at;
    s.buffer = nb; q.type = type; q.frequency.value = f; s.connect(q); q.connect(g); g.connect(c.destination);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + d); s.start(t, Math.random() * .4); s.stop(t + d);
  };
  const horn = (f, d, vol, at) => {
    const c = ctx(), o = c.createOscillator(), q = c.createBiquadFilter(), g = c.createGain(), t = c.currentTime + at;
    o.type = 'sawtooth'; o.frequency.value = f; q.type = 'lowpass'; q.frequency.setValueAtTime(500, t); q.frequency.linearRampToValueAtTime(2200, t + .08);
    o.connect(q); q.connect(g); g.connect(c.destination);
    g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(vol, t + .04); g.gain.setValueAtTime(vol, t + d * .6); g.gain.exponentialRampToValueAtTime(.001, t + d);
    o.start(t); o.stop(t + d);
  };
  const drum = (vol, at) => {
    const c = ctx(), o = c.createOscillator(), g = c.createGain(), t = c.currentTime + at;
    o.frequency.setValueAtTime(190, t); o.frequency.exponentialRampToValueAtTime(70, t + .16); o.connect(g); g.connect(c.destination);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + .34); o.start(t); o.stop(t + .36);
    noise(.05, 1400, 'lowpass', vol * .5, at);
  };
  const PLAY = {
    trong: (v, at) => drum(.7 * v, at),
    chuong: (v, at) => [[1319, .2], [2637, .07], [3951, .04]].forEach(([f, a]) => tone(f, .9, at, 'sine', a * v)),
    ken: (v, at) => horn(392, .42, .16 * v, at),
    lac: (v, at) => { noise(.07, 6000, 'highpass', .3 * v, at); noise(.09, 6000, 'highpass', .36 * v, at + .1); },
    dan: (v, at) => [523, 659, 784].forEach((f, i) => tone(f, .6, at + i * .035, 'triangle', .13 * v)),
    meo: (v, at) => meow(at, 1.1)
  };
  return { play(k, v = 1, at = 0) { if (S.sound) try { PLAY[k](v, at); } catch (e) { } }, note: (f, v = 1, at = 0) => tone(f, .7, at, 'triangle', .22 * v) };
})();
// hình nhạc cụ (khung 100×80)
const NHAC = {
  trong: `<path d="M14 26V56Q14 72 50 72Q86 72 86 56V26Z" fill="#F0573E"/><path d="M14 40l18 28 18-26 18 26 18-28" stroke="#FFD95A" stroke-width="4" fill="none" stroke-linejoin="round"/><ellipse cx="50" cy="26" rx="36" ry="13" fill="#FFF7E6" stroke="#C23A25" stroke-width="4"/><path d="M28 2L48 22M76 2L56 22" stroke="#A9773F" stroke-width="5" stroke-linecap="round"/>`,
  chuong: `<path d="M50 8Q74 10 74 40Q74 54 84 62H16Q26 54 26 40Q26 10 50 8Z" fill="#FFD23F" stroke="#D99A00" stroke-width="4" stroke-linejoin="round"/><circle cx="50" cy="69" r="8" fill="#D99A00"/><path d="M38 22q-5 8-4 20" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".7"/>`,
  ken: `<path d="M8 34H58L90 12V70L58 48H8Z" fill="#FFC23A" stroke="#C98A10" stroke-width="4" stroke-linejoin="round"/><path d="M28 48v14h26V48" stroke="#C98A10" stroke-width="6" fill="none" stroke-linejoin="round"/><path d="M30 34V24M41 34V24M52 34V24" stroke="#C98A10" stroke-width="6" stroke-linecap="round"/>`,
  lac: `<g stroke-linecap="round"><path d="M38 40L22 74" stroke="#A9773F" stroke-width="8"/><path d="M62 40L78 74" stroke="#A9773F" stroke-width="8"/></g><ellipse cx="33" cy="25" rx="17" ry="21" fill="#3CC47C" stroke="#23905A" stroke-width="4" transform="rotate(18 33 25)"/><ellipse cx="67" cy="25" rx="17" ry="21" fill="#FF7EB6" stroke="#D14A86" stroke-width="4" transform="rotate(-18 67 25)"/><path d="M20 24l24 8M80 24l-24 8" stroke="#fff" stroke-width="4"/>`,
  dan: `<path d="M8 14L92 24V58L8 70Z" fill="#8C5A33"/>${['#F0573E', '#FFA02E', '#FFD23F', '#3CC47C', '#3D9BF0', '#8E6FD8'].map((c, i) => `<rect x="${13 + i * 13}" y="${10 + i * 2.6}" width="10" height="${62 - i * 5.4}" rx="4" fill="${c}"/>`).join('')}`,
  meo: `<rect x="42" y="38" width="16" height="36" rx="7" fill="#5B5470"/><circle cx="50" cy="24" r="20" fill="#C9C4DA" stroke="#5B5470" stroke-width="4"/><path d="M34 18h32M32 27h36M44 6v36M56 6v36" stroke="#5B5470" stroke-width="2.5" opacity=".6"/><rect x="34" y="38" width="32" height="8" rx="4" fill="#F27FB0"/>`
};
const nhacSvg = k => `<svg viewBox="0 0 100 80">${NHAC[k]}</svg>`;
// [mã, tên, bạn mèo, màu ô]
const BANDS = [['trong', 'Cái trống', 'cam', '#FFD9CF'], ['chuong', 'Cái chuông', 'trang', '#FFF0B8'], ['ken', 'Cây kèn', 'muop', '#FFE3B0'],
  ['lac', 'Quả lắc', 'tam', '#D3F5E0'], ['dan', 'Đàn gỗ', 'bacha', '#D8ECFF'], ['meo', 'Mèo hát', 'congchua', '#F0DEFF']];
const padH = ([k, n, m, c], i) => `<button class="pad" data-p="${k}" aria-label="${n}" style="--c:${c}"><span class="pcat">${mascot(m)}</span><span class="pins">${nhacSvg(k)}</span></button>`;
const hit = el => { if (!el) return; el.classList.remove('hit'); void el.offsetWidth; el.classList.add('hit'); };
// gõ là kêu ngay khi ngón tay chạm xuống (không đợi nhấc lên), nhiều ngón cùng lúc được; bàn phím dùng Enter / phím cách
function onHit(box, sel, fn) {
  box.addEventListener('pointerdown', e => { const b = e.target.closest(sel); if (b) { e.preventDefault(); fn(b); } });
  box.addEventListener('click', e => { const b = e.target.closest(sel); if (b && e.detail === 0) fn(b); });
}

const bandTile = () => `<button class="m-band" id="m15"><span class="big toy bandic"><i>${nhacSvg('trong')}</i><i>${mascot('bacha')}</i><i>${nhacSvg('ken')}</i></span><span class="gt">Ban nhạc mèo<small>Gõ trống, đánh đàn, luyện tai nghe</small></span></button>`;
const noSound = () => S.sound ? '' : `<div class="warn">🔇 Âm thanh đang tắt. Bố mẹ bật lại trong ⚙️ để bé nghe được nhạc nhé.</div>`;
function bandHome() {
  const area = frame('Ban nhạc mèo', 'band', home);
  area.innerHTML = `${noSound()}<div class="bandrow">${BANDS.map(b => `<span>${mascot(b[2])}<i>${nhacSvg(b[0])}</i></span>`).join('')}</div>
    <div class="bigpick"><button data-k="free" class="pri"><span>🥁</span>Gõ tự do</button><button data-k="echo"><span>🐾</span>Gõ theo mèo</button><button data-k="ear"><span>👂🏻</span>Tai thính</button></div>`;
  area.onclick = e => {
    const b = e.target.closest('[data-k]'); if (!b) return;
    tick(); const k = b.dataset.k;
    if (k === 'free') return bandFree();
    if (k === 'echo') { const n = echoLen(); return play({ name: 'Gõ theo mèo', seq: [n, n, n + 1, n + 1].map(len => echoGame(len)), endText: 'Con là nhạc sĩ nhí!', endSay: 'Hoan hô! Con là nhạc sĩ nhí!' }, 'band', bandHome); }
    play({ name: 'Tai thính', mix: earGames(), total: 5, endText: 'Tai con thính quá!', endSay: 'Tai con thính quá!' }, 'band', bandHome);
  };
  later(() => say('Ban nhạc mèo đây! Con muốn chơi gì nào?'), 300);
}

/* ---------- 1. Gõ tự do ---------- */
const KEYS = [[262, 'Đô', '#F0573E'], [294, 'Rê', '#FF8A2E'], [330, 'Mi', '#F2B705'], [349, 'Fa', '#3CB46E'], [392, 'Sol', '#22A6B8'], [440, 'La', '#3D86E8'], [494, 'Si', '#8E6FD8'], [523, 'Đố', '#E0559A']];
function bandFree() {
  const area = frame('Gõ tự do', 'band', bandHome);
  area.innerHTML = `<div>${noSound()}<div class="pads">${BANDS.map(padH).join('')}</div>
    <div class="keys">${KEYS.map(([f, n, c], i) => `<button data-f="${i}" style="--c:${c};--h:${100 - i * 5}%">${n}</button>`).join('')}</div>
    <div class="row"><button class="pill" id="bt">🎶 Nhịp đệm</button><button class="pill pri" id="rp" disabled>▶ Nghe lại bài của con</button></div></div>`;
  let log = [], on = 0, rep = 0; // log: [lúc gõ, phần tử] — 60 lần gõ gần nhất
  const sound = b => { hit(b); b.dataset.p ? BAND.play(b.dataset.p) : BAND.note(KEYS[b.dataset.f][0]); };
  const stopRep = () => { rep++; $('#rp').textContent = '▶ Nghe lại bài của con'; };
  onHit(area, '.pad, .keys button', b => {
    if ($('#rp').dataset.on) { stopRep(); delete $('#rp').dataset.on; log = []; } // đang nghe lại mà gõ: bắt đầu bài mới
    sound(b); log.push([Date.now(), b]); if (log.length > 60) log.shift();
    $('#rp').disabled = false;
  });
  $('#rp').onclick = () => {
    const r = $('#rp');
    if (r.dataset.on) { delete r.dataset.on; return stopRep(); }
    stopRep(); r.dataset.on = 1; r.textContent = '⏹ Dừng';
    const id = rep; let t = 200;
    log.forEach(([at, b], i) => { if (i) t += Math.min(1200, at - log[i - 1][0]); later(() => { if (id === rep) sound(b); }, t); }); // quãng nghỉ dài rút còn 1,2 giây
    later(() => { if (id === rep) { delete r.dataset.on; stopRep(); cheer(); catTip('dung', 'Hay quá!'); } }, t + 900);
  };
  $('#bt').onclick = () => {
    const id = on = on ? 0 : Date.now(); $('#bt').classList.toggle('pri', !!on);
    const bar = () => { // một nhịp: bùm – chắc – bùm bùm – chắc
      if (!id || id !== on) return;
      [0, .8, 1].forEach(t => BAND.play('trong', .35, t)); [.4, 1.2].forEach(t => BAND.play('lac', .5, t));
      later(bar, 1600);
    };
    bar();
  };
  later(() => say('Con gõ thử xem, bạn mèo nào kêu thế nào nhé!'), 300);
}

/* ---------- 2. Gõ theo mèo ---------- */
const echoLen = () => ({ 3: 2, 4: 2, 5: 3 })[ageNow()];
const echoGame = len => ({ name: 'Gõ theo mèo', run(area, done) {
  const T = 'Con nghe mèo gõ, rồi gõ lại nhé!', p = prompt(area, T, T);
  const pads = ageNow() === 3 ? BANDS.slice(0, 3) : BANDS.slice(0, 4), seq = [];
  while (seq.length < len) { const k = pick(pads)[0]; if (!(seq.length > 1 && seq.at(-1) === k && seq.at(-2) === k)) seq.push(k); }
  if (new Set(seq).size === 1) seq[len - 1] = pick(pads.filter(x => x[0] !== seq[0]))[0]; // luôn có ít nhất hai bạn khác nhau
  p.stage.innerHTML = `<div class="turn"></div><div class="pads p${pads.length}">${pads.map(padH).join('')}</div>`;
  const turn = p.stage.querySelector('.turn'), box = p.stage.querySelector('.pads'), el = k => box.querySelector(`[data-p="${k}"]`);
  let at = -1, miss = 0, id = 0; // at: bé đang gõ tới tiếng thứ mấy; -1 = đang nghe mèo gõ
  const hint = () => { box.querySelectorAll('.tip').forEach(b => b.classList.remove('tip')); if (miss >= 2 && seq[at]) el(seq[at]).classList.add('tip'); };
  const demo = () => {
    const my = ++id; at = -1; hint(); box.classList.add('wait'); turn.textContent = '👂🏻 Mèo gõ';
    waitSay(() => {
      if (my !== id) return;
      seq.forEach((k, i) => later(() => { if (my === id) { hit(el(k)); BAND.play(k); } }, i * 750));
      later(() => { if (my !== id) return; at = 0; box.classList.remove('wait'); turn.textContent = '👆🏻 Đến lượt con!'; say('Đến lượt con!'); hint(); }, seq.length * 750 + 150);
    });
  };
  area.querySelector('.q-body .spk').onclick = () => { if (at < seq.length) { say(T); demo(); } };
  onHit(box, '.pad', b => {
    if (at < 0 || at >= seq.length) return;
    hit(b); BAND.play(b.dataset.p);
    if (b.dataset.p !== seq[at]) { miss++; at = -1; id++; hint(); box.classList.add('wait'); return later(() => { say('Mình nghe lại nhé!'); demo(); }, 600); }
    at++; hint();
    if (at === seq.length) { box.classList.add('wait'); turn.textContent = '🎉'; streak = 0; finish(done, 'vi', 700); }
  });
  demo();
} });

/* ---------- 3. Tai thính ---------- */
// hai bạn mèo lần lượt chơi, bé chọn bạn đúng. play(yes): yes = bạn là đáp án
const EAR2 = (q, dur, playOne) => ({ name: q, run(area, done) {
  const w = rnd(0, 1), cats = sample(['cam', 'trang', 'muop', 'bacha', 'tam'], 2);
  earAsk(area, q, [0, 1].map(i => ({ h: `<span class="earcat">${mascot(cats[i])}</span>`, ok: i === w })), i => playOne(i === w), dur, done);
} });
// đọc câu hỏi → từng bạn chơi (sáng lên) → bé mới chọn được
function earAsk(area, q, opts, playOne, dur, done, single) {
  const p = ask(area, { text: q, speak: q, opts, done, stage: `<button class="pill pri" id="ear">👂🏻 Nghe lại</button>` });
  p.opts.classList.add('wide', 'earopts');
  const b = $('#ear'); let id = 0;
  const go = () => {
    const my = ++id; p.opts.classList.add('hold');
    if (single) { hit(b); playOne(); return later(() => my === id && p.opts.classList.remove('hold'), dur); }
    opts.forEach((o, i) => later(() => { if (my === id && !p.opts.querySelector('.ok')) { hit(o.b); playOne(i); } }, i * dur));
    later(() => my === id && p.opts.classList.remove('hold'), opts.length * dur - 300);
  };
  b.onclick = () => { if (!p.opts.querySelector('.ok')) { hush(); go(); } };
  p.opts.classList.add('hold'); waitSay(go);
}
const EARS = {
  to: EAR2('Bạn nào gõ to hơn?', 2000, y => [0, .4, .8].forEach(t => BAND.play('trong', y ? 1 : .13, t))),
  nho: EAR2('Bạn nào gõ nhỏ hơn?', 2000, y => [0, .4, .8].forEach(t => BAND.play('trong', y ? .13 : 1, t))),
  nhanh: EAR2('Bạn nào gõ nhanh hơn?', 2600, y => range(0, y ? 9 : 3).forEach(i => BAND.play('trong', .8, i * (y ? .22 : .85)))),
  cham: EAR2('Bạn nào gõ chậm hơn?', 2600, y => range(0, y ? 3 : 9).forEach(i => BAND.play('trong', .8, i * (y ? .85 : .22)))),
  cao: EAR2('Bạn nào hát cao hơn?', 1900, y => [0, .4, .8].forEach(t => BAND.note(y ? 988 : 262, 1, t))),
  ai: { name: 'Tiếng gì đây?', run(area, done) {
    const three = sample(BANDS, 3), ans = pick(three);
    earAsk(area, 'Tiếng của nhạc cụ nào đây?', three.map(b => ({ h: `<span class="earins">${nhacSvg(b[0])}</span><small>${b[1]}</small>`, ok: b === ans })), () => BAND.play(ans[0]), 700, done, true);
  } }
};
const earGames = () => [EARS.ai, EARS.to, ...(ageNow() > 3 ? [EARS.nho, EARS.nhanh, EARS.cham] : []), ...(ageNow() > 4 ? [EARS.cao] : [])];
