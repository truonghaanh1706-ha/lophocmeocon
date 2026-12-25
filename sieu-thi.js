'use strict';
/* ===================== SIÊU THỊ CỦA MÈO =====================
   Mèo nhờ mua vài món: bé nghe, nhớ, đếm rồi bỏ vào giỏ. 3 tuổi: 1 món · 4 tuổi: 2 món · 5 tuổi: 3 món, phiếu tự úp lại, rồi trả tiền.
   Lời mèo ghép từ các đoạn thu sẵn ("Con lấy cho mèo" + "ba quả táo" + …) nên đổi tên món phải sửa cả giong/khen.json. */
const GOODS = [['🍎', 'quả táo'], ['🍌', 'quả chuối'], ['🥛', 'hộp sữa'], ['🥚', 'quả trứng'], ['🥕', 'củ cà rốt'], ['🐟', 'con cá'], ['🧁', 'cái bánh'], ['🍊', 'quả cam'], ['🌽', 'bắp ngô'], ['🍬', 'cái kẹo']];

// nói lần lượt từng đoạn; gọi lại hoặc nói câu khác thì lượt cũ tự dừng
let sayRun = 0;
function sayList(list, each, end) {
  const id = ++sayRun;
  const go = i => {
    if (id !== sayRun) return;
    if (i >= list.length) return end && end();
    each && each(i); say(list[i]); const mine = nid;
    let k = 0;
    const wait = () => {
      if (id !== sayRun || nid !== mine) return; // bé chạm chỗ khác, máy đã nói câu khác
      if ((clip || ttsBusy) && k++ < 60) return later(wait, 90);
      go(i + 1);
    };
    later(wait, S.sound ? 350 : 700);
  };
  go(0);
}

