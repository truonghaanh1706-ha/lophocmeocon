'use strict';
/* ===================== GÓC NHỎ CỦA MÈO =====================
   Gom các hoạt động nhỏ vào một ô: cảm xúc · bắt vần · kể lại chuyện · vào lớp 1 · giờ đi ngủ (di-ngu.js) · phiếu in (in-phieu.js).
   Lời nói đều thu sẵn trong giong/khen.json: sửa chữ thì phải sửa cả ở đó rồi chạy tao-khen.py. */
const NOOKS = [
  { ic: '🎭', n: 'Hôm nay con thấy thế nào?', go: () => feelHome() },
  { ic: '👂🏻', n: 'Bắt vần', a: 4, go: () => play({ name: 'Bắt vần', total: 5, run: rhymeQ.run }, 'nook', nookHome) },
  { ic: '📖', n: 'Kể lại chuyện', go: () => tellMenu() },
  { ic: '🎒', n: 'Mai con vào lớp 1', a: 4, go: () => play({ name: 'Mai con vào lớp 1', get seq() { return this._s || (this._s = schoolSeq()); }, onEnd() { this._s = null; }, endText: 'Con sẵn sàng vào lớp 1 rồi!', endSay: 'Con sẵn sàng vào lớp một rồi!' }, 'nook', nookHome) },
  { ic: '🌙', n: 'Giờ đi ngủ', go: () => bedHome() },
  { ic: '🖨️', n: 'Phiếu in ra giấy', sub: 'Dành cho bố mẹ', go: () => printHome() }
];
const nookTile = () => `<button class="m-nook" id="m19"><span class="big toy nookic">${pose('doc')}</span>Góc nhỏ của mèo<small>Cảm xúc, bắt vần, kể chuyện, đi ngủ</small></button>`;
function nookHome() {
  const area = frame('Góc nhỏ của mèo', 'nook', home);
  area.innerHTML = `<div class="tiles nooks">${NOOKS.map((g, i) => S.age && g.a > S.age && !S.all ? '' : `<button class="tile" data-i="${i}"><span class="big">${g.ic}</span>${g.n}${g.sub ? `<small>${g.sub}</small>` : ''}</button>`).join('')}</div>`;
  area.onclick = e => { const b = e.target.closest('[data-i]'); if (b) { tick(); NOOKS[+b.dataset.i].go(); } };
  later(() => say('Con muốn làm gì cùng mèo?'), 300);
}

