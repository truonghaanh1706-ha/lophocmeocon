'use strict';
/* ===================== TRỨNG BẤT NGỜ =====================
   Cứ 10 ⭐ bé có một quả trứng (ở mốc 5, 15, 25… để xen kẽ với sticker ở mốc 10, 20, 30…).
   Gõ vào trứng cho nứt, nở ra một bạn mèo mới. Không bao giờ nở trùng: 24 quả là đủ 24 bạn.
   Bạn mèo nở ra có thể rủ ra chơi trong "Nhà của mèo" (tab Bạn mèo). */
// 5 bạn mèo lấp lánh (hiếm nhất)
const _dots = (pts, c, r = 3) => pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`).join('');
Object.assign(MASCOT_DEF, {
  'll-vang': { fur: '#FFD23F', hi: '#FFF8C9', ol: '#C9930A', muz: '#FFF8DC', iris: '#B8860B', eyes: 'star', mouth: 'open',
    top: `<path d="M44 26L48 4L60 16L70 0L80 16L92 4L96 26Z" fill="#FFB800" stroke="#C9930A" stroke-width="3" stroke-linejoin="round"/><circle cx="70" cy="18" r="4" fill="#FF5C8A"/>`,
    extra: SPARK(14, 44, 1, '#fff') + SPARK(128, 50, .9, '#FFF3A0') + SPARK(18, 128, .8, '#FFF3A0') + SPARK(126, 126, .7, '#fff') },
  'll-cauvong': { fur: '#FFFFFF', hi: '#fff', ol: '#B9A7D8', muz: '#FFFFFF', iris: '#7A5BCF', eyes: 'happy', mouth: 'open', tail: '#FF9FD0',
    patch: ['#FF8FA8', '#FFC078', '#FFE873', '#9BE39B', '#8CCBFF', '#C6A8FF'].map((c, i) => `<rect x="0" y="${20 + i * 9}" width="140" height="9" fill="${c}"/>`).join('') + `<rect x="0" y="74" width="140" height="40" fill="#fff"/>`,
    bodyPatch: ['#FF8FA8', '#FFE873', '#8CCBFF'].map((c, i) => `<rect x="30" y="${100 + i * 5}" width="80" height="5" fill="${c}"/>`).join(''),
    extra: SPARK(14, 50, .9, '#FF9FD0') + SPARK(128, 46, .9, '#8CCBFF') + SPARK(124, 128, .7, '#FFE873') },
  'll-nganha': { fur: '#4A3D8F', hi: '#8E7FE0', ol: '#241B47', muz: '#EDE6FF', iris: '#35D6FF', eyes: 'star', whisk: '#C9B8FF', inner: '#B79CF0', inner2: '#E0D3FF',
    patch: _dots([[30, 40], [52, 34], [88, 30], [108, 44], [24, 62], [116, 64], [70, 42]], '#FFF6A8', 2.6) + SPARK(98, 54, .45, '#fff') + SPARK(40, 52, .4, '#fff'),
    bodyPatch: _dots([[50, 112], [90, 110], [58, 136], [84, 134]], '#FFF6A8', 2.4),
    top: `<path d="M92 6a17 17 0 1 0 14 26a13 13 0 1 1-14-26Z" fill="#FFE873" stroke="#D9B400" stroke-width="2.5"/>`,
    extra: SPARK(14, 46, .9, '#B79CF0') + SPARK(128, 120, .8, '#35D6FF') },
  'll-tuyet': { fur: '#EAF6FF', hi: '#fff', ol: '#7FB0D6', muz: '#FFFFFF', iris: '#2E86E0', eyes: 'open', mouth: 'open', inner: '#BFE3FB', inner2: '#E6F5FF',
    top: `<g stroke="#4FB7FF" stroke-width="3.5" stroke-linecap="round"><path d="M70 2v26M59 8l22 14M81 8L59 22"/></g><circle cx="70" cy="15" r="4" fill="#fff" stroke="#4FB7FF" stroke-width="2"/>`,
    mid: `<path d="M44 101q26 14 52 0v11q-26 12-52 0Z" fill="#5AB0F0" stroke="#2E86E0" stroke-width="2.5" stroke-linejoin="round"/><path d="M84 108l8 26h-14Z" fill="#5AB0F0" stroke="#2E86E0" stroke-width="2.5" stroke-linejoin="round"/>`,
    extra: _dots([[12, 40], [130, 36], [20, 120], [126, 112], [8, 84]], '#fff', 3.4) + SPARK(124, 66, .7, '#BFE3FB') },
  'll-dau': { fur: '#FF8FA8', hi: '#FFD6DE', ol: '#D9547A', muz: '#FFF0F3', iris: '#3E9E50', eyes: 'happy', mouth: 'open',
    patch: _dots([[30, 46], [48, 38], [92, 38], [110, 46], [24, 64], [116, 64]], '#FFF2A8', 2.6),
    bodyPatch: _dots([[48, 112], [92, 112], [44, 130], [96, 130]], '#FFF2A8', 2.6),
    top: `<path d="M70 26Q52 30 42 18Q56 12 64 18Q62 6 70 2Q78 6 76 18Q84 12 98 18Q88 30 70 26Z" fill="#5FC46E" stroke="#3E9E50" stroke-width="3" stroke-linejoin="round"/>`,
    extra: SPARK(14, 48, .8, '#fff') + SPARK(128, 124, .8, '#FFD6DE') }
});
// r: 1 = thường gặp, 2 = mèo siêu nhân (hiếm), 3 = mèo lấp lánh (siêu hiếm)
const PALS = MASCOTS.filter(m => m[0] !== 'balo').map(([id, n]) => ({ id, n, r: id.startsWith('sn-') ? 2 : 1 }))
  .concat([['ll-vang', 'Mèo Vàng Kim'], ['ll-cauvong', 'Mèo Cầu Vồng'], ['ll-nganha', 'Mèo Ngân Hà'], ['ll-tuyet', 'Mèo Tuyết'], ['ll-dau', 'Mèo Dâu Tây']].map(([id, n]) => ({ id, n, r: 3 })));
const palOf = id => PALS.find(p => p.id === id);

const eggEarned = () => Math.floor((S.stars + 5) / 10);
if (!S.egg) { S.egg = { open: Math.max(0, eggEarned() - 3), got: [], out: [] }; save(); } // bé đã học từ trước: tặng sẵn tối đa 3 quả
S.egg.got = S.egg.got.filter(palOf); S.egg.out = (S.egg.out || []).filter(id => S.egg.got.includes(id));
const eggsLeft = () => S.egg.got.length >= PALS.length ? 0 : Math.max(0, eggEarned() - S.egg.open);
const eggNeed = () => { const r = (S.stars + 5) % 10; return 10 - r; }; // còn mấy sao nữa thì có trứng

// quả trứng: k = kiểu màu (0-2 thường, 3 = trứng vàng lấp lánh), crack = mức nứt 0..3
const EGG_C = [['#FFE1EC', '#FF8FB4', '#FFC2D6'], ['#DFF3FF', '#5AB0F0', '#BFE3FB'], ['#E6FBE6', '#5FC46E', '#BFEFC0'], ['#FFE873', '#E0A800', '#FFF6B8']];
const EGG_PATH = 'M70 8C104 8 124 62 124 96C124 130 100 148 70 148C40 148 16 130 16 96C16 62 36 8 70 8Z';
function eggSvg(k = 0, crack = 0) {
  const [a, b, c] = EGG_C[k], id = 'egg' + k;
  const cr = ['', 'M58 30l10 12-9 10 11 10', 'M58 30l10 12-9 10 11 10-8 12 12 8M92 52l-12 10 10 12', 'M58 30l10 12-9 10 11 10-8 12 12 8-6 12M92 52l-12 10 10 12-14 8M30 84l14 6-6 12 14 4'][crack];
  return `<svg viewBox="0 0 140 156"><defs><clipPath id="${id}"><path d="${EGG_PATH}"/></clipPath></defs><ellipse cx="70" cy="149" rx="40" ry="6" fill="#0002"/>
    <path d="${EGG_PATH}" fill="${a}"/><g clip-path="url(#${id})"><path d="M10 100l15-12 15 12 15-12 15 12 15-12 15 12 15-12 15 12v14l-15-12-15 12-15-12-15 12-15-12-15 12-15-12-15 12Z" fill="${b}"/>
      <circle cx="46" cy="62" r="9" fill="${c}"/><circle cx="94" cy="56" r="7" fill="${c}"/><circle cx="70" cy="34" r="6" fill="${c}"/><circle cx="52" cy="132" r="8" fill="${c}"/><circle cx="92" cy="130" r="6" fill="${c}"/>
      <ellipse cx="46" cy="46" rx="12" ry="22" fill="#fff" opacity=".5" transform="rotate(20 46 46)"/></g>
    <path d="${EGG_PATH}" fill="none" stroke="${b}" stroke-width="4"/>${k === 3 ? SPARK(22, 30, 1, '#fff') + SPARK(122, 44, .9, '#FFF6B8') + SPARK(118, 128, .7, '#fff') : ''}
    ${cr ? `<path d="${cr}" fill="none" stroke="#5A4A3A" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>` : ''}</svg>`;
}
// bạn sẽ nở ra: chưa có thì mới chọn; bạn thường dễ gặp hơn bạn hiếm
function eggPick() {
  const rest = PALS.filter(p => !S.egg.got.includes(p.id)), bag = rest.flatMap(p => Array(p.r === 1 ? 6 : p.r === 2 ? 3 : 1).fill(p));
  return pick(bag);
}
// gọi mỗi khi bé có thêm sao: đến mốc thì báo có trứng mới
function eggOnStar() {
  if ((S.stars + 5) % 10 || S.egg.got.length >= PALS.length) return;
  setTimeout(() => { fanfare(); celebrate({ icon: eggSvg(rnd(0, 2)), label: 'Con có một quả trứng! 🥚', big: true, quiet: true }); }, 150);
}
function eggTile() {
  const n = eggsLeft(), all = S.egg.got.length >= PALS.length;
  return `<button class="m-egg" id="m12"><span class="big toy eggic${n ? ' has' : ''}">${eggSvg(n ? 3 : 1)}</span><span class="gt">Trứng bất ngờ<small>${all ? '🏆 Con đã có đủ các bạn mèo' : n ? `🥚 Con có ${n} quả trứng · gõ cho nở` : `Còn ${eggNeed()} ⭐ nữa là có trứng`}</small></span></button>`;
}
function eggHome() {
  const area = frame('Trứng bất ngờ', 'eggs', home);
  const album = () => `<section class="shelf palshelf"><h2>🐱 Các bạn mèo của con (${S.egg.got.length}/${PALS.length})</h2>
    <div class="pals">${PALS.map(p => S.egg.got.includes(p.id) ? `<span class="r${p.r}">${mascot(p.id)}<small>${p.n}</small></span>` : `<span class="lock r${p.r}">${mascot(p.id)}<small>?</small></span>`).join('')}</div>
    <p class="hint">Bạn mèo đã nở có thể ra chơi trong 🏠 Nhà của mèo.</p></section>`;
  const draw = () => {
    const n = eggsLeft();
    if (!n) {
      area.innerHTML = `<div class="eggbox"><div class="eggwait">${eggSvg(1)}</div><h2>${S.egg.got.length >= PALS.length ? 'Con đã có đủ tất cả các bạn mèo! 🏆' : `Còn ${eggNeed()} ⭐ nữa là có trứng mới!`}</h2>
        <div class="row"><button class="pill pri" id="eh">🏠 Về nhà học tiếp</button><button class="pill" id="ep">🐱 Sang nhà của mèo</button></div></div>` + album();
      $('#eh').onclick = home; $('#ep').onclick = petHome;
      return;
    }
    const pal = eggPick(), kind = pal.r === 3 ? 3 : rnd(0, 2);
    area.innerHTML = `<div class="eggbox"><p class="eggleft">🥚 Con có ${n} quả trứng</p><button class="egg" id="egg" aria-label="Gõ vào quả trứng">${eggSvg(kind)}</button>
      <h2 id="et">Con gõ gõ vào quả trứng nhé!</h2><div class="row" id="er"></div></div>` + album();
    const egg = $('#egg'); let k = 0;
    later(() => say('Con gõ vào quả trứng, xem bạn nào ở trong nhé!'), 300);
    egg.onclick = () => {
      if (k > 3) return;
      k++; tone(180 + k * 60, .09, 0, 'triangle', .2); tone(520 + k * 90, .07, .05, 'square', .05);
      if (k <= 3) { egg.innerHTML = eggSvg(kind, k); egg.classList.remove('knock'); void egg.offsetWidth; egg.classList.add('knock'); $('#et').textContent = ['Cốc cốc! Gõ nữa nào!', 'Trứng nứt rồi! Gõ tiếp nhé!', 'Sắp nở rồi! Một lần nữa!'][k - 1]; return; }
      // nở!
      S.egg.open++; S.egg.got.push(pal.id); if (S.egg.out.length < 3) S.egg.out.push(pal.id); save();
      egg.disabled = true; egg.className = 'egg born r' + pal.r; egg.innerHTML = `<i class="shell l"></i><i class="shell r"></i>${mascot(pal.id)}`;
      $('#et').innerHTML = `${pal.r === 3 ? '✨ Bạn mèo lấp lánh siêu hiếm! ✨<br>' : pal.r === 2 ? '⚡ Mèo siêu nhân! ⚡<br>' : ''}Chào bạn <b>${pal.n}</b>!`;
      area.querySelector('.eggleft').textContent = eggsLeft() ? `🥚 Con còn ${eggsLeft()} quả trứng` : '';
      fanfare(); cheer(true); meow(.5, 1.2); celebrate({ bare: true, big: true });
      later(() => say(pal.r === 3 ? 'Oa! Một bạn mèo lấp lánh siêu hiếm!' : 'Oa! Một bạn mèo mới nở ra rồi! Chào bạn nhé!'), 1300);
      $('#er').innerHTML = (eggsLeft() ? `<button class="pill pri" id="en">🥚 Gõ quả nữa</button>` : '') + `<button class="pill ${eggsLeft() ? '' : 'pri'}" id="ep">🏠 Đưa bạn về nhà mèo</button><button class="pill" id="eh">Về trang chủ</button>`;
      area.querySelector('.palshelf').outerHTML = album();
      if ($('#en')) $('#en').onclick = draw;
      $('#ep').onclick = () => { petTab = 'pals'; petHome(); }; $('#eh').onclick = home;
    };
  };
  draw();
}
