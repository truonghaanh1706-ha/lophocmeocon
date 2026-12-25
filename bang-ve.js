'use strict';
/* ===================== BẢNG VẼ PHÉP THUẬT =====================
   Vẽ tự do, nét vẽ ra cầu vồng / sao / bong bóng, tay đi cao thấp thì có nốt cao thấp.
   Tranh lưu ngay trên máy (localStorage 'hocso-tranh', tối đa 6 bức, thu nhỏ); 2 bức mới nhất treo trong nhà mèo. */
const ART_MAX = 6;
let ART = [];
try { ART = JSON.parse(localStorage.getItem('hocso-tranh') || '[]'); } catch (e) { }
if (!Array.isArray(ART)) ART = [];
ART = ART.filter(a => typeof a === 'string' && /^data:image\/(png|jpeg);base64,[\w+/=]+$/.test(a));
const artSave = () => { try { localStorage.setItem('hocso-tranh', JSON.stringify(ART)); return true; } catch (e) { return false; } };
// khung tranh của bé trong phòng mèo (petRoom, toạ độ 800×480)
const artRoom = () => ART.slice(0, 2).map((a, i) => { const [x, y] = [[166, 192], [664, 100]][i]; return `<g><rect x="${x}" y="${y}" width="124" height="92" rx="8" fill="#F0573E"/><rect x="${x + 7}" y="${y + 7}" width="110" height="78" fill="#fff"/><image href="${a}" x="${x + 7}" y="${y + 7}" width="110" height="78" preserveAspectRatio="xMidYMid meet"/></g>`; }).join('');