/* ---------- 🎭 Cảm xúc ---------- */
// p: dáng mèo · t: lời mèo · tip: gợi ý cho bố mẹ
const FEELS = [
  { k: 'vui', e: '😄', n: 'Vui', p: 'dung', t: 'Con đang vui! Mèo cũng vui lắm! Mình cùng nhảy lên nào!', tip: 'Hỏi bé: “Điều gì làm con vui nhất hôm nay?”' },
  { k: 'yeu', e: '🥰', n: 'Yêu thương', p: 'tim', t: 'Con thấy yêu thương à? Con nói với bố mẹ: con yêu bố mẹ nhé!', tip: 'Ôm bé và nói “Bố mẹ cũng yêu con”.' },
  { k: 'buon', e: '😢', n: 'Buồn', p: 'sai', t: 'Con đang buồn à? Không sao đâu, ai cũng có lúc buồn. Con ôm bố mẹ một cái nhé!', tip: 'Ôm bé trước, hỏi chuyện sau. Tránh nói “có gì đâu mà buồn”.' },
  { k: 'gian', e: '😠', n: 'Giận', p: 'sai', t: 'Con đang giận à? Giận cũng không sao. Mình hít thở cùng mèo cho dịu lại nhé!', air: 1, tip: 'Gọi tên cảm xúc giúp bé: “Con giận vì bạn lấy đồ chơi à?”' },
  { k: 'so', e: '😨', n: 'Sợ', p: 'tim', t: 'Con đang sợ à? Mèo ở đây với con. Con nắm tay bố mẹ rồi kể cho bố mẹ nghe nhé!', air: 1, tip: 'Nắm tay và nghe bé kể hết, đừng trêu nỗi sợ của bé.' },
  { k: 'met', e: '😴', n: 'Mệt', p: 'ngu', t: 'Con mệt rồi à? Con uống một ngụm nước, rồi nằm nghỉ một chút nhé!', tip: 'Cho bé tắt máy, nghỉ ngơi. Nếu bé mệt nhiều, hãy xem bé có ốm không.' }
];
if (!Array.isArray(S.feel)) S.feel = []; // [[ngày, cảm xúc]] — 7 ngày gần nhất, chỉ lưu trên máy này
const feelWeek = () => {
  const d = trainDay(), T = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
  return `<div class="fweek"><b>7 ngày của con</b><div>${range(d - 6, 7).map(x => { const m = S.feel.find(f => f[0] === x), f = m && FEELS.find(y => y.k === m[1]); return `<span class="${x === d ? 'tday' : ''}">${f ? f.e : '·'}<small>${T[(x + 4) % 7]}</small></span>`; }).join('')}</div></div>`;
};
function feelHome() {
  const area = frame('Hôm nay con thấy thế nào?', 'nook', nookHome);
  area.innerHTML = `<div class="feels">${FEELS.map((f, i) => `<button data-i="${i}"><span>${f.e}</span>${f.n}</button>`).join('')}</div>${feelWeek()}<div class="row"><button class="pill pri" id="fq">🔎 Đoán cảm xúc của bạn</button></div>`;
  area.querySelector('.feels').onclick = e => { const b = e.target.closest('[data-i]'); if (b) { tick(); feelTalk(FEELS[+b.dataset.i]); } };
  $('#fq').onclick = () => play({ name: 'Đoán cảm xúc', get seq() { return this._s || (this._s = feelSeq()); }, onEnd() { this._s = null; }, endText: 'Con hiểu các bạn quá!', endSay: 'Con hiểu các bạn quá!' }, 'nook', feelHome);
  later(() => say('Hôm nay con thấy thế nào?'), 300);
}
function feelTalk(f) {
  S.feel = [...S.feel.filter(x => x[0] > trainDay() - 7 && x[0] !== trainDay()), [trainDay(), f.k]]; save();
  const area = frame(`${f.e} ${f.n}`, 'nook', feelHome);
  area.innerHTML = `<div class="ftalk"><div class="fcat air">${pose(f.p)}</div><p>${f.t}</p><b class="airn"></b></div><p class="hint fpar">👨🏻👩🏻 Bố mẹ: ${f.tip}</p>
    <div class="row"><button class="pill" id="fa">🌬️ Hít thở cùng mèo</button><button class="pill pri" id="fb">👍🏻 Xong rồi</button></div>`;
  const air = () => breathe(area.querySelector('.air'), area.querySelector('.airn'), 3, () => say('Con thấy dễ chịu hơn chưa?'));
  $('#fa').onclick = air; $('#fb').onclick = nookHome;
  later(() => { say(f.t); if (f.k === 'vui') jingle(); if (f.air) waitSay(air, 1500); }, 300);
}
// hít vào – thở ra n lượt: hình phồng lên rồi xẹp xuống
let airId = 0;
function breathe(el, txt, n, end) {
  const id = ++airId; let k = 0;
  const half = () => {
    if (id !== airId) return;
    if (k >= n * 2) { txt.textContent = ''; el.classList.remove('airin'); return end && end(); }
    const inn = k++ % 2 === 0; el.classList.toggle('airin', inn);
    txt.textContent = inn ? 'Hít vào…' : 'Thở ra…'; say(inn ? 'Hít vào thật sâu nào!' : 'Thở ra thật chậm nào!');
    later(half, 4200);
  };
  half();
}
const FACE = { vui: '😄', buon: '😢', gian: '😠', so: '😨' };
const FEEL_Q = [['Bạn nào đang vui?', 'vui'], ['Bạn nào đang buồn?', 'buon'], ['Bạn nào đang giận?', 'gian'], ['Bạn nào đang sợ?', 'so']];
const FEEL_S = [['Bạn Gấu bị rơi mất que kem. Bạn thấy thế nào?', 'buon', '🐻 🍦'], ['Bạn Thỏ được tặng quà sinh nhật. Bạn thấy thế nào?', 'vui', '🐰 🎁'], ['Bạn Cún bị giật mất đồ chơi. Bạn thấy thế nào?', 'gian', '🐶 🧸'], ['Bạn Mèo nghe tiếng sấm thật to. Bạn thấy thế nào?', 'so', '🐱 ⛈️']];
const feelSeq = () => [...sample(FEEL_Q, 2), ...sample(FEEL_S, ageNow() === 3 ? 1 : 3)].map(([text, k, st]) => ({ run(area, done) {
  ask(area, { text, stage: st ? `<span class="fsit">${st}</span>` : '', opts: shuffle([k, ...sample(Object.keys(FACE).filter(x => x !== k), 2)]).map(x => ({ h: FACE[x], ok: x === k })), done });
} }));

