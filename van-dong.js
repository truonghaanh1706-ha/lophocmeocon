'use strict';
/* ===================== MÈO BẢO, BÉ LÀM =====================
   Bé rời màn hình để vận động: mèo làm mẫu và đếm to, bé làm theo; hoặc bé đi tìm một món đồ trong nhà.
   Web không nhìn thấy bé nên không chấm đúng/sai: bé làm xong thì tự chạm nút báo mèo.
   Nút báo xong chỉ hiện sau khi mèo đếm hết (hoặc sau vài giây đi tìm) để bé không bấm bừa.
   Mọi lời nói ở đây đều thu sẵn (giong/khen.json): sửa chữ thì phải sửa cả ở đó rồi chạy tao-khen.py. */
// t: lời mèo · ic: hình · mv: kiểu mèo làm mẫu (style.css .mv-…) · n: số lần đếm (không có n = đi tìm đồ) · a: từ mấy tuổi
const MOVES = [
  { t: 'Con nhảy như bạn ếch, năm cái nào!', ic: '🐸', mv: 'hop', n: 5, a: 3 },
  { t: 'Con dang tay, vỗ cánh như bạn chim nhé!', ic: '🐦', mv: 'flap', n: 6, a: 3 },
  { t: 'Con dậm chân thật to như bạn voi nào!', ic: '🐘', mv: 'stomp', n: 6, a: 3 },
  { t: 'Con lắc lư như bạn gấu nhé!', ic: '🐻', mv: 'sway', n: 6, a: 3 },
  { t: 'Con giơ hai tay thật cao, rồi hạ xuống nhé!', ic: '🙌🏻', mv: 'reach', n: 5, a: 3 },
  { t: 'Con vỗ tay thật to nào!', ic: '👏🏻', mv: 'clap', n: 6, a: 3 },
  { t: 'Con hít vào thật sâu, rồi thở ra thật chậm nhé!', ic: '🌬️', mv: 'breath', n: 3, a: 3, ms: 3600 },
  { t: 'Con ngồi xuống, rồi đứng lên nhé!', ic: '🐥', mv: 'squat', n: 5, a: 4, ms: 1900 },
  { t: 'Con cúi xuống, chạm tay vào ngón chân nhé!', ic: '🦒', mv: 'bow', n: 5, a: 4, ms: 1900 },
  { t: 'Con đứng im như bức tượng, mèo đếm nhé!', ic: '🗿', mv: 'still', n: 5, a: 4 },
  { t: 'Con đứng một chân, mèo đếm đến năm nhé!', ic: '🦩', mv: 'still', n: 5, a: 5 },
  { t: 'Con nhảy như bạn thỏ, mười cái nào!', ic: '🐰', mv: 'hop', n: 10, a: 5 },
  { t: 'Con tìm một thứ màu đỏ trong nhà nhé!', ic: '🔴', a: 3 },
  { t: 'Con tìm một thứ màu vàng trong nhà nhé!', ic: '🟡', a: 3 },
  { t: 'Con tìm một thứ màu xanh trong nhà nhé!', ic: '🔵', a: 3 },
  { t: 'Con tìm một thứ thật mềm nhé!', ic: '🧸', a: 3 },
  { t: 'Con tìm một đồ vật hình tròn nhé!', ic: '⭕', a: 4 },
  { t: 'Con tìm một thứ to hơn con nhé!', ic: '🚪', a: 4 },
  { t: 'Con tìm hai thứ giống hệt nhau nhé!', ic: '🧦', a: 5 }
];
const DEM = ['Một!', 'Hai!', 'Ba!', 'Bốn!', 'Năm!', 'Sáu!', 'Bảy!', 'Tám!', 'Chín!', 'Mười!'];
const ageNow = () => S.age || 4; // bố mẹ chưa chọn tuổi thì lấy mức giữa

// chờ mèo nói xong (file thu sẵn hoặc giọng máy) rồi mới làm tiếp; tắt tiếng thì chờ đủ thời gian đọc
function waitSay(fn, ms = 700) {
  let k = 0;
  const t = () => { if ((clip || ttsBusy) && k++ < 70) return later(t, 120); fn(); };
  later(t, S.sound ? ms : 1800);
}

