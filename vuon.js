'use strict';
/* ===================== VƯỜN CỦA MÈO =====================
   Mỗi ngày đi hết Chuyến tàu thì được 1 bình nước; một bình tưới cả vườn, mỗi cây lớn thêm một bậc.
   Cây KHÔNG bao giờ héo: bé nghỉ vài ngày thì cây chỉ ngủ chờ.
   S.garden: w = số bình nước, day = ngày được cho nước gần nhất, last = ngày tưới gần nhất, n = số quả đã hái,
             got = {loại quả: số lần}, plots = [null | {k: loại cây, g: bậc lớn 0…5}] */
const GARDEN_NEW = () => ({ w: 1, day: 0, last: 0, n: 0, got: {}, plots: [null] }); // tặng sẵn 1 bình để lần đầu vào có việc làm ngay
S.garden = Object.assign(GARDEN_NEW(), S.garden);
const PLANTS = {
  dau: { e: '🍓', n: 'Dâu tây', c: '#FFFFFF' }, ca: { e: '🍅', n: 'Cà chua', c: '#FFD95A' }, tao: { e: '🍎', n: 'Táo', c: '#FFC4DC' },
  cam: { e: '🍊', n: 'Cam', c: '#FFFFFF' }, nho: { e: '🍇', n: 'Nho', c: '#D9C2FF' }, dao: { e: '🍑', n: 'Đào', c: '#FF9FC4' }
};
const RIPE = 5, plotMax = () => Math.min(3, 1 + (S.garden.n >= 1) + (S.garden.n >= 3)); // hái 1 quả → 2 chậu, hái 3 quả → 3 chậu
const gardenNap = () => S.garden.last && trainDay() - S.garden.last >= 2;
// gọi khi tàu về bến (tau-hoc.js): mỗi ngày một bình
function gardenWater() {
  if (S.garden.day === trainDay()) return false;
  S.garden.day = trainDay(); S.garden.w++; save(); return true;
}

// một chậu cây 160×220: g = 0 hạt, 1 mầm, 2 ra lá, 3 nhiều lá, 4 ra hoa, 5 có quả
function plantSvg(p, nap) {
  const leaf = (x, y, s, r) => `<path transform="translate(${x} ${y}) rotate(${r}) scale(${s})" d="M0 0Q14-22 40-14Q30 10 0 0Z" fill="#69C779" stroke="#3E9E50" stroke-width="2.5"/>`;
  let h = '';
  if (p) {
    const g = p.g, top = [150, 128, 104, 78, 62, 62][g], P = PLANTS[p.k];
    if (!g) h = `<path d="M58 152Q80 128 102 152Z" fill="#8A5A34"/><ellipse cx="80" cy="140" rx="7" ry="5" fill="#F3D9A4" stroke="#B98A4A" stroke-width="2"/>`;
    else {
      h = `<path d="M80 154Q${g > 2 ? 72 : 80} ${(154 + top) / 2} 80 ${top}" stroke="#4CAF62" stroke-width="${4 + g}" fill="none" stroke-linecap="round"/>` + leaf(80, top + 4, g < 2 ? .7 : .9, 0) + leaf(80, top + 4, g < 2 ? .7 : .9, -122);
      if (g > 1) h += leaf(79, 130, .9, 10) + leaf(79, 134, .9, -135);
      if (g > 2) h += leaf(77, 106, 1.1, 0) + leaf(77, 110, 1.1, -125);
      const at = [[48, 88], [112, 84], [80, 58], [52, 122], [110, 118]];
      if (g === 4) h += at.map(([x, y]) => `<g transform="translate(${x} ${y})">${range(0, 5).map(i => `<circle cx="${8 * Math.cos(i * 1.257)}" cy="${8 * Math.sin(i * 1.257)}" r="6.5" fill="${P.c}" stroke="#E7A9C0" stroke-width="1"/>`).join('')}<circle r="5" fill="#FFC21A"/></g>`).join('');
      if (g === 5) h += at.map(([x, y], i) => `<text x="${x}" y="${y + 12}" font-size="34" text-anchor="middle" class="gfruit" style="animation-delay:${i * .15}s">${P.e}</text>`).join('');
    }
    if (nap && g && g < RIPE) h = `<g transform="rotate(7 80 154)">${h}</g><text x="122" y="52" font-size="26" class="gzz">💤</text>`;
  }
  return `<svg viewBox="0 0 160 220"><ellipse cx="80" cy="212" rx="56" ry="7" fill="#0002"/><g class="gplant">${h}</g>
    <path d="M34 158H126L114 206Q113 212 106 212H54Q47 212 46 206Z" fill="#F08A5B" stroke="#CC6A3E" stroke-width="3" stroke-linejoin="round"/><rect x="26" y="148" width="108" height="18" rx="8" fill="#FFA778" stroke="#CC6A3E" stroke-width="3"/></svg>`;
}
const CAN = `<svg viewBox="0 0 120 100"><path d="M84 44Q116 40 104 74Q98 84 82 80" stroke="#1F6FC0" stroke-width="8" fill="none"/><path d="M34 52L10 28" stroke="#1F6FC0" stroke-width="11" stroke-linecap="round"/><path d="M34 54L10 28" stroke="#5AB0F0" stroke-width="6" stroke-linecap="round"/><path d="M2 34L18 16" stroke="#1F6FC0" stroke-width="8" stroke-linecap="round"/><rect x="32" y="34" width="54" height="56" rx="10" fill="#5AB0F0" stroke="#1F6FC0" stroke-width="4"/><path d="M42 46v28" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".7"/></svg>`;