/* ---------- 👂🏻 Bắt vần ---------- */
const RHYME = [ // mỗi nhóm cùng một vần
  [['🐱', 'con mèo'], ['🍬', 'cái kẹo']], [['🐟', 'con cá'], ['🍃', 'chiếc lá'], ['🐔', 'con gà'], ['🏠', 'ngôi nhà']], [['🐄', 'con bò'], ['🐰', 'con thỏ'], ['🐶', 'con chó']],
  [['⭐', 'ngôi sao'], ['🍎', 'quả táo'], ['👕', 'cái áo']], [['🥥', 'quả dừa'], ['🍉', 'quả dưa'], ['🌧️', 'trời mưa'], ['🐴', 'con ngựa']],
  [['🐝', 'con ong'], ['⚽', 'quả bóng']], [['🌙', 'mặt trăng'], ['🦷', 'cái răng']], [['🐦', 'con chim'], ['❤️', 'trái tim']]
];
const lastWord = t => t.split(' ').pop();
const rhymeQ = { name: 'Bắt vần', run(area, done) {
  const g = rnd(0, RHYME.length - 1), [q, a] = sample(RHYME[g], 2);
  const others = sample(RHYME.filter((_, i) => i !== g), 2).map(x => pick(x)), list = shuffle([a, ...others]);
  const text = 'Tiếng nào bắt vần với';
  const p = prompt(area, `${text} <b>${lastWord(q[1])}</b>?`, text);
  p.stage.innerHTML = `<span class="rhq">${q[0]}<small>${q[1]}</small></span>`; p.opts.classList.add('lifeq');
  const opts = list.map(o => ({ h: `${o[0]}<small>${o[1]}</small>`, ok: o === a }));
  let over = false;
  choices(p, opts, () => {
    over = true; opts.forEach(o => o.b.classList.remove('say'));
    sayList([q[1], a[1], 'Hai tiếng bắt vần với nhau rồi!'], null, () => finish(done, 'vi', 200));
  });
  // chạm nhầm: nghe lại hai tiếng để tự so
  opts.forEach((o, i) => { if (!o.ok) o.b.addEventListener('click', () => { if (!over) later(() => { if (!over) sayList([q[1], list[i][1]]); }, 1500); }); });
  const talk = () => sayList([text, q[1], ...list.map(o => o[1])], i => opts.forEach((o, j) => o.b.classList.toggle('say', j === i - 2)), () => opts.forEach(o => o.b.classList.remove('say')));
  area.querySelector('.q-body .spk').onclick = () => { if (!over) talk(); };
  later(() => { if (!over) talk(); }, 260);
} };