const moveRun = m => (area, done) => {
  const p = prompt(area, m.t, m.t), seek = !m.n;
  p.stage.classList.add('mvstage');
  p.stage.innerHTML = `<span class="mvic">${m.ic}</span><div class="mvcat ${seek ? 'mv-seek' : ''}">${seek ? pose('tuduy') : petCat('dung')}</div><b class="mvn" aria-live="polite">${seek ? '🔎' : ''}</b>`;
  const cat = p.stage.querySelector('.mvcat'), num = p.stage.querySelector('.mvn'), spk = area.querySelector('.q-body .spk');
  let run = 0; // đổi khi nghe lại, để lần đếm cũ tự dừng
  const ready = () => {
    if (p.opts.querySelector('.go')) return;
    const b = mkBtn(seek ? '🙌🏻 Con tìm thấy rồi!' : '✔ Con làm xong rồi!', 'go');
    b.onclick = () => { run++; b.disabled = true; hush(); streak = 0; finish(done); };
    p.opts.append(b);
  };
  const count = () => {
    const id = ++run; let k = 0;
    const step = () => {
      if (id !== run) return;
      if (k >= m.n) { num.textContent = '👍🏻'; cat.className = 'mvcat'; ready(); return; }
      cat.className = 'mvcat'; void cat.offsetWidth; cat.style.setProperty('--ms', (m.ms || 1250) + 'ms'); cat.classList.add('mv-' + m.mv);
      num.textContent = ++k; num.classList.remove('hop'); void num.offsetWidth; num.classList.add('hop');
      say(DEM[k - 1]); later(step, m.ms || 1250);
    };
    waitSay(() => { if (id === run) step(); });
  };
  spk.onclick = () => { say(m.t); if (!seek) { num.textContent = ''; count(); } };
  if (seek) {
    later(ready, 6000);
    later(() => { if (!p.opts.querySelector('.go:disabled')) say('Con tìm được chưa nào?'); }, 25000);
  } else count();
};
// n việc hợp tuổi, kind: 'act' vận động | 'find' đi tìm đồ | trống: xen kẽ (việc cuối là đi tìm đồ)
function movePick(n, kind) {
  const ok = MOVES.filter(m => m.a <= ageNow()), act = ok.filter(m => m.n), find = ok.filter(m => !m.n);
  const list = kind === 'act' ? sample(act, n) : kind === 'find' ? sample(find, n) : [...sample(act, n - 1), ...sample(find, 1)];
  return list.map(m => ({ name: m.t, run: moveRun(m) }));
}

const moveTile = () => `<button class="m-move" id="m14"><span class="big toy movic">${petCat('dung')}</span>Mèo bảo bé làm<small>Nhảy, múa, đi tìm đồ quanh nhà</small></button>`;
function moveHome() {
  const area = frame('Mèo bảo, bé làm', 'move', home);
  area.innerHTML = `<div class="mvintro"><div class="mvcat mv-idle">${petCat('dung')}</div>
      <p>Con đứng chỗ rộng, để máy xuống, rồi làm theo mèo nhé!</p></div>
    <div class="bigpick"><button data-k="act"><span>🤸🏻</span>Vận động</button><button data-k="find"><span>🔎</span>Đi tìm đồ</button><button data-k="" class="pri"><span>🎲</span>Cả hai</button></div>
    <p class="hint" style="text-align:center">Bố mẹ dọn chỗ chơi thoáng và ở gần bé nhé.</p>`;
  area.onclick = e => {
    const b = e.target.closest('[data-k]'); if (!b) return;
    tick(); const k = b.dataset.k;
    play({ name: 'Mèo bảo, bé làm', get seq() { return this._s || (this._s = movePick(k === 'find' ? 3 : 4, k)); }, onEnd() { this._s = null; }, total: k === 'find' ? 3 : 4,
      endText: 'Con khỏe quá!', endSay: 'Con khỏe quá! Con uống một ngụm nước nhé!' }, 'move', moveHome);
  };
  later(() => say('Con đứng chỗ rộng, để máy xuống, rồi làm theo mèo nhé!'), 300);
}