const PENS = [['rainbow', '🌈', 'Cầu vồng'], ['star', '⭐', 'Ngôi sao'], ['bubble', '🫧', 'Bong bóng'], ['ink', '🖍️', 'Bút màu'], ['rub', '🧽', 'Tẩy']];
const drawTile = () => `<button class="m-draw" id="m18"><span class="big toy drawic">${mascot('hoasi')}</span>Bảng vẽ phép thuật<small>Vẽ cầu vồng, sao, bong bóng</small></button>`;
function drawHome() {
  const area = frame('Bảng vẽ phép thuật', 'draw', home), tall = window.innerHeight > window.innerWidth;
  const W = tall ? 720 : 1040, H = tall ? 760 : 560;
  area.innerHTML = `<div class="q-body drawbox"><div class="dpens">${PENS.map(p => `<button data-p="${p[0]}" aria-label="${p[2]}">${p[1]}</button>`).join('')}</div>
    <canvas width="${W}" height="${H}" style="aspect-ratio:${W}/${H}"></canvas>
    <div class="dcols">${PALETTE.slice(0, 10).map(c => `<button data-c="${c}" style="background:${c}" aria-label="màu"></button>`).join('')}</div>
    <div class="row"><button class="pill" id="un">↩️ Bước trước</button><button class="pill" id="cls">🗑️ Bảng mới</button><button class="pill pri" id="sv">🖼️ Treo tranh</button></div></div>
    <div class="arts"></div>`;
  const cv = area.querySelector('canvas'), c = cv.getContext('2d');
  let pen = 'rainbow', col = PALETTE[0], hue = 0, dirty = false, lastNote = 0;
  const undo = [], on = new Map(); // on: mỗi ngón tay một nét
  const blank = () => { c.fillStyle = '#fff'; c.fillRect(0, 0, W, H); };
  const snap = () => { undo.push(c.getImageData(0, 0, W, H)); if (undo.length > 6) undo.shift(); };
  const mark = () => {
    area.querySelectorAll('[data-p]').forEach(b => b.classList.toggle('on', b.dataset.p === pen));
    area.querySelectorAll('[data-c]').forEach(b => b.classList.toggle('on', pen !== 'rainbow' && pen !== 'rub' && b.dataset.c === col));
    area.querySelector('.dcols').classList.toggle('dim', pen === 'rainbow' || pen === 'rub');
  };
  const at = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * W, (e.clientY - r.top) / r.height * H]; };
  const starAt = (x, y, r) => { c.beginPath(); for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 - Math.PI / 2 + hue, q = i % 2 ? r * .45 : r; c.lineTo(x + q * Math.cos(a), y + q * Math.sin(a)); } c.closePath(); c.fill(); };
  const dab = (x, y) => {
    if (pen === 'star') { c.fillStyle = col; hue += .5; starAt(x + rnd(-10, 10), y + rnd(-10, 10), rnd(12, 26)); }
    if (pen === 'bubble') { const r = rnd(8, 28), X = x + rnd(-16, 16), Y = y + rnd(-16, 16); c.globalAlpha = .35; c.fillStyle = col; c.beginPath(); c.arc(X, Y, r, 0, 7); c.fill(); c.globalAlpha = 1; c.strokeStyle = col; c.lineWidth = 3; c.stroke(); c.fillStyle = '#ffffffcc'; c.beginPath(); c.arc(X - r * .35, Y - r * .35, r * .2, 0, 7); c.fill(); }
  };
  const stroke = (a, b) => {
    if (pen === 'star' || pen === 'bubble') return dab(b[0], b[1]);
    c.lineCap = 'round'; c.lineJoin = 'round';
    const line = (dx, st, w) => { c.strokeStyle = st; c.lineWidth = w; c.beginPath(); c.moveTo(a[0] + dx, a[1] + dx); c.lineTo(b[0] + dx, b[1] + dx); c.stroke(); };
    if (pen === 'rainbow') ['#F26D6D', '#FFA94D', '#FFD95A', '#69C779', '#5AB0F0', '#9B7FE0'].forEach((s, i) => line((i - 2.5) * 7, s, 10));
    else line(0, pen === 'rub' ? '#fff' : col, pen === 'rub' ? 60 : 20);
  };
  // tay càng cao nốt càng cao; cung ngũ âm nên đi kiểu gì cũng êm tai
  const SCALE = [262, 294, 330, 392, 440, 523, 587, 659, 784, 880];
  const note = y => { if (pen === 'rub' || Date.now() - lastNote < 130) return; lastNote = Date.now(); tone(SCALE[Math.max(0, Math.min(9, Math.floor((1 - y / H) * 10)))], .3, 0, 'triangle', .09); };
  cv.onpointerdown = e => {
    e.preventDefault(); try { cv.setPointerCapture(e.pointerId); } catch (x) { }
    if (!on.size) snap();
    const p = at(e); on.set(e.pointerId, p); dirty = true; stroke(p, [p[0] + .1, p[1]]); note(p[1]);
  };
  cv.onpointermove = e => {
    const a = on.get(e.pointerId); if (!a) return;
    const b = at(e), far = Math.hypot(b[0] - a[0], b[1] - a[1]);
    if ((pen === 'star' || pen === 'bubble') && far < 26) return;
    stroke(a, b); note(b[1]); on.set(e.pointerId, b);
  };
  cv.onpointerup = cv.onpointercancel = e => on.delete(e.pointerId);
  ['touchstart', 'touchmove'].forEach(t => cv.addEventListener(t, e => { if (e.cancelable) e.preventDefault(); }, { passive: false }));
  area.querySelector('.dpens').onclick = e => { const b = e.target.closest('[data-p]'); if (b) { pen = b.dataset.p; tick(); mark(); } };
  area.querySelector('.dcols').onclick = e => { const b = e.target.closest('[data-c]'); if (!b) return; col = b.dataset.c; if (pen === 'rainbow' || pen === 'rub') pen = 'ink'; tick(); mark(); };
  $('#un').onclick = () => { const s = undo.pop(); if (!s) return boop(); c.putImageData(s, 0, 0); dirty = true; tick(); };
  $('#cls').onclick = () => { snap(); blank(); dirty = false; boop(); }; // lỡ tay thì bấm Bước trước là tranh trở lại
  const arts = () => {
    area.querySelector('.arts').innerHTML = ART.map((a, i) => `<span><img src="${a}" alt="Tranh của con"><button data-d="${i}" aria-label="Bỏ tranh">✕</button></span>`).join('');
  };
  area.querySelector('.arts').onclick = e => { const b = e.target.closest('[data-d]'); if (b && confirm('Bỏ bức tranh này nhé?')) { ART.splice(+b.dataset.d, 1); artSave(); arts(); } };
  $('#sv').onclick = () => {
    if (!dirty) return boop();
    if (ART.length >= ART_MAX && !confirm('Đã có 6 bức tranh. Treo bức mới thì bức cũ nhất sẽ được cất đi, bố mẹ đồng ý không?')) return;
    const s = document.createElement('canvas'), k = 360 / Math.max(W, H); s.width = W * k; s.height = H * k;
    s.getContext('2d').drawImage(cv, 0, 0, s.width, s.height);
    const old = ART; ART = [s.toDataURL('image/jpeg', .8), ...ART].slice(0, ART_MAX);
    if (!artSave()) { ART = old; return catTip('sai', 'Máy hết chỗ lưu tranh rồi'); }
    dirty = false; arts(); fanfare(); celebrate({ icon: '🖼️', label: 'Đẹp quá!', big: true }); later(() => say('Tranh của con được treo trong nhà mèo rồi!'), 500);
  };
  blank(); mark(); arts(); later(() => say('Con vẽ gì cũng được! Đưa tay lên bảng nhé!'), 400);
}
BARPOSE.draw = 'sao';