/* ---------- 📖 Kể lại chuyện ---------- */
const TALES = LIFE.map((L, i) => i).filter(i => CARTOON[i] && LIFE[i].s.length === 4 && LIFE[i].s.every((_, j) => CARTOON[i][j]));
function tellMenu() {
  const area = frame('Kể lại chuyện', 'nook', nookHome);
  area.innerHTML = `<div class="tiles">${TALES.map(i => `<button class="tile" data-i="${i}"><span class="big">${LIFE[i].ic}</span>${LIFE[i].t}</button>`).join('')}</div>`;
  area.onclick = e => { const b = e.target.closest('[data-i]'); if (b) { tick(); tellOrder(+b.dataset.i); } };
  later(() => say('Con chọn một câu chuyện nhé!'), 300);
}
function tellOrder(i) {
  const L = LIFE[i], n = 4, area = frame(L.t, 'nook', tellMenu), pics = shuffle(range(0, n)), all = L.s.map(x => x[1]).join(' ');
  const p = prompt(area, 'Con xếp tranh theo đúng thứ tự câu chuyện nhé!', 'Con xếp tranh theo đúng thứ tự câu chuyện nhé!');
  p.stage.className = 'stage tslots'; p.stage.innerHTML = range(0, n).map(k => `<div><b>${k + 1}</b></div>`).join('');
  p.opts.className = 'opts tpics'; p.opts.innerHTML = pics.map(k => `<button data-k="${k}">${CARTOON[i][k]}</button>`).join('');
  let at = 0, miss = 0, lock = false;
  p.opts.onclick = e => {
    const b = e.target.closest('[data-k]'); if (!b || lock || b.disabled) return;
    if (+b.dataset.k !== at) {
      wrong(b); later(() => say('Chưa đúng rồi. Tranh nào đến trước nhỉ?'), 260);
      if (++miss >= 2) p.opts.querySelector(`[data-k="${at}"]`).classList.add('hintp');
      return;
    }
    b.classList.remove('hintp', 'no'); b.disabled = true; miss = 0; ding(); lock = true;
    const s = p.stage.children[at]; s.classList.add('on'); s.insertAdjacentHTML('beforeend', CARTOON[i][at]);
    let went = false; const nextPic = () => { if (went) return; went = true; lock = false; if (++at >= n) { addStar(); tellRec(i); } };
    if (S.sound) narrate(L.s[at][1], nextPic, all); else later(nextPic, 900);
  };
}
// bé kể lại, máy ghi tiếng để nghe lại: chỉ giữ trong bộ nhớ, rời màn hình là mất, không gửi đi đâu
let tapeStop = null;
function tellRec(i) {
  const L = LIFE[i], area = frame(L.t, 'nook', tellMenu), can = !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
  area.innerHTML = `<div class="tstrip">${range(0, 4).map(k => `<div><b>${k + 1}</b>${CARTOON[i][k]}</div>`).join('')}</div><p class="tmsg">Con chỉ vào từng tranh rồi kể cho mèo nghe nhé!</p>
    <div class="row">${can ? '<button class="pill pri trec" id="rc">🎤 Con kể</button><button class="pill" id="pl" hidden>🔊 Nghe lại</button>' : ''}<button class="pill" id="ok">✔ Con kể xong rồi</button></div>
    ${can ? '<p class="hint" style="text-align:center">Tiếng của con chỉ ở trên máy này, đóng màn hình là xoá. Bố mẹ bấm “Cho phép” nếu máy hỏi dùng micro.</p>' : ''}`;
  fanfare(); celebrate({ icon: L.ic, label: 'Đúng thứ tự rồi!' }); later(() => say('Con xếp đúng hết rồi! Bây giờ con kể lại cho mèo nghe nhé!'), 700);
  const my = tok, rc = $('#rc'), pl = $('#pl'), msg = area.querySelector('.tmsg'); let mr = null, url = '', asking = false;
  const label = on => { rc.textContent = on ? '⏹ Con kể xong' : '🎤 Con kể lại'; rc.classList.toggle('on', on); };
  $('#ok').onclick = () => { if (mr && mr.state === 'recording') return mr.stop(); hush(); fanfare(); cheer(true); celebrate({ icon: pose('cup'), label: 'Con kể hay quá!', big: true }); later(nookHome, 2800); };
  if (!can) return;
  rc.onclick = async () => {
    if (mr && mr.state === 'recording') return mr.stop();
    if (asking) return; asking = true; hush(); sayRun++;
    let st; try { st = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch (e) { asking = false; if (my === tok) msg.textContent = 'Máy chưa cho dùng micro. Con cứ kể cho bố mẹ nghe nhé!'; return; }
    asking = false; const off = () => { st.getTracks().forEach(t => t.stop()); if (tapeStop === kill) tapeStop = null; };
    const kill = () => { if (mr && mr.state === 'recording') { mr.onstop = null; mr.stop(); } off(); if (url) { URL.revokeObjectURL(url); url = ''; } };
    if (my !== tok) return st.getTracks().forEach(t => t.stop());
    const buf = []; mr = new MediaRecorder(st); tapeStop = kill;
    mr.ondataavailable = e => { if (e.data.size) buf.push(e.data); };
    mr.onstop = () => {
      const type = mr.mimeType; off(); if (my !== tok) return;
      if (url) URL.revokeObjectURL(url); url = URL.createObjectURL(new Blob(buf, { type })); label(false); pl.hidden = false; msg.textContent = 'Mèo nghe con kể rồi. Hay quá!';
      say('Con kể hay quá! Mình cùng nghe lại nhé!'); waitSay(() => { if (url) play1(); }, 900);
    };
    mr.start(); label(true); pl.hidden = true; msg.textContent = '🔴 Mèo đang nghe con kể…';
    const m0 = mr; later(() => { if (m0.state === 'recording') m0.stop(); }, 90000);
  };
  const play1 = () => { hush(); const a = clip = new Audio(url); a.onended = () => { if (clip === a) clip = null; }; a.play().catch(() => { if (clip === a) clip = null; }); };
  pl.onclick = play1;
}
// rời màn hình giữa lúc đang ghi thì tắt micro ngay
setInterval(() => { if (tapeStop && !$('.trec')) tapeStop(); }, 500);

/* ---------- 🎒 Mai con vào lớp 1 ---------- */
const SCHOOL = [
  ['Vào lớp, con muốn phát biểu thì làm gì?', ['✋🏻', 'Giơ tay'], ['📢', 'Hét thật to'], ['🏃🏻', 'Chạy lên bảng']],
  ['Con muốn đi vệ sinh thì làm gì?', ['🙋🏻', 'Xin phép cô'], ['😖', 'Nhịn thật lâu'], ['🏃🏻', 'Tự chạy đi']],
  ['Nghe tiếng trống vào lớp, con làm gì?', ['🧍🏻', 'Xếp hàng vào lớp'], ['⚽', 'Chơi bóng tiếp'], ['😴', 'Đi ngủ']],
  ['Gặp cô giáo ở cổng trường, con làm gì?', ['🙇🏻', 'Khoanh tay chào cô'], ['🙈', 'Trốn đi'], ['🏃🏻', 'Bỏ chạy']],
  ['Lớp có một bạn mới. Con làm gì?', ['🤝🏻', 'Rủ bạn cùng chơi'], ['😜', 'Trêu bạn'], ['🧸', 'Lấy đồ của bạn']],
  ['Cô giáo đang nói, con làm gì?', ['👂🏻', 'Ngồi lắng nghe'], ['💬', 'Nói chuyện riêng'], ['🎮', 'Chơi trò chơi']]
];
const schoolQ = q => ({ run(area, done) {
  const list = shuffle(q.slice(1)), opts = list.map(o => ({ h: `${o[0]}<small>${o[1]}</small>`, ok: o === q[1] }));
  const p = ask(area, { text: q[0], opts, done }); p.opts.classList.add('lifeq');
  let over = false; opts.find(o => o.ok).b.addEventListener('click', () => { over = true; });
  const talk = () => { if (!over) sayList([q[0], ...list.map(o => o[1])], i => opts.forEach((o, j) => o.b.classList.toggle('say', j === i - 1)), () => opts.forEach(o => o.b.classList.remove('say'))); };
  area.querySelector('.q-body .spk').onclick = talk; later(talk, 260);
} });
const BAG_IN = ['📚', '✏️', '📓', '📏', '🖍️', '🥤'], BAG_OUT = ['🧸', '📺', '🍳', '🎮', '⚽', '🛏️'];
const bagQ = { run(area, done) {
  const need = sample(BAG_IN, 4), t = 'Mai con đi học. Con chọn đồ để bỏ vào cặp nhé!', p = prompt(area, t, t); let n = 0;
  p.stage.innerHTML = `<div class="sbag"><span>🎒</span><div></div></div>`; p.opts.classList.add('sbagopts');
  shuffle([...need, ...sample(BAG_OUT, 3)]).forEach(e => {
    const b = mkBtn(e); p.opts.append(b);
    b.onclick = () => {
      if (!need.includes(e)) { wrong(b); later(() => say('Cái này mình để ở nhà nhé!'), 260); return; }
      b.disabled = true; b.classList.add('usedup'); n++; ding(); p.stage.querySelector('.sbag div').insertAdjacentHTML('beforeend', `<i>${e}</i>`);
      if (n === need.length) { p.opts.querySelectorAll('button').forEach(x => { x.disabled = true; }); finish(done, 'vi', 500); }
    };
  });
} };
const lineQ = { run(area, done) {
  const t = 'Các bạn xếp hàng từ thấp đến cao. Con chạm vào bạn thấp nhất trước nhé!', p = prompt(area, t, t), who = sample(['🐭', '🐰', '🐻', '🦊', '🐼', '🐸'], 4); let at = 0;
  p.stage.className = 'stage lineup'; p.opts.className = 'opts linepick';
  shuffle(range(0, 4)).forEach(k => {
    const b = mkBtn(`<span style="font-size:min(${46 + k * 22}px, ${9 + k * 3}vw)">${who[k]}</span>`); p.opts.append(b);
    b.onclick = () => {
      if (k !== at) return wrong(b);
      b.disabled = true; b.classList.add('usedup'); at++; ding(); p.stage.insertAdjacentHTML('beforeend', `<span style="font-size:min(${46 + k * 22}px, ${9 + k * 3}vw)">${who[k]}</span>`);
      if (at === 4) finish(done, 'vi', 500);
    };
  });
} };
const schoolSeq = () => [bagQ, ...sample(SCHOOL, 3).map(schoolQ), lineQ];
BARPOSE.nook = 'doc';
