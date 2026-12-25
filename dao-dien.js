'use strict';
/* ===================== BÉ LÀM ĐẠO DIỄN =====================
   Bé chọn 3 thứ: ai đóng vai chính → chuyện ở đâu → chuyện gì xảy ra. Web ghép thành phim 4 cảnh có lời kể.
   9 nhân vật × 5 nơi × 6 chuyện = 270 phim khác nhau.
   Lời kể viết thành từng câu ngắn KHÔNG ghép tên vào giữa câu, để thu sẵn giọng có cảm xúc được (giong/khen.json). */
const DIR = (() => {
  const svg = inner => `<svg class="ct" viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice">${inner}</svg>`;
  // đặt một bạn mèo (hình kitty 140×150) vào cảnh: (x, y) = điểm giữa hai bàn chân, w = bề rộng, rot = nghiêng người (đang bay)
  const cat = (pic, x, y, w = 190, cls = 'ct-bob', rot = 0) => {
    const h = w * 150 / 140;
    return `<g transform="translate(${x} ${y})${rot ? ` rotate(${rot} 0 ${-h / 2})` : ''}"><g class="${cls}">${pic.replace('<svg ', `<svg x="${-w / 2}" y="${-h}" width="${w}" height="${h}" `)}</g></g>`;
  };
  const at = (x, y, inner, cls = '', d = 0) => `<g transform="translate(${x} ${y})"><g class="${cls}"${d ? ` style="animation-delay:${d}s"` : ''}>${inner}</g></g>`;
  const spark = (x, y, c = '#FFD23F', d = 0, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path class="ct-twinkle" style="animation-delay:${d}s" d="M0-16Q2-2 16 0Q2 2 0 16Q-2 2-16 0Q-2-2 0-16Z" fill="${c}"/></g>`;
  const heart = (x, y, s = 1, d = 0) => `<g transform="translate(${x} ${y}) scale(${s})"><path class="ct-twinkle" style="animation-delay:${d}s" d="M0 22C-26 6-24-14-12-16C-6-17-2-13 0-9C2-13 6-17 12-16C24-14 26 6 0 22Z" fill="#FF6F9C"/></g>`;
  const tear = (x, y, d = 0) => `<g transform="translate(${x} ${y})"><ellipse class="ct-tear" style="animation-delay:${d}s" rx="5" ry="8" fill="#6CC8F5"/></g>`;
  const cloud = (x, y, s = 1, c = '#fff') => `<g transform="translate(${x} ${y}) scale(${s})" fill="${c}"><circle cx="-34" cy="6" r="24"/><circle cx="-6" cy="-10" r="32"/><circle cx="30" cy="2" r="26"/><rect x="-52" y="6" width="100" height="24" rx="12"/></g>`;
  const sun = (x, y) => `<g transform="translate(${x} ${y})"><circle class="ct-twinkle" r="54" fill="#FFF3A8" opacity=".6"/><circle r="38" fill="#FFD23F"/></g>`;
  const tree = (x, y, s = 1, c = '#58B95B') => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-11" y="-70" width="22" height="74" rx="8" fill="#9A6B43"/><circle cx="-28" cy="-88" r="36" fill="${c}"/><circle cx="28" cy="-88" r="36" fill="${c}"/><circle cx="0" cy="-122" r="42" fill="${c}"/><circle cx="-12" cy="-132" r="12" fill="#fff" opacity=".18"/></g>`;
  const sky = (id, a, b) => `<defs><linearGradient id="dg-${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="800" height="450" fill="url(#dg-${id})"/>`;
  const PLACES = [
    { id: 'rung', n: 'Khu rừng', t: 'Hôm nay, bạn ấy đến khu rừng xanh.',
      bg: () => sky('rung', '#AEE4FF', '#EAFBE4') + sun(690, 78) + cloud(170, 80, .9) + cloud(430, 54, .6)
        + `<ellipse cx="200" cy="372" rx="330" ry="96" fill="#A6DE8C"/><ellipse cx="640" cy="378" rx="320" ry="88" fill="#B7E79E"/>` + tree(70, 330, 1.1) + tree(190, 318, .8, '#6CCB6A') + tree(742, 336, 1.15, '#4FAE58')
        + `<rect y="352" width="800" height="98" fill="#7BCB5E"/><rect y="352" width="800" height="9" fill="#69BC50"/>` + [[120, 408, '#FF8FB4'], [330, 424, '#FFE873'], [520, 404, '#fff'], [700, 420, '#FF8FB4']].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="7" fill="${c}"/><circle cx="${x}" cy="${y}" r="3" fill="#FFB800"/>`).join('') },
    { id: 'bien', n: 'Bãi biển', t: 'Hôm nay, bạn ấy đến bãi biển đầy nắng.',
      bg: () => sky('bien', '#8ED8FF', '#DFF6FF') + sun(120, 84) + cloud(520, 70, .8) + `<rect y="226" width="800" height="150" fill="#3FB6E8"/><path d="M0 250q50-18 100 0t100 0 100 0 100 0 100 0 100 0 100 0 100 0" stroke="#fff" stroke-width="5" fill="none" opacity=".7"/><path d="M-40 296q50-18 100 0t100 0 100 0 100 0 100 0 100 0 100 0 100 0 100 0" stroke="#fff" stroke-width="5" fill="none" opacity=".5"/>
        <path d="M0 352Q400 322 800 352V450H0Z" fill="#FFE2A0"/><path d="M0 352Q400 322 800 352" stroke="#F4CE7C" stroke-width="6" fill="none"/>
        <path d="M724 356Q716 250 744 176" stroke="#A9773F" stroke-width="20" fill="none" stroke-linecap="round"/><g fill="#4FB85A"><path d="M744 176Q690 140 640 168Q694 166 744 176Z"/><path d="M744 176Q716 118 664 108Q708 134 744 176Z"/><path d="M744 176Q774 122 800 130Q770 144 744 176Z"/><path d="M744 176Q790 166 808 200Q774 178 744 176Z"/></g>
        <path transform="translate(96 410)" d="M0-18l5 12 13 1-10 8 3 13-11-7-11 7 3-13-10-8 13-1Z" fill="#FF8A5B"/><circle cx="600" cy="418" r="9" fill="#FFC2D6"/>` },
    { id: 'vutru', n: 'Vũ trụ', t: 'Hôm nay, bạn ấy bay lên vũ trụ bao la.',
      bg: () => sky('vutru', '#15103A', '#3A2A78') + range(0, 26).map(i => `<circle cx="${(i * 137) % 800}" cy="${(i * 71) % 330}" r="${1.6 + i % 3}" fill="#fff" opacity="${.5 + (i % 4) * .12}"/>`).join('') + spark(260, 70, '#FFF6A8', 0, .7) + spark(540, 150, '#fff', .5, .6) + spark(90, 210, '#BFE3FB', .9, .6)
        + `<g transform="translate(650 96)"><ellipse rx="88" ry="16" fill="none" stroke="#FFD9A0" stroke-width="7" transform="rotate(-18)"/><circle r="46" fill="#FF9F5A"/><path d="M-40-14q40 16 80-6M-44 8q44 16 88-4" stroke="#E0763A" stroke-width="7" fill="none"/></g><circle cx="130" cy="92" r="28" fill="#6FB8FF"/><path d="M112 82q12-12 26-4q-4 10-14 10q0 10-8 6Z" fill="#69C779"/>
        <path d="M-40 386Q400 300 840 386V450H-40Z" fill="#C9C2E8"/><ellipse cx="170" cy="404" rx="46" ry="12" fill="#ADA4D4"/><ellipse cx="600" cy="414" rx="60" ry="13" fill="#ADA4D4"/><ellipse cx="410" cy="380" rx="30" ry="8" fill="#ADA4D4"/>` },
    { id: 'pho', n: 'Thành phố', t: 'Hôm nay, bạn ấy đến thành phố đông vui.',
      bg: () => sky('pho', '#BFE9FF', '#F4FBFF') + sun(96, 76) + cloud(330, 64, .8) + cloud(640, 96, .6)
        + [[20, 150, 120, '#FFB8A8'], [150, 90, 110, '#BFD9FF'], [270, 180, 130, '#FFE6A0'], [520, 120, 120, '#C9F0C0'], [650, 170, 140, '#E3CCFF']].map(([x, y, w, c]) => `<rect x="${x}" y="${y}" width="${w}" height="${360 - y}" rx="8" fill="${c}"/>` + range(0, Math.floor((330 - y) / 46)).flatMap(r => range(0, 3).map(k => `<rect x="${x + 14 + k * (w - 28) / 3}" y="${y + 16 + r * 46}" width="${(w - 28) / 3 - 10}" height="28" rx="4" fill="#fff" opacity=".85"/>`)).join('')).join('')
        + `<rect y="352" width="800" height="98" fill="#70748A"/><rect y="352" width="800" height="10" fill="#C9CCD8"/><path d="M20 404h760" stroke="#FFE873" stroke-width="7" stroke-dasharray="46 34"/>` },
    { id: 'tuyet', n: 'Núi tuyết', t: 'Hôm nay, bạn ấy đến vùng núi tuyết trắng xoá.',
      bg: () => sky('tuyet', '#CFEBFF', '#F6FCFF') + cloud(180, 70, .8) + cloud(600, 56, .7) + `<path d="M40 360L250 96L460 360Z" fill="#9CC3E8"/><path d="M250 96L196 164Q226 150 250 172Q276 150 306 166Z" fill="#fff"/><path d="M380 360L590 130L800 360Z" fill="#B4D3EF"/><path d="M590 130L540 184Q568 172 590 192Q614 172 640 186Z" fill="#fff"/>
        <path d="M0 356Q400 326 800 356V450H0Z" fill="#F6FBFF"/><path d="M0 356Q400 326 800 356" stroke="#D5E8F7" stroke-width="6" fill="none"/>` + tree(60, 346, .9, '#3E9E6A') + tree(740, 350, 1, '#3E9E6A') + `<circle cx="60" cy="210" r="30" fill="#fff" opacity=".9"/><circle cx="740" cy="198" r="34" fill="#fff" opacity=".9"/>`
        + range(0, 9).map(i => at(60 + i * 86, 40 + (i * 53) % 120, `<circle r="5" fill="#fff"/>`, 'ct-fall', i * .2)).join('') }
  ];
  /* ---- đồ vật trong phim (gốc toạ độ ở chân / giữa đồ vật) ---- */
  const chick = (x, y, cry, cls = '') => at(x, y, `<path d="M-6 0v8M6 0v8" stroke="#F08A2B" stroke-width="4" stroke-linecap="round"/><circle cy="-18" r="21" fill="#FFD84A"/><ellipse cx="7" cy="-16" rx="9" ry="12" fill="#F4B400"/><circle cy="-46" r="16" fill="#FFD84A"/>
    <path d="M-13-47l-13 4 13 6Z" fill="#F08A2B"/><circle cx="-4" cy="-51" r="3" fill="#3B2F4A"/>${cry ? `<path d="M-8-58l8 3" stroke="#3B2F4A" stroke-width="2.5" stroke-linecap="round"/>` : `<circle cx="4" cy="-42" r="4" fill="#FF9FB8" opacity=".8"/>`}`, cls) + (cry ? tear(x - 6, y - 44) : '');
  const bigTree = `<rect x="676" y="120" width="60" height="262" rx="16" fill="#9A6B43"/><path d="M694 206Q620 196 540 210" stroke="#9A6B43" stroke-width="22" stroke-linecap="round" fill="none"/><circle cx="706" cy="96" r="86" fill="#58B95B"/><circle cx="634" cy="78" r="58" fill="#6CCB6A"/><circle cx="772" cy="120" r="56" fill="#4FAE58"/>`;
  const nest = (x, y) => `<path d="M${x - 52} ${y - 16}q52 62 104 0Z" fill="#E0B063" stroke="#A8742F" stroke-width="4" stroke-linejoin="round"/><path d="M${x - 54} ${y - 16}h108" stroke="#A8742F" stroke-width="8" stroke-linecap="round"/><path d="M${x - 32} ${y - 2}l16-8M${x - 4} ${y + 8}l14-14M${x + 22} ${y - 2}l12-8" stroke="#A8742F" stroke-width="3.500" stroke-linecap="round"/>`;
  const map = (x, y) => at(x, y, `<rect x="-52" y="-38" width="104" height="76" rx="7" fill="#FFF3CF" stroke="#C9A25A" stroke-width="4"/><path d="M-36 20q14-30 34-14t30-22" stroke="#8E6B3A" stroke-width="4" stroke-dasharray="7 7" fill="none" stroke-linecap="round"/><path d="M24-26l14 14M38-26L24-12" stroke="#E2574C" stroke-width="6" stroke-linecap="round"/><circle cx="-36" cy="20" r="5" fill="#3D8BD0"/>`, 'ct-sway');
  const chest = (x, y) => at(x, y, `<path d="M-64-62Q-64-124 0-128Q64-124 64-62Z" fill="#9A5F2E" stroke="#6B3F1A" stroke-width="4" transform="rotate(-24 -64 -62)"/><rect x="-64" y="-62" width="128" height="62" rx="8" fill="#B5703A" stroke="#6B3F1A" stroke-width="4"/><rect x="-64" y="-40" width="128" height="12" fill="#FFD23F"/><rect x="-10" y="-46" width="20" height="24" rx="5" fill="#FFD23F" stroke="#C9930A" stroke-width="3"/>
    <ellipse cx="0" cy="-64" rx="56" ry="12" fill="#FFE873"/>`) + [[-34, -84, 0], [0, -100, .3], [34, -82, .6], [-12, -128, .9], [26, -122, .2]].map(([a, b, d]) => at(x + a, y + b, `<path class="ct-twinkle" style="animation-delay:${d}s" d="M0-15l4.500 9.500 10.500 1.500-7.500 7.500 1.800 10.500-9.300-5-9.300 5 1.800-10.500-7.500-7.500 10.500-1.500Z" fill="#FFD23F" stroke="#E0A800" stroke-width="2" stroke-linejoin="round"/>`)).join('');
  const hole = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="92" ry="22" fill="#5A3A1E"/><path d="M${x + 70} ${y + 2}q40-46 86 0Z" fill="#8E5A2B"/>` + range(0, 5).map(i => at(x - 40 + i * 20, y - 10, `<circle class="ct-bub" style="animation-delay:${i * .4}s" r="${7 + i % 3 * 2}" fill="#8E5A2B"/>`)).join('');
  const dino = (x, y, s, cry, cls) => at(x, y, `<g transform="scale(${s})"><path d="M40-40Q104-44 122-6Q84-22 44-12Z" fill="#5FC46E"/><rect x="-36" y="-18" width="24" height="22" rx="10" fill="#4FB060"/><rect x="12" y="-18" width="24" height="22" rx="10" fill="#4FB060"/>
    <ellipse cx="0" cy="-50" rx="58" ry="44" fill="#6FD07C"/><ellipse cx="-10" cy="-40" rx="34" ry="28" fill="#DDF7CE"/><path d="M-30-78Q-42-118-36-134" stroke="#6FD07C" stroke-width="36" stroke-linecap="round" fill="none"/><ellipse cx="-46" cy="-142" rx="38" ry="29" fill="#6FD07C"/>
    <path d="M-30-170l10-18 10 18ZM-8-150l12-14 6 18ZM14-92l14-14 4 18ZM38-78l14-10 2 16Z" fill="#FF9F5A"/><circle cx="-56" cy="-148" r="7" fill="#3B2F4A"/><circle cx="-54" cy="-150" r="2.600" fill="#fff"/><circle cx="-34" cy="-132" r="8" fill="#FF9FB8" opacity=".7"/>
    <path d="${cry ? 'M-74-126q10-9 22 0' : 'M-74-134q10 11 24 2'}" stroke="#3B2F4A" stroke-width="3.500" fill="none" stroke-linecap="round"/></g>`, cls || (cry ? 'ct-shake' : 'ct-hop')) + (cry ? tear(x - 56 * s, y - 132 * s) + tear(x - 46 * s, y - 132 * s, .7) : '');
  const cake = (x, y) => at(x, y, `<ellipse cy="2" rx="116" ry="14" fill="#fff" stroke="#D9D2C4" stroke-width="3"/><rect x="-92" y="-62" width="184" height="62" rx="12" fill="#FF9FB8"/><path d="M-92-48q23 22 46 0t46 0 46 0 46 0v-14h-184Z" fill="#fff"/>
    <rect x="-62" y="-114" width="124" height="54" rx="12" fill="#FFE38A"/><path d="M-62-102q15.500 18 31 0t31 0 31 0 31 0v-12h-124Z" fill="#fff"/><rect x="-36" y="-158" width="72" height="46" rx="12" fill="#BFE3FB"/><path d="M-36-146q12 14 24 0t24 0 24 0v-12h-72Z" fill="#fff"/>
    ${[-20, 0, 20].map((c, i) => `<rect x="${c - 3}" y="-184" width="6" height="28" rx="3" fill="${['#F26D6D', '#5AB0F0', '#69C779'][i]}"/>`).join('')}<circle cx="-70" cy="-22" r="8" fill="#E8453C"/><circle cx="0" cy="-22" r="8" fill="#E8453C"/><circle cx="70" cy="-22" r="8" fill="#E8453C"/>`)
    + [-20, 0, 20].map((c, i) => at(x + c, y - 192, `<ellipse class="ct-twinkle" style="animation-delay:${i * .25}s" rx="6" ry="10" fill="#FFB800"/>`)).join('');
  const balloon = (x, y, c, len = 120, cls = 'ct-float') => at(x, y, `<path d="M0 44q-10 ${len / 2} 4 ${len}" stroke="#7A6E88" stroke-width="2.500" fill="none"/><ellipse rx="32" ry="40" fill="${c}"/><ellipse cx="-11" cy="-14" rx="7" ry="12" fill="#fff" opacity=".5"/><path d="M-7 38l7 10 7-10Z" fill="${c}"/>`, cls);
  const rain = range(0, 16).map(i => at(30 + i * 50, 120 + (i * 67) % 130, `<path d="M0 0l-9 24" stroke="#8FD3F7" stroke-width="5" stroke-linecap="round"/>`, 'ct-fall', (i % 5) * .3)).join('');
  const dark = `<rect width="800" height="450" fill="#22304F" opacity=".34"/>` + cloud(170, 78, 1.3, '#7C8AA8') + cloud(430, 60, 1.5, '#6B7896') + cloud(680, 84, 1.2, '#7C8AA8');
  const rainbow = ['#FF6F7F', '#FFA94D', '#FFE066', '#69DB7C', '#4DABF7', '#B197FC'].map((c, i) => `<path d="M${400 - (310 - i * 17)} 392A${310 - i * 17} ${310 - i * 17} 0 0 1 ${400 + 310 - i * 17} 392" stroke="${c}" stroke-width="17" fill="none"/>`).join('');
  const note = (x, y, d) => at(x, y, `<path class="ct-twinkle" style="animation-delay:${d}s" d="M8-26v30a10 8 0 1 1-5-7V-20l22-6v24a10 8 0 1 1-5-7V-32Z" fill="#7A5BCF"/>`);
  const F = ['trang', 'cam', 'tam'].map(id => mascot(id)); // các bạn nhỏ

  /* ---- 6 câu chuyện: t = lời kể cảnh 2, 3, 4 (mỗi cảnh là các câu ngắn); sc(H, B) = hình cảnh 2, 3, 4 ---- */
  const EVENTS = [
    { id: 'chim', n: 'Cứu chim non', ic: '🐣',
      t: [['Bỗng có tiếng kêu chíp chíp.', 'Một bạn chim non bị rơi khỏi tổ.'], ['Mèo siêu nhân bay lên thật nhanh, đưa chim non về tổ.'], ['Chim non được trở về tổ ấm rồi.', 'Hoan hô mèo siêu nhân!']],
      sc: (H, B) => [B + bigTree + nest(580, 204) + chick(470, 372, true, 'ct-shake') + cat(H, 220, 380, 200),
        B + bigTree + nest(580, 204) + `<g class="ct-float">${cat(H, 400, 330, 200, '', -14)}${chick(505, 214)}</g>`,
        B + bigTree + chick(580, 196, false, 'ct-hop') + nest(580, 204) + heart(520, 130, 1, 0) + heart(640, 120, .8, .5) + cat(H, 250, 380, 200, 'ct-hop') + spark(110, 190) + spark(400, 150, '#FF9FD0', .4)] },
    { id: 'khobau', n: 'Tìm kho báu', ic: '🗺️',
      t: [['Mèo siêu nhân nhặt được một tấm bản đồ kho báu.'], ['Bạn ấy đi theo bản đồ, đào một cái hố thật to.'], ['Ồ, một rương đầy sao vàng lấp lánh!', 'Vui quá!']],
      sc: (H, B) => [B + cat(H, 300, 380, 210) + map(490, 250) + spark(580, 190) + spark(420, 170, '#FF9FD0', .5),
        B + hole(540, 382) + cat(H, 300, 380, 200, 'ct-shake') + map(150, 250),
        B + chest(540, 380) + cat(H, 270, 380, 200, 'ct-hop') + spark(660, 230) + spark(440, 200, '#fff', .4) + spark(700, 320, '#FF9FD0', .8)] },
    { id: 'khunglong', n: 'Khủng long đi lạc', ic: '🦕',
      t: [['Bỗng mặt đất rung rung.', 'Một bạn khủng long con đang khóc vì bị lạc.'], ['Mèo siêu nhân cõng bạn khủng long, bay đi tìm nhà.'], ['Tìm thấy nhà rồi!', 'Khủng long con cười thật tươi.']],
      sc: (H, B) => [B + dino(560, 378, 1, true) + cat(H, 220, 380, 200),
        B + cloud(140, 330, 1.1) + cloud(660, 360, 1.3) + `<g class="ct-float">${dino(420, 190, .62, false, ' ')}${cat(H, 400, 340, 210, '', -12)}</g>`,
        B + dino(650, 378, 1.35, false, 'ct-bob') + dino(450, 380, .7, false) + cat(H, 200, 380, 190, 'ct-hop') + heart(540, 120, 1, 0) + heart(330, 150, .8, .5)] },
    { id: 'banh', n: 'Bánh sinh nhật', ic: '🎂',
      t: [['Hôm nay là sinh nhật của mèo siêu nhân.', 'Có một chiếc bánh kem to ơi là to!'], ['Bạn ấy mời tất cả các bạn nhỏ đến ăn bánh.'], ['Cả nhà cùng hát chúc mừng sinh nhật.', 'Vui ơi là vui!']],
      sc: (H, B) => [B + cake(540, 384) + cat(H, 240, 380, 200, 'ct-hop') + balloon(90, 150, '#FF8FB4') + balloon(730, 130, '#8CCBFF'),
        B + cake(400, 384) + cat(H, 150, 380, 170) + `<g class="ct-walkinR">${cat(F[0], 600, 380, 130)}${cat(F[1], 715, 384, 130)}</g>`,
        B + cake(400, 384) + cat(H, 150, 380, 170, 'ct-hop') + cat(F[0], 610, 380, 130, 'ct-hop') + cat(F[1], 725, 384, 130, 'ct-bob') + note(250, 120, 0) + note(540, 90, .4) + note(660, 150, .8)
          + range(0, 8).map(i => at(60 + i * 96, 30, `<rect width="12" height="12" rx="3" fill="${['#FF8FB4', '#FFE066', '#8CCBFF', '#69DB7C'][i % 4]}" transform="rotate(${i * 25})"/>`, 'ct-fall', i * .22)).join('')] },
    { id: 'mua', n: 'Trời mưa to', ic: '🌧️',
      t: [['Bỗng mây đen kéo đến.', 'Trời mưa thật to.'], ['Mèo siêu nhân xoè áo choàng thật rộng, che mưa cho các bạn nhỏ.'], ['Mưa tạnh rồi.', 'Cầu vồng hiện ra đẹp tuyệt vời!']],
      sc: (H, B) => [B + dark + rain + cat(F[0], 540, 382, 130, 'ct-shake') + cat(F[2], 670, 382, 130, 'ct-shake') + cat(H, 220, 380, 195),
        B + dark + rain + `<path d="M170 262Q400 96 630 262Q512 234 400 246Q288 234 170 262Z" fill="#E2574C" stroke="#A32C20" stroke-width="5" stroke-linejoin="round"/><path d="M400 246V150" stroke="#A32C20" stroke-width="4"/>`
          + cat(F[0], 268, 382, 125) + cat(F[2], 532, 382, 125) + cat(H, 400, 380, 190),
        B + rainbow + cat(H, 400, 380, 190, 'ct-hop') + cat(F[0], 200, 382, 130, 'ct-hop') + cat(F[2], 600, 382, 130, 'ct-bob') + spark(130, 150) + spark(680, 170, '#fff', .5)] },
    { id: 'bong', n: 'Bóng bay bay mất', ic: '🎈',
      t: [['Một bạn nhỏ đang khóc.', 'Quả bóng bay của bạn bay mất rồi.'], ['Mèo siêu nhân bay vút lên cao, bắt lấy quả bóng.'], ['Bạn nhỏ cười thật tươi.', 'Hoan hô mèo siêu nhân!']],
      sc: (H, B) => [B + cat(F[0], 540, 382, 150, 'ct-shake') + tear(520, 290) + tear(566, 290, .7) + balloon(690, 90, '#FF6F7F', 90) + cat(H, 220, 380, 195),
        B + cloud(150, 350, 1.2) + cloud(650, 380, 1.3) + `<g class="ct-float">${balloon(548, 96, '#FF6F7F', 70, '')}${cat(H, 400, 340, 210, '', -14)}</g>`,
        B + balloon(610, 170, '#FF6F7F', 96) + cat(F[0], 560, 382, 150, 'ct-hop') + cat(H, 250, 380, 195, 'ct-hop') + heart(420, 150, 1, 0) + heart(700, 120, .8, .5)] }
  ];
  const WHO = HEROES.map(([k, n]) => ({ id: k, n, t: `Đây là ${n}.`, pic: () => hero(k) })).concat([{ id: 'pet', n: 'Mèo con của bé', t: 'Đây là bạn mèo con.', pic: () => petCat('dung') }]);
  // phim 4 cảnh: [{ a: hình, t: lời kể }]
  const film = (w, p, e) => {
    const H = w.pic(), B = p.bg(), s = e.sc(H, B);
    return [{ a: svg(B + cat(H, 400, 384, 230, 'ct-walkin') + spark(180, 150) + spark(620, 130, '#FF9FD0', .5)), t: [w.t, p.t].join(' ') }].concat(s.map((x, i) => ({ a: svg(x), t: e.t[i].join(' ') })));
  };
  const lines = () => [...WHO.map(w => w.t), ...PLACES.map(p => p.t), ...EVENTS.flatMap(e => e.t.flat())]; // mọi câu kể (để thu giọng)
  return { WHO, PLACES, EVENTS, film, svg, lines };
})();
if (!S.dir) S.dir = 0; // số phim bé đã làm

function dirTile() {
  return `<button class="m-dir" id="m11"><span class="big toy diric"><svg viewBox="0 0 120 120"><g transform="rotate(-14 20 44)"><rect x="14" y="26" width="92" height="20" rx="5" fill="#3B2F4A"/><path d="M26 26l12 20M50 26l12 20M74 26l12 20M98 26l8 14" stroke="#fff" stroke-width="8"/></g><rect x="14" y="46" width="92" height="62" rx="9" fill="#3B2F4A"/><rect x="22" y="54" width="76" height="46" rx="5" fill="#5A4A70"/>
    <path d="M60 60l6 12 13 2-9.500 9 2.300 13-11.800-6.300-11.800 6.300 2.300-13-9.500-9 13-2Z" fill="#FFD23F" stroke="#E0A800" stroke-width="2.500" stroke-linejoin="round"/></svg></span>Làm phim<small>Con chọn, mèo siêu nhân diễn</small></button>`;
}
function dirHome(step = 0, sel = {}) {
  const Q = [['Ai đóng vai chính?', 'Con chọn xem, ai đóng vai chính nào?'], ['Chuyện xảy ra ở đâu?', 'Chuyện xảy ra ở đâu nhỉ?'], ['Chuyện gì xảy ra?', 'Con chọn xem, chuyện gì xảy ra nào?']][step];
  const area = frame('Con làm đạo diễn', 'dir', step ? () => dirHome(step - 1, sel) : home);
  const list = [DIR.WHO, DIR.PLACES, DIR.EVENTS][step];
  area.innerHTML = `<div class="dirsteps">${['🐱', '🏝️', '✨'].map((e, i) => `<i class="${i < step ? 'd' : i === step ? 'c' : ''}">${e}</i>`).join('')}</div>
    <div class="prompt"><button class="spk" aria-label="Nghe lại">🔊</button><span>${Q[0]}</span></div>
    <div class="dirgrid s${step}">${list.map((x, i) => `<button data-i="${i}">${step === 0 ? `<span class="pic">${x.pic()}</span>` : step === 1 ? `<span class="pic place">${DIR.svg(x.bg())}</span>` : `<span class="pic emo">${x.ic}</span>`}<b>${x.n}</b></button>`).join('')}</div>
    <div class="row"><button class="pill" id="dr">🎲 Phim bất ngờ</button></div>`;
  area.querySelector('.spk').onclick = () => say(Q[1]);
  later(() => say(Q[1]), 250);
  area.querySelector('.dirgrid').onclick = e => {
    const b = e.target.closest('[data-i]'); if (!b) return;
    tick(); const s2 = Object.assign({}, sel, { [['w', 'p', 'e'][step]]: +b.dataset.i });
    step < 2 ? dirHome(step + 1, s2) : dirWatch(s2);
  };
  $('#dr').onclick = () => dirWatch({ w: rnd(0, DIR.WHO.length - 1), p: rnd(0, DIR.PLACES.length - 1), e: rnd(0, DIR.EVENTS.length - 1) });
}
function dirWatch(sel) {
  const w = DIR.WHO[sel.w], p = DIR.PLACES[sel.p], ev = DIR.EVENTS[sel.e], SC = DIR.film(w, p, ev), n = SC.length, all = SC.map(x => x.t).join(' ');
  const area = frame(`🎬 ${ev.n}`, 'dir', () => dirHome());
  area.innerHTML = `<div class="tv"><div class="tv-n"></div></div><div class="tvbar"><i style="background:var(--dir)"></i></div><div class="cap"></div>
    <div class="row"><button class="pill" id="tp">⏮ Cảnh trước</button><button class="pill pri" id="pp"></button><button class="pill" id="tn">Cảnh sau ⏭</button></div>
    <div class="row"><button class="pill" id="dn">🎬 Làm phim khác</button><button class="pill" id="dr">🎲 Phim bất ngờ</button></div>
    <p class="hint" style="text-align:center">Phim của con: ${w.n} · ${p.n} · ${ev.n}</p>`;
  const tv = area.querySelector('.tv'), cap = area.querySelector('.cap'), bar = area.querySelector('.tvbar i'), pp = $('#pp');
  let k = 0, playing = true, rid = 0, ended = false, starred = false;
  const draw = () => {
    tv.querySelector('svg.ct')?.remove(); tv.insertAdjacentHTML('afterbegin', SC[k].a);
    area.querySelector('.tv-n').textContent = `${k + 1} / ${n}`; cap.textContent = SC[k].t; bar.style.width = (k + 1) / n * 100 + '%';
    pp.textContent = ended ? '🔁 Xem lại' : playing ? '⏸ Dừng' : '▶ Xem tiếp';
    $('#tp').disabled = k === 0; $('#tn').disabled = k === n - 1;
  };
  const go = () => {
    const my = ++rid; draw();
    if (!playing) return;
    narrate(SC[k].t, () => {
      if (my !== rid || !playing) return;
      if (k < n - 1) { k++; return go(); }
      playing = false; ended = true; rid++; draw(); jingle(); cheer(); celebrate();
      if (!starred) { starred = true; S.dir++; addStar(); }
      later(() => say('Hết phim rồi! Phim của con hay quá!'), 400);
      restCheck(4500);
    }, all);
  };
  pp.onclick = () => {
    if (ended) { ended = false; k = 0; playing = true; return go(); }
    playing = !playing; if (!playing) { rid++; hush(); draw(); } else go();
  };
  $('#tp').onclick = () => { if (k > 0) { k--; ended = false; playing = true; go(); } };
  $('#tn').onclick = () => { if (k < n - 1) { k++; ended = false; playing = true; go(); } };
  $('#dn').onclick = () => dirHome();
  $('#dr').onclick = () => dirWatch({ w: rnd(0, DIR.WHO.length - 1), p: rnd(0, DIR.PLACES.length - 1), e: rnd(0, DIR.EVENTS.length - 1) });
  later(go, 300);
}