const marketQ = { name: 'Siêu thị của mèo', ic: '🛒', run(area, done) {
  const a = ageNow(), kinds = a === 3 ? 1 : a === 4 ? 2 : 3, max = a === 3 ? 3 : 4;
  const shelf = sample(range(0, GOODS.length), 6), want = sample(shelf, kinds).map(g => [g, rnd(1, max)]), cart = {};
  const talk = () => sayList(['Con lấy cho mèo', ...want.map(([g, n]) => `${VI_NUM[n]} ${GOODS[g][1]}`)]);
  area.querySelector('.q-body')?.remove();
  const d = document.createElement('div'); d.className = 'q-body market';
  d.innerHTML = `<div class="prompt"><button class="spk" aria-label="Nghe lại">🔊</button><span class="order">${want.map(([g, n]) => `<span data-g="${g}" data-n="${n}"><b>${n}</b> ${GOODS[g][0]}</span>`).join('')}</span></div>
    <div class="mshelf">${shelf.map(g => `<button data-g="${g}"><span>${GOODS[g][0]}</span></button>`).join('')}</div>
    <div class="cartrow"><span class="mcat">${petCat('chao')}</span><div class="cart" aria-label="Giỏ hàng"></div></div>
    <div class="opts"><button class="go" disabled>🛒 Đưa cho mèo</button></div>`;
  area.append(d);
  const order = d.querySelector('.order'), box = d.querySelector('.cart'), go = d.querySelector('.go');
  let hid = 0, over = false;
  const peek = () => { // 5 tuổi: xem phiếu một lúc rồi úp lại để bé tập nhớ
    order.classList.remove('hid'); if (a < 5) return;
    const id = ++hid; later(() => { if (id === hid && !over) order.classList.add('hid'); }, 7000);
  };
  d.querySelector('.spk').onclick = order.onclick = () => { if (over) return; peek(); talk(); };
  const total = () => Object.values(cart).reduce((x, y) => x + y, 0);
  const draw = () => {
    box.innerHTML = Object.entries(cart).flatMap(([g, n]) => range(0, n).map(() => `<button data-r="${g}" aria-label="Bỏ ra">${GOODS[g][0]}</button>`)).join('') || '<small>Chạm vào món trên kệ để bỏ vào giỏ</small>';
    go.disabled = !total();
  };
  d.querySelector('.mshelf').onclick = e => {
    const b = e.target.closest('[data-g]'); if (!b || over) return;
    if (total() >= 14) return boop();
    cart[b.dataset.g] = (cart[b.dataset.g] || 0) + 1; tick(); draw();
    if (cart[b.dataset.g] <= 4) say(`${VI_NUM[cart[b.dataset.g]]} ${GOODS[b.dataset.g][1]}`); // đếm cùng bé
  };
  box.onclick = e => { const b = e.target.closest('[data-r]'); if (!b || over) return; if (!--cart[b.dataset.r]) delete cart[b.dataset.r]; boop(); draw(); };
  go.onclick = () => {
    const ok = Object.keys(cart).length === want.length && want.every(([g, n]) => cart[g] === n);
    if (!ok) { wrong(box); hush(); later(() => say('Giỏ hàng chưa đúng. Con xem lại giúp mèo nhé!'), 260); peek(); return; }
    over = true; sayRun++; go.disabled = true; order.classList.remove('hid'); box.classList.add('ok');
    if (a < 5) return finish(done);
    ding(); later(() => payQ(d, done), 900);
  };
  draw(); peek(); later(talk, 300);
} };
// trả tiền bằng xu 1, 2, 5 (xu chơi, không trừ xu nuôi mèo của bé)
function payQ(d, done) {
  const cost = rnd(3, 9), tray = []; let over = false;
  const speak = () => sayList(['Con trả tiền giúp mèo nhé!', `Hết ${VI_NUM[cost]} xu!`]);
  d.innerHTML = `<div class="prompt"><button class="spk" aria-label="Nghe lại">🔊</button><span>Hết <b class="num c1">${cost}</b> xu</span></div>
    <div class="cartrow"><span class="mcat">${petCat('cup')}</span><div class="cart coins"></div><b class="sum">0</b></div>
    <div class="purse">${[1, 2, 5].map(v => `<button data-v="${v}" class="xu x${v}">${v}</button>`).join('')}</div>
    <div class="opts"><button class="go" disabled>💰 Trả tiền</button></div>`;
  const box = d.querySelector('.coins'), sum = d.querySelector('.sum'), go = d.querySelector('.go');
  const tot = () => tray.reduce((x, y) => x + y, 0);
  const draw = () => { box.innerHTML = tray.map((v, i) => `<button data-r="${i}" class="xu x${v}">${v}</button>`).join(''); sum.textContent = tot(); go.disabled = !tray.length; };
  d.querySelector('.spk').onclick = speak;
  d.querySelector('.purse').onclick = e => { const b = e.target.closest('[data-v]'); if (!b || over || tray.length >= 10) return; tray.push(+b.dataset.v); ding(); draw(); };
  box.onclick = e => { const b = e.target.closest('[data-r]'); if (!b || over) return; tray.splice(+b.dataset.r, 1); boop(); draw(); };
  go.onclick = () => {
    if (tot() === cost) { over = true; go.disabled = true; sayRun++; box.classList.add('ok'); return finish(done); }
    const t = tot() > cost ? 'Nhiều xu quá rồi, con bớt lại nhé!' : 'Chưa đủ xu, con thêm nữa nhé!';
    wrong(box); hush(); later(() => say(t), 260);
  };
  draw(); later(speak, 200);
}
const marketTile = () => `<button class="m-market" id="m17"><span class="big toy marketic">🛒<i>${petCat('chao')}</i></span>Siêu thị của mèo<small>Nghe, nhớ, đếm rồi mua giúp mèo</small></button>`;
const marketHome = () => play({ name: 'Siêu thị của mèo', total: 3, run: marketQ.run, endText: 'Con đi chợ giỏi quá!', endSay: 'Con đi chợ giỏi quá!' }, 'market', home);
BARPOSE.market = 'chao';