function gardenTile() {
  const G = S.garden, ripe = G.plots.some(p => p && p.g >= RIPE), best = G.plots.filter(Boolean).sort((a, b) => b.g - a.g)[0] || { k: 'dau', g: 5 };
  return `<button class="m-garden" id="m16"><span class="big toy gardic">${plantSvg(best)}</span>Vườn của mèo<small>${ripe ? '🧺 Quả chín rồi, vào hái thôi!' : G.w ? `💧 Con có ${G.w} bình nước` : 'Đi tàu để có nước tưới cây'}</small></button>`;
}

function gardenHome() {
  const G = S.garden, area = frame('Vườn của mèo', 'garden', home);
  while (G.plots.length < plotMax()) G.plots.push(null);
  area.innerHTML = `<div class="gyard"><i class="sun"></i><div class="gplots"></div><span class="ycat">${petCat('chao')}</span></div>
    <div class="gtools"><button class="gcan" id="can">${CAN}<b></b></button><div class="gbasket"></div></div><div class="gseeds" hidden></div>`;
  const plots = area.querySelector('.gplots'), seeds = area.querySelector('.gseeds'), can = $('#can'), cat = area.querySelector('.ycat');
  let busy = false, at = 0;
  const draw = () => {
    const nap = gardenNap();
    plots.innerHTML = G.plots.map((p, i) => `<button data-i="${i}" class="${p && p.g >= RIPE ? 'ripe' : p ? '' : 'noseed'}">${plantSvg(p, nap)}<small>${p ? (p.g >= RIPE ? '👆🏻 Hái quả' : PLANTS[p.k].n) : '➕ Gieo hạt'}</small></button>`).join('');
    can.querySelector('b').textContent = '💧 × ' + G.w; can.classList.toggle('on', G.w > 0 && G.plots.some(p => p && p.g < RIPE));
    const got = Object.keys(G.got);
    area.querySelector('.gbasket').innerHTML = got.length ? '🧺 ' + got.map(k => `<span>${PLANTS[k].e}<b>${G.got[k]}</b></span>`).join('') : '🧺 Quả con hái sẽ ở đây';
  };
  const pickSeed = i => {
    at = i; seeds.hidden = false; tick(); say('Con chọn một hạt giống để gieo nhé!');
    seeds.innerHTML = Object.entries(PLANTS).map(([k, p]) => `<button data-k="${k}">${p.e}<small>${p.n}</small></button>`).join('');
  };
  seeds.onclick = e => {
    const b = e.target.closest('[data-k]'); if (!b) return;
    G.plots[at] = { k: b.dataset.k, g: 0 }; save(); seeds.hidden = true; ding(); draw();
    say(G.w ? 'Gieo hạt xong rồi! Con tưới nước cho cây nhé!' : 'Hết nước rồi. Con đi hết chuyến tàu hôm nay để có nước tưới cây nhé!');
  };
  plots.onclick = e => {
    const b = e.target.closest('[data-i]'); if (!b || busy) return;
    const i = +b.dataset.i, p = G.plots[i];
    if (!p) return pickSeed(i);
    if (p.g < RIPE) { tick(); b.classList.remove('wob'); void b.offsetWidth; b.classList.add('wob'); return hintSay(); }
    // hái quả: vào giỏ, mèo ăn một quả
    busy = true; const had = plotMax();
    G.got[p.k] = (G.got[p.k] || 0) + 1; G.n++; G.plots[i] = null;
    S.pet.full = Math.min(PET_MAX, petFull() + 2); S.pet.at = Date.now(); save();
    fanfare(); celebrate({ icon: PLANTS[p.k].e, label: PLANTS[p.k].n + '!', big: true });
    cat.innerHTML = petCat('tim'); draw();
    later(() => say('Măm măm! Quả con trồng ngon quá! Cảm ơn con!'), 700);
    later(() => {
      busy = false; cat.innerHTML = petCat('chao');
      if (plotMax() > had) { G.plots.push(null); save(); draw(); ding(); say('Vườn có thêm một chậu đất mới rồi!'); }
    }, 5200);
  };
  const hintSay = () => say(G.plots.some(p => p && p.g >= RIPE) ? 'Quả chín rồi! Con chạm vào cây để hái cho mèo nhé!'
    : !G.plots.some(Boolean) ? 'Con chọn một hạt giống để gieo nhé!'
      : !G.w ? 'Hết nước rồi. Con đi hết chuyến tàu hôm nay để có nước tưới cây nhé!'
        : gardenNap() ? 'Cây đang ngủ, chờ con về tưới nước đấy!' : 'Con chạm vào bình tưới để tưới cây nhé!');
  can.onclick = () => {
    if (busy) return;
    if (!G.w || !G.plots.some(p => p && p.g < RIPE)) { boop(); return hintSay(); }
    busy = true; G.w--; G.last = trainDay(); G.plots.forEach(p => { if (p && p.g < RIPE) p.g++; }); save();
    can.classList.add('pour'); plots.classList.add('rain');
    range(0, 9).forEach(i => tone(900 + rnd(0, 500), .07, i * .13, 'sine', .06));
    later(() => {
      can.classList.remove('pour'); plots.classList.remove('rain'); draw(); plots.classList.add('grow'); jingle(); busy = false;
      say(G.plots.some(p => p && p.g >= RIPE) ? 'Quả chín rồi! Con chạm vào cây để hái cho mèo nhé!' : 'Cây uống nước rồi! Cây lớn thêm một chút rồi kìa!');
      later(() => plots.classList.remove('grow'), 900);
    }, 1500);
  };
  draw();
  if (!G.plots.some(Boolean)) later(() => pickSeed(0), 300); else later(hintSay, 400);
}
BARPOSE.garden = 'tim';
