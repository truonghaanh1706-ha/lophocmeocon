'use strict';
/* PHIM HOẠT HÌNH TỰ VẼ (hình vector + chuyển động bằng CSS) cho mục Kỹ năng sống.
   CARTOON[số bài - 1] = danh sách cảnh, mỗi cảnh là một hình SVG 800x450, khớp thứ tự với lời kể trong life.js.
   Bài nào chưa có ở đây thì dùng hoạt cảnh icon như cũ. */
const CARTOON = (() => {
  const C = { fur: '#B9794A', furD: '#8E5A34', muz: '#F3D9B4', shirt: '#FFD23F', ink: '#3B2F4A' };
  const svg = inner => `<svg class="ct" viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice">${inner}</svg>`;
  const mud = (x, y) => `<g fill="#5A3A1E"><circle cx="${x - 5}" cy="${y - 3}" r="6"/><circle cx="${x + 6}" cy="${y + 4}" r="5"/><circle cx="${x + 4}" cy="${y - 8}" r="3.500"/></g>`;
  // con vi khuẩn
  const germ = (x, y, c = '#7BC043', cls = 'ct-wob', d = 0) => `<g transform="translate(${x},${y})"><g class="${cls}" style="animation-delay:${d}s">
    <g fill="${c}"><circle r="13"/>${[0, 60, 120, 180, 240, 300].map(a => `<circle cx="${17 * Math.cos(a * Math.PI / 180)}" cy="${17 * Math.sin(a * Math.PI / 180)}" r="4"/>`).join('')}</g>
    <circle cx="-5" cy="-3" r="4" fill="#fff"/><circle cx="5" cy="-3" r="4" fill="#fff"/><circle cx="-5" cy="-2" r="2" fill="${C.ink}"/><circle cx="5" cy="-2" r="2" fill="${C.ink}"/>
    <path d="M-5 6q5-4 10 0" stroke="${C.ink}" stroke-width="2" fill="none" stroke-linecap="round"/></g></g>`;
  // cánh tay: gốc ở vai, mặc định buông xuống; ang > 0 vung sang trái, ang < 0 vung sang phải
  const arm = (sx, ang, anim, dirty, hold = '', shirt = C.shirt) => `<g transform="translate(${sx},8) rotate(${ang})"><g class="${anim || ''}">
    <rect x="-13" y="-8" width="26" height="44" rx="13" fill="${shirt}"/><rect x="-12" y="24" width="24" height="40" rx="12" fill="${C.fur}"/>
    <circle cx="0" cy="62" r="15" fill="${C.fur}"/>${dirty ? mud(0, 62) : ''}${hold}</g></g>`;
  const eye = x => `<g transform="translate(${x},-72)"><g class="ct-blink"><circle r="7.500" fill="${C.ink}"/><circle cx="2.500" cy="-2.500" r="2.500" fill="#fff"/></g></g>`;
  const MOUTH = {
    smile: `<path d="M-13 -31q13 13 26 0" stroke="${C.ink}" stroke-width="3.500" fill="none" stroke-linecap="round"/>`,
    o: `<ellipse cx="0" cy="-27" rx="7" ry="9" fill="${C.ink}"/>`,
    yum: `<path d="M-15 -34q15 24 30 0Z" fill="${C.ink}"/><ellipse cx="0" cy="-24" rx="7" ry="4" fill="#F26D6D"/>`,
    sad: `<path d="M-12 -23q12-12 24 0" stroke="${C.ink}" stroke-width="3.500" fill="none" stroke-linecap="round"/>`,
    chew: `<g transform="translate(0,-28)"><g class="ct-chew"><ellipse rx="11" ry="9" fill="${C.ink}"/><ellipse cy="4" rx="6" ry="3.500" fill="#F26D6D"/></g></g>`
  };
  // chân: khớp ở hông (y=70), bàn chân ở y=122; class để bước (wl/wr) hoặc sút
  const leg = (x, cls) => `<g transform="translate(${x},70)"><g class="${cls}"><rect x="-11" y="14" width="22" height="36" rx="11" fill="${C.furD}"/><ellipse cx="0" cy="52" rx="24" ry="14" fill="${C.furD}"/></g></g>`;
  // bạn Gấu. mom: true = mẹ Gấu (váy hồng, nơ, lông mi; nên vẽ s: 1.15, y: 212). Gốc toạ độ ở ngực.
  function bear({ x, y, s = 1, mouth = 'smile', aL = 8, aR = -8, animL, animR, dirty, holdL = '', holdR = '', cls = 'ct-bob', extra = '', front = false, mom = false, legL = '', legR = '' }) {
    const sh = mom ? '#F26D9A' : C.shirt, shD = mom ? '#D04F7E' : '#E9B81F';
    const arms = arm(-46, aL, animL, dirty, holdL, sh) + arm(46, aR, animR, dirty, holdR, sh);
    return `<g transform="translate(${x},${y}) scale(${s})"><g class="${cls}">
      ${mom ? `<path d="M-52 60L-72 118q72 14 144 0L52 60Z" fill="${sh}"/>` : ''}
      <ellipse cx="0" cy="64" rx="56" ry="${mom ? 54 : 60}" fill="${sh}"/><path d="M-30 26q30 16 60 0" stroke="${shD}" stroke-width="4" fill="none"/>
      ${leg(-26, legL)}${leg(26, legR)}
      ${front ? '' : arms}
      <g class="ct-nod">
        <circle cx="-48" cy="-108" r="22" fill="${C.fur}"/><circle cx="48" cy="-108" r="22" fill="${C.fur}"/>
        <circle cx="-48" cy="-108" r="11" fill="${C.muz}"/><circle cx="48" cy="-108" r="11" fill="${C.muz}"/>
        <ellipse cx="0" cy="-62" rx="72" ry="64" fill="${C.fur}"/>
        ${mom ? `<g transform="translate(0,-126)"><ellipse cx="-15" rx="16" ry="11" fill="${sh}"/><ellipse cx="15" rx="16" ry="11" fill="${sh}"/><circle r="8" fill="${shD}"/></g>
          <path d="M-33 -78l-9-6M-34 -72l-10-1M33 -78l9-6M34 -72l10-1" stroke="${C.ink}" stroke-width="2.500" stroke-linecap="round"/>` : ''}
        <ellipse cx="0" cy="-40" rx="34" ry="26" fill="${C.muz}"/>
        <circle cx="-44" cy="-46" r="10" fill="#F4A0A0" opacity=".7"/><circle cx="44" cy="-46" r="10" fill="#F4A0A0" opacity=".7"/>
        ${eye(-25)}${eye(25)}
        <ellipse cx="0" cy="-50" rx="11" ry="8" fill="${C.ink}"/>${MOUTH[mouth]}
      </g>${front ? arms : ''}${extra}</g></g>`;
  }
  const apple = (x, y, bitten) => `<g transform="translate(${x},${y})"><path d="M0 -20q4-12 12-14" stroke="#6B4A2B" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M4 -24q14-10 22 0q-12 8-22 0Z" fill="#5FC46E"/><circle cx="-9" cy="2" r="20" fill="#E8453C"/><circle cx="9" cy="2" r="20" fill="#E8453C"/>
    <ellipse cx="-14" cy="-6" rx="5" ry="8" fill="#fff" opacity=".45"/>${bitten ? `<circle cx="22" cy="-6" r="12" fill="#FFF3D6"/>` : ''}</g>`;
  const room = (wall, floor) => `<rect width="800" height="450" fill="${wall}"/><rect y="350" width="800" height="100" fill="${floor}"/><rect y="344" width="800" height="8" fill="#0001"/>`;
  const table = `<rect x="470" y="298" width="310" height="20" rx="8" fill="#B07A4A"/><rect x="490" y="318" width="16" height="132" fill="#8E5A34"/><rect x="742" y="318" width="16" height="132" fill="#8E5A34"/>`;
  const plate = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="52" ry="10" fill="#fff" stroke="#D9D2C4" stroke-width="3"/>`;
  const win = (x, y) => `<rect x="${x}" y="${y}" width="150" height="120" rx="10" fill="#BFE9FF" stroke="#fff" stroke-width="10"/><path d="M${x + 75} ${y}v120M${x} ${y + 60}h150" stroke="#fff" stroke-width="6"/><circle cx="${x + 112}" cy="${y + 32}" r="16" fill="#FFD95A"/>`;
  const sparkle = (x, y, d = 0, c = '#FFD23F') => `<g transform="translate(${x},${y})"><path class="ct-twinkle" style="animation-delay:${d}s" d="M0-16Q2-2 16 0Q2 2 0 16Q-2 2-16 0Q-2-2 0-16Z" fill="${c}"/></g>`;

  /* ---------- Bài 1: Rửa tay sạch sẽ ---------- */
  const b1 = [
    // 1. Gấu đi chơi về, tay bẩn, có vi khuẩn
    svg(`${room('#FFF1D6', '#E2B98B')}
      <rect x="40" y="96" width="170" height="254" rx="8" fill="#BFE9FF"/><path d="M40 300q85-40 170 0v50H40Z" fill="#7ED386"/>
      <rect x="32" y="88" width="186" height="270" rx="10" fill="none" stroke="#8E5A34" stroke-width="14"/>
      <path d="M210 100l70 26v238l-70-8Z" fill="#B07A4A"/><circle cx="262" cy="240" r="7" fill="#FFD23F"/>
      ${win(560, 90)}
      <g class="ct-ballx"><g transform="translate(640,318)"><g class="ct-spin"><circle r="30" fill="#fff" stroke="${C.ink}" stroke-width="4"/><path d="M0-30V30M-30 0H30" stroke="${C.ink}" stroke-width="4"/><circle r="9" fill="${C.ink}"/></g></g></g>
      <g class="ct-walkin">${bear({ x: 420, y: 232, dirty: true, aL: 28, aR: -28, extra: germ(-98, 60, '#7BC043', 'ct-wob', 0) + germ(100, 52, '#9B7FE0', 'ct-wob', .4) + germ(-70, 104, '#F2994A', 'ct-wob', .8) })}</g>`),
    // 2. Định cầm táo ăn ngay — khoan đã!
    svg(`${room('#FFE8C9', '#D9B38C')}${win(90, 70)}${table}${plate(610, 296)}${apple(610, 268)}
      ${bear({ x: 330, y: 232, mouth: 'o', dirty: true, aL: 14, aR: -62, animR: 'ct-reach', extra: germ(128, 14, '#7BC043', 'ct-wob', 0) + germ(96, -22, '#9B7FE0', 'ct-wob', .5) })}
      <g transform="translate(445,92)"><g class="ct-pop"><circle r="40" fill="#F0453C"/><rect x="-7" y="-24" width="14" height="30" rx="7" fill="#fff"/><circle cy="19" r="8" fill="#fff"/></g></g>`),
    // 3. Mở nước, xoa xà phòng, rửa tay
    svg(`<rect width="800" height="450" fill="#D5F0FA"/><path d="M0 90H800M0 180H800M0 270H800M100 0V360M250 0V360M400 0V360M550 0V360M700 0V360" stroke="#fff" stroke-width="5"/>
      <rect y="360" width="800" height="90" fill="#9CCFE3"/>
      <circle cx="640" cy="120" r="62" fill="#EAF9FF" stroke="#fff" stroke-width="10"/><path d="M605 100q20-24 50-20" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/>
      ${bear({ x: 400, y: 208, aL: -35, aR: 35, animL: 'ct-rubA', animR: 'ct-rubB' })}
      ${germ(300, 150, '#7BC043', 'ct-fleeL', 0)}${germ(500, 140, '#9B7FE0', 'ct-fleeR', .9)}${germ(330, 60, '#F2994A', 'ct-fleeL', 1.700)}
      <path d="M520 302V226q0-30-34-30h-56q-28 0-28 26v8" stroke="#9AA5B1" stroke-width="14" fill="none" stroke-linecap="round"/><circle cx="520" cy="250" r="11" fill="#5AB0F0"/>
      <path class="ct-water" d="M402 234V300" stroke="#6EC6F2" stroke-width="10" stroke-linecap="round" stroke-dasharray="14 8"/>
      ${[[378, 268, 0, 11], [420, 262, .5, 14], [396, 250, 1, 9], [436, 274, 1.500, 12], [362, 258, 2, 10]].map(([x, y, d, r]) => `<g transform="translate(${x},${y})"><circle class="ct-bub" style="animation-delay:${d}s" r="${r}" fill="#fff" stroke="#BFE9FF" stroke-width="3"/></g>`).join('')}
      <rect x="262" y="298" width="276" height="52" rx="22" fill="#fff" stroke="#C9D6DF" stroke-width="5"/><rect x="368" y="350" width="64" height="100" fill="#fff" stroke="#C9D6DF" stroke-width="5"/>
      <rect x="286" y="284" width="50" height="20" rx="10" fill="#FF9FD0"/>`),
    // 4. Tay sạch, ăn táo ngon
    svg(`${room('#FFE8C9', '#D9B38C')}${win(90, 70)}${table}${plate(640, 296)}
      ${bear({ x: 360, y: 232, mouth: 'chew', front: true, aL: 118, animL: 'ct-wave', aR: -138, animR: 'ct-bite', holdR: `<g transform="translate(0,62) rotate(138)">${apple(0, -6, true)}</g>` })}
      ${sparkle(238, 150, 0)}${sparkle(214, 250, .5, '#5AB0F0')}${sparkle(500, 120, .9)}${sparkle(470, 214, .3, '#FF9FD0')}${sparkle(560, 190, 1.200, '#5AB0F0')}
      <g transform="translate(640,180)"><g class="ct-pop"><path d="M0 22C-34-2-22-32 0-14C22-32 34-2 0 22Z" fill="#F26D6D"/></g></g>`)
  ];

  /* ---------- Bài 2: Đánh răng mỗi ngày ---------- */
  const R = { fur: '#F8F2EA', furD: '#D8C9B8', ear: '#FFB3CF', shirt: '#5AB0F0', shirtD: '#3E8FD0', dress: '#F26D9A', dressD: '#D04F7E' };
  const rarm = (shirt, sx, ang, anim, hold = '') => `<g transform="translate(${sx},8) rotate(${ang})"><g class="${anim || ''}">
    <rect x="-13" y="-8" width="26" height="44" rx="13" fill="${shirt}"/><rect x="-12" y="24" width="24" height="40" rx="12" fill="${R.fur}" stroke="${R.furD}" stroke-width="2"/>
    <circle cx="0" cy="62" r="15" fill="${R.fur}" stroke="${R.furD}" stroke-width="2"/>${hold}</g></g>`;
  const RMOUTH = {
    smile: `<path d="M-13 -34q13 12 26 0" stroke="${C.ink}" stroke-width="3.500" fill="none" stroke-linecap="round"/><rect x="-7" y="-29" width="14" height="11" rx="3" fill="#fff" stroke="${C.ink}" stroke-width="2"/><path d="M0 -28v9" stroke="${C.ink}" stroke-width="1.500"/>`,
    yum: `<path d="M-16 -36q16 26 32 0Z" fill="${C.ink}"/><ellipse cx="0" cy="-26" rx="7" ry="4" fill="#F26D6D"/>`,
    grin: `<path d="M-19 -37h38q0 21-19 21q-19 0-19-21Z" fill="#fff" stroke="${C.ink}" stroke-width="3" stroke-linejoin="round"/><path d="M0 -37v20M-10 -37v17M10 -37v17" stroke="${C.ink}" stroke-width="1.500"/>`,
    sad: `<path d="M-12 -24q12-12 24 0" stroke="${C.ink}" stroke-width="3.500" fill="none" stroke-linecap="round"/>`
  };
  const rear = (x, rot) => `<g transform="rotate(${rot} ${x} -118)"><ellipse cx="${x}" cy="-158" rx="18" ry="48" fill="${R.fur}" stroke="${R.furD}" stroke-width="2"/><ellipse cx="${x}" cy="-156" rx="8" ry="34" fill="${R.ear}"/></g>`;
  // bạn Thỏ (mom: true = mẹ Thỏ, váy hồng, nơ, lông mi). Cùng gốc ngực, tay, mặt như bear.
  function rabbit({ x, y, s = 1, mouth = 'smile', aL = 8, aR = -8, animL, animR, holdL = '', holdR = '', cls = 'ct-bob', extra = '', front = false, mom = false, droop = false, sore = false }) {
    const sh = mom ? R.dress : R.shirt, shD = mom ? R.dressD : R.shirtD;
    const arms = rarm(sh, -46, aL, animL, holdL) + rarm(sh, 46, aR, animR, holdR);
    return `<g transform="translate(${x},${y}) scale(${s})"><g class="${cls}">
      <ellipse cx="-26" cy="122" rx="24" ry="14" fill="${R.furD}"/><ellipse cx="26" cy="122" rx="24" ry="14" fill="${R.furD}"/>
      ${mom ? `<path d="M-52 60L-70 118q70 14 140 0L52 60Z" fill="${sh}"/>` : ''}
      <ellipse cx="0" cy="64" rx="56" ry="${mom ? 54 : 60}" fill="${sh}"/><path d="M-30 26q30 16 60 0" stroke="${shD}" stroke-width="4" fill="none"/>
      ${front ? '' : arms}
      <g class="ct-nod">
        ${rear(-30, droop ? -62 : -9)}${rear(30, droop ? 62 : 9)}
        <ellipse cx="0" cy="-62" rx="72" ry="64" fill="${R.fur}" stroke="${R.furD}" stroke-width="2"/>
        ${mom ? `<g transform="translate(-34,-122)"><ellipse cx="-13" rx="14" ry="10" fill="${R.dress}"/><ellipse cx="13" rx="14" ry="10" fill="${R.dress}"/><circle r="7" fill="${R.dressD}"/></g>
          <path d="M-33 -78l-9-6M-34 -72l-10-1M33 -78l9-6M34 -72l10-1" stroke="${C.ink}" stroke-width="2.500" stroke-linecap="round"/>` : ''}
        <circle cx="-44" cy="-44" r="${sore ? 15 : 10}" fill="${sore ? '#F0453C' : '#F4A0A0'}" opacity=".75"/><circle cx="44" cy="-44" r="10" fill="#F4A0A0" opacity=".75"/>
        ${eye(-25)}${eye(25)}
        ${droop ? `<path d="M-36 -86l18-7M36 -86l-18-7" stroke="${C.ink}" stroke-width="3.500" stroke-linecap="round"/>` : ''}
        <ellipse cx="0" cy="-49" rx="8" ry="5.500" fill="#F26D9A"/>${RMOUTH[mouth]}
      </g>${front ? arms : ''}${extra}</g></g>`;
  }
  const candy = (x, y, c, rot = 0) => `<g transform="translate(${x},${y}) rotate(${rot})"><path d="M-12 0l-14-9v18ZM12 0l14-9v18Z" fill="${c}"/><ellipse rx="14" ry="10" fill="${c}"/><path d="M-5 -9q6 9 0 18M4 -9q6 9 0 18" stroke="#fff" stroke-width="3" fill="none" opacity=".8"/></g>`;
  // kẹo mút / bàn chải: vẽ quanh gốc bàn tay, ang = góc xoay trên màn hình (đã trừ góc cánh tay)
  const lolli = rot => `<g transform="translate(0,62) rotate(${rot})"><rect x="-3" y="-44" width="6" height="52" rx="3" fill="#fff" stroke="${R.furD}" stroke-width="1.500"/><circle cy="-48" r="17" fill="#FF5E9C"/><path d="M0 -48m-10 0a10 10 0 1 1 10 10a6 6 0 1 1 -5 -9" stroke="#fff" stroke-width="3.500" fill="none" stroke-linecap="round"/></g>`;
  const brush = (rot, c = '#5FC46E') => `<g transform="translate(0,62) rotate(${rot})"><rect x="-64" y="-5" width="80" height="10" rx="5" fill="${c}"/><rect x="-64" y="4" width="26" height="12" rx="3" fill="#fff" stroke="#9AA5B1" stroke-width="2"/><path d="M-56 5v10M-50 5v10M-44 5v10" stroke="#9AA5B1" stroke-width="1.500"/></g>`;
  const toothPath = 'M-30 -20q0-22 18-22q8 0 12 4q4-4 12-4q18 0 18 22q0 18-8 34q-4 14-10 14q-6 0-6-14q0-8-6-8q-6 0-6 8q0 14-6 14q-6 0-10-14q-8-16-8-34Z';
  const foam = pts => pts.map(([x, y, d, r]) => `<g transform="translate(${x},${y})"><circle class="ct-bub" style="animation-delay:${d}s" r="${r}" fill="#fff" stroke="#BFE9FF" stroke-width="3"/></g>`).join('');
  const tear = (x, d) => `<g transform="translate(${x},-58)"><path class="ct-tear" style="animation-delay:${d}s" d="M0 -9q8 11 0 15q-8-4 0-15Z" fill="#5AB0F0"/></g>`;
  const brushing = (x, y, s) => rabbit({ x, y, s, mouth: 'grin', front: true, aL: 14, aR: -150, animR: 'ct-rubA', holdR: brush(150 - 12),
    extra: foam([[-86, -24, 0, 8], [92, -8, .7, 10], [-94, -40, 1.400, 7], [100, -30, 2, 6]]) });

  const b2 = [
    // 1. Thỏ thích ăn kẹo: tay cầm kẹo mút, tay cầm kẹo, lọ kẹo trên bàn
    svg(`${room('#FFC98A', '#C98F5E')}${win(80, 70)}${table}
      <g transform="translate(640,298)"><rect x="-42" y="-92" width="84" height="92" rx="16" fill="#EAF9FF" stroke="#fff" stroke-width="5"/>
        ${[[-20, -16, '#E8453C'], [4, -14, '#5FC46E'], [24, -18, '#FFD23F'], [-10, -36, '#5AB0F0'], [14, -38, '#FF9FD0'], [-24, -52, '#FFD23F'], [2, -58, '#E8453C'], [24, -56, '#9B7FE0']].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="11" fill="${c}"/>`).join('')}
        <rect x="-36" y="-108" width="72" height="20" rx="7" fill="#E8453C"/></g>
      ${candy(540, 286, '#FF9FD0', -15)}${candy(732, 287, '#5FC46E', 20)}${candy(150, 376, '#5AB0F0', 25)}${candy(452, 380, '#E8453C', -20)}
      ${rabbit({ x: 300, y: 232, mouth: 'yum', front: true, aL: 68, animL: 'ct-wave', holdL: `<g transform="translate(0,62) rotate(-68)">${candy(0, -6, '#FFD23F', -20)}</g>`, aR: -150, animR: 'ct-bite', holdR: lolli(55) })}
      <g transform="translate(455,120)"><g class="ct-pop"><path d="M0 22C-34-2-22-32 0-14C22-32 34-2 0 22Z" fill="#F26D6D"/></g></g>`),
    // 2. Không đánh răng: ôm má, khóc; bong bóng hiện cái răng sâu có vi khuẩn
    svg(`${room('#9DB7E8', '#6F86B8')}
      ${candy(120, 378, '#FF9FD0', 20)}${candy(470, 380, '#FFD23F', -25)}${candy(540, 372, '#5FC46E', 10)}
      ${rabbit({ x: 290, y: 232, mouth: 'sad', droop: true, sore: true, front: true, aL: 152, aR: -8, cls: '',
        extra: tear(-25, 0) + tear(25, .8) + `<g transform="translate(-112,-66)"><g class="ct-pop"><path d="M0 0l-22-12M2 14l-26 2M4 -14l-16-22" stroke="#F0453C" stroke-width="6" stroke-linecap="round"/></g></g>` })}
      <circle cx="398" cy="150" r="9" fill="#fff"/><circle cx="438" cy="164" r="15" fill="#fff"/>
      <circle cx="585" cy="205" r="108" fill="#fff"/>
      <g transform="translate(585,215) scale(2)"><path d="${toothPath}" fill="#F6E9A8" stroke="#D9C56A" stroke-width="2"/>
        <ellipse cx="15" cy="-30" rx="9" ry="7" fill="#5A3A1E"/><ellipse cx="-19" cy="-4" rx="6" ry="7" fill="#5A3A1E"/><circle cx="20" cy="2" r="3.500" fill="#5A3A1E"/>
        <circle cx="-9" cy="-20" r="3.500" fill="${C.ink}"/><circle cx="7" cy="-18" r="3.500" fill="${C.ink}"/><path d="M-8 -5q7-7 14 0" stroke="${C.ink}" stroke-width="2.500" fill="none" stroke-linecap="round"/></g>
      ${germ(520, 150, '#7BC043', 'ct-wob', 0)}${germ(652, 190, '#9B7FE0', 'ct-wob', .4)}${germ(528, 262, '#F2994A', 'ct-wob', .8)}`),
    // 3. Mẹ dạy Thỏ đánh răng trong phòng tắm
    svg(`<rect width="800" height="450" fill="#9ED8D0"/><path d="M0 90H800M0 180H800M0 270H800M100 0V360M250 0V360M400 0V360M550 0V360M700 0V360" stroke="#fff" stroke-width="5" opacity=".7"/>
      <rect y="360" width="800" height="90" fill="#6FB5AC"/>
      <circle cx="668" cy="150" r="58" fill="#EAF9FF" stroke="#fff" stroke-width="10"/><path d="M636 130q20-24 48-20" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/>
      <path d="M700 302V262q0-22-24-22h-10" stroke="#9AA5B1" stroke-width="12" fill="none" stroke-linecap="round"/>
      <rect x="590" y="298" width="190" height="50" rx="22" fill="#fff" stroke="#C9D6DF" stroke-width="5"/><rect x="654" y="348" width="62" height="102" fill="#fff" stroke="#C9D6DF" stroke-width="5"/>
      <rect x="606" y="262" width="34" height="38" rx="6" fill="#FFD23F"/><rect x="617" y="232" width="8" height="34" rx="4" fill="#E8453C"/>
      ${rabbit({ x: 200, y: 232, mom: true, aL: 8, aR: -74, animR: 'ct-wave' })}
      ${brushing(450, 259, .8)}
      ${sparkle(560, 150, 0, '#fff')}${sparkle(350, 130, .6, '#FFD23F')}${sparkle(540, 240, 1.100, '#fff')}`),
    // 4. Sáng và tối đều đánh răng: nửa trái ban ngày, nửa phải ban đêm
    svg(`<rect width="400" height="450" fill="#FFD98A"/><rect y="350" width="400" height="100" fill="#D9A566"/>
      <rect x="400" width="400" height="450" fill="#3E4A8A"/><rect x="400" y="350" width="400" height="100" fill="#2C3566"/><rect y="344" width="800" height="8" fill="#0001"/>
      <rect x="28" y="70" width="130" height="120" rx="10" fill="#BFE9FF" stroke="#fff" stroke-width="10"/>
      <g transform="translate(93,130)"><g class="ct-pop"><path d="M0 -46V46M-46 0H46M-32 -32L32 32M-32 32L32 -32" stroke="#FFB800" stroke-width="7" stroke-linecap="round"/><circle r="27" fill="#FFD23F"/></g></g>
      <rect x="428" y="70" width="130" height="120" rx="10" fill="#1E2550" stroke="#fff" stroke-width="10"/>
      <path d="M508 100a34 34 0 1 0 22 58a28 28 0 1 1 -22 -58Z" fill="#FFE9A0"/>
      ${sparkle(456, 104, 0, '#fff')}${sparkle(470, 160, .7, '#fff')}${sparkle(536, 96, 1.200, '#fff')}
      <rect x="396" width="8" height="450" fill="#fff"/>
      ${brushing(255, 262, .78)}${brushing(655, 262, .78)}
      ${sparkle(345, 150, .2)}${sparkle(170, 250, .9, '#fff')}${sparkle(745, 160, .5)}${sparkle(570, 250, 1.300, '#FFD23F')}`)
  ];

  /* ---------- Bài 1: thêm 2 phim để chọn (truyện liền mạch hơn, có mẹ Gấu) ---------- */
  const heart = (x, y, c = '#F26D6D') => `<g transform="translate(${x},${y})"><g class="ct-pop"><path d="M0 22C-34-2-22-32 0-14C22-32 34-2 0 22Z" fill="${c}"/></g></g>`;
  const bang = (x, y) => `<g transform="translate(${x},${y})"><g class="ct-pop"><circle r="40" fill="#F0453C"/><rect x="-7" y="-24" width="14" height="30" rx="7" fill="#fff"/><circle cy="19" r="8" fill="#fff"/></g></g>`;
  const outdoor = `<rect width="800" height="450" fill="#BFE9FF"/><circle cx="700" cy="80" r="44" fill="#FFD95A"/>
    <g fill="#fff"><ellipse cx="150" cy="90" rx="60" ry="24"/><ellipse cx="200" cy="74" rx="46" ry="28"/><ellipse cx="470" cy="60" rx="50" ry="20"/></g>
    <ellipse cx="400" cy="372" rx="560" ry="70" fill="#8FDB8A"/><rect y="362" width="800" height="88" fill="#7ED386"/>`;
  const ball = (x, y) => `<g transform="translate(${x},${y})"><g class="ct-bob"><circle r="30" fill="#fff" stroke="${C.ink}" stroke-width="4"/><path d="M0-30V30M-30 0H30" stroke="${C.ink}" stroke-width="4"/><circle r="9" fill="${C.ink}"/></g></g>`;
  const kitchen = `${room('#FFE8C9', '#D9B38C')}${win(90, 70)}${table}`;
  const cookie = (x, y) => `<g transform="translate(${x},${y})"><circle r="20" fill="#D9A566" stroke="#B9824A" stroke-width="3"/><circle cx="-7" cy="-5" r="3.500" fill="#6B4A2B"/><circle cx="6" cy="-8" r="3" fill="#6B4A2B"/><circle cx="8" cy="6" r="3.500" fill="#6B4A2B"/><circle cx="-5" cy="8" r="3" fill="#6B4A2B"/></g>`;
  // phòng tắm: who = nhân vật vẽ tại x=400; cx = vị trí bồn rửa
  const bath = (cx, who) => `<rect width="800" height="450" fill="#D5F0FA"/><path d="M0 90H800M0 180H800M0 270H800M100 0V360M250 0V360M400 0V360M550 0V360M700 0V360" stroke="#fff" stroke-width="5"/>
    <rect y="360" width="800" height="90" fill="#9CCFE3"/>
    <g transform="translate(${cx - 400},0)">${who}
      ${germ(300, 150, '#7BC043', 'ct-fleeL', 0)}${germ(500, 140, '#9B7FE0', 'ct-fleeR', .9)}
      <path d="M520 302V226q0-30-34-30h-56q-28 0-28 26v8" stroke="#9AA5B1" stroke-width="14" fill="none" stroke-linecap="round"/><circle cx="520" cy="250" r="11" fill="#5AB0F0"/>
      <path class="ct-water" d="M402 234V300" stroke="#6EC6F2" stroke-width="10" stroke-linecap="round" stroke-dasharray="14 8"/>
      ${foam([[378, 268, 0, 11], [420, 262, .5, 14], [396, 250, 1, 9], [436, 274, 1.500, 12], [362, 258, 2, 10]])}
      <rect x="262" y="298" width="276" height="52" rx="22" fill="#fff" stroke="#C9D6DF" stroke-width="5"/><rect x="368" y="350" width="64" height="100" fill="#fff" stroke="#C9D6DF" stroke-width="5"/>
      <rect x="286" y="284" width="50" height="20" rx="10" fill="#FF9FD0"/></g>`;
  const washing = bear({ x: 400, y: 208, aL: -35, aR: 35, animL: 'ct-rubA', animR: 'ct-rubB' });
  const eating = (x, food) => bear({ x, y: 232, mouth: 'chew', front: true, aL: 118, animL: 'ct-wave', aR: -138, animR: 'ct-bite', holdR: `<g transform="translate(0,62) rotate(138)">${food}</g>` });
  const momBear = o => bear(Object.assign({ x: 140, y: 212, s: 1.150, mom: true }, o));
  const sofa = `<rect x="190" y="236" width="420" height="130" rx="34" fill="#7B8FD0"/><rect x="160" y="300" width="480" height="84" rx="26" fill="#6477BD"/><rect x="150" y="270" width="54" height="114" rx="24" fill="#6477BD"/><rect x="596" y="270" width="54" height="114" rx="24" fill="#6477BD"/>`;
  const ache = `<g transform="translate(0,66)"><g class="ct-pop"><path d="M0 0m-16 0a16 16 0 1 1 16 16a10 10 0 1 1 -10 -10" stroke="#F0453C" stroke-width="5" fill="none" stroke-linecap="round"/></g></g>
    <g transform="translate(-24,52) scale(.55)">${germ(0, 0, '#7BC043', 'ct-wob', 0)}</g><g transform="translate(26,84) scale(.55)">${germ(0, 0, '#9B7FE0', 'ct-wob', .5)}</g>`;

  /* ---------- Bộ dựng "diễn xuất": cảnh có hành động theo dòng thời gian T giây (lặp lại) ----------
     A(frames, dur, opt): tạo keyframes, trả về tên class. frames = { phần trăm: 'transform...' hoặc 'thuộc-tính:giá-trị' }
     during(a, b, inner): chỉ hiện inner trong khoảng a%..b% của dòng thời gian (đổi tư thế nhân vật)
     mv(frames, inner):   cho inner chuyển động theo dòng thời gian
     slide(x0, x1, a, b, inner): đi/chạy ngang từ x0 đến x1 trong khoảng a%..b% */
  const T = 8, CSS = [];
  let uid = 0;
  const A = (frames, dur = T, opt = 'ease-in-out infinite') => {
    const n = 'ck' + (uid++);
    CSS.push(`@keyframes ${n}{${Object.entries(frames).map(([p, v]) => `${p}%{${v.includes(':') ? v : 'transform:' + v}}`).join('')}}.${n}{animation:${n} ${dur}s ${opt}}`);
    return n;
  };
  const during = (a, b, inner) => {
    const f = {};
    if (a > 0) { f[0] = 'opacity:0'; f[a - .01] = 'opacity:0'; }
    f[a] = 'opacity:1'; f[b] = 'opacity:1';
    if (b < 100) { f[b + .01] = 'opacity:0'; f[100] = 'opacity:0'; }
    return `<g class="${A(f, T, 'linear infinite')}">${inner}</g>`;
  };
  const mv = (frames, inner, opt) => `<g class="${A(frames, T, opt || 'ease-in-out infinite')}">${inner}</g>`;
  const slide = (x0, x1, a, b, inner) => during(a, b, mv({ 0: `translateX(${x0}px)`, [a]: `translateX(${x0}px)`, [b]: `translateX(${x1}px)`, 100: `translateX(${x1}px)` }, inner, 'linear infinite'));
  const loop = (a, b, d) => A({ 0: a, 100: b }, d, 'ease-in-out infinite alternate');
  // vòng lặp ngắn: bước chân, vung tay, nhún, run, lắc
  const wl = loop('rotate(-24deg)', 'rotate(24deg)', .26), wr = loop('rotate(24deg)', 'rotate(-24deg)', .26);
  const sa = loop('rotate(-32deg)', 'rotate(32deg)', .26), sb = loop('rotate(32deg)', 'rotate(-32deg)', .26);
  const hopq = loop('translateY(0px)', 'translateY(-9px)', .13), hopBig = loop('translateY(0px)', 'translateY(-26px)', .22);
  const shake = loop('translateX(-3px)', 'translateX(3px)', .07), wobA = loop('rotate(-7deg)', 'rotate(7deg)', .3);
  const walker = o => Object.assign({ x: 0, y: 232, legL: wl, legR: wr, animL: sa, animR: sb, cls: hopq }, o);
  const popIn = (a, inner) => mv({ 0: 'scale(0)', [a]: 'scale(0)', [a + 5]: 'scale(1.15)', [a + 8]: 'scale(1)', 100: 'scale(1)' }, inner);
  const at = (x, y, inner) => `<g transform="translate(${x},${y})">${inner}</g>`;
  const ballArt = `<circle r="30" fill="#fff" stroke="${C.ink}" stroke-width="4"/><path d="M0-30V30M-30 0H30" stroke="${C.ink}" stroke-width="4"/><circle r="9" fill="${C.ink}"/>`;
  const heartArt = `<path d="M0 22C-34-2-22-32 0-14C22-32 34-2 0 22Z" fill="#F26D6D"/>`;
  const bangArt = `<circle r="40" fill="#F0453C"/><rect x="-7" y="-24" width="14" height="30" rx="7" fill="#fff"/><circle cy="19" r="8" fill="#fff"/>`;
  const wobApple = (x, y) => at(x, y, `<g class="${wobA}">${apple(0, 0)}</g>`);
  const drop = (dx, dy, r, end) => at(612, 380, `<circle r="${r}" fill="#8A5A34" class="${A({
    0: 'transform:translate(0px,0px) scale(0);opacity:1', 47: 'transform:translate(0px,0px) scale(0);opacity:1', 49: 'transform:translate(0px,0px) scale(1);opacity:1',
    [end]: `transform:translate(${dx}px,${dy}px) scale(1);opacity:1`, [end + 3]: `transform:translate(${dx}px,${dy + 12}px) scale(.5);opacity:0`, 100: 'transform:translate(0px,0px) scale(0);opacity:0' }, T, 'ease-out infinite')}"/>`);
  const armUp = sign => A({ 0: 'rotate(0deg)', 34: 'rotate(0deg)', 40: `rotate(${sign * 105}deg)`, 45: `rotate(${sign * 85}deg)`, 50: `rotate(${sign * 105}deg)`, 55: `rotate(${sign * 85}deg)`, 62: `rotate(${sign * 105}deg)`, 70: 'rotate(0deg)', 100: 'rotate(0deg)' });
  const jump2 = { 0: 'translateY(0px)', 36: 'translateY(0px)', 41: 'translateY(-48px)', 46: 'translateY(0px)', 51: 'translateY(-48px)', 56: 'translateY(0px)', 100: 'translateY(0px)' };

  const b1b = { t: 'Mẹ nhắc Gấu', s: [
    // 1. Chạy vào -> sút bóng -> nhảy reo -> bóng rơi vũng bùn, bùn văng lên tay -> nhìn tay
    [svg(`${outdoor}<ellipse cx="612" cy="394" rx="112" ry="22" fill="#8A5A34"/><ellipse cx="590" cy="390" rx="50" ry="10" fill="#6B4426"/>
      ${slide(-140, 300, 0, 20, bear(walker({})))}
      ${during(20, 70, mv(jump2, bear({ x: 300, y: 232, front: true, cls: '', mouth: 'yum', aL: 20, aR: -20,
        legR: A({ 0: 'rotate(26deg)', 20: 'rotate(26deg)', 24: 'rotate(-80deg)', 30: 'rotate(0deg)', 100: 'rotate(0deg)' }), animL: armUp(1), animR: armUp(-1) })))}
      ${during(70, 100, bear({ x: 300, y: 232, front: true, cls: '', mouth: 'o', dirty: true, aL: 66, aR: -66, animL: wobA, animR: wobA,
        extra: germ(-128, 4, '#7BC043', 'ct-wob', 0) + germ(130, 0, '#9B7FE0', 'ct-wob', .4) }))}
      <g class="${A({ 0: 'translateX(372px)', 24: 'translateX(372px)', 48: 'translateX(612px)', 100: 'translateX(612px)' }, T, 'linear infinite')}">
        <g class="${A({ 0: 'translateY(322px)', 24: 'translateY(322px)', 35: 'translateY(96px)', 48: 'translateY(368px)', 53: 'translateY(322px)', 58: 'translateY(368px)', 100: 'translateY(368px)' })}">
          <g class="${A({ 0: 'rotate(0deg)', 24: 'rotate(0deg)', 58: 'rotate(900deg)', 100: 'rotate(900deg)' }, T, 'linear infinite')}">${ballArt}</g></g></g>
      ${drop(-80, -110, 9, 58)}${drop(60, -130, 8, 58)}${drop(110, -70, 7, 57)}${drop(-30, -150, 7, 59)}${drop(-415, -115, 9, 68)}${drop(-209, -115, 9, 67)}${drop(-320, -150, 6, 66)}`),
      'Bạn Gấu chơi bóng ngoài sân. Vui quá! Hai tay bạn dính đầy bùn đất.'],
    // 2. Đi vào nhà -> thấy táo, bụng sôi, xoa bụng -> nhảy tới bàn
    [svg(`${kitchen}${plate(610, 296)}${wobApple(610, 268)}${sparkle(660, 236, 0)}${sparkle(566, 232, .6)}
      ${slide(-140, 250, 0, 28, bear(walker({ dirty: true })))}
      ${during(28, 66, bear({ x: 250, y: 232, dirty: true, mouth: 'o', front: true, aL: -35, aR: 35, animL: 'ct-rubA', animR: 'ct-rubB', cls: shake }) +
        at(160, 290, `<g class="ct-pop"><path d="M0 0l-22-10M2 16l-26 4" stroke="#F2994A" stroke-width="6" stroke-linecap="round"/></g>`) +
        at(340, 290, `<g class="ct-pop"><path d="M0 0l22-10M-2 16l26 4" stroke="#F2994A" stroke-width="6" stroke-linecap="round"/></g>`) +
        at(388, 96, popIn(32, `<circle cx="-52" cy="52" r="8" fill="#fff"/><circle cx="-30" cy="34" r="13" fill="#fff"/><circle cx="30" cy="0" r="62" fill="#fff"/>${apple(30, 4)}`)))}
      ${during(66, 100, mv({ 0: 'translateX(0px)', 66: 'translateX(0px)', 100: 'translateX(96px)' }, `<g class="${hopBig}">${bear({ x: 250, y: 232, dirty: true, mouth: 'yum', front: true, cls: '', aL: 112, aR: -112, animL: 'ct-wave', animR: 'ct-wave', legL: wl, legR: wr })}</g>`, 'linear infinite') + at(700, 200, `<g class="ct-pop">${heartArt}</g>`))}`),
      'Về đến nhà, bạn Gấu thấy quả táo đỏ trên bàn. Bụng bạn đói meo.'],
    // 3. Gấu nghiêng người với tay lấy táo -> mẹ chạy vào giơ tay ngăn -> Gấu giật mình rụt lại
    [svg(`${room('#FFE8C9', '#D9B38C')}${table}${plate(610, 296)}${wobApple(610, 268)}
      ${during(0, 44, bear({ x: 380, y: 232, dirty: true, mouth: 'yum', aL: 14, aR: -14,
        cls: A({ 0: 'rotate(0deg)', 30: 'rotate(8deg)', 100: 'rotate(8deg)' }), animR: A({ 0: 'rotate(0deg)', 30: 'rotate(-56deg)', 36: 'rotate(-48deg)', 42: 'rotate(-56deg)', 100: 'rotate(-56deg)' }),
        extra: germ(118, 30, '#7BC043', 'ct-wob', 0) }))}
      ${during(44, 100, mv({ 0: 'translate(0px,0px)', 44: 'translate(0px,0px)', 48: 'translate(-22px,-34px)', 53: 'translate(-34px,0px)', 100: 'translate(-34px,0px)' },
        bear({ x: 380, y: 232, dirty: true, mouth: 'o', front: true, cls: shake, aL: 74, aR: -74, extra: tear(52, 0) })))}
      ${slide(-170, 150, 14, 40, momBear(walker({ y: 212, mouth: 'o' })))}
      ${during(40, 100, momBear({ x: 150, mouth: 'o', aR: -96, animR: 'ct-wave' }) + at(268, 62, popIn(40, bangArt)))}`),
      'Bạn với tay định ăn ngay. Mẹ Gấu vội ngăn lại: “Khoan đã con! Tay con còn bẩn lắm.”'],
    // 4. Mẹ giơ kính lúp -> hình phóng to bật ra, vi khuẩn nhảy múa -> Gấu giật mình
    [svg(`${room('#FFE8C9', '#D9B38C')}
      ${momBear({ x: 120, front: true, aR: -30, animR: A({ 0: 'rotate(30deg)', 26: 'rotate(-40deg)', 100: 'rotate(-40deg)' }),
        holdR: `<g transform="translate(0,62) rotate(50)"><path d="M0 0V-24" stroke="#8E5A34" stroke-width="8" stroke-linecap="round"/><circle cy="-44" r="22" fill="#EAF9FF" stroke="#8E5A34" stroke-width="7"/></g>` })}
      ${during(0, 42, bear({ x: 350, y: 232, dirty: true, aL: 20, aR: -78, animR: wobA }))}
      ${during(42, 100, mv({ 0: 'translateY(0px)', 42: 'translateY(0px)', 46: 'translateY(-34px)', 51: 'translateY(0px)', 100: 'translateY(0px)' },
        bear({ x: 350, y: 232, dirty: true, mouth: 'o', front: true, cls: shake, aL: 20, aR: -78, extra: tear(-52, .2) + tear(52, .9) })))}
      ${during(34, 100, `<path d="M472 250L536 232M472 268L546 290" stroke="#8E5A34" stroke-width="4" stroke-dasharray="8 8" stroke-linecap="round"/>`)}
      ${at(630, 205, popIn(30, `<path d="M64 64l62 62" stroke="#8E5A34" stroke-width="22" stroke-linecap="round"/><circle r="96" fill="#FFFBEF" stroke="#8E5A34" stroke-width="14"/>
        <circle cx="0" cy="26" r="50" fill="${C.fur}"/>${mud(-6, 26)}${mud(20, 44)}
        ${at(-44, -34, `<g class="${hopBig}">${germ(0, 0, '#7BC043', 'ct-wob', 0)}</g>`)}${at(40, -40, `<g class="${hopq}">${germ(0, 0, '#9B7FE0', 'ct-wob', .4)}</g>`)}${at(-2, -66, `<g class="${hopBig}">${germ(0, 0, '#F2994A', 'ct-wob', .8)}</g>`)}${germ(58, 30, '#7BC043', 'ct-wob', 1.200)}`))}`),
      'Mẹ đưa kính lúp cho Gấu xem. Ôi! Trên tay có bao nhiêu là vi khuẩn. Ăn vào sẽ bị đau bụng đấy.'],
    // 5. Hai mẹ con đi tới bồn -> Gấu xoa xà phòng, bùn trôi dần, vi khuẩn chạy -> giơ hai tay sạch
    [svg(`${bath(500,
        during(0, 16, mv({ 0: 'translateX(-330px)', 16: 'translateX(0px)', 100: 'translateX(0px)' }, bear(walker({ x: 400, y: 208, dirty: true })), 'linear infinite')) +
        during(16, 82, bear({ x: 400, y: 208, aL: -35, aR: 35, animL: 'ct-rubA', animR: 'ct-rubB',
          holdL: `<g class="${A({ 0: 'opacity:1', 34: 'opacity:1', 58: 'opacity:0', 100: 'opacity:0' })}">${mud(0, 62)}</g>`,
          holdR: `<g class="${A({ 0: 'opacity:1', 40: 'opacity:1', 64: 'opacity:0', 100: 'opacity:0' })}">${mud(0, 62)}</g>` })) +
        during(82, 100, `<g class="${hopBig}">${bear({ x: 400, y: 208, mouth: 'yum', front: true, cls: '', aL: 118, aR: -118, animL: 'ct-wave', animR: 'ct-wave' })}</g>${sparkle(300, 150, 0)}${sparkle(506, 170, .3)}${sparkle(330, 250, .6, '#5AB0F0')}`))}
      ${slide(-200, 150, 0, 14, momBear(walker({ y: 212 })))}
      ${during(14, 100, momBear({ x: 150, aR: -64, animR: 'ct-wave' }))}`),
      'Mẹ dắt Gấu ra bồn rửa. Gấu xoa xà phòng, kỳ từng ngón tay, rồi xả nước thật sạch.'],
    // 6. Gấu khoe tay sạch -> mẹ đưa táo -> Gấu ăn, nhảy lên; mẹ vỗ tay
    [svg(`${room('#FFE8C9', '#D9B38C')}${table}${plate(640, 296)}
      ${during(0, 42, momBear({ x: 150, front: true, aR: -30, animR: A({ 0: 'rotate(0deg)', 20: 'rotate(0deg)', 38: 'rotate(-62deg)', 100: 'rotate(-62deg)' }), holdR: `<g transform="translate(0,62) rotate(60)">${apple(0, -6)}</g>` }) +
        bear({ x: 410, y: 232, front: true, aL: 104, aR: -104, animL: 'ct-wave', animR: 'ct-wave', cls: hopq }) + sparkle(300, 190, 0) + sparkle(520, 180, .4) + sparkle(470, 250, .8, '#5AB0F0'))}
      ${during(42, 100, momBear({ x: 150, front: true, aL: -40, aR: 40, animL: 'ct-rubA', animR: 'ct-rubB' }) +
        mv({ 0: 'translateY(0px)', 66: 'translateY(0px)', 71: 'translateY(-40px)', 76: 'translateY(0px)', 81: 'translateY(-40px)', 86: 'translateY(0px)', 100: 'translateY(0px)' }, eating(410, apple(0, -6, true))) +
        at(290, 80, popIn(58, heartArt)) + sparkle(540, 130, .9) + sparkle(520, 226, .3, '#FF9FD0') + sparkle(600, 190, 1.200, '#5AB0F0'))}`),
      'Tay sạch thơm rồi! Mẹ đưa quả táo cho Gấu. Gấu nói: “Con cảm ơn mẹ. Lần sau con sẽ tự rửa tay trước khi ăn.”']
  ] };

  const b1c = { t: 'Gấu bị đau bụng', s: [
    [svg(`${outdoor}<ellipse cx="560" cy="394" rx="200" ry="34" fill="#F3D9A0"/><path d="M470 372l34-44l34 44Z" fill="#E9C77E"/>
      <g transform="translate(640,372)"><path d="M-26 -34h52l-9 46h-34Z" fill="#E8453C"/><path d="M-26 -34q26-34 52 0" stroke="${C.ink}" stroke-width="3.500" fill="none"/></g>
      <path d="M560 380l40-46" stroke="#5AB0F0" stroke-width="8" stroke-linecap="round"/><ellipse cx="556" cy="386" rx="12" ry="8" fill="#5AB0F0"/>
      ${bear({ x: 300, y: 232, dirty: true, aL: 30, aR: -104, animR: 'ct-wave', front: true })}`),
      'Bạn Gấu nghịch cát ở sân chơi. Hai tay bạn lấm lem.'],
    [svg(`${kitchen}${plate(610, 296)}${cookie(592, 280)}${cookie(630, 282)}
      ${bear({ x: 330, y: 232, dirty: true, mouth: 'chew', front: true, aL: 14, aR: -138, animR: 'ct-bite', holdR: `<g transform="translate(0,62) rotate(138)">${cookie(0, -8)}</g>`,
        extra: germ(112, -100, '#7BC043', 'ct-wob', 0) + germ(-104, -20, '#9B7FE0', 'ct-wob', .4) + germ(120, 4, '#F2994A', 'ct-wob', .8) })}`),
      'Đói bụng, bạn Gấu cầm bánh ăn ngay, quên không rửa tay. Lũ vi khuẩn chui theo vào bụng.'],
    [svg(`${room('#C9D6F2', '#8FA0C8')}${sofa}
      ${bear({ x: 400, y: 222, mouth: 'sad', cls: '', aL: -35, aR: 35, front: true, extra: ache + tear(-25, 0) + tear(25, .8) })}
      <g transform="translate(290,280)"><g class="ct-pop"><path d="M0 0l-22-10M2 16l-26 4" stroke="#F0453C" stroke-width="6" stroke-linecap="round"/></g></g>
      <g transform="translate(510,280)"><g class="ct-pop"><path d="M0 0l22-10M-2 16l26 4" stroke="#F0453C" stroke-width="6" stroke-linecap="round"/></g></g>`),
      'Một lúc sau, bụng bạn Gấu đau quá! Bạn ôm bụng, nhăn nhó.'],
    [svg(`${room('#C9D6F2', '#8FA0C8')}${sofa}
      ${bear({ x: 430, y: 222, mouth: 'sad', cls: '', aL: -35, aR: 35, front: true, extra: tear(25, .5) })}
      ${momBear({ x: 210, aR: -84 })}
      <g transform="translate(-44,30)"><circle cx="560" cy="150" r="9" fill="#fff"/><circle cx="592" cy="128" r="14" fill="#fff"/><circle cx="680" cy="104" r="84" fill="#fff"/>
      <circle cx="668" cy="116" r="40" fill="${C.fur}"/>${mud(662, 116)}${mud(684, 132)}${germ(716, 70, '#7BC043', 'ct-wob', 0)}${germ(632, 62, '#9B7FE0', 'ct-wob', .5)}</g>`),
      'Mẹ xoa bụng cho Gấu và nói: “Con đau bụng vì ăn bằng tay bẩn đấy. Trước khi ăn, con nhớ rửa tay nhé.”'],
    [svg(`${bath(400, washing)}
      <g transform="translate(110,96)"><g class="ct-pop"><path d="M0 -50V50M-50 0H50M-35 -35L35 35M-35 35L35 -35" stroke="#FFB800" stroke-width="7" stroke-linecap="round"/><circle r="29" fill="#FFD23F"/></g></g>
      <circle cx="660" cy="120" r="62" fill="#EAF9FF" stroke="#fff" stroke-width="10"/><path d="M625 100q20-24 50-20" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/>`),
      'Hôm sau, trước khi ăn, bạn Gấu tự ra bồn, rửa tay bằng xà phòng thật sạch.'],
    [svg(`${kitchen}${plate(640, 296)}${cookie(622, 280)}${cookie(660, 282)}${eating(360, cookie(0, -8))}
      ${germ(150, 300, '#7BC043', 'ct-fleeL', 0)}${germ(560, 110, '#9B7FE0', 'ct-fleeR', .8)}${germ(210, 210, '#F2994A', 'ct-fleeL', 1.600)}
      ${sparkle(250, 140, 0)}${sparkle(480, 200, .5, '#5AB0F0')}${sparkle(500, 110, .9)}${heart(700, 190)}`),
      'Tay sạch, bụng khỏe! Bạn Gấu ăn ngon lành. Lũ vi khuẩn sợ quá, chạy mất rồi.']
  ] };
  /* ================= BỘ NHÂN VẬT CHUNG — dùng cho bài 3 trở đi =================
     pal(loài, {…}) vẽ mọi nhân vật trên cùng một khung như bear/rabbit: gốc toạ độ ở ngực, cùng tay, cùng mặt.
     loài: bear | rabbit | cat | dog | panda | pig | monkey | tiger | wolf
     role: bỏ trống = bạn nhỏ; mom | dad | granny | teacher | guard | stranger = người lớn (nên vẽ s: 1.15, y: 212)
     mouth: smile | grin | o | sad | flat | chew      eyes: open | closed | happy      brow: sad | angry | up
     shirt: [màu, màu đậm] để đổi áo (đồ ngủ…); noFeet: bỏ bàn chân (ngồi, nằm); under: hình vẽ sau lưng; headCls: lớp chuyển động của đầu */
  const SPEC = {
    bear: { fur: C.fur, furD: C.furD, muz: C.muz, shirt: C.shirt, shirtD: '#E9B81F', ear: 'round', earIn: C.muz },
    rabbit: { fur: R.fur, furD: R.furD, muz: '#fff', shirt: R.shirt, shirtD: R.shirtD, line: R.furD, ear: 'long' },
    cat: { fur: '#F6A94B', furD: '#D98324', muz: '#FFF6E8', shirt: '#2BB5A8', shirtD: '#1F9186', ear: 'point', earIn: '#FFB3CF', tail: 15 },
    dog: { fur: '#EBC389', furD: '#A66B36', muz: '#FFF6E8', shirt: '#E8453C', shirtD: '#C2332B', ear: 'flop' },
    panda: { fur: '#FFFFFF', furD: '#3B2F4A', muz: '#fff', shirt: '#5FC46E', shirtD: '#3FA552', line: '#CFC8BA', limb: '#3B2F4A', ear: 'round' },
    pig: { fur: '#FFB9CB', furD: '#EE8FAA', muz: '#FF9DB6', shirt: '#9B7FE0', shirtD: '#7C61C4', ear: 'fold', mouthDy: 10 },
    monkey: { fur: '#A46B3C', furD: '#7C4E29', muz: '#F6D9B0', shirt: '#FF9F43', shirtD: '#E07F22', ear: 'side', tail: 10 },
    tiger: { fur: '#F79A3A', furD: '#D9761C', muz: '#FFF6E8', shirt: '#7B8FD0', shirtD: '#5C70B5', ear: 'round', earIn: '#FFF6E8', tail: 15 },
    wolf: { fur: '#9AA3B2', furD: '#6E7788', muz: '#E9EDF2', shirt: '#8A6FB0', shirtD: '#6C5391', ear: 'point', earIn: '#E9EDF2', tail: 22 }
  };
  const ROLE = {
    mom: { shirt: '#F26D9A', shirtD: '#D04F7E', dress: 1, bow: 1, lash: 1 },
    dad: { shirt: '#4A7FC1', shirtD: '#35639E', collar: 1, tie: 1 },
    granny: { shirt: '#9B7FE0', shirtD: '#7C61C4', dress: 1, bun: 1, glasses: 1 },
    teacher: { shirt: '#2BB5A8', shirtD: '#1F9186', dress: 1, collar: 1, flower: 1, lash: 1 },
    guard: { shirt: '#3E5C9A', shirtD: '#2C4577', cap: 1, badge: 1, collar: 1 },
    stranger: { shirt: '#5A5F73', shirtD: '#43475A', hat: 1 }
  };
  const PMOUTH = Object.assign({}, MOUTH, {
    grin: `<path d="M-16 -35q16 24 32 0Z" fill="${C.ink}" stroke="${C.ink}" stroke-width="3" stroke-linejoin="round"/><ellipse cx="0" cy="-25" rx="7" ry="3.500" fill="#F26D6D"/>`,
    flat: `<path d="M-11 -27h22" stroke="${C.ink}" stroke-width="3.500" fill="none" stroke-linecap="round"/>`
  });
  const mir = d => d + `<g transform="scale(-1,1)">${d}</g>`; // vẽ nửa trái, tự lật sang nửa phải
  function pal(kind, o = {}) {
    const { x = 0, y = 0, s = 1, role, mouth = 'smile', eyes = 'open', brow, aL = 8, aR = -8, animL, animR, dirty, holdL = '', holdR = '',
      cls = 'ct-bob', headCls = 'ct-nod', extra = '', under = '', front = false, droop = false, noFeet = false, shirt } = o;
    const sp = SPEC[kind], ro = ROLE[role] || {}, ink = C.ink;
    const sh = shirt ? shirt[0] : ro.shirt || sp.shirt, shD = shirt ? shirt[1] : ro.shirtD || sp.shirtD;
    const limb = sp.limb || sp.fur, foot = sp.limb || sp.furD, ol = sp.line ? ` stroke="${sp.line}" stroke-width="2"` : '', olA = sp.limb ? '' : ol;
    const parm = (sx, ang, anim, hold) => `<g transform="translate(${sx},8) rotate(${ang})"><g class="${anim || ''}">
      <rect x="-13" y="-8" width="26" height="44" rx="13" fill="${sh}"/><rect x="-12" y="24" width="24" height="40" rx="12" fill="${limb}"${olA}/>
      <circle cx="0" cy="62" r="15" fill="${limb}"${olA}/>${dirty ? mud(0, 62) : ''}${hold}</g></g>`;
    const arms = parm(-46, aL, animL, holdL) + parm(46, aR, animR, holdR);
    const earBack = {
      round: mir(`<circle cx="-48" cy="-108" r="22" fill="${sp.limb || sp.fur}"/>${sp.earIn ? `<circle cx="-48" cy="-108" r="11" fill="${sp.earIn}"/>` : ''}`),
      long: rear(-30, droop ? -62 : -9) + rear(30, droop ? 62 : 9),
      point: mir(`<path d="M-66 -88L-61 -148L-18 -117Z" fill="${sp.fur}" stroke="${sp.fur}" stroke-width="7" stroke-linejoin="round"/><path d="M-57 -101L-55 -133L-33 -116Z" fill="${sp.earIn}"/>`),
      fold: mir(`<path d="M-62 -98L-68 -140L-24 -120Z" fill="${sp.furD}" stroke="${sp.furD}" stroke-width="8" stroke-linejoin="round"/>`),
      side: mir(`<circle cx="-74" cy="-64" r="23" fill="${sp.fur}"/><circle cx="-74" cy="-64" r="12" fill="${sp.muz}"/>`),
      flop: ''
    }[sp.ear];
    const earFront = sp.ear === 'flop' ? mir(`<ellipse cx="-70" cy="-58" rx="21" ry="46" transform="rotate(10 -70 -100)" fill="${sp.furD}"/>`) : '';
    const face = {
      bear: `<ellipse cx="0" cy="-40" rx="34" ry="26" fill="${sp.muz}"/>`,
      rabbit: '',
      cat: mir(`<circle cx="-13" cy="-37" r="18" fill="${sp.muz}"/>`) + mir(`<path d="M-40 -43l-40-7M-40 -35l-40 5" stroke="${ink}" stroke-width="2" stroke-linecap="round" opacity=".6"/>`),
      dog: `<ellipse cx="25" cy="-72" rx="21" ry="23" fill="${sp.furD}"/><ellipse cx="0" cy="-38" rx="33" ry="26" fill="${sp.muz}"/>`,
      wolf: `<path d="M-62 -92Q0 -60 62 -92Q72 -30 0 0Q-72 -30 -62 -92Z" fill="${sp.muz}"/>`,
      panda: mir(`<ellipse cx="-27" cy="-70" rx="18" ry="23" transform="rotate(18 -27 -70)" fill="${ink}"/>`),
      pig: '',
      monkey: `<circle cx="-22" cy="-70" r="27" fill="${sp.muz}"/><circle cx="22" cy="-70" r="27" fill="${sp.muz}"/><ellipse cx="0" cy="-38" rx="42" ry="31" fill="${sp.muz}"/>`,
      tiger: mir(`<circle cx="-13" cy="-37" r="18" fill="${sp.muz}"/>`) + `<path d="M0 -125v20M-17 -122l5 17M17 -122l-5 17" stroke="${ink}" stroke-width="6" stroke-linecap="round"/>` + mir(`<path d="M-70 -64h17M-67 -46h15" stroke="${ink}" stroke-width="6" stroke-linecap="round"/>`)
    }[kind];
    const nose = {
      bear: `<ellipse cx="0" cy="-50" rx="11" ry="8" fill="${ink}"/>`,
      rabbit: `<ellipse cx="0" cy="-49" rx="8" ry="5.500" fill="#F26D9A"/>`,
      cat: `<path d="M-8 -55h16l-8 9Z" fill="#F26D9A" stroke="#F26D9A" stroke-width="3" stroke-linejoin="round"/>`,
      tiger: `<path d="M-9 -55h18l-9 10Z" fill="${ink}" stroke="${ink}" stroke-width="3" stroke-linejoin="round"/>`,
      dog: `<ellipse cx="0" cy="-52" rx="12" ry="8.500" fill="${ink}"/>`,
      wolf: `<ellipse cx="0" cy="-52" rx="12" ry="8.500" fill="${ink}"/>`,
      panda: `<ellipse cx="0" cy="-47" rx="9" ry="6" fill="${ink}"/>`,
      pig: `<ellipse cx="0" cy="-42" rx="25" ry="18" fill="${sp.muz}" stroke="${sp.furD}" stroke-width="2.500"/>` + mir(`<ellipse cx="-8" cy="-42" rx="3.500" ry="5.500" fill="${sp.furD}"/>`),
      monkey: mir(`<ellipse cx="-5" cy="-49" rx="2.500" ry="4" fill="${ink}"/>`)
    }[kind];
    const es = sp.limb ? '#fff' : ink; // gấu trúc: mắt nằm trên mảng đen nên nét vẽ màu trắng
    const eyeG = ex => `<g transform="translate(${ex},-72)">${eyes === 'closed' ? `<path d="M-9 0q9 8 18 0" stroke="${es}" stroke-width="3.500" fill="none" stroke-linecap="round"/>`
      : eyes === 'happy' ? `<path d="M-9 3q9-11 18 0" stroke="${es}" stroke-width="3.500" fill="none" stroke-linecap="round"/>`
      : `<g class="ct-blink">${sp.limb ? `<circle r="9.500" fill="#fff"/><circle r="6" fill="${ink}"/><circle cx="2" cy="-2" r="2" fill="#fff"/>` : `<circle r="7.500" fill="${ink}"/><circle cx="2.500" cy="-2.500" r="2.500" fill="#fff"/>`}</g>`}</g>`;
    const BROW = { sad: 'M-38 -87l18-7', angry: 'M-40 -95l20 8', up: 'M-36 -93q9-7 18 0' };
    const brows = brow ? `<g transform="translate(0,${sp.limb ? -13 : 0})">${mir(`<path d="${BROW[brow]}" stroke="${ink}" stroke-width="3.500" fill="none" stroke-linecap="round"/>`)}</g>` : '';
    const mset = kind === 'rabbit' ? Object.assign({}, PMOUTH, RMOUTH) : PMOUTH;
    const mth = `<g transform="translate(0,${sp.mouthDy || 0})">${mset[mouth] || mset.smile}</g>`;
    const tail = !sp.tail ? '' : kind === 'monkey' ? `<path d="M44 106q72 8 60-46q-7-26-27-9" stroke="${sp.furD}" stroke-width="${sp.tail}" fill="none" stroke-linecap="round"/>`
      : `<path d="M44 104q62 4 52-58" stroke="${sp.fur}" stroke-width="${sp.tail}" fill="none" stroke-linecap="round"/>`;
    const bowAt = kind === 'rabbit' ? '-34,-122' : '0,-126';
    const hairBack = ro.bun ? `<circle cx="0" cy="-132" r="21" fill="#DADAE6"/>` : '';
    const acc = (ro.bun ? `<path d="M-56 -102Q0 -150 56 -102Q0 -126 -56 -102Z" fill="#DADAE6"/>` : '')
      + (ro.bow ? `<g transform="translate(${bowAt})"><ellipse cx="-15" rx="16" ry="11" fill="${sh}"/><ellipse cx="15" rx="16" ry="11" fill="${sh}"/><circle r="8" fill="${shD}"/></g>` : '')
      + (ro.lash ? mir(`<path d="M-33 -78l-9-6M-34 -72l-10-1" stroke="${es}" stroke-width="2.500" stroke-linecap="round"/>`) : '')
      + (ro.glasses ? mir(`<circle cx="-25" cy="-72" r="16" fill="#fff" fill-opacity=".3" stroke="${ink}" stroke-width="3"/><path d="M-41 -72l-24-6" stroke="${ink}" stroke-width="3" stroke-linecap="round"/>`) + `<path d="M-9 -72h18" stroke="${ink}" stroke-width="3"/>` : '')
      + (ro.flower ? `<g transform="translate(50,-104)">${[0, 72, 144, 216, 288].map(a => `<circle cx="${(9 * Math.cos(a * Math.PI / 180)).toFixed(1)}" cy="${(9 * Math.sin(a * Math.PI / 180)).toFixed(1)}" r="7" fill="#FF9FD0"/>`).join('')}<circle r="6" fill="#FFD23F"/></g>` : '')
      + (ro.cap ? `<path d="M-58 -106Q-58 -152 0 -152Q58 -152 58 -106Z" fill="${sh}"/><path d="M-66 -108h132q-8 18-66 18q-58 0-66-18Z" fill="${shD}"/><circle cx="0" cy="-128" r="9" fill="#FFD23F"/>` : '')
      + (ro.hat ? `<path d="M-50 -110q0-56 50-56q50 0 50 56Z" fill="#3B2F4A"/><ellipse cx="0" cy="-110" rx="88" ry="13" fill="#3B2F4A"/><path d="M-50 -122h100" stroke="#E8453C" stroke-width="7"/>` : '');
    const bodyAcc = (ro.collar ? mir(`<path d="M-27 21L-3 31L-16 45Z" fill="#fff"/>`) : '')
      + (ro.tie ? `<path d="M-7 30h14l-4 9l6 32l-9 10l-9-10l6-32Z" fill="#E8453C"/>` : '')
      + (ro.badge ? `<path d="M-34 50l10-5l10 5v10q0 9-10 13q-10-4-10-13Z" fill="#FFD23F"/>` : '');
    return `<g transform="translate(${x},${y}) scale(${s})"><g class="${cls}">${under}${tail}
      ${noFeet ? '' : mir(`<ellipse cx="-26" cy="122" rx="24" ry="14" fill="${foot}"/>`)}
      ${ro.dress ? `<path d="M-52 60L-72 118q72 14 144 0L52 60Z" fill="${sh}"/>` : ''}
      <ellipse cx="0" cy="64" rx="56" ry="${ro.dress ? 54 : 60}" fill="${sh}"/><path d="M-30 26q30 16 60 0" stroke="${shD}" stroke-width="4" fill="none"/>${bodyAcc}
      ${front ? '' : arms}
      <g class="${headCls}">${earBack}${hairBack}<ellipse cx="0" cy="-62" rx="72" ry="64" fill="${sp.fur}"${ol}/>${face}
        <circle cx="-44" cy="-46" r="10" fill="#F4A0A0" opacity=".7"/><circle cx="44" cy="-46" r="10" fill="#F4A0A0" opacity=".7"/>
        ${brows}${eyeG(-25)}${eyeG(25)}${nose}${mth}${earFront}${acc}</g>
      ${front ? arms : ''}${extra}</g></g>`;
  }
  // bộ đồ nghề cho các bài viết bằng CT_PART / CT_ALT ở cuối file
  const kit = { C, R, SPEC, svg, mir, mud, germ, sparkle, heart, bang, tear, foam, pal, bear, rabbit, room, outdoor, kitchen, bath, table, plate, win, sofa,
    apple, candy, cookie, ball, brush, lolli, toothPath };
  if (typeof document !== 'undefined') { const st = document.createElement('style'); st.textContent = CSS.join(''); document.head.appendChild(st); }
  // alt: các phim thêm của một bài, mỗi phim { t: tên, s: [[svg, lời kể], ...] } — web hiện nút "Phim khác"
  return { 0: b1, 1: b2, alt: { 0: [b1b, b1c] }, kit };
})();
const CARTOON_ALT = CARTOON.alt || {};
const CT_KIT = CARTOON.kit;
/* Mỗi bài từ bài 3 trở đi là một khối riêng:  CT_PART(số bài, K => [4 cảnh]).  n là số bài tính từ 1.
   Phim thêm của một bài:  CT_ALT(số bài, K => ({ t: 'Tên phim', s: [[cảnh, 'lời kể'], …] })). */
