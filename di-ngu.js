'use strict';
/* ===================== GIỜ ĐI NGỦ =====================
   Màn hình tối dịu → mèo kể một chuyện ngắn → hít thở → mèo ngủ và web dừng ở đó.
   Bố mẹ giữ nút 3 giây để mở lại. S.night = giờ web tự thức dậy (5 giờ sáng; ngủ trưa thì 90 phút). */
const BED = [
  { n: 'Mèo con tìm mặt trăng', ic: '🌝', s: [['🐱 🪟', 'Mèo con nhìn ra cửa sổ, không thấy mặt trăng đâu cả.'], ['🐱 🦉', 'Mèo con hỏi bạn cú. Bạn cú bảo: trăng đang ngủ sau đám mây đấy.'], ['🐱 ☁️', 'Mèo con khẽ gọi: trăng ơi, chúc trăng ngủ ngon nhé!'], ['☁️ 🌕', 'Đám mây từ từ trôi đi. Trăng hiện ra, tròn và sáng dịu.'], ['🌕 😴', 'Mèo con mỉm cười, nằm xuống, và ngủ thật ngon.']] },
  { n: 'Cừu nhỏ đếm sao', ic: '🐑', s: [['🐑 ✨', 'Cừu nhỏ nằm trên đồng cỏ, nhìn lên bầu trời đầy sao.'], ['⭐ ⭐ ⭐', 'Cừu nhỏ đếm: một ngôi sao, hai ngôi sao, ba ngôi sao.'], ['🍃 🌾', 'Gió thổi thật nhẹ. Cỏ mềm như một tấm chăn.'], ['🐑 🐑', 'Cừu mẹ nằm xuống bên cạnh, ủ ấm cho cừu nhỏ.'], ['🐑 💤', 'Cừu nhỏ nhắm mắt lại. Các ngôi sao canh cho cừu ngủ.']] },
  { n: 'Con thuyền giấc mơ', ic: '⛵', s: [['⛵ 🌙', 'Có một con thuyền nhỏ, trôi trên dòng sông êm.'], ['🐰 🐻 🐱', 'Thuyền chở bạn thỏ, bạn gấu, và cả mèo con nữa.'], ['🌊 🐰', 'Sóng vỗ nhè nhẹ. Bạn thỏ ngáp một cái thật dài.'], ['🐻 💤', 'Bạn gấu ôm chiếc gối mềm, rồi ngủ lúc nào không hay.'], ['⛵ 💤', 'Con thuyền trôi vào giấc mơ. Chúc cả nhà ngủ ngon.']] }
];
const isNight = (h = new Date().getHours()) => h >= 19 || h < 5;
const bedWake = () => { const d = new Date(); if (!isNight(d.getHours())) return Date.now() + 90 * 60000; if (d.getHours() >= 19) d.setDate(d.getDate() + 1); d.setHours(5, 0, 0, 0); return +d; };
const bedBanner = () => isNight() ? `<button class="hbanner night" id="bedb"><span>🌙</span>Tối rồi, nghe mèo kể chuyện đi ngủ nhé!</button>` : '';

// show() xoá mọi .overlay, nên màn này luôn được gắn SAU khi về trang chủ
function bedScreen(html) {
  home('quiet'); tok++; stopMusic(); hush();
  const d = document.createElement('div'); d.id = 'sleep'; d.className = 'overlay';
  d.innerHTML = `<div class="nsky">${range(0, 26).map(i => `<i style="left:${rnd(2, 97)}%;top:${rnd(3, 60)}%;animation-delay:${i * .37}s"></i>`).join('')}</div><div class="nin">${html}</div>`;
  document.body.append(d); app.inert = true; return d;
}
const bedOut = to => { hush(); tok++; airId++; app.inert = false; lastAct = Date.now(); to(); };
function bedHome() {
  const d = bedScreen(`<div class="ncat">${pose('doc')}</div><h2>Con muốn nghe chuyện nào?</h2><div class="nbooks">${BED.map((b, i) => `<button data-i="${i}"><span>${b.ic}</span>${b.n}</button>`).join('')}</div><button class="nback">◀ Quay lại</button>`);
  d.querySelector('.nbooks').onclick = e => { const b = e.target.closest('[data-i]'); if (b) bedTell(BED[+b.dataset.i]); };
  d.querySelector('.nback').onclick = () => bedOut(nookHome);
  later(() => say('Tối rồi! Mèo kể chuyện cho con nghe, rồi mình cùng đi ngủ nhé!'), 400);
}
function bedTell(B) {
  const d = bedScreen(`<div class="npic"></div><p class="ntext"></p><button class="nback">◀ Quay lại</button>`), pic = d.querySelector('.npic'), tx = d.querySelector('.ntext');
  d.querySelector('.nback').onclick = () => bedOut(bedHome);
  let k = 0;
  const step = () => {
    if (k >= B.s.length) return air();
    const [e, t] = B.s[k++]; pic.innerHTML = e.split(' ').map(x => `<span>${x}</span>`).join(''); tx.textContent = t;
    say(t); waitSay(() => later(step, 1300), S.sound ? 900 : 4000);
  };
  const air = () => {
    pic.innerHTML = `<div class="nmoon"></div>`; tx.textContent = 'Mình cùng hít thở thật nhẹ nhé.'; say(tx.textContent);
    waitSay(() => breathe(pic.firstChild, tx, 4, () => bedSleep()), 900);
  };
  later(step, 700);
}
function bedSleep(again) {
  if (!again) { S.night = bedWake(); S.use = 0; save(); }
  const d = bedScreen(`<div class="ncat">${pose('ngu')}</div><h2>Chúc con ngủ ngon!</h2><p>Mèo con ngủ rồi. Mai gặp lại nhé 💤</p><button class="nskip">Bố mẹ: giữ nút này 3 giây để mở lại</button>`);
  d.classList.add('deep');
  if (!again) later(() => say('Chúc con ngủ ngon. Mai gặp lại con nhé!'), 400);
  const b = d.querySelector('.nskip'); let hold = 0;
  const wake = () => { clearInterval(iv); clearTimeout(hold); S.night = 0; save(); bedOut(() => home()); };
  b.onpointerdown = e => { e.preventDefault(); b.classList.add('on'); hold = setTimeout(wake, 3000); };
  b.onpointerup = b.onpointerleave = b.onpointercancel = () => { b.classList.remove('on'); clearTimeout(hold); };
  b.oncontextmenu = e => e.preventDefault();
  const iv = setInterval(() => { if (!d.isConnected) return clearInterval(iv); if (Date.now() > S.night) wake(); }, 5000);
}
// đóng mở lại web giữa giờ ngủ thì mèo vẫn đang ngủ
window.addEventListener('load', () => { if (S.night > Date.now()) bedSleep(true); });
