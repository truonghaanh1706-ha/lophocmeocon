'use strict';
/* ===================== MÈO THEO MÙA =====================
   Tự nhận ra Tết, Trung thu, Giáng sinh theo ngày trên máy: trang chủ có trang trí và mỗi ngày một món quà (xu nuôi mèo).
   Bố mẹ tắt được trong ⚙️ (S.sea = 0). Ngày dương của Tết và rằm tháng 8 âm lịch Việt Nam ghi sẵn tới 2035. */
const LUNAR = { tet: ['2026-02-17', '2027-02-06', '2028-01-26', '2029-02-13', '2030-02-02', '2031-01-23', '2032-02-11', '2033-01-31', '2034-02-19', '2035-02-08'], thu: ['2026-09-25', '2027-09-15', '2028-10-03', '2029-09-22', '2030-09-12', '2031-10-01', '2032-09-19', '2033-09-08', '2034-09-27', '2035-09-16'] };
const SEASONS = {
  tet: { t: 'Chúc mừng năm mới!', b: 'Chạm để nhận lì xì của mèo', ic: '🧧', deco: ['🌸', '🏮', '🧧', '🌼'], say: 'Chúc mừng năm mới! Mèo lì xì cho con này!' },
  thu: { t: 'Trung thu vui vẻ!', b: 'Chạm để nhận quà của mèo', ic: '🏮', deco: ['🏮', '🌕', '⭐', '🥮'], say: 'Trung thu vui quá! Mèo tặng con quà này!' },
  noel: { t: 'Giáng sinh vui vẻ!', b: 'Chạm để mở quà của mèo', ic: '🎄', deco: ['❄️', '🎄', '🎁', '⭐'], say: 'Giáng sinh vui vẻ! Mèo tặng con quà này!' }
};
if (S.sea === undefined) S.sea = 1;
function seasonNow(d = new Date()) {
  const day = Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5, near = (list, a, b) => list.some(x => { const k = day - Date.parse(x) / 864e5; return k >= -a && k <= b; });
  if (near(LUNAR.tet, 10, 7)) return 'tet';
  if (near(LUNAR.thu, 12, 1)) return 'thu';
  return d.getMonth() === 11 && d.getDate() >= 12 && d.getDate() <= 26 ? 'noel' : '';
}
function seasonBanner() {
  const k = S.sea && seasonNow(), s = SEASONS[k]; if (!s) return '';
  const got = S.seaDay === trainDay();
  return `<div class="deco" aria-hidden="true">${[3, 14, 25, 70, 81, 92].map((x, i) => `<i style="left:${x}%;animation-delay:${-i * .7}s">${s.deco[i % 4]}</i>`).join('')}</div>
    <button class="hbanner ${k}" id="seab"><span class="${got ? '' : 'jig'}">${s.ic}</span><b>${s.t}</b><small>${got ? 'Hôm nay con nhận quà rồi' : s.b}</small></button>`;
}
function bindBanners() {
  if ($('#bedb')) $('#bedb').onclick = () => { tick(); bedHome(); };
  if ($('#seab')) $('#seab').onclick = () => {
    if (S.seaDay === trainDay()) { tick(); return say('Hôm nay con nhận quà rồi. Mai con quay lại nhé!'); }
    S.seaDay = trainDay(); S.pet.spent -= 3; save(); // xu = sao − đã tiêu, nên tặng xu là bớt phần đã tiêu
    const s = SEASONS[seasonNow()] || SEASONS.noel; fanfare(); celebrate({ icon: s.ic, label: '+3 🪙 xu cho mèo', big: true }); say(s.say);
    $('#seab').querySelector('small').textContent = 'Hôm nay con nhận quà rồi'; $('#seab span').className = '';
  };
}
