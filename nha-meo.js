'use strict';
/* ===================== NHÀ CỦA MÈO =====================
   Mỗi ⭐ bé kiếm được cũng là 1 🪙 xu để nuôi mèo. Tiêu xu KHÔNG làm mất sao, sticker hay lượt chơi.
   Mèo đói dần (4 giờ bớt 1 tim) nhưng luôn còn ít nhất 1 tim: mèo không bao giờ ốm hay giận bé. */
const PET_NEW = () => ({ spent: 0, full: 3, at: Date.now(), own: ['luoitrai', 'w-kem'], hat: 'luoitrai', neck: '', face: '', cape: '', wall: 'w-kem', on: [] });
S.pet = Object.assign(PET_NEW(), S.pet);
const coins = () => Math.max(0, S.stars - S.pet.spent);
const PET_MAX = 5;
const petFull = () => Math.max(1, S.pet.full - Math.floor((Date.now() - S.pet.at) / (4 * 36e5)));

const FOODS = [['🥛', 'ly sữa', 2, 1], ['🐟', 'con cá', 4, 2], ['🍗', 'đùi gà', 5, 3], ['🍰', 'bánh ngọt', 6, 3]];
const _top = id => MASCOT_DEF[id].top;
// đồ mặc: slot hat (mũ) | face (kính, mặt nạ) | neck (cổ) | cape (áo choàng, thay cho ba lô). Vẽ trong hệ toạ độ của kitty()
const WEAR = [
  { id: 'luoitrai', slot: 'hat', n: 'mũ lưỡi trai', p: 0, svg: MASCOT_DEF.balo.top },
  { id: 'no', slot: 'hat', n: 'nơ hồng', p: 10, svg: _top('trang') },
  { id: 'hoa', slot: 'hat', n: 'bông hoa cài', p: 10, svg: _top('tam') },
  { id: 'hoasi', slot: 'hat', n: 'mũ họa sĩ', p: 20, svg: _top('hoasi') },
  { id: 'tainghe', slot: 'hat', n: 'tai nghe', p: 30, svg: _top('bacha') },
  { id: 'cunhan', slot: 'hat', n: 'mũ học trò', p: 35, svg: _top('hoc').slice(_top('hoc').indexOf('<g transform')) },
  { id: 'vuongmien', slot: 'hat', n: 'vương miện', p: 50, svg: _top('congchua') },
  { id: 'kinh', slot: 'face', n: 'mắt kính', p: 15, svg: _top('hoc').slice(0, _top('hoc').indexOf('<g transform')) },
  { id: 'matna', slot: 'face', n: 'mặt nạ siêu nhân', p: 20, patch: HERO_MASK('#3D8BD0') },
  { id: 'choangdo', slot: 'cape', n: 'áo choàng siêu nhân', p: 30, back: HERO_CAPE('#F0573E', '#C23A25'), svg: HERO_TIE('#FFD23F', '#D99A00') },
  { id: 'choangtim', slot: 'cape', n: 'áo choàng tia chớp', p: 30, back: HERO_CAPE('#7A5BCF', '#563A9F'), svg: HERO_TIE('#FFD23F', '#D99A00') },
  { id: 'chuong', slot: 'neck', n: 'chuông vàng', p: 15, svg: MASCOT_DEF.den.mid },
  { id: 'khan', slot: 'neck', n: 'khăn quàng đỏ', p: 20, svg: MASCOT_DEF.muop.mid }
];
const WALLS = [['w-kem', 'tường vàng kem', 0, '#FFF0CC', '#FFE3A6'], ['w-hong', 'tường hồng', 10, '#FFE0EC', '#FFCBDF'], ['w-xanh', 'tường xanh', 10, '#D8F0FF', '#BFE3FB'], ['w-tim', 'tường tím', 10, '#E9E0FF', '#D8CAFB']];
// đồ trang trí phòng 800×480 (sàn từ y = 330). box: khung cắt để làm hình trong cửa hàng
const DECOR = [
  { id: 'len', n: 'cuộn len', p: 8, box: [560, 385, 110, 80], svg: `<path d="M640 446q26 14 44-4" stroke="#E8508F" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="612" cy="426" r="30" fill="#FF7EB6"/><path d="M588 412q26-14 48 4M584 428q28-14 56 4M592 446q20-16 44-4M604 398q-16 26 0 56M622 398q12 28-2 56" stroke="#E2558F" stroke-width="3.5" fill="none" stroke-linecap="round"/>` },
  { id: 'tham', n: 'tấm thảm', p: 10, box: [200, 370, 400, 100], floor: 1, svg: `<ellipse cx="400" cy="420" rx="190" ry="42" fill="#9B7FE0"/><ellipse cx="400" cy="420" rx="160" ry="33" fill="#C9B8FF"/><ellipse cx="400" cy="420" rx="120" ry="23" fill="#EDE6FF"/>` },
  { id: 'cay', n: 'chậu cây', p: 15, box: [16, 205, 130, 170], svg: `<g fill="#5FC46E" stroke="#3E9E50" stroke-width="3"><path d="M78 310Q26 290 30 240Q76 252 78 310Z"/><path d="M82 310Q134 288 132 236Q84 250 82 310Z"/><path d="M80 312Q50 250 80 214Q110 250 80 312Z"/></g><path d="M46 304h68l-9 62h-50Z" fill="#F08A5B" stroke="#CC6A3E" stroke-width="3" stroke-linejoin="round"/><rect x="40" y="296" width="80" height="16" rx="6" fill="#FFA778" stroke="#CC6A3E" stroke-width="3"/>` },
  { id: 'tranh', n: 'bức tranh', p: 15, box: [160, 75, 130, 110], svg: `<rect x="168" y="84" width="112" height="90" rx="8" fill="#B07A45"/><rect x="178" y="94" width="92" height="70" rx="3" fill="#BFE9FF"/><circle cx="250" cy="112" r="9" fill="#FFD23F"/><path d="M178 164v-20q22-24 46 0q22-20 46-2v22Z" fill="#69C779"/>` },
  { id: 'gau', n: 'gấu bông', p: 20, box: [146, 340, 124, 124], svg: `<g fill="#C98B55" stroke="#9A6230" stroke-width="3"><circle cx="184" cy="362" r="11"/><circle cx="228" cy="362" r="11"/><ellipse cx="206" cy="428" rx="30" ry="28"/><ellipse cx="174" cy="418" rx="10" ry="15" transform="rotate(28 174 418)"/><ellipse cx="238" cy="418" rx="10" ry="15" transform="rotate(-28 238 418)"/><circle cx="206" cy="380" r="30"/><ellipse cx="184" cy="450" rx="14" ry="10"/><ellipse cx="228" cy="450" rx="14" ry="10"/></g><ellipse cx="206" cy="390" rx="13" ry="10" fill="#FFE6C2"/><circle cx="195" cy="375" r="3.5" fill="#2B2238"/><circle cx="217" cy="375" r="3.5" fill="#2B2238"/><ellipse cx="206" cy="386" rx="5" ry="3.5" fill="#2B2238"/>` },
  { id: 'co', n: 'dây cờ', p: 20, box: [240, 0, 320, 90], svg: `<path d="M0 14Q200 74 400 26T800 14" stroke="#B07A45" stroke-width="4" fill="none"/>${[[60, 28], [150, 43], [240, 47], [330, 40], [420, 23], [510, 14], [600, 7], [690, 6]].map(([x, y], i) => `<path d="M${x} ${y}h44l-22 38Z" fill="${['#F26D6D', '#FFD23F', '#5AB0F0', '#69C779'][i % 4]}"/>`).join('')}` },
  { id: 'beca', n: 'bể cá', p: 30, box: [636, 225, 148, 150], svg: `<rect x="650" y="334" width="120" height="34" rx="6" fill="#B07A45"/><rect x="654" y="240" width="112" height="96" rx="12" fill="#BFE9FF" stroke="#5AB0F0" stroke-width="4"/><path d="M656 262h108v62q0 10-10 10h-88q-10 0-10-10Z" fill="#7CCBF7"/><path d="M656 322q28-10 54 0t54 0v2q0 10-10 10h-88q-10 0-10-10Z" fill="#FFE3A6"/><path d="M746 322q-10-18 0-32q8-14 0-22" stroke="#43A85A" stroke-width="5" fill="none" stroke-linecap="round"/><g class="pet-swim"><path d="M706 292l14-9v18Z" fill="#F07A2E"/><ellipse cx="694" cy="292" rx="15" ry="10" fill="#FF9A4D"/><circle cx="686" cy="290" r="2.5" fill="#2B2238"/></g><circle cx="676" cy="274" r="3" fill="#fff"/><circle cx="670" cy="284" r="2" fill="#fff"/>` },
  { id: 'den', n: 'đèn ngôi sao', p: 40, box: [540, 60, 110, 120], svg: `<path d="M595 0V84" stroke="#B07A45" stroke-width="4"/><circle cx="595" cy="122" r="50" fill="#FFF3B0" opacity=".7"/><path d="M595 80l12 27 30 3-22 20 6 29-26-15-26 15 6-29-22-20 30-3Z" fill="#FFD23F" stroke="#E0A800" stroke-width="3" stroke-linejoin="round"/>` }
];