function CT_PART(n, f) { CARTOON[n - 1] = f(CT_KIT); }
function CT_ALT(n, f) { (CARTOON_ALT[n - 1] = CARTOON_ALT[n - 1] || []).push(f(CT_KIT)); }

/* ===================== Phim ghép từ _parts/ ===================== */
/* ---------- Bài 2: Đánh răng mỗi ngày — phim thêm "Mẹ nhắc Thỏ" ---------- */
CT_ALT(2, K => {
  const { C, svg, room, pal, germ, sparkle, heart, bang, foam, table, candy, brush, lolli, toothPath } = K;
  const at = (x, y, inner) => `<g transform="translate(${x},${y})">${inner}</g>`;
  // bạn Thỏ (áo xanh) và mẹ Thỏ (váy hồng). Mẹ vẽ s 1.05 để hai tai dài không bị cắt ở mép trên.
  const tho = o => pal('rabbit', Object.assign({ x: 0, y: 232 }, o));
  const thoS = o => tho(Object.assign({ s: 0.9, y: 246 }, o));
  const me = o => pal('rabbit', Object.assign({ role: 'mom', s: 1.05, y: 225 }, o));
  // cửa sổ ban đêm: trăng lưỡi liềm và sao
  const nightWin = (x, y) => `<rect x="${x}" y="${y}" width="150" height="120" rx="10" fill="#27306B" stroke="#fff" stroke-width="10"/>
    <path d="M${x + 92} ${y + 26}a34 34 0 1 0 22 58a28 28 0 1 1 -22 -58Z" fill="#FFE9A0"/>
    ${sparkle(x + 30, y + 34, 0, '#fff')}${sparkle(x + 44, y + 90, 0.7, '#fff')}${sparkle(x + 128, y + 100, 1.2, '#fff')}`;
  // giường nhìn ngang (đầu giường bên phải), dx để dịch sang phải
  const bedSide = dx => `<g transform="translate(${dx},0)">
    <rect x="530" y="346" width="16" height="36" rx="5" fill="#6B4426"/><rect x="752" y="346" width="16" height="36" rx="5" fill="#6B4426"/>
    <rect x="756" y="206" width="30" height="160" rx="12" fill="#8E5A34"/>
    <rect x="520" y="300" width="256" height="58" rx="14" fill="#B07A4A"/>
    <ellipse cx="716" cy="284" rx="42" ry="20" fill="#FFE08A"/>
    <rect x="520" y="282" width="176" height="64" rx="20" fill="#F2994A"/><rect x="668" y="282" width="28" height="64" rx="12" fill="#FFC98A"/>
    ${[[556, 304], [604, 324], [640, 300], [574, 334]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" fill="#FFD23F"/>`).join('')}
    <rect x="506" y="258" width="24" height="112" rx="11" fill="#8E5A34"/></g>`;
  // lọ kẹo trên bàn
  const jar = (x, y) => at(x, y, `<rect x="-42" y="-92" width="84" height="92" rx="16" fill="#EAF9FF" stroke="#fff" stroke-width="5"/>
    ${[[-20, -16, '#E8453C'], [4, -14, '#5FC46E'], [24, -18, '#FFD23F'], [-10, -36, '#5AB0F0'], [14, -38, '#FF9FD0'], [-24, -52, '#FFD23F'], [2, -58, '#E8453C']].map(([cx, cy, c]) => `<circle cx="${cx}" cy="${cy}" r="11" fill="${c}"/>`).join('')}
    <rect x="-36" y="-108" width="72" height="20" rx="7" fill="#E8453C"/>`);
  // bát cơm đã ăn hết, có cái thìa
  const bowl = (x, y) => at(x, y, `<path d="M26 -30L52 -62" stroke="#9AA5B1" stroke-width="7" stroke-linecap="round"/>
    <path d="M-44 -30h88q0 34-44 34q-44 0-44-34Z" fill="#fff" stroke="#D9D2C4" stroke-width="3"/><ellipse cx="0" cy="-30" rx="44" ry="9" fill="#F3EEE4" stroke="#D9D2C4" stroke-width="3"/>
    <path d="M-30 -14q30 14 60 0" stroke="#5AB0F0" stroke-width="4" fill="none" stroke-linecap="round"/>`);
  // cốc có bàn chải (vẽ quanh đáy cốc)
  const cup = `<rect x="-5" y="-92" width="10" height="64" rx="5" fill="#5FC46E"/><rect x="-10" y="-112" width="16" height="28" rx="4" fill="#fff" stroke="#9AA5B1" stroke-width="2"/>
    <path d="M-10 -104h-7M-10 -97h-7M-10 -90h-7" stroke="#9AA5B1" stroke-width="2" stroke-linecap="round"/>
    <rect x="-20" y="-42" width="40" height="42" rx="7" fill="#FFD23F"/><rect x="-20" y="-30" width="40" height="8" fill="#F2994A"/>`;
  const zed = (x, y, s, d) => at(x, y, `<path class="ct-zzz" style="animation-delay:${d}s" d="M-9 -9H9L-9 9H9" stroke="#fff" stroke-width="${5 / s}" fill="none" stroke-linecap="round" stroke-linejoin="round" transform="scale(${s})"/>`);
  const tiles = (wall, floor) => `<rect width="800" height="450" fill="${wall}"/><path d="M0 90H800M0 180H800M0 270H800M100 0V360M250 0V360M400 0V360M550 0V360M700 0V360" stroke="#fff" stroke-width="5" opacity="0.65"/>
    <rect y="360" width="800" height="90" fill="${floor}"/>`;
  const sink = `<circle cx="668" cy="150" r="58" fill="#EAF9FF" stroke="#fff" stroke-width="10"/><path d="M636 130q20-24 48-20" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/>
    <path d="M700 302V262q0-22-24-22h-10" stroke="#9AA5B1" stroke-width="12" fill="none" stroke-linecap="round"/>
    <rect x="590" y="298" width="190" height="50" rx="22" fill="#fff" stroke="#C9D6DF" stroke-width="5"/><rect x="654" y="348" width="62" height="102" fill="#fff" stroke="#C9D6DF" stroke-width="5"/>
    <rect x="606" y="262" width="34" height="38" rx="6" fill="#FFD23F"/><rect x="617" y="232" width="8" height="34" rx="4" fill="#E8453C"/>`;
  const marks = (x, y, c, flip) => at(x, y, `<g class="ct-pop"><path d="${flip ? 'M0 0l22-12M-2 14l26 2M-4 -14l16-22' : 'M0 0l-22-12M2 14l-26 2M4 -14l-16-22'}" stroke="${c}" stroke-width="6" stroke-linecap="round"/></g>`);

  return { t: 'Mẹ nhắc Thỏ', s: [
    // 1. Buổi tối trong bếp: bát cơm đã hết, Thỏ mút kẹo, tay kia cầm thêm viên kẹo
    [svg(`${room('#F0A860', '#B0744A')}${nightWin(70, 64)}
      <path d="M440 0V40" stroke="${C.ink}" stroke-width="4"/><circle cx="440" cy="92" r="52" fill="#FFE9A0" opacity="0.35"/><path d="M398 84l18-44h48l18 44Z" fill="#E8453C"/><circle cx="440" cy="88" r="13" fill="#FFE9A0"/>
      ${table}${bowl(540, 300)}${jar(680, 298)}
      ${candy(606, 288, '#FF9FD0', -15)}${candy(748, 288, '#5FC46E', 20)}${candy(140, 384, '#5AB0F0', 25)}${candy(440, 388, '#E8453C', -20)}
      ${tho({ x: 290, mouth: 'yum', front: true, aL: 52, animL: 'ct-wave', holdL: `<g transform="translate(0,62) rotate(-52)">${candy(0, -6, '#FFD23F', -20)}</g>`,
        aR: -150, animR: 'ct-bite', holdR: lolli(55) })}
      ${heart(446, 190)}`),
      'Buổi tối, ăn cơm xong, bạn Thỏ ăn thêm kẹo ngọt. Ngon quá!'],
    // 2. Phòng ngủ: Thỏ ngáp dài, vươn vai, đi về phía giường; cốc bàn chải bị bỏ quên trên kệ
    [svg(`${room('#9A86D6', '#6A5AAE')}${nightWin(540, 64)}
      <rect x="44" y="238" width="170" height="14" rx="6" fill="#B07A4A"/><path d="M70 252v26M188 252v26" stroke="#8E5A34" stroke-width="8" stroke-linecap="round"/>
      ${at(128, 238, `<g class="ct-sway">${cup}</g>`)}${marks(84, 176, '#FFD23F', false)}${marks(172, 176, '#FFD23F', true)}
      ${bedSide(0)}${candy(96, 392, '#FF9FD0', 20)}${candy(214, 384, '#FFD23F', -25)}
      <g class="ct-walkin">${tho({ x: 350, mouth: 'o', eyes: 'closed', droop: true, headCls: '', front: true, aL: 22, aR: -124, animR: 'ct-b2b-stretch',
        extra: `<g transform="translate(0,-25)"><g class="ct-b2b-yawn"><ellipse rx="13" ry="16" fill="${C.ink}"/><ellipse cy="8" rx="8" ry="5" fill="#F26D6D"/></g></g>` })}
        ${zed(452, 118, 1.1, 0)}${zed(470, 96, 1.5, 0.9)}${zed(446, 104, 0.9, 1.8)}</g>`),
      'Ăn kẹo xong, bạn Thỏ ngáp dài, buồn ngủ quá. Bạn đi ngủ luôn, quên cả đánh răng.'],
    // 3. Mẹ bước vào từ cửa, giơ tay ngăn, tay kia cầm bàn chải; Thỏ giật mình
    [svg(`${room('#5F86D6', '#4162AE')}${nightWin(596, 70)}
      <rect x="40" y="60" width="250" height="296" fill="#FFC24D"/><path d="M40 356L20 400H310L290 356Z" fill="#FFC24D" opacity="0.45"/>
      <rect x="34" y="54" width="262" height="302" rx="8" fill="none" stroke="#8E5A34" stroke-width="14"/>
      ${bedSide(150)}
      <g class="ct-walkin">${me({ x: 170, mouth: 'o', brow: 'up', front: true, aR: -95, animR: 'ct-wave', aL: 115, holdL: brush(-25) })}</g>
      ${thoS({ x: 540, mouth: 'o', brow: 'up', aL: 66, aR: -66, cls: 'ct-b2b-startle' })}
      ${marks(452, 150, '#FFD23F', false)}${bang(362, 104)}`),
      'Mẹ Thỏ gọi: “Khoan đã con! Con chưa đánh răng mà.”'],
    // 4. Mẹ soi kính lúp: hình phóng to cái răng ố vàng, vi khuẩn bám đầy; Thỏ ôm má sợ
    [svg(`${room('#6CC08B', '#4A9C6A')}
      ${me({ x: 130, front: true, aR: -42, animR: 'ct-sway',
        holdR: `<g transform="translate(0,62) rotate(62)"><path d="M0 0V-24" stroke="#8E5A34" stroke-width="8" stroke-linecap="round"/><circle cy="-44" r="22" fill="#EAF9FF" stroke="#8E5A34" stroke-width="7"/></g>` })}
      ${thoS({ x: 372, mouth: 'o', brow: 'up', front: true, aL: 150, aR: -150, cls: 'ct-b2b-shiver' })}
      <path d="M400 214L544 150M400 230L548 262" stroke="#8E5A34" stroke-width="4" stroke-dasharray="8 8" stroke-linecap="round"/>
      ${at(634, 200, `<g class="ct-b2b-popin"><path d="M64 64l62 62" stroke="#8E5A34" stroke-width="22" stroke-linecap="round"/><circle r="96" fill="#F78FA7" stroke="#8E5A34" stroke-width="14"/>
        <g transform="translate(0,24) scale(1.9)"><path d="${toothPath}" fill="#FFF1B8" stroke="#D9C56A" stroke-width="2"/>
          <ellipse cx="-19" cy="-2" rx="6" ry="7" fill="#5A3A1E"/><circle cx="20" cy="4" r="4" fill="#5A3A1E"/><circle cx="14" cy="-6" r="2.500" fill="#5A3A1E"/>
          <circle cx="-9" cy="-18" r="3.500" fill="${C.ink}"/><circle cx="7" cy="-18" r="3.500" fill="${C.ink}"/><path d="M-8 -3q7-7 14 0" stroke="${C.ink}" stroke-width="2.500" fill="none" stroke-linecap="round"/></g>
        <g class="ct-b2b-jig">${germ(-42, -42, '#7BC043', 'ct-wob', 0)}</g><g class="ct-b2b-jig" style="animation-delay:0.15s">${germ(44, -40, '#9B7FE0', 'ct-wob', 0.4)}</g>
        <g class="ct-b2b-jig" style="animation-delay:0.3s">${germ(0, -58, '#F2994A', 'ct-wob', 0.8)}</g></g>`)}`),
      'Mẹ lấy kính lúp soi cho Thỏ xem. Ôi! Vi khuẩn bám đầy trên răng. Không đánh răng là bị sâu răng đấy.'],
    // 5. Phòng tắm: Thỏ cầm bàn chải chải răng, bọt trắng, vi khuẩn chạy; mẹ vỗ tay
    [svg(`${tiles('#7FCBE8', '#4F9FC2')}${sink}
      ${me({ x: 130, eyes: 'happy', front: true, aL: -40, aR: 40, animL: 'ct-rubA', animR: 'ct-rubB' })}
      ${thoS({ x: 420, mouth: 'grin', front: true, aL: 14, aR: -150, animR: 'ct-rubA', holdR: brush(150 - 12),
        extra: foam([[-86, -24, 0, 8], [92, -8, 0.7, 10], [-94, -40, 1.4, 7], [100, -30, 2, 6], [-70, 0, 1, 9]]) })}
      ${germ(322, 120, '#7BC043', 'ct-fleeL', 0)}${germ(520, 110, '#9B7FE0', 'ct-fleeR', 0.9)}${germ(318, 214, '#F2994A', 'ct-fleeL', 1.7)}
      ${sparkle(540, 216, 0, '#fff')}${sparkle(300, 60, 0.6, '#FFD23F')}${sparkle(556, 60, 1.1, '#fff')}`),
      'Thỏ lấy bàn chải, chải răng thật kỹ. Bọt trắng xóa, lũ vi khuẩn sợ quá chạy mất.'],
    // 6. Đêm: Thỏ nằm trong chăn, cười khoe răng trắng lấp lánh; mẹ gửi nụ hôn chúc ngủ ngon
    [svg(`${room('#3E4A8A', '#2C3566')}${nightWin(296, 64)}
      <rect x="436" y="150" width="308" height="230" rx="40" fill="#8E5A34"/><rect x="452" y="166" width="276" height="200" rx="30" fill="#B07A4A"/>
      <ellipse cx="590" cy="268" rx="118" ry="44" fill="#FFE08A"/>
      ${me({ x: 165, eyes: 'happy', aR: -104, animR: 'ct-wave' })}
      ${thoS({ x: 590, y: 244, mouth: 'grin', eyes: 'happy', noFeet: true, front: true, aL: 122, animL: 'ct-wave', aR: -8 })}
      <rect x="444" y="402" width="20" height="24" rx="6" fill="#6B4426"/><rect x="716" y="402" width="20" height="24" rx="6" fill="#6B4426"/>
      <rect x="424" y="300" width="332" height="110" rx="28" fill="#9B7FE0"/><rect x="424" y="300" width="332" height="26" rx="13" fill="#D3C5F7"/>
      ${[[470, 352], [530, 380], [600, 350], [664, 382], [716, 350]].map(([x, y], i) => sparkle(x, y, i * 0.3, '#FFD23F')).join('')}
      ${at(262, 196, `<g class="ct-b2b-kiss"><path d="M0 22C-34-2-22-32 0-14C22-32 34-2 0 22Z" fill="#F26D6D"/></g>`)}
      ${at(262, 196, `<g class="ct-b2b-kiss" style="animation-delay:1.3s"><path d="M0 22C-34-2-22-32 0-14C22-32 34-2 0 22Z" fill="#FF9FD0"/></g>`)}
      ${sparkle(628, 196, 0, '#fff')}${sparkle(552, 226, 0.5, '#fff')}${sparkle(650, 240, 0.9, '#FFD23F')}${heart(668, 110)}`),
      'Răng sạch bong, trắng sáng rồi! Mẹ hôn Thỏ, chúc con ngủ ngon. Tối nào trước khi ngủ, Thỏ cũng đánh răng.']
  ] };
});

/* ---------- Bài 2 (phim thêm): Thỏ bị đau răng ---------- */
CT_ALT(2, K => {
  const { C, svg, room, pal, germ, sparkle, heart, bang, tear, foam, candy, brush, lolli, toothPath, sofa } = K;
  const at = (x, y, inner, s = 1) => `<g transform="translate(${x},${y}) scale(${s})">${inner}</g>`;

  // cửa sổ ban đêm (trăng, sao) và cửa sổ buổi sáng (mặt trời)
  const nightWin = (x, y) => `<rect x="${x}" y="${y}" width="140" height="120" rx="10" fill="#1E2550" stroke="#fff" stroke-width="10"/>
    <path d="M${x + 86} ${y + 30}a34 34 0 1 0 22 58a28 28 0 1 1 -22 -58Z" fill="#FFE9A0"/>${sparkle(x + 28, y + 34, 0, '#fff')}${sparkle(x + 40, y + 92, 0.7, '#fff')}`;
  const sunWin = (x, y) => `<rect x="${x}" y="${y}" width="140" height="120" rx="10" fill="#BFE9FF" stroke="#fff" stroke-width="10"/>
    ${at(x + 70, y + 60, `<g class="ct-pop"><path d="M0 -46V46M-46 0H46M-32 -32L32 32M-32 32L32 -32" stroke="#FFB800" stroke-width="7" stroke-linecap="round"/><circle r="27" fill="#FFD23F"/></g>`)}`;

  // cái giường nhìn từ phía chân giường: bedBack vẽ trước nhân vật, bedFront (chăn) vẽ sau
  const bedBack = x => `<rect x="${x + 10}" y="112" width="360" height="230" rx="34" fill="#8E5A34"/><rect x="${x + 30}" y="132" width="320" height="190" rx="24" fill="#B07A4A"/>
    <ellipse cx="${x + 190}" cy="198" rx="150" ry="76" fill="#FFD98A" stroke="#E9B81F" stroke-width="4"/>`;
  const bedFront = x => `<rect x="${x + 4}" y="404" width="26" height="30" rx="6" fill="#6B4426"/><rect x="${x + 350}" y="404" width="26" height="30" rx="6" fill="#6B4426"/>
    <path d="M${x - 10} 302q0-34 34-34h332q34 0 34 34v112h-400Z" fill="#5FC46E"/>
    <path d="M${x - 10} 302q0-34 34-34h332q34 0 34 34v12h-400Z" fill="#BDEBC0"/>
    ${[[40, 346], [120, 380], [200, 344], [280, 384], [350, 348]].map(([dx, dy]) => `<circle cx="${x + dx}" cy="${dy}" r="11" fill="#3FA552"/>`).join('')}`;

  // bạn Thỏ áo xanh, mẹ Thỏ, bác sĩ Gấu (áo trắng, gương tròn đeo trán)
  const tho = o => pal('rabbit', Object.assign({ x: 300, y: 232 }, o));
  const soreCheek = `<circle cx="43" cy="-44" r="16" fill="#F0453C" opacity="0.8"/>`;
  const headMirror = `<path d="M-67 -90Q0 -124 67 -90" stroke="#5C70B5" stroke-width="8" fill="none" stroke-linecap="round"/>
    <circle cx="0" cy="-116" r="21" fill="#EAF9FF" stroke="#9AA5B1" stroke-width="6"/><circle cx="0" cy="-116" r="6" fill="#9AA5B1"/>
    <path d="M-12 -124q6-8 16-7" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  const handMirror = ang => `<g transform="translate(0,62) rotate(${-ang})"><path d="M0 0L-46 -40" stroke="#9AA5B1" stroke-width="7" stroke-linecap="round"/>
    <circle cx="-55" cy="-48" r="15" fill="#EAF9FF" stroke="#9AA5B1" stroke-width="5"/><path d="M-62 -52q4-6 10-5" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/></g>`;
  const brushing = (x, y, s) => tho({ x, y, s, mouth: 'grin', eyes: 'happy', front: true, aL: 14, aR: -150, animR: 'ct-rubA', holdR: brush(150 - 12),
    extra: foam([[-86, -24, 0, 8], [92, -8, 0.7, 10], [-94, -40, 1.4, 7], [100, -30, 2, 6]]) });

  // cái răng: bad = răng sâu (vàng, có lỗ, mặt buồn), không thì răng trắng bóng, cười
  const tooth = bad => `<path d="${toothPath}" fill="${bad ? '#F6E9A8' : '#FFFFFF'}" stroke="${bad ? '#D9C56A' : '#B9D8EC'}" stroke-width="2"/>
    ${bad ? `<ellipse cx="16" cy="-29" rx="8" ry="6.500" fill="#5A3A1E"/><ellipse cx="-20" cy="0" rx="5.500" ry="6.500" fill="#5A3A1E"/><circle cx="20" cy="4" r="3.500" fill="#5A3A1E"/>
      <path d="M-16 -29l8-3M16 -22l-8-3" stroke="${C.ink}" stroke-width="2" stroke-linecap="round"/>
      <circle cx="-9" cy="-19" r="3.500" fill="${C.ink}"/><circle cx="7" cy="-17" r="3.500" fill="${C.ink}"/><path d="M-8 -4q7-7 14 0" stroke="${C.ink}" stroke-width="2.500" fill="none" stroke-linecap="round"/>`
    : `<path d="M-20 -30q4-8 12-8" stroke="#DCEFFA" stroke-width="4" fill="none" stroke-linecap="round"/>
      <circle cx="-9" cy="-19" r="3.500" fill="${C.ink}"/><circle cx="9" cy="-19" r="3.500" fill="${C.ink}"/><path d="M-9 -8q9 10 18 0" stroke="${C.ink}" stroke-width="2.500" fill="none" stroke-linecap="round"/>
      <circle cx="-17" cy="-11" r="3.500" fill="#F4A0A0"/><circle cx="17" cy="-11" r="3.500" fill="#F4A0A0"/>`}`;
  // vi khuẩn to, nhảy nhót; hat = đội mũ sinh nhật
  const party = (x, y, c, d, hat, mv = 'ct-hop', s = 1.4) => at(x, y, `<g class="${mv}" style="animation-delay:${d}s">${germ(0, 0, c, 'ct-wob', d)}
    ${hat ? `<path d="M-10 -13L0 -38L10 -13Z" fill="#FFD23F"/><path d="M-6 -22h12" stroke="#E8453C" stroke-width="3"/><circle cy="-38" r="4.500" fill="#E8453C"/>` : ''}</g>`, s);
  const confetti = pts => pts.map(([x, y, c, d]) => at(x, y, `<rect class="ct-fall" style="animation-delay:${d}s" x="-6" y="-4" width="12" height="8" rx="2" fill="${c}"/>`)).join('');

  return { t: 'Thỏ bị đau răng', s: [
    // 1. Buổi tối, Thỏ ngồi sofa ăn thật nhiều kẹo: tay cầm kẹo mút, tay cầm kẹo, bát kẹo bên cạnh, kẹo rơi đầy
    [svg(`${room('#F4A261', '#A86B45')}${nightWin(48, 44)}
      <rect x="722" y="150" width="10" height="226" rx="5" fill="#6B4426"/><ellipse cx="727" cy="378" rx="40" ry="10" fill="#6B4426"/>
      <circle cx="727" cy="150" r="70" fill="#FFE9A0" opacity="0.35"/><path d="M700 104h54l22 62h-98Z" fill="#FFD23F"/>
      ${sofa}
      <g transform="translate(236,262)">${[[-24, -6, '#E8453C'], [0, -12, '#5FC46E'], [24, -6, '#5AB0F0'], [-12, -24, '#FFD23F'], [13, -26, '#FF9FD0']].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="13" fill="${c}"/>`).join('')}
        <path d="M-50 -2h100q0 44-50 44q-50 0-50-44Z" fill="#9B7FE0"/><rect x="-54" y="-8" width="108" height="12" rx="6" fill="#7C61C4"/></g>
      ${candy(560, 290, '#FF9FD0', -15)}${candy(606, 300, '#5FC46E', 20)}${candy(84, 374, '#5AB0F0', 25)}${candy(126, 384, '#FFD23F', -20)}${candy(690, 386, '#E8453C', 15)}
      ${tho({ x: 400, y: 222, mouth: 'yum', eyes: 'happy', front: true, aL: 68, animL: 'ct-wave', holdL: `<g transform="translate(0,62) rotate(-68)">${candy(0, -6, '#FFD23F', -20)}</g>`,
        aR: -150, animR: 'ct-bite', holdR: lolli(55) })}
      ${heart(560, 130)}${sparkle(250, 150, 0.3, '#fff')}${sparkle(620, 214, 0.9, '#fff')}`),
      'Buổi tối, bạn Thỏ ăn thật nhiều kẹo ngọt. Kẹo ngon quá!'],

    // 2. Thỏ ngủ luôn trên giường, bàn chải nằm im trong cốc (dấu chấm than), vi khuẩn rình bên miệng
    [svg(`${room('#3E4A8A', '#2C3566')}${nightWin(492, 44)}
      <rect x="572" y="298" width="176" height="16" rx="6" fill="#B07A4A"/><rect x="584" y="314" width="152" height="90" rx="6" fill="#8E5A34"/><rect x="600" y="330" width="120" height="30" rx="6" fill="#B07A4A"/><circle cx="660" cy="345" r="6" fill="#FFD23F"/>
      <g transform="translate(676,262) rotate(10)"><rect x="-5" y="-88" width="10" height="96" rx="5" fill="#5FC46E"/><rect x="-21" y="-90" width="18" height="32" rx="4" fill="#fff" stroke="#9AA5B1" stroke-width="2"/><path d="M-20 -82h14M-20 -74h14M-20 -66h14" stroke="#9AA5B1" stroke-width="1.500"/></g>
      <rect x="652" y="250" width="48" height="50" rx="9" fill="#FF9FD0"/><rect x="652" y="262" width="48" height="8" fill="#F26D9A"/>
      ${at(566, 226, bang(0, 0), 0.72)}
      ${bedBack(80)}
      ${tho({ x: 270, y: 254, s: 0.95, eyes: 'closed', mouth: 'smile', droop: true, noFeet: true, cls: 'ct-float', headCls: '' })}
      ${bedFront(80)}
      ${candy(150, 332, '#FF9FD0', 20)}${candy(396, 356, '#FFD23F', -25)}
      ${at(352, 226, germ(0, 0, '#7BC043', 'ct-wob', 0), 0.62)}${at(190, 232, germ(0, 0, '#9B7FE0', 'ct-wob', 0.5), 0.62)}
      ${[[0, 8], [0.9, 11], [1.8, 14]].map(([d, r]) => at(356, 168, `<circle class="ct-zzz" style="animation-delay:${d}s" r="${r}" fill="#BFE9FF" stroke="#fff" stroke-width="2"/>`)).join('')}`),
      'Ăn xong, bạn Thỏ buồn ngủ. Bạn lên giường ngủ luôn, quên không đánh răng.'],

    // 3. Trong miệng, ban đêm: một cái răng to bị sâu, lũ vi khuẩn đội mũ nhảy múa mở tiệc
    [svg(`<rect width="800" height="450" fill="#A8324E"/><ellipse cx="400" cy="150" rx="330" ry="170" fill="#8A2440"/>
      <circle cx="92" cy="84" r="50" fill="#2C3566"/><path d="M98 54a32 32 0 1 0 22 54a26 26 0 1 1 -22 -54Z" fill="#FFE9A0"/>${sparkle(66, 70, 0, '#fff')}${sparkle(76, 112, 0.7, '#fff')}
      ${at(112, 276, `<path d="${toothPath}" fill="#FFF6DC" stroke="#E6D9A8" stroke-width="2"/>`, 2.5)}${at(688, 276, `<path d="${toothPath}" fill="#FFF6DC" stroke="#E6D9A8" stroke-width="2"/>`, 2.5)}
      ${at(400, 252, tooth(true) + `<ellipse cx="-22" cy="-26" rx="5" ry="7" fill="#FF9FD0"/><ellipse cx="2" cy="16" rx="6" ry="4" fill="#FF9FD0"/>`, 3)}
      <path d="M0 356Q112 318 224 352Q312 378 400 338Q488 378 576 352Q688 318 800 356V450H0Z" fill="#F2849E"/>
      <path d="M0 356Q112 318 224 352Q312 378 400 338Q488 378 576 352Q688 318 800 356" stroke="#F9B3C3" stroke-width="7" fill="none"/>
      <g transform="translate(356,214)"><path class="ct-tear" d="M0 -9q8 11 0 15q-8-4 0-15Z" fill="#5AB0F0"/></g>
      ${party(352, 98, '#7BC043', 0, true)}${party(450, 98, '#9B7FE0', 0.25, true)}
      ${party(252, 240, '#F2994A', 0.1, false, 'ct-float', 1.5)}${candy(236, 296, '#FFD23F', -20)}
      ${party(552, 226, '#7BC043', 0.4, true, 'ct-float', 1.5)}${candy(572, 284, '#FF9FD0', 25)}
      ${party(226, 120, '#9B7FE0', 0.3, false, 'ct-hop', 1.1)}${party(598, 110, '#F2994A', 0.15, false, 'ct-hop', 1.1)}
      ${confetti([[300, 70, '#FFD23F', 0], [400, 50, '#5AB0F0', 0.5], [500, 76, '#FF9FD0', 0.9], [180, 200, '#5FC46E', 1.2], [640, 190, '#FFD23F', 0.3], [330, 170, '#FF9FD0', 1.5], [476, 170, '#5FC46E', 0.7]])}`),
      'Đêm đến, lũ vi khuẩn kéo ra mở tiệc trên răng bạn Thỏ. Chúng ăn kẹo dính trên răng và làm răng bị sâu.'],

    // 4. Buổi sáng: má Thỏ sưng đỏ, Thỏ ôm má khóc; bong bóng hiện cái răng sâu
    [svg(`${room('#7FC1EE', '#D9A566')}${sunWin(60, 56)}${bedBack(560)}${bedFront(560)}
      ${tho({ x: 300, y: 232, mouth: 'sad', brow: 'sad', droop: true, front: true, aL: 8, aR: -152, cls: '', headCls: '',
        extra: soreCheek + tear(-25, 0) + tear(25, 0.8) + `<g transform="translate(112,-66)"><g class="ct-pop"><path d="M0 0l22-12M-2 14l26 2M-4 -14l16-22" stroke="#F0453C" stroke-width="6" stroke-linecap="round"/></g></g>` })}
      <circle cx="420" cy="170" r="8" fill="#fff"/><circle cx="446" cy="146" r="13" fill="#fff"/><circle cx="538" cy="104" r="72" fill="#fff"/>
      ${at(538, 110, tooth(true), 1.35)}
      ${at(538, 104, `<g class="ct-pop"><path d="M-58 -34l-14-10M-66 0h-16M58 -34l14-10M66 0h16" stroke="#F0453C" stroke-width="6" stroke-linecap="round"/></g>`)}`),
      'Sáng dậy, má bạn Thỏ sưng lên. Răng đau quá! Bạn Thỏ ôm má khóc hu hu.'],

    // 5. Phòng khám: Thỏ ngồi ghế há miệng, bác sĩ Gấu cầm gương soi, mẹ Thỏ đứng bên
    [svg(`${room('#C9B6F2', '#8E79C9')}
      <rect x="216" y="52" width="76" height="92" rx="10" fill="#5AB0F0" stroke="#fff" stroke-width="7"/>${at(254, 102, tooth(false), 0.8)}
      <rect x="298" y="112" width="184" height="226" rx="46" fill="#3FBFB0"/><rect x="284" y="316" width="212" height="36" rx="16" fill="#1F9186"/>
      <rect x="376" y="350" width="28" height="42" fill="#9AA5B1"/><ellipse cx="390" cy="394" rx="76" ry="13" fill="#6E7788"/>
      ${pal('rabbit', { x: 128, y: 235, s: 0.98, role: 'mom', aL: 8, aR: -62 })}
      ${tho({ x: 390, y: 214, s: 0.85, mouth: 'o', brow: 'sad', cls: '', headCls: '', extra: soreCheek })}
      ${pal('bear', { x: 644, y: 235, s: 0.98, role: 'dad', shirt: ['#FFFFFF', '#D9E2EC'], eyes: 'happy', headCls: '', aL: 75, animL: 'ct-rubA', holdL: handMirror(75), aR: -8, extra: headMirror })}
      ${sparkle(476, 190, 0.2, '#fff')}
      <path d="M538 112l40 40l-58-12Z" fill="#fff"/><circle cx="514" cy="84" r="54" fill="#fff"/>
      ${at(504, 92, tooth(true), 0.95)}${at(544, 62, germ(0, 0, '#7BC043', 'ct-wob', 0), 0.62)}`),
      'Mẹ đưa bạn Thỏ đến gặp bác sĩ Gấu. Bác sĩ soi răng rồi nhẹ nhàng nói: “Con bị sâu răng vì ăn kẹo mà không đánh răng đấy.”'],

    // 6. Sáng (nửa trái) và tối (nửa phải) Thỏ đều đánh răng; vi khuẩn chạy mất, cái răng trắng bóng cười
    [svg(`<rect width="400" height="450" fill="#FFC857"/><rect y="350" width="400" height="100" fill="#D9A566"/>
      <rect x="400" width="400" height="450" fill="#3E4A8A"/><rect x="400" y="350" width="400" height="100" fill="#2C3566"/><rect y="344" width="800" height="8" fill="#0001"/>
      ${sunWin(26, 60)}${nightWin(634, 60)}
      <rect x="396" width="8" height="450" fill="#fff"/>
      ${germ(120, 300, '#7BC043', 'ct-fleeL', 0)}${germ(330, 330, '#F2994A', 'ct-fleeL', 1.3)}${germ(690, 300, '#9B7FE0', 'ct-fleeR', 0.7)}${germ(480, 330, '#7BC043', 'ct-fleeR', 1.9)}
      ${brushing(222, 262, 0.78)}${brushing(578, 262, 0.78)}
      <circle cx="400" cy="128" r="84" fill="#5AB0F0" stroke="#fff" stroke-width="8"/>
      ${at(400, 128, `<g class="ct-float">${at(0, 0, tooth(false), 1.7)}</g>`)}
      ${sparkle(344, 84, 0, '#fff')}${sparkle(458, 96, 0.5, '#FFD23F')}${sparkle(350, 176, 0.9, '#FFD23F')}${sparkle(452, 170, 1.3, '#fff')}
      ${heart(400, 262)}`),
      'Từ đó, buổi sáng và buổi tối trước khi ngủ, bạn Thỏ đều đánh răng bằng bàn chải. Vi khuẩn chạy hết, răng trắng bóng, hết đau rồi!']
  ] };
});

/* ---------- Bài 7: Qua đường an toàn ---------- */
CT_PART(7, K => {
  const { C, svg, pal, sparkle, heart } = K;
  const f1 = n => (+n).toFixed(1);
  // túi đi chợ mẹ xách ở tay trái (tay buông aL = 8 nên xoay ngược -8 cho túi thẳng đứng)
  const bag = `<g transform="translate(0,62) rotate(-8)"><rect x="3" y="-6" width="10" height="30" rx="5" fill="#F2B56B" transform="rotate(16 8 14)"/>
    <path d="M-13 20Q0 -12 13 20" stroke="#3FA552" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M-23 16H23L18 50Q0 57 -18 50Z" fill="#5FC46E"/><path d="M-23 16H23" stroke="#3FA552" stroke-width="5" stroke-linecap="round"/></g>`;
  const mom = o => pal('dog', Object.assign({ role: 'mom', s: 1.15, y: 212, aL: 8, holdL: bag }, o));
  const cun = o => pal('dog', Object.assign({ y: 232 }, o));
  // ô tô nhìn ngang, đầu xe quay sang phải, gốc toạ độ ở giữa hai bánh, sát mặt đường
  const carArt = (c, cD, fast) => `<ellipse cx="0" cy="-2" rx="104" ry="7" fill="#000" opacity="0.13"/>
    ${fast ? `<path d="M-118 -88h-44M-126 -60h-60M-118 -32h-44" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity="0.85"/>` : ''}
    <path d="M-62 -66Q-54 -118 -16 -118H20Q52 -118 72 -66Z" fill="${c}"/>
    <path d="M-46 -66Q-40 -104 -16 -104H-4V-66Z" fill="#DFF4FF"/><path d="M8 -66V-104H20Q42 -104 56 -66Z" fill="#DFF4FF"/>
    <rect x="-100" y="-74" width="200" height="52" rx="22" fill="${c}"/><path d="M-92 -40H92" stroke="${cD}" stroke-width="6" stroke-linecap="round"/>
    <circle cx="88" cy="-54" r="9" fill="#FFF3B0"/><rect x="-101" y="-62" width="9" height="16" rx="4" fill="#E8453C"/>
    <circle cx="-56" cy="-22" r="22" fill="${C.ink}"/><circle cx="-56" cy="-22" r="9" fill="#C9D0DA"/>
    <circle cx="56" cy="-22" r="22" fill="${C.ink}"/><circle cx="56" cy="-22" r="9" fill="#C9D0DA"/>`;
  const BLUE = ['#5AB0F0', '#3E8FD0'], YEL = ['#FFD23F', '#E9B81F'], ORA = ['#FF9F43', '#E07F22'];
  // dir = 1 đầu xe sang phải, -1 sang trái
  const car = (x, y, col, dir = 1, s = 1, fast = false) => `<g transform="translate(${x},${y}) scale(${f1(dir * s)},${f1(s)})">${carArt(col[0], col[1], fast)}</g>`;
  // đèn giao thông: (x, y) = giữa mép trên hộp đèn; on = 0 đỏ | 1 vàng | 2 xanh; pole = chiều dài cột dưới hộp
  const LAMP = [['#F0453C', '#6A2B2B'], ['#FFD23F', '#6B5A1E'], ['#3FD05E', '#245C33']];
  const light = (x, y, on, s = 1, pole = 120) => {
    const cy = 42 + on * 64, c = LAMP[on][0];
    return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-9" y="200" width="18" height="${10 + pole}" fill="#7C8596"/>
      <g class="ct-flash"><path d="M60 ${cy}h26M57 ${cy - 24}l22-13M57 ${cy + 24}l22 13M-60 ${cy}h-26M-57 ${cy - 24}l-22-13M-57 ${cy + 24}l-22 13" stroke="${c}" stroke-width="8" stroke-linecap="round"/></g>
      <rect x="-50" y="0" width="100" height="212" rx="26" fill="${C.ink}"/>
      <g class="ct-flash"><circle cx="0" cy="${cy}" r="41" fill="${c}" opacity="0.45"/></g>
      ${LAMP.map(([b, d], i) => `<circle cx="0" cy="${42 + i * 64}" r="28" fill="${i === on ? b : d}"/>`).join('')}
      <ellipse cx="-10" cy="${cy - 11}" rx="9" ry="6" fill="#fff" opacity="0.7"/></g>`;
  };
  // vạch trắng cho người đi bộ: các thanh ngang xếp từ lề xa (y0) tới lề gần (y1), rộng dần về phía mình
  const zebra = (cx, y0, y1, w0, w1, n) => {
    const hw = y => (w0 + (w1 - w0) * (y - y0) / (y1 - y0)) / 2, py = u => y0 + (y1 - y0) * Math.pow(u, 1.25);
    let bars = '';
    for (let k = 0; k < n; k++) {
      const a = py((k + 0.14) / n), b = py((k + 0.72) / n);
      bars += `<path d="M${f1(cx - hw(a))} ${f1(a)}H${f1(cx + hw(a))}L${f1(cx + hw(b))} ${f1(b)}H${f1(cx - hw(b))}Z" fill="#fff"/>`;
    }
    return `<path d="M${f1(cx - hw(y0) - 8)} ${y0}H${f1(cx + hw(y0) + 8)}L${f1(cx + hw(y1) + 10)} ${y1}H${f1(cx - hw(y1) - 10)}Z" fill="#8A91A1"/>${bars}`;
  };
  const tree = (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><rect x="-8" y="-44" width="16" height="48" fill="#8E5A34"/>
    <circle cx="0" cy="-76" r="38" fill="#5FC46E"/><circle cx="-26" cy="-54" r="26" fill="#5FC46E"/><circle cx="26" cy="-54" r="26" fill="#5FC46E"/></g>`;
  // con đường nhìn từ vỉa hè bên này: lề xa, lòng đường xám, vạch đứt giữa đường, bó vỉa và vỉa hè gần
  const street = `<rect y="172" width="800" height="22" fill="#EDE3D0"/><rect y="192" width="800" height="156" fill="#8A91A1"/>
    <path d="M0 266H800" stroke="#fff" stroke-width="6" stroke-dasharray="44 34" opacity="0.85"/>
    <rect y="344" width="800" height="12" fill="#CFC4B0"/><rect y="354" width="800" height="96" fill="#EFE4D0"/>
    <path d="M90 356V450M290 356V450M490 356V450M690 356V450" stroke="#DDD0B8" stroke-width="4"/>`;
  // dãy nhà phố bên kia đường
  const shop = (x, w, top, c, awn) => `<rect x="${x}" y="${top}" width="${w}" height="${176 - top}" fill="${c}"/>
    <rect x="${x + 26}" y="${top + 16}" width="34" height="30" rx="5" fill="#EAF9FF"/><rect x="${x + w - 60}" y="${top + 16}" width="34" height="30" rx="5" fill="#EAF9FF"/>
    <rect x="${x + 22}" y="134" width="${w - 44}" height="42" rx="5" fill="#EAF9FF"/><rect x="${x + 10}" y="118" width="${w - 20}" height="18" rx="7" fill="${awn}"/>`;
  // ngôi nhà: (x, y) = giữa chân tường
  const house = (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><rect x="62" y="-252" width="30" height="60" fill="#C2332B"/>
    <rect x="-120" y="-156" width="240" height="156" fill="#FFF6E0"/><path d="M-142 -152L0 -266L142 -152Z" fill="#E8453C" stroke="#E8453C" stroke-width="8" stroke-linejoin="round"/>
    <rect x="-34" y="-102" width="64" height="102" rx="8" fill="#5AB0F0"/><circle cx="16" cy="-50" r="6" fill="#FFD23F"/>
    <rect x="50" y="-116" width="52" height="52" rx="6" fill="#BFE9FF" stroke="#fff" stroke-width="7"/><path d="M76 -116v52M50 -90h52" stroke="#fff" stroke-width="5"/>
    <rect x="-104" y="-116" width="52" height="52" rx="6" fill="#BFE9FF" stroke="#fff" stroke-width="7"/><path d="M-78 -116v52M-104 -90h52" stroke="#fff" stroke-width="5"/></g>`;
  const flower = (x, y, c) => `<g transform="translate(${x},${y})"><circle cx="-7" cy="0" r="6" fill="${c}"/><circle cx="7" cy="0" r="6" fill="${c}"/><circle cx="0" cy="-7" r="6" fill="${c}"/><circle cx="0" cy="7" r="6" fill="${c}"/><circle r="5" fill="#FFD23F"/></g>`;

  return [
    // 1. Bạn Cún và mẹ muốn sang đường: hai mẹ con đi tới mép đường, Cún chỉ sang ngôi nhà bên kia, xe chạy qua lại
    svg(`<rect width="800" height="450" fill="#BFE9FF"/><circle cx="92" cy="72" r="38" fill="#FFD95A"/>
      <g fill="#fff"><ellipse cx="300" cy="64" rx="58" ry="20"/><ellipse cx="342" cy="48" rx="40" ry="22"/><ellipse cx="700" cy="104" rx="44" ry="15"/></g>
      <rect y="146" width="800" height="30" fill="#8FDB8A"/>${tree(250, 172, 0.8)}${tree(418, 172, 0.7)}${tree(738, 172, 0.75)}
      ${house(550, 176, 0.5)}${street}${zebra(550, 194, 346, 116, 196, 4)}
      ${light(672, 70, 0, 0.46, 20)}
      <g class="ct-b7-passL" style="animation-delay:-1.2s">${car(0, 254, YEL, -1, 0.7)}</g>
      <g class="ct-b7-pass" style="animation-delay:-1s">${car(0, 334, BLUE, 1, 0.8, true)}</g>
      <g class="ct-walkin">${mom({ x: 135, aR: -22 })}${cun({ x: 350, front: true, aR: -115, animR: 'ct-wave', brow: 'up' })}</g>`),
    // 2. Đèn đỏ sáng. Hai mẹ con dừng lại, đứng chờ: đèn đỏ to nhấp nháy, mẹ giơ tay ngăn, ô tô chạy ngang qua
    svg(`<rect width="800" height="450" fill="#D9EEFF"/>
      ${shop(-10, 200, 60, '#FFD9A0', '#E8453C')}${shop(190, 180, 34, '#BFE8C4', '#FF9F43')}${shop(370, 210, 70, '#F9C9D6', '#9B7FE0')}${shop(580, 230, 44, '#CFD9F5', '#5AB0F0')}
      ${street}${zebra(610, 194, 346, 170, 270, 4)}
      <g class="ct-b7-pass">${car(0, 340, BLUE, 1, 1, true)}</g>
      ${mom({ x: 130, cls: '', mouth: 'o', front: true, aR: -95 })}${cun({ x: 365, cls: '' })}
      ${light(620, 38, 0, 1.15, 86)}`),
    // 3. Đèn xanh rồi! Bạn Cún nắm tay mẹ, đi trên vạch trắng: đèn xanh sáng, hai xe dừng hai bên, hai mẹ con dắt tay nhau bước tới
    svg(`<rect width="800" height="450" fill="#D5F4E6"/><g fill="#fff"><ellipse cx="170" cy="70" rx="56" ry="18"/><ellipse cx="214" cy="56" rx="40" ry="20"/><ellipse cx="470" cy="52" rx="44" ry="15"/></g>
      <rect y="146" width="800" height="30" fill="#8FDB8A"/>${tree(60, 172, 0.8)}${tree(232, 172, 0.7)}${tree(540, 172, 0.75)}${tree(740, 172, 0.8)}
      <rect y="172" width="800" height="24" fill="#EDE3D0"/><rect y="194" width="800" height="256" fill="#8A91A1"/>
      <path d="M0 304H800" stroke="#fff" stroke-width="7" stroke-dasharray="50 38" opacity="0.85"/>
      ${zebra(400, 198, 472, 300, 452, 6)}
      ${car(112, 288, YEL, 1, 0.8)}
      <g transform="translate(400,318)"><g class="ct-b7-cross">${mom({ x: -85, y: -125, s: 0.92, aR: -41 })}${cun({ x: 85, y: -109, s: 0.8, aL: 57, mouth: 'grin' })}</g></g>
      ${car(696, 396, ORA, -1, 0.95)}
      ${light(640, 40, 2, 1, 250)}`),
    // 4. Sang đường an toàn rồi: hai mẹ con vẫn nắm tay, đứng trước ngôi nhà, Cún vẫy tay vui mừng; con đường ở phía sau
    svg(`<rect width="800" height="450" fill="#FFEFC4"/><g fill="#fff"><ellipse cx="330" cy="62" rx="54" ry="18"/><ellipse cx="372" cy="48" rx="38" ry="20"/></g>
      <rect y="170" width="800" height="30" fill="#8FDB8A"/>${tree(40, 196, 0.6)}${tree(300, 196, 0.55)}${tree(452, 196, 0.6)}
      <rect y="196" width="800" height="14" fill="#EDE3D0"/><rect y="208" width="800" height="64" fill="#8A91A1"/><rect y="268" width="800" height="10" fill="#CFC4B0"/>
      ${zebra(250, 210, 270, 120, 160, 3)}
      <g class="ct-b7-passL" style="animation-delay:-3.2s">${car(0, 262, BLUE, -1, 0.5)}</g>
      <rect y="276" width="800" height="174" fill="#8FDB8A"/><ellipse cx="400" cy="420" rx="520" ry="60" fill="#7ED386"/>
      ${house(632, 352, 1)}
      ${flower(470, 392, '#FF9FD0')}${flower(60, 398, '#fff')}${flower(250, 404, '#FF9FD0')}${flower(770, 384, '#fff')}
      ${mom({ x: 140, aR: -34, eyes: 'happy' })}${cun({ x: 340, front: true, aL: 50, aR: -132, animR: 'ct-wave', mouth: 'grin', eyes: 'happy' })}
      ${heart(340, 66)}${sparkle(452, 150, 0)}${sparkle(60, 130, 0.5, '#FF9FD0')}${sparkle(476, 250, 0.9, '#5AB0F0')}`)
  ];
});

/* ---------- Bài 11: Chia sẻ với bạn ---------- */
CT_PART(11, K => {
  const { C, svg, room, pal, sparkle, heart, win } = K;
  const at = (x, y, inner, sc = 1) => `<g transform="translate(${x},${y}) scale(${sc})">${inner}</g>`;
  // bánh xe: vẽ quanh tâm, cls để quay
  const wheel = (x, y, r, cls = '') => `<g transform="translate(${x},${y})"><g class="${cls}"><circle r="${r}" fill="${C.ink}"/><circle r="${(r * 0.45).toFixed(1)}" fill="#D9D2C4"/>
    <path d="M0 ${-r + 3}V${r - 3}M${-r + 3} 0H${r - 3}" stroke="#D9D2C4" stroke-width="3" stroke-linecap="round"/></g></g>`;
  // ô tô đỏ: gốc (0,0) ở giữa thân xe, đáy bánh xe ở y = 22, rộng 120
  const carArt = (wcls = '') => `<path d="M-36 -30q4-30 32-30h12q24 0 32 30Z" fill="#E8453C"/>
    <path d="M-25 -32q4-19 20-19h1v19Z" fill="#BFE9FF"/><path d="M4 -51h5q15 0 21 19H4Z" fill="#BFE9FF"/>
    <rect x="-60" y="-34" width="120" height="38" rx="17" fill="#E8453C"/><rect x="-52" y="-8" width="104" height="7" rx="3.500" fill="#C2332B"/>
    <circle cx="50" cy="-19" r="7" fill="#FFD23F"/><rect x="-60" y="-22" width="9" height="10" rx="4" fill="#FF9FD0"/>
    ${wheel(-32, 6, 16, wcls)}${wheel(32, 6, 16, wcls)}`;
  const car = (x, y, sc = 1, wcls = '') => at(x, y, carArt(wcls), sc);
  // tàu hoả: gốc (0,0) ở giữa, đáy bánh xe ở y = 0, rộng 190 (-95..95)
  const trainArt = `<g transform="translate(71,-104)"><circle class="ct-float" r="9" fill="#fff"/></g><g transform="translate(88,-126)"><circle class="ct-float" style="animation-delay:.6s" r="13" fill="#fff"/></g>
    <rect x="-95" y="-58" width="80" height="40" rx="8" fill="#FFD23F"/><rect x="-95" y="-36" width="80" height="8" fill="#F2994A"/>
    <circle cx="-72" cy="-62" r="12" fill="#E8453C"/><circle cx="-46" cy="-64" r="14" fill="#5FC46E"/>
    <rect x="-95" y="-58" width="80" height="14" rx="6" fill="#FFD23F"/>
    <rect x="-18" y="-31" width="18" height="7" rx="3" fill="${C.ink}"/>
    <rect x="62" y="-84" width="18" height="30" fill="#9B7FE0"/><rect x="56" y="-94" width="30" height="13" rx="5" fill="#E8453C"/>
    <rect x="30" y="-60" width="65" height="42" rx="12" fill="#5AB0F0"/>
    <rect x="-5" y="-90" width="46" height="72" rx="8" fill="#5FC46E"/><rect x="5" y="-79" width="26" height="25" rx="5" fill="#EAF9FF"/>
    <rect x="-12" y="-99" width="60" height="13" rx="6" fill="#E8453C"/>
    <rect x="-5" y="-26" width="100" height="9" rx="4" fill="#E8453C"/><circle cx="88" cy="-42" r="6" fill="#FFD23F"/>
    ${wheel(-77, -12, 12)}${wheel(-33, -12, 12)}${wheel(16, -14, 14)}${wheel(66, -12, 12)}`;
  const train = (x, y, sc = 1, cls = '') => at(x, y, `<g class="${cls}">${trainArt}</g>`, sc);
  // quả bóng nhiều màu, bán kính 30
  const toyBall = (x, y, cls = 'ct-bob') => at(x, y, `<g class="${cls}"><circle r="30" fill="#5AB0F0"/><path d="M-29 -8Q0 -24 29 -8L29 8Q0 -8 -29 8Z" fill="#fff"/>
    <path d="M-29 8Q0 -8 29 8Q22 26 0 30Q-22 26 -29 8Z" fill="#E8453C"/><circle cx="-11" cy="-17" r="5" fill="#fff" opacity=".6"/></g>`);
  // khối gỗ: đáy giữa ở (x, y)
  const blk = (x, y, c, d, w = 46) => `<rect x="${x}" y="${y}" width="${w}" height="${w}" rx="7" fill="${c}"/><circle cx="${x + w / 2}" cy="${y + w / 2}" r="${w * 0.24}" fill="${d}"/>`;
  const blocks = (x, y) => `${blk(x - 48, y - 46, '#E8453C', '#C2332B')}${blk(x + 2, y - 46, '#5AB0F0', '#3E8FD0')}${blk(x - 23, y - 92, '#5FC46E', '#3FA552')}
    <path d="M${x - 25} ${y - 92}l25 -32l25 32Z" fill="#FFD23F" stroke="#FFD23F" stroke-width="6" stroke-linejoin="round"/>`;
  // tháp vòng: đáy giữa ở (x, y)
  const rings = (x, y) => at(x, y, `<rect x="-4" y="-74" width="8" height="74" rx="4" fill="#B07A4A"/><ellipse cy="-9" rx="32" ry="10" fill="#E8453C"/><ellipse cy="-27" rx="26" ry="9" fill="#FFD23F"/>
    <ellipse cy="-44" rx="20" ry="8" fill="#5FC46E"/><ellipse cy="-59" rx="14" ry="7" fill="#5AB0F0"/><circle cy="-74" r="8" fill="#9B7FE0"/>`);
  const shelf = (x, y, w) => `<rect x="${x}" y="${y}" width="${w}" height="12" rx="5" fill="#B07A4A"/><path d="M${x + 22} ${y + 12}v20M${x + w - 22} ${y + 12}v20" stroke="#8E5A34" stroke-width="8" stroke-linecap="round"/>`;
  const rug = (cx, cy, rx, c, c2) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="42" fill="${c}"/><ellipse cx="${cx}" cy="${cy}" rx="${rx - 34}" ry="28" fill="${c2}"/>`;
  const bunting = [0.07, 0.19, 0.31, 0.43, 0.57, 0.69, 0.81].map((t, i) => {
    const x = 800 * t, y = (1 - t) * (1 - t) * 34 + 2 * t * (1 - t) * 104 + t * t * 34;
    return `<path d="M${(x - 17).toFixed(1)} ${(y - 1).toFixed(1)}l17 34l17 -34Z" fill="${['#E8453C', '#FFD23F', '#5AB0F0', '#9B7FE0'][i % 4]}"/>`;
  }).join('');

  return [
    // 1. Bạn Gấu có rất nhiều đồ chơi: Gấu đứng giữa, giơ hai tay vui sướng, đồ chơi bày khắp phòng
    svg(`${room('#FFE9B8', '#E2B98B')}${win(560, 70)}
      ${shelf(50, 178, 210)}${rings(106, 178)}${blk(168, 144, '#9B7FE0', '#7C61C4', 34)}${blk(206, 144, '#FF9FD0', '#F26D9A', 34)}${blk(187, 110, '#FFD23F', '#E9B81F', 34)}
      ${rug(400, 392, 250, '#F6C77E', '#FBDDA6')}
      ${blocks(95, 372)}
      ${pal('bear', { x: 400, y: 232, mouth: 'grin', eyes: 'happy', front: true, aL: 125, aR: -125, animL: 'ct-wave', animR: 'ct-wave' })}
      ${car(236, 364, 1.100)}${toyBall(530, 356)}${train(665, 384, 1, 'ct-b11-choo')}
      ${sparkle(280, 110, 0)}${sparkle(520, 250, 0.500, '#FF9FD0')}${sparkle(300, 268, 0.900, '#5AB0F0')}${sparkle(505, 60, 1.300)}`),
    // 2. Bạn Mèo đến chơi, không có đồ chơi nào: Mèo đi vào từ cửa bên phải, tay không, mặt buồn
    svg(`${room('#CFE6F7', '#A9C3DE')}
      <rect x="566" y="78" width="176" height="272" rx="8" fill="#BFE9FF"/><path d="M566 306q88-38 176 0v44H566Z" fill="#7ED386"/>
      <rect x="558" y="70" width="192" height="288" rx="10" fill="none" stroke="#8E5A34" stroke-width="14"/>
      ${blocks(292, 358)}
      ${pal('bear', { x: 185, y: 232, mouth: 'grin', aL: 10, aR: -34, animR: 'ct-rubA' })}
      ${car(95, 366, 0.900)}${train(435, 386, 1, 'ct-b11-choo')}
      <g class="ct-walkinR">${pal('cat', { x: 650, y: 232, mouth: 'sad', brow: 'sad', aL: 6, aR: -6, cls: '', headCls: 'ct-sway' })}</g>`),
    // 3. Bạn Gấu đưa ô tô cho bạn Mèo: tay Gấu vươn sang phía Mèo, ô tô trên tay; Mèo ngạc nhiên, mừng rỡ
    svg(`${room('#FFD9E3', '#E9A9BD')}${win(325, 40)}
      ${train(126, 386, 0.850)}${toyBall(728, 356)}
      ${pal('bear', { x: 250, y: 232, mouth: 'grin', front: true, aL: 10, aR: -90, animR: 'ct-b11-offer',
        holdR: `<g transform="translate(0,62) rotate(90)">${car(0, -30, 0.800)}</g>` })}
      ${pal('cat', { x: 575, y: 232, mouth: 'grin', brow: 'up', front: true, aL: 64, animL: 'ct-rubA', aR: -125, animR: 'ct-wave', cls: 'ct-hop' })}
      ${heart(412, 126)}${sparkle(330, 168, 0)}${sparkle(440, 200, 0.500, '#fff')}${sparkle(470, 292, 0.900)}${sparkle(690, 150, 1.200, '#fff')}`),
    // 4. Hai bạn chơi cùng nhau: ô tô chạy qua chạy lại giữa hai bạn, tim và sao lấp lánh
    svg(`${room('#CDEFD3', '#8FCB9B')}
      <path d="M0 34Q400 174 800 34" stroke="${C.ink}" stroke-width="3" fill="none"/>${bunting}
      ${rug(400, 392, 330, '#FF9FD0', '#FFC4E1')}
      ${pal('bear', { x: 175, y: 232, mouth: 'grin', eyes: 'happy', front: true, aL: 125, animL: 'ct-wave', aR: -40, animR: 'ct-reach' })}
      ${pal('cat', { x: 625, y: 232, mouth: 'grin', eyes: 'happy', front: true, aL: 40, animL: 'ct-b11-reachL', aR: -125, animR: 'ct-wave' })}
      <g transform="translate(400,364)"><g class="ct-b11-roll"><g transform="scale(1.100)">${carArt('ct-b11-wheel')}</g></g></g>
      ${heart(400, 170)}${heart(318, 236, '#FF9FD0')}${heart(486, 232, '#FF9FD0')}
      ${sparkle(300, 150, 0)}${sparkle(500, 146, 0.400)}${sparkle(400, 262, 0.800, '#fff')}${sparkle(60, 250, 1.100, '#fff')}${sparkle(745, 262, 0.600, '#fff')}`)
  ];
});

/* ---------- Bài 12: Xếp hàng chờ đến lượt ---------- */
CT_PART(12, K => {
  const { SPEC, R, svg, pal, sparkle, heart, bang } = K;
  // máng trượt: đi từ sàn trên cao (160,-204) xuống mặt đất, có đoạn chạy ngang ở cuối
  const SLOPE = 'M160 -204C250 -204 310 -18 440 -18h30';
  const rungs = [1, 2, 3, 4, 5].map(k => { const t = k / 6, x = Math.round(62 * t), y = Math.round(-210 * t); return `M${x} ${y}h48`; }).join('');
  // cầu trượt: gốc (ox, oy) là chân thang bên trái, trên mặt đất; thang bên trái, máng trượt bên phải; rộng 490, cao 290 (trước khi nhân sc)
  // rider = hình vẽ nằm trong lòng máng (sau thành máng phía trước)
  const slide = (ox, oy, sc, rider = '') => `<g transform="translate(${ox},${oy}) scale(${sc})">
    <ellipse cx="240" cy="6" rx="250" ry="13" fill="#3B2F4A" opacity="0.12"/>
    <rect x="150" y="-200" width="14" height="200" rx="5" fill="#C2332B"/>
    <path d="M70 -204V-262Q70 -286 94 -286H138Q162 -286 162 -262V-204M70 -246H162" stroke="#9B7FE0" stroke-width="10" fill="none" stroke-linecap="round"/>
    <path d="${SLOPE}" stroke="#FFD23F" stroke-width="38" fill="none" stroke-linecap="round"/>
    <path d="${SLOPE}" transform="translate(0,-9)" stroke="#FFEC9A" stroke-width="7" fill="none" stroke-linecap="round"/>
    ${rider}
    <path d="${SLOPE}" transform="translate(0,12)" stroke="#F2A31D" stroke-width="14" fill="none" stroke-linecap="round"/>
    <rect x="54" y="-213" width="122" height="20" rx="10" fill="#7C61C4"/>
    <path d="${rungs}" stroke="#FFD23F" stroke-width="10" stroke-linecap="round"/>
    <path d="M0 0L70 -237M48 0L118 -237" stroke="#E8453C" stroke-width="12" stroke-linecap="round"/>
  </g>`;
  const cloud = (x, y, c = '#fff') => `<g fill="${c}"><ellipse cx="${x}" cy="${y}" rx="58" ry="22"/><ellipse cx="${x + 34}" cy="${y - 16}" rx="40" ry="24"/></g>`;
  const grass = (a, b) => `<ellipse cx="400" cy="372" rx="560" ry="70" fill="${a}"/><rect y="362" width="800" height="88" fill="${b}"/>`;
  // ba bạn nhỏ (giữ nguyên loài và áo ở mọi cảnh)
  const cun = o => pal('dog', o), meo = o => pal('cat', o), heo = o => pal('pig', o);
  // chân duỗi ra khi ngồi trong máng trượt (vẽ sau thân)
  const sitLeg = (x, y, c) => `<g transform="translate(${x},${y}) rotate(-52)"><rect x="-11" y="0" width="22" height="56" rx="11" fill="${c}"/><ellipse cx="7" cy="58" rx="22" ry="13" fill="${c}"/></g>`;
  const push = (x, y) => `<g transform="translate(${x},${y})"><g class="ct-pop"><path d="M0 -4l-24 -16M-4 12l-30 0M0 28l-24 16" stroke="#F0453C" stroke-width="6" stroke-linecap="round"/></g></g>`;
  const flags = ['#E8453C', '#FFD23F', '#5FC46E', '#5AB0F0', '#FF9FD0', '#9B7FE0'];

  return [
    // 1. Ở sân chơi có cầu trượt. Bạn nào cũng muốn chơi.
    svg(`${K.outdoor}${slide(335, 366, 0.9)}
      ${sparkle(560, 150, 0)}${sparkle(650, 236, 0.5, '#FF9FD0')}${sparkle(505, 92, 0.9, '#fff')}${sparkle(735, 300, 1.3)}
      ${cun({ x: 92, y: 266, s: 0.75, mouth: 'grin', eyes: 'happy', front: true, aL: 150, aR: -150, animL: 'ct-wave', animR: 'ct-wave', cls: 'ct-hop' })}
      ${meo({ x: 236, y: 266, s: 0.75, mouth: 'grin', front: true, aL: 10, aR: -104, animR: 'ct-wave' })}
      ${heart(165, 112)}`),
    // 2. Bạn Heo chen lên trước. Các bạn suýt ngã.
    svg(`<rect width="800" height="450" fill="#FFE1B0"/>${cloud(90, 70, '#FFF3DC')}${cloud(520, 54, '#FFF3DC')}${grass('#B5DC8C', '#9FCF7A')}
      ${slide(505, 366, 0.95)}
      <g transform="rotate(-10 140 368)">${meo({ x: 140, y: 259, s: 0.8, mouth: 'o', brow: 'sad', front: true, aL: 98, aR: -98, animL: 'ct-wave', animR: 'ct-wave', cls: 'ct-sway' })}</g>
      <g transform="rotate(-14 295 368)">${cun({ x: 295, y: 259, s: 0.8, mouth: 'o', brow: 'up', front: true, aL: 104, aR: -92, animL: 'ct-wave', animR: 'ct-wave', cls: 'ct-sway' })}</g>
      <g class="ct-walkin">${heo({ x: 440, y: 259, s: 0.8, mouth: 'grin', brow: 'angry', aL: 80, aR: -110, animL: 'ct-rubA', animR: 'ct-reach' })}</g>
      ${push(340, 262)}${bang(222, 76)}`),
    // 3. Cô giáo nói: Các con xếp hàng, từng bạn một nhé.
    svg(`<rect width="800" height="450" fill="#FFF1C9"/><rect y="296" width="800" height="54" fill="#F7DC9C"/><rect y="350" width="800" height="100" fill="#8FDB8A"/><rect y="344" width="800" height="8" fill="#0001"/>
      <path d="M0 4Q200 30 400 8Q600 30 800 4" stroke="#B9824A" stroke-width="4" fill="none"/>
      ${flags.concat(flags).map((c, i) => `<path d="M${14 + i * 66} ${Math.round(8 + 12 * Math.sin((i * 66 + 40) / 400 * Math.PI) ** 2)}h50l-25 36Z" fill="${c}"/>`).join('')}
      <g transform="translate(400,112)"><path d="M-128 20L-186 34L-140 -14Z" fill="#fff"/><rect x="-150" y="-54" width="300" height="108" rx="34" fill="#fff"/>
        ${cun({ x: -112, y: -4, s: 0.26, cls: '' })}${meo({ x: -62, y: -4, s: 0.26, cls: '' })}${heo({ x: -12, y: -4, s: 0.26, cls: '' })}
        <g transform="translate(40,8)"><g class="ct-pop"><path d="M-12 0h22M2 -9l10 9l-10 9" stroke="#5FC46E" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g></g>
        ${slide(62, 34, 0.16)}</g>
      ${pal('rabbit', { role: 'teacher', x: 130, y: 239, s: 0.95, front: true, aL: 10, aR: -135, animR: 'ct-wave',
        holdR: `<g transform="translate(0,62) rotate(135)"><rect x="-6.500" y="-44" width="13" height="38" rx="6.500" fill="${R.fur}" stroke="${R.furD}" stroke-width="2"/></g>` })}
      ${cun({ x: 400, y: 270, s: 0.72 })}${meo({ x: 540, y: 270, s: 0.72 })}${heo({ x: 680, y: 270, s: 0.72, mouth: 'sad', brow: 'sad' })}`),
    // 4. Các bạn xếp hàng, chờ đến lượt. Ai cũng được chơi, không ai bị ngã.
    svg(`<rect width="800" height="450" fill="#D6F4E6"/>
      <g fill="none" stroke-width="16" opacity="0.75"><circle cx="420" cy="380" r="336" stroke="#E8453C"/><circle cx="420" cy="380" r="320" stroke="#FFD23F"/><circle cx="420" cy="380" r="304" stroke="#5FC46E"/><circle cx="420" cy="380" r="288" stroke="#5AB0F0"/></g>
      ${cloud(110, 330)}${cloud(690, 336)}${grass('#8FDB8A', '#7ED386')}
      ${slide(318, 366, 0.86, `<g transform="translate(160,-204)"><g class="ct-b12-slide">${cun({ x: 0, y: -88, s: 0.72, cls: '', mouth: 'grin', eyes: 'happy', front: true, noFeet: true,
        aL: 150, aR: -150, animL: 'ct-wave', animR: 'ct-wave', under: sitLeg(-8, 102, SPEC.dog.furD) + sitLeg(18, 98, SPEC.dog.furD) })}</g></g>`)}
      ${heo({ x: 104, y: 270, s: 0.72, eyes: 'happy' })}
      ${meo({ x: 248, y: 270, s: 0.72, mouth: 'grin', aL: 10, aR: -78, animR: 'ct-rubA' })}
      ${sparkle(612, 96, 0)}${sparkle(706, 190, 0.4, '#FF9FD0')}${sparkle(520, 60, 0.9)}${sparkle(742, 300, 1.3, '#5AB0F0')}${sparkle(176, 120, 0.6)}
      ${heart(60, 96)}`)
  ];
});

/* ---------- Bài 13: Tránh xa đồ nguy hiểm ---------- */
CT_PART(13, K => {
  const { C, svg, room, pal, sparkle, heart, bang } = K;
  const at = (x, y, inner) => `<g transform="translate(${x},${y})">${inner}</g>`;
  // ổ điện hai lỗ, vẽ quanh 0,0 (cạnh 100)
  const socket = (x, y, s) => `<g transform="translate(${x},${y}) scale(${s})">
    <rect x="-50" y="-50" width="100" height="100" rx="18" fill="#FFF8EC" stroke="#AEB9C6" stroke-width="5"/>
    <rect x="-36" y="-36" width="72" height="72" rx="13" fill="#E3E9F0"/>
    <circle cx="-16" cy="0" r="8" fill="${C.ink}"/><circle cx="16" cy="0" r="8" fill="${C.ink}"/></g>`;
  // tia sét vàng nhấp nháy
  const bolt = (x, y, s, rot, d) => `<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})"><path class="ct-flash" style="animation-delay:${d}s" d="M10 -42L-20 4H-3L-12 42L22 -8H5Z" fill="#FFD23F" stroke="#F2994A" stroke-width="4" stroke-linejoin="round"/></g>`;
  // biển cấm: vòng tròn đỏ gạch chéo, bên trong là dấu bàn tay (không chạm vào)
  const noTouch = (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><g class="ct-pop">
    <circle r="46" fill="#fff" stroke="#E8453C" stroke-width="11"/>
    <ellipse cx="0" cy="10" rx="16" ry="13" fill="${C.ink}"/><circle cx="-18" cy="-8" r="7" fill="${C.ink}"/><circle cx="0" cy="-17" r="7.500" fill="${C.ink}"/><circle cx="18" cy="-8" r="7" fill="${C.ink}"/>
    <path d="M-32 -32L32 32" stroke="#E8453C" stroke-width="11" stroke-linecap="round"/></g></g>`;
  // làn hơi nóng bốc lên
  const steam = (x, y, d, c = '#fff') => `<g transform="translate(${x},${y})"><path class="ct-b13-steam" style="animation-delay:${d}s" d="M0 30q-14-14 0-28q14-14 0-30" stroke="${c}" stroke-width="9" fill="none" stroke-linecap="round"/></g>`;
  // ngọn lửa, gốc ở chân lửa
  const flame = (x, y, s, d) => `<g transform="translate(${x},${y}) scale(${s})"><g class="ct-b13-fire" style="animation-delay:${d}s">
    <path d="M0 0q-20 0-18-20q2-14 12-24q0 10 6 12q-2-16 6-26q4 18 10 26q6 10 4 18q-2 14-20 14Z" fill="#F2994A"/>
    <path d="M0 0q-10 0-9-11q1-8 9-16q8 8 9 16q1 11-9 11Z" fill="#FFD23F"/></g></g>`;
  // cái kéo khép lưỡi, đầu tù, vẽ quanh chốt 0,0, lưỡi chúc xuống
  const scissors = `<path d="M-4 -8L-11 56q4 8 9 0L6 -8Z" fill="#DDE3EA" stroke="#9AA5B1" stroke-width="2.500" stroke-linejoin="round"/>
    <path d="M4 -8L11 56q-4 8-9 0L-6 -8Z" fill="#EEF2F6" stroke="#9AA5B1" stroke-width="2.500" stroke-linejoin="round"/>
    <path d="M-12 -18L0 -2L12 -18" stroke="#E8453C" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="-17" cy="-31" r="14" fill="none" stroke="#E8453C" stroke-width="9"/><circle cx="17" cy="-31" r="14" fill="none" stroke="#E8453C" stroke-width="9"/>
    <circle r="4" fill="#9AA5B1"/>`;

  return [
    // 1. Bạn Thỏ đi quanh nhà và thấy nhiều thứ lạ.
    svg(`${room('#FFC98A', '#C98F5E')}
      <ellipse cx="380" cy="402" rx="270" ry="34" fill="#E8735C"/><ellipse cx="380" cy="402" rx="210" ry="22" fill="#F4A07E"/>
      <rect x="52" y="62" width="132" height="96" rx="8" fill="#BFE9FF" stroke="#8E5A34" stroke-width="9"/><path d="M57 140q40-36 70-8q26-20 52 0v13H57Z" fill="#7ED386"/><circle cx="150" cy="92" r="13" fill="#FFD23F"/>
      <path d="M92 300q-34-50-10-92q22 30 14 92ZM104 300q-6-64 22-98q18 50-14 98Z" fill="#5FC46E"/><path d="M66 296h76l-10 56H76Z" fill="#E8453C"/><rect x="60" y="288" width="88" height="16" rx="6" fill="#C2332B"/>
      ${socket(508, 292, 0.52)}
      <rect x="574" y="262" width="200" height="100" rx="10" fill="#B07A4A"/><rect x="566" y="252" width="216" height="18" rx="8" fill="#8E5A34"/>
      <path d="M674 276v80M588 316h172" stroke="#8E5A34" stroke-width="4"/><circle cx="652" cy="296" r="6" fill="#FFD23F"/><circle cx="696" cy="296" r="6" fill="#FFD23F"/><circle cx="652" cy="338" r="6" fill="#FFD23F"/><circle cx="696" cy="338" r="6" fill="#FFD23F"/>
      <rect x="588" y="360" width="14" height="22" fill="#8E5A34"/><rect x="746" y="360" width="14" height="22" fill="#8E5A34"/>
      <path d="M592 232q-22-4-26-22" stroke="#C2332B" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M640 196q30-4 30 26" stroke="#C2332B" stroke-width="8" fill="none" stroke-linecap="round"/>
      <path d="M592 252q-10-56 30-58q40 2 30 58Z" fill="#E8453C"/><rect x="606" y="186" width="32" height="10" rx="5" fill="#C2332B"/><circle cx="622" cy="182" r="7" fill="${C.ink}"/>
      ${steam(562, 170, 0)}${steam(580, 150, 1.100)}
      <rect x="722" y="196" width="8" height="58" fill="#8E5A34"/><ellipse cx="726" cy="252" rx="24" ry="6" fill="#8E5A34"/><path d="M700 150h52l14 52h-80Z" fill="#FFD23F"/><path d="M686 202h80" stroke="#E9B81F" stroke-width="5" stroke-linecap="round"/>
      ${sparkle(470, 246, 0)}${sparkle(548, 258, 0.700, '#fff')}${sparkle(668, 150, 0.400)}${sparkle(610, 120, 1.100, '#fff')}
      <g class="ct-walkin">${pal('rabbit', { x: 290, y: 232, mouth: 'o', brow: 'up', headCls: 'ct-b13-look', aL: 26, aR: -72, animR: 'ct-wave' })}</g>`),

    // 2. Đây là ổ điện. Không được chọc tay vào, điện giật rất đau!
    svg(`${room('#9DB7E8', '#6F86B8')}<rect y="322" width="800" height="24" fill="#C6D5F2"/>
      <g transform="translate(590,208)"><circle class="ct-flash" r="150" fill="#FFF3A8" opacity="0.550"/></g>
      ${socket(590, 208, 1.850)}
      ${bolt(458, 118, 1.050, -18, 0)}${bolt(726, 132, 0.950, 22, 0.450)}${bolt(452, 296, 0.900, 14, 0.300)}${bolt(730, 300, 1, -16, 0.150)}${bolt(590, 66, 0.800, 4, 0.600)}
      ${pal('rabbit', { x: 180, y: 232, mouth: 'flat', brow: 'up', front: true, aL: -38, aR: 38, headCls: 'ct-shake' })}
      ${noTouch(362, 112)}`),

    // 3. Đây là bếp và nồi nước nóng. Không lại gần kẻo bị bỏng!
    svg(`${room('#B5E0C0', '#86BA96')}
      <rect x="452" y="64" width="348" height="190" fill="#DDF2E2"/><path d="M452 127h348M452 190h348M520 64v190M590 64v190M660 64v190M730 64v190" stroke="#fff" stroke-width="5"/>
      <path d="M528 0h200l34 46H494Z" fill="#9AA5B1"/><rect x="494" y="44" width="268" height="16" rx="6" fill="#7C8794"/>
      <path d="M394 352l-22 98" stroke="#E8453C" stroke-width="12" stroke-dasharray="20 14"/>
      <rect x="474" y="258" width="300" height="170" rx="12" fill="#EEF2F6" stroke="#9AA5B1" stroke-width="4"/>
      <rect x="500" y="318" width="248" height="96" rx="10" fill="#5A5F73"/><rect x="514" y="330" width="220" height="72" rx="8" fill="#7C8794"/><rect x="520" y="302" width="208" height="9" rx="4.500" fill="#9AA5B1"/>
      <circle cx="520" cy="282" r="9" fill="#E8453C"/><circle cx="556" cy="282" r="9" fill="${C.ink}"/><circle cx="692" cy="282" r="9" fill="${C.ink}"/><circle cx="728" cy="282" r="9" fill="${C.ink}"/>
      <rect x="464" y="246" width="320" height="16" rx="6" fill="${C.ink}"/>
      ${flame(534, 246, 1.050, 0)}${flame(574, 246, 0.800, 0.150)}${flame(624, 246, 0.800, 0.050)}${flame(674, 246, 0.800, 0.250)}${flame(714, 246, 1.050, 0.100)}
      <path d="M548 232h152M560 232v14M688 232v14" stroke="#5A5F73" stroke-width="6" stroke-linecap="round"/>
      <path d="M538 168h-22q-8 0-8 10t8 10h22M710 168h22q8 0 8 10t-8 10h-22" stroke="#3E8FD0" stroke-width="10" fill="none" stroke-linecap="round"/>
      <path d="M546 148h156v62q0 22-22 22h-112q-22 0-22-22Z" fill="#5AB0F0"/><path d="M562 162v44" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity="0.600"/>
      <rect x="538" y="136" width="172" height="16" rx="8" fill="#3E8FD0"/><rect x="612" y="118" width="24" height="20" rx="8" fill="${C.ink}"/>
      ${steam(580, 92, 0)}${steam(624, 76, 0.750)}${steam(668, 92, 1.500)}
      ${pal('rabbit', { x: 180, y: 232, mouth: 'o', brow: 'up', aL: 22, aR: -100, cls: 'ct-b13-back' })}
      ${bang(404, 132)}`),

    // 4. Dao và kéo rất sắc. Bạn Thỏ không tự cầm. Cần gì, bạn nhờ người lớn giúp.
    svg(`${room('#C9B8F0', '#9480C8')}
      <rect x="556" y="0" width="6" height="40" fill="${C.ink}"/><path d="M526 36h66l20 44H506Z" fill="#FFD23F"/><ellipse cx="559" cy="82" rx="16" ry="9" fill="#FFF3A8"/>
      <rect x="498" y="330" width="18" height="120" fill="#8E5A34"/><rect x="752" y="330" width="18" height="120" fill="#8E5A34"/>
      <path d="M496 240h280l18 86H462Z" fill="#C98F5E"/><rect x="460" y="324" width="336" height="18" rx="8" fill="#B07A4A"/>
      <rect x="548" y="254" width="226" height="62" rx="12" fill="#F3D9A0" stroke="#D9B26A" stroke-width="4"/>
      <path d="M648 268h92q22 0 22 16q0 18-34 18h-80Z" fill="#E6EBF0" stroke="#9AA5B1" stroke-width="3" stroke-linejoin="round"/><path d="M652 275h88" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
      <rect x="562" y="267" width="90" height="28" rx="12" fill="#8E5A34"/><circle cx="588" cy="281" r="4.500" fill="#F3D9A0"/><circle cx="624" cy="281" r="4.500" fill="#F3D9A0"/>
      ${pal('rabbit', { x: 118, y: 232, mouth: 'smile', eyes: 'happy', aL: 10, aR: -58,
        holdR: `<g transform="translate(0,62) rotate(58)"><rect x="-24" y="-52" width="48" height="58" rx="5" fill="#FFD23F" stroke="#E9B81F" stroke-width="3"/><path d="M0 -8C-18-20-11-36 0-27C11-36 18-20 0-8Z" fill="none" stroke="#E8453C" stroke-width="3" stroke-dasharray="5 4"/></g>` })}
      ${pal('rabbit', { role: 'mom', x: 348, y: 212, s: 1.150, front: true, aL: 34, aR: -100, animR: 'ct-sway',
        holdR: `<g transform="translate(0,62) rotate(100)"><g transform="translate(0,24)">${scissors}</g></g>` })}
      ${noTouch(664, 150)}${heart(232, 96)}${sparkle(520, 150, 0.300, '#fff')}`)
  ];
});

/* ---------- Bài 18: Nhẹ nhàng với bạn ---------- */
CT_PART(18, K => {
  const { C, R, SPEC, svg, room, pal, sparkle, heart, bang, tear, win } = K;
  // gấu bông: đồ chơi nhỏ màu nâu, nơ đỏ, bụng có miếng vá — vẽ quanh (0,0), cao khoảng 80
  const TD = { fur: '#A9683A', furD: '#8A5028', pale: '#F6DFB8' };
  const teddy = (s = 1) => `<g transform="scale(${s})">
    <ellipse cx="-12" cy="33" rx="10" ry="9" fill="${TD.furD}"/><ellipse cx="12" cy="33" rx="10" ry="9" fill="${TD.furD}"/>
    <circle cx="-12" cy="35" r="4.500" fill="${TD.pale}"/><circle cx="12" cy="35" r="4.500" fill="${TD.pale}"/>
    <ellipse cx="-21" cy="7" rx="10" ry="7.500" transform="rotate(-28 -21 7)" fill="${TD.furD}"/><ellipse cx="21" cy="7" rx="10" ry="7.500" transform="rotate(28 21 7)" fill="${TD.furD}"/>
    <ellipse cx="0" cy="14" rx="18" ry="20" fill="${TD.fur}"/><ellipse cx="0" cy="18" rx="10" ry="12" fill="${TD.pale}"/>
    <path d="M-4 14l8 8M4 14l-8 8" stroke="${TD.furD}" stroke-width="1.500" stroke-linecap="round"/>
    <circle cx="-14" cy="-34" r="8.500" fill="${TD.fur}"/><circle cx="14" cy="-34" r="8.500" fill="${TD.fur}"/>
    <circle cx="-14" cy="-34" r="4" fill="${TD.pale}"/><circle cx="14" cy="-34" r="4" fill="${TD.pale}"/>
    <circle cx="0" cy="-20" r="18" fill="${TD.fur}"/><ellipse cx="0" cy="-14" rx="9.500" ry="7.500" fill="${TD.pale}"/>
    <circle cx="-7" cy="-24" r="2.600" fill="${C.ink}"/><circle cx="7" cy="-24" r="2.600" fill="${C.ink}"/>
    <ellipse cx="0" cy="-17" rx="3.500" ry="2.500" fill="${C.ink}"/><path d="M-4 -12q4 4 8 0" stroke="${C.ink}" stroke-width="1.600" fill="none" stroke-linecap="round"/>
    <path d="M0 -2l-12-7v14ZM0 -2l12-7v14Z" fill="#E8453C"/><circle cx="0" cy="-2" r="4" fill="#C2332B"/></g>`;
  // tư thế ôm gấu bông trước bụng bằng hai tay (gấu bông nằm giữa hai cánh tay)
  const hug = (kind, o) => pal(kind, Object.assign({ aL: -22, aR: 22,
    holdL: `<g transform="translate(0,62) rotate(22)"><g transform="translate(23,-2)">${teddy(1.250)}</g></g>`,
    extra: `<circle cx="-23" cy="65.500" r="15" fill="${SPEC[kind].fur}"/>` + (o.more || '') }, o));
  const block = (x, y, c, cD, rot = 0) => `<g transform="translate(${x},${y}) rotate(${rot})"><rect x="-19" y="-19" width="38" height="38" rx="7" fill="${c}"/><rect x="-10" y="-10" width="20" height="20" rx="4" fill="${cD}"/></g>`;
  const toyBall = (x, y) => `<g transform="translate(${x},${y})"><circle r="26" fill="#5AB0F0"/><path d="M-26 0q26-16 52 0q-26 16-52 0Z" fill="#FFD23F"/><circle cx="-9" cy="-12" r="5" fill="#fff" opacity="0.600"/></g>`;
  const bunting = `<path d="M0 22Q200 62 400 30Q600 62 800 22" stroke="#B07A4A" stroke-width="4" fill="none"/>
    ${[[60, 32, '#E8453C'], [140, 44, '#FFD23F'], [220, 48, '#5FC46E'], [300, 42, '#5AB0F0'], [380, 32, '#FF9FD0'], [460, 36, '#9B7FE0'], [540, 46, '#E8453C'], [620, 46, '#FFD23F'], [700, 36, '#5FC46E']]
      .map(([x, y, c]) => `<path d="M${x - 20} ${y}h40l-20 36Z" fill="${c}"/>`).join('')}`;
  const smallHeart = (x, y, s, c) => `<g transform="translate(${x},${y}) scale(${s})">${heart(0, 0, c)}</g>`;

  return [
    // 1. Bạn Hổ muốn chơi gấu bông của bạn Heo.
    svg(`${room('#FFF1D6', '#E2B98B')}${bunting}
      ${block(66, 352, '#5FC46E', '#3FA552')}${block(104, 352, '#E8453C', '#C2332B')}${block(86, 314, '#5AB0F0', '#3E8FD0', 8)}${toyBall(716, 344)}
      <circle cx="318" cy="150" r="7" fill="#fff"/><circle cx="340" cy="130" r="11" fill="#fff"/><circle cx="408" cy="100" r="58" fill="#fff"/>
      <g transform="translate(402,106)"><g class="ct-pop">${teddy(1.050)}</g></g>${smallHeart(442, 66, 0.500)}
      ${pal('tiger', { x: 225, y: 232, mouth: 'o', brow: 'up', aL: 10, aR: -62, animR: 'ct-reach' })}
      ${hug('pig', { x: 565, y: 232, eyes: 'happy', cls: 'ct-sway' })}
      ${smallHeart(668, 120, 0.550, '#FF9FD0')}`),
    // 2. Bạn Hổ giật lấy và đẩy bạn Heo. Bạn Heo khóc.
    svg(`${room('#C9D6F2', '#8FA0C8')}
      ${block(56, 372, '#5FC46E', '#3FA552', -20)}${block(746, 366, '#E8453C', '#C2332B', 14)}
      ${bang(432, 92)}
      ${pal('tiger', { x: 262, y: 232, mouth: 'flat', brow: 'angry', front: true, cls: '', aL: 115, aR: -86, animR: 'ct-b18-shove',
        holdL: `<g transform="translate(0,62) rotate(-115)"><g transform="translate(-6,-36)"><g class="ct-shake">${teddy(1.250)}</g></g></g>` })}
      <g transform="translate(438,250)"><g class="ct-flash"><path d="M-24 -20h36M-30 0h50M-24 20h36" stroke="#fff" stroke-width="7" stroke-linecap="round"/></g></g>
      <g transform="translate(604,368)"><g class="ct-b18-totter">${pal('pig', { x: 0, y: -136, mouth: 'sad', brow: 'sad', eyes: 'closed', cls: '', aL: 46, aR: -34,
        extra: tear(-25, 0) + tear(25, 0.800) })}</g></g>`),
    // 3. Cô nói: Tay để ôm, để nắm, không để đánh bạn. Muốn chơi, con hãy hỏi mượn.
    svg(`${room('#CFF0DC', '#9FD3B5')}${win(606, 56)}
      <ellipse cx="400" cy="398" rx="330" ry="34" fill="#FFE08A"/>
      <path d="M302 122l42 44l-14-52Z" fill="#fff"/><ellipse cx="262" cy="92" rx="72" ry="56" fill="#fff"/>
      <g transform="translate(262,84)"><g class="ct-pop"><path d="M0 26C-40-2-26-38 0-16C26-38 40-2 0 26Z" fill="#F26D6D"/></g></g>
      <g transform="translate(262,84)"><g transform="rotate(-38)"><rect x="-50" y="28" width="22" height="20" rx="8" fill="#2BB5A8"/></g><circle cx="-26" cy="32" r="13" fill="${R.fur}" stroke="${R.furD}" stroke-width="2"/>
        <g transform="rotate(38)"><rect x="28" y="28" width="22" height="20" rx="8" fill="#2BB5A8"/></g><circle cx="26" cy="32" r="13" fill="${R.fur}" stroke="${R.furD}" stroke-width="2"/></g>
      ${hug('tiger', { x: 165, y: 256, s: 0.820, mouth: 'sad', brow: 'sad' })}
      ${pal('pig', { x: 648, y: 256, s: 0.820, mouth: 'sad', brow: 'sad', extra: tear(25, 0.400) })}
      ${pal('rabbit', { x: 405, y: 234, s: 0.980, role: 'teacher', aL: 72, animL: 'ct-b18-talk', aR: -52 })}`),
    // 4. Bạn Hổ xin lỗi và hỏi: Cho tớ mượn nhé? Bạn Heo gật đầu. Hai bạn cùng chơi.
    svg(`${room('#E9DDFB', '#C7B2EE')}
      <ellipse cx="400" cy="396" rx="320" ry="36" fill="#FFE08A"/>
      ${block(70, 360, '#5AB0F0', '#3E8FD0', -10)}${toyBall(728, 352)}
      <g transform="translate(400,262)"><g class="ct-bob">${teddy(1.450)}</g></g>
      ${pal('tiger', { x: 268, y: 232, mouth: 'smile', brow: 'sad', aL: 8, aR: -75 })}
      ${pal('pig', { x: 532, y: 232, mouth: 'smile', eyes: 'happy', headCls: 'ct-b18-nod', aL: 75, aR: -8 })}
      ${heart(400, 120)}${smallHeart(330, 76, 0.550, '#FF9FD0')}${smallHeart(474, 72, 0.600, '#FF9FD0')}
      ${sparkle(120, 150, 0)}${sparkle(680, 140, 0.500, '#fff')}${sparkle(150, 262, 0.900, '#fff')}${sparkle(662, 268, 1.300)}`)
  ];
});

