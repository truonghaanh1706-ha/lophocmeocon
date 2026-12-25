'use strict';
/* ===================== GIỜ NGHỈ MẮT =====================
   Đếm thời gian bé thật sự dùng web. Đủ S.rest phút thì mèo buồn ngủ, rủ bé nghỉ REST_MIN phút.
   Ưu tiên nghỉ lúc vừa xong một lượt / về trang chủ; quá 5 phút mà chưa có lúc nghỉ thì mới dừng giữa chừng. */
const REST_MIN = 3;
if (![0, 15, 20, 30].includes(S.rest)) S.rest = 20;
S.use = S.use || 0; S.useAt = S.useAt || Date.now(); S.restEnd = S.restEnd || 0;
let lastAct = Date.now();
['pointerdown', 'pointermove', 'keydown'].forEach(t => document.addEventListener(t, () => { lastAct = Date.now(); }, true));
const restDue = (extra = 0) => S.rest > 0 && S.use >= (S.rest + extra) * 60000;

function restCheck(ms = 0) { // gọi ở các lúc nghỉ tự nhiên
  if (S.restEnd > Date.now() || !restDue()) return;
  later(() => { if (!$('.overlay')) startRest(); }, ms);
}
let restTick = Date.now();
setInterval(() => {
  const now = Date.now(), dt = Math.min(now - restTick, 10000); restTick = now;
  if ($('#rest')) return;
  if (now - S.useAt > 5 * 60000) S.use = 0; // bé đã tự nghỉ hơn 5 phút
  const busy = !document.hidden && (now - lastAct < 90000 || $('.tv')); // đang xem phim cũng tính
  if (busy) { S.use += dt; S.useAt = now; save(); }
  if (busy && restDue(5) && !$('.overlay') && !$('.timer')) startRest(); // không cắt ngang lượt chơi game đang đếm giờ
}, 5000);

const REST_TIPS = [['🪟', 'Con nhìn ra cửa sổ, tìm thứ ở xa thật xa nhé!'], ['💧', 'Con uống một ngụm nước nhé!'], ['🙆🏻', 'Con vươn vai thật cao nào!'],
  ['🙈', 'Con nhắm mắt lại, đếm đến mười nhé!'], ['🤸🏻', 'Con đứng dậy nhảy như bạn thỏ nào!'], ['🤗', 'Con chạy đi ôm bố mẹ một cái nhé!'],
  // lấy từ trò Mèo bảo, bé làm
  ['🐘', 'Con dậm chân thật to như bạn voi nào!'], ['🐦', 'Con dang tay, vỗ cánh như bạn chim nhé!'], ['🌬️', 'Con hít vào thật sâu, rồi thở ra thật chậm nhé!'], ['🔴', 'Con tìm một thứ màu đỏ trong nhà nhé!']];
function startRest() {
  if ($('#rest')) return;
  if (S.restEnd < Date.now()) S.restEnd = Date.now() + REST_MIN * 60000;
  save(); home('quiet'); tok++; stopMusic(); hush();
  const d = document.createElement('div'); d.id = 'rest';
  d.innerHTML = `<div class="restin"><div class="restcat">${pose('ngu')}</div><h2>Mèo con buồn ngủ rồi!</h2><p>Mình cho mắt nghỉ một chút nhé</p>
    <div class="resttip"></div><div class="restclock"></div>
    <button class="pill pri" id="restgo" hidden>🌞 Mèo dậy rồi, chơi tiếp thôi!</button>
    <button id="restskip">Bố mẹ: giữ nút này 3 giây để bỏ qua</button></div>`;
  document.body.append(d); app.inert = true;
  const [tip, clock, go, skip] = ['.resttip', '.restclock', '#restgo', '#restskip'].map(s => d.querySelector(s));
  let i = -1, awake = false;
  const tips = [REST_TIPS[0], ...shuffle(REST_TIPS.slice(1))]; // nhìn xa trước, còn lại mỗi lần một khác
  const nextTip = () => { i = (i + 1) % tips.length; tip.innerHTML = `<span>${tips[i][0]}</span>${tips[i][1]}`; if (i || audioOK) say(tips[i][1]); };
  const end = () => { clearInterval(iv); clearTimeout(t0); clearTimeout(hold); S.use = 0; S.useAt = Date.now(); S.restEnd = 0; save(); hush(); d.remove(); app.inert = false; lastAct = Date.now(); home('quiet'); };
  const tick = () => {
    const left = S.restEnd - Date.now(), s = Math.max(0, Math.ceil(left / 1000));
    clock.textContent = `😴 ${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
    if (left <= 0 && !awake) {
      awake = true; clearInterval(iv); clearTimeout(t0); S.use = 0; S.useAt = Date.now(); S.restEnd = 0; save();
      d.classList.add('awake'); d.querySelector('.restcat').innerHTML = pose('chao'); d.querySelector('h2').textContent = 'Mèo con dậy rồi!'; d.querySelector('p').textContent = 'Mắt con khỏe rồi đấy';
      tip.remove(); clock.remove(); skip.remove(); go.hidden = false; jingle(); say('Mèo con dậy rồi! Mình chơi tiếp thôi!');
    } else if (left > 0 && s % 30 === 0 && s < REST_MIN * 60) nextTip();
  };
  const t0 = setTimeout(() => { if (i < 1) say('Mèo con buồn ngủ rồi. Mình cho mắt nghỉ một chút nhé!'); }, 400);
  let hold = 0;
  skip.onpointerdown = e => { e.preventDefault(); skip.classList.add('on'); hold = setTimeout(end, 3000); };
  skip.onpointerup = skip.onpointerleave = skip.onpointercancel = () => { skip.classList.remove('on'); clearTimeout(hold); };
  skip.oncontextmenu = e => e.preventDefault();
  go.onclick = end;
  const iv = setInterval(tick, 1000);
  tip.innerHTML = `<span>${tips[0][0]}</span>${tips[0][1]}`; i = 0; tick();
}
// tải lại trang trong giờ nghỉ thì vẫn nghỉ tiếp
window.addEventListener('load', () => { if (S.rest && S.restEnd > Date.now()) startRest(); });