// mèo với đúng bộ đồ bé đã chọn
function petCat(pid = 'chao', o = S.pet) {
  const it = s => WEAR.find(x => x.id === o[s]) || {}, w = s => it(s).svg || '', cape = it('cape').back;
  return kitty(Object.assign({}, POSE_BASE, POSES[pid], { id: 'pet-' + pid, top: w('hat') + w('face'), mid: (cape ? w('cape') : MASCOT_DEF.balo.mid) + w('neck'),
    back: cape || MASCOT_DEF.balo.back, patch: (it('face').patch || '') + MASCOT_DEF.balo.patch }));
}
const petRoom = () => {
  const w = WALLS.find(x => x[0] === S.pet.wall) || WALLS[0], on = DECOR.filter(d => S.pet.on.includes(d.id));
  const put = l => l.map(d => `<g>${d.svg}</g>`).join('');
  return `<svg viewBox="0 0 800 480" class="room"><rect width="800" height="340" fill="${w[3]}"/>${range(0, 10).map(i => `<rect x="${i * 80 + 20}" width="40" height="340" fill="${w[4]}" opacity=".45"/>`).join('')}
    <rect x="322" y="70" width="156" height="150" rx="14" fill="#fff" stroke="#D9A86A" stroke-width="8"/><rect x="334" y="82" width="132" height="126" rx="6" fill="#BFE9FF"/><circle cx="436" cy="112" r="15" fill="#FFD23F"/><path d="M334 208v-26q34-30 66-6q36-22 66 2v30Z" fill="#8ED68A"/><path d="M400 82v126M334 146h132" stroke="#fff" stroke-width="7"/>
    <rect y="330" width="800" height="150" fill="#E9B98A"/><rect y="326" width="800" height="12" fill="#fff"/><path d="M0 380H800M0 430H800M130 338v42M420 338v42M690 338v42M260 380v50M560 380v50M100 430v50M460 430v50M720 430v50" stroke="#D9A372" stroke-width="3"/>
    ${artRoom()}${put(on.filter(d => d.floor))}${put(on.filter(d => !d.floor))}</svg>`;
};

let petTab = 'food';
function petHome() {
  const area = frame('Nhà của mèo', 'pet', home);
  area.innerHTML = `<div class="petroom"><div id="room"></div><div class="petpals" id="pals"></div><button class="petcat" id="cat" aria-label="Vuốt ve mèo"></button><div class="petsay" hidden></div></div>
    <div class="petbar"><span id="hearts"></span><span class="coin">🪙 <b id="coin"></b></span></div>
    <div class="chips pettabs">${[['food', '🍗 Cho ăn'], ['wear', '👒 Quần áo'], ['room', '🛋️ Trang trí'], ['pals', '🐱 Bạn mèo']].map(([k, t]) => `<button data-tab="${k}">${t}</button>`).join('')}</div>
    <div class="petshop"></div><p class="hint" style="text-align:center">Mỗi ⭐ con học được là thêm 1 🪙 · mua đồ không làm mất sao và sticker</p>`;
  const cat = $('#cat'), bubble = area.querySelector('.petsay'), shop = area.querySelector('.petshop');
  let busy = false, talkId = 0;
  const mood = () => petFull() >= 4 ? 'tim' : petFull() <= 1 ? 'sai' : 'chao';
  const catDraw = p => { cat.innerHTML = petCat(p || mood()); };
  const talk = (t, speak = t) => { const id = ++talkId; bubble.textContent = t; bubble.hidden = false; say(speak); setTimeout(() => { if (id === talkId) bubble.hidden = true; }, 3200); };
  const bar = () => { $('#hearts').textContent = '❤️'.repeat(petFull()) + '🤍'.repeat(PET_MAX - petFull()); $('#hearts').setAttribute('aria-label', `Mèo no ${petFull()} trên ${PET_MAX}`); $('#coin').textContent = coins(); };
  const pay = p => {
    if (coins() < p) { boop(); talk(`Cần thêm ${p - coins()} xu nữa! Mình đi học nhé`, 'Con chưa đủ xu. Mình đi học thêm để có xu nhé!'); return false; }
    S.pet.spent += p; return true;
  };
  const card = (attr, pic, name, price, state) => `<button class="petitem ${state || ''} ${!state && coins() < price ? 'poor' : ''}" ${attr}><span class="pic">${pic}</span><b>${name}</b><small>${state === 'on' ? '✅ Đang dùng' : state === 'own' ? 'Đã có' : `🪙 ${price}`}</small></button>`;
  const st = (id, on) => on ? 'on' : S.pet.own.includes(id) || S.egg.got.includes(id) ? 'own' : '';
  const drawShop = () => {
    area.querySelectorAll('[data-tab]').forEach(b => b.classList.toggle('on', b.dataset.tab === petTab));
    shop.innerHTML = petTab === 'food' ? FOODS.map((f, i) => card(`data-food="${i}"`, f[0], f[1], f[2])).join('')
      : petTab === 'wear' ? WEAR.map(w => card(`data-wear="${w.id}"`, petCat('chao', { [w.slot]: w.id }), w.n, w.p, st(w.id, S.pet[w.slot] === w.id))).join('')
      : petTab === 'pals' ? (S.egg.got.length ? S.egg.got.map(id => card(`data-pal="${id}"`, mascot(id), palOf(id).n, 0, st(id, S.egg.out.includes(id)))).join('')
        : `<p class="hint nopal">Con chưa có bạn mèo nào. Học thêm để có 🥚 trứng, gõ cho trứng nở ra bạn mèo nhé!</p>`)
      : DECOR.map(d => card(`data-decor="${d.id}"`, `<svg viewBox="${d.box.join(' ')}">${d.svg}</svg>`, d.n, d.p, st(d.id, S.pet.on.includes(d.id)))).join('')
        + WALLS.map(w => card(`data-wall="${w[0]}"`, `<i style="background:repeating-linear-gradient(90deg, ${w[3]} 0 12px, ${w[4]} 12px 24px)"></i>`, w[1], w[2], st(w[0], S.pet.wall === w[0]))).join('');
    if (petTab === 'pals') shop.querySelectorAll('.petitem').forEach(b => { b.querySelector('small').textContent = b.classList.contains('on') ? '✅ Đang ra chơi' : 'Chạm để rủ ra chơi'; });
  };
  // các bạn mèo nở từ trứng ra chơi trong phòng (nhiều nhất 3 bạn)
  const palsDraw = () => { $('#pals').innerHTML = S.egg.out.map((id, i) => `<span class="pal p${i}">${mascot(id)}</span>`).join(''); };
  const redraw = () => { save(); $('#room').innerHTML = petRoom(); catDraw(); palsDraw(); bar(); drawShop(); };
  // mua (nếu chưa có); trả về true nếu bé đang có món này
  const get = (id, name, p) => {
    if (S.pet.own.includes(id)) { tick(); return true; }
    if (!pay(p)) return false;
    S.pet.own.push(id); fanfare(); celebrate({ icon: petCat('sao') }); talk(`Meo! Cảm ơn con! ${name[0].toUpperCase() + name.slice(1)} đẹp quá!`);
    return true;
  };
  const feed = f => {
    if (busy) return;
    if (petFull() >= PET_MAX) { catDraw('tim'); return talk('Mèo no căng bụng rồi! Cảm ơn con!'); }
    if (!pay(f[2])) return;
    S.pet.full = Math.min(PET_MAX, petFull() + f[3]); S.pet.at = Date.now(); busy = true; save(); bar(); drawShop();
    const e = document.createElement('span'); e.className = 'petfood'; e.textContent = f[0]; area.querySelector('.petroom').append(e);
    later(() => { catDraw('dung'); cat.classList.add('eat'); [0, .22, .44].forEach(t => tone(300, .08, t, 'triangle', .12)); talk('Măm măm! Ngon quá!'); }, 700);
    later(() => { e.remove(); cat.classList.remove('eat'); catDraw(); meow(); busy = false; }, 2300);
  };
  shop.onclick = e => {
    const b = e.target.closest('.petitem'); if (!b) return;
    const d = b.dataset;
    if (d.food) return feed(FOODS[+d.food]);
    if (d.wear) { const w = WEAR.find(x => x.id === d.wear), had = S.pet[w.slot] === w.id; if (get(w.id, w.n, w.p)) { S.pet[w.slot] = had ? '' : w.id; redraw(); } }
    if (d.decor) { const x = DECOR.find(y => y.id === d.decor); if (get(x.id, x.n, x.p)) { S.pet.on = S.pet.on.includes(x.id) ? S.pet.on.filter(y => y !== x.id) : [...S.pet.on, x.id]; redraw(); } }
    if (d.pal) { const on = S.egg.out.includes(d.pal); S.egg.out = on ? S.egg.out.filter(x => x !== d.pal) : [...S.egg.out, d.pal].slice(-3); tick(); if (!on) { meow(0, 1.2); talk(`Meo! Bạn ${palOf(d.pal).n} ra chơi rồi!`); } redraw(); }
    if (d.wall) { const w = WALLS.find(y => y[0] === d.wall); if (get(w[0], w[1], w[2])) { S.pet.wall = w[0]; redraw(); } }
  };
  area.querySelector('.pettabs').onclick = e => { const b = e.target.closest('[data-tab]'); if (b) { petTab = b.dataset.tab; tick(); drawShop(); } };
  cat.onclick = () => { if (busy) return; meow(0, 1.1); catDraw('tim'); cat.classList.remove('hug'); void cat.offsetWidth; cat.classList.add('hug'); talk(pick(['Meo! Thích quá!', 'Meo meo! Mèo thương con!', 'Gừ gừ! Dễ chịu quá!'])); later(() => { if (!busy) catDraw(); }, 1800); };
  redraw();
  later(() => talk(petFull() <= 1 ? 'Meo! Mèo hơi đói rồi!' : 'Meo! Con đến chơi với mèo à?'), 400);
}
