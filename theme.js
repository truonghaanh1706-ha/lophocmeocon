'use strict';
/* Bộ icon & nền trang chủ — dùng chung cho index.html và chon-hinh.html */

// [mã, tên, mô tả]
const ICONSETS = [
  ['twemoji', 'Twemoji', 'Phẳng, nét đơn giản, màu tươi'],
  ['openmoji', 'OpenMoji', 'Nét vẽ tay có viền đen, giống sách tô màu'],
  ['noto', 'Noto (Google)', 'Tròn trịa, mềm mại'],
  ['system', 'Mặc định của máy', 'Tuỳ máy — trên Windows là kiểu 3D bóng']
];
const FONTS = [
  ['baloo', 'Baloo 2', 'Tròn, mập, vui mắt'], ['nunito', 'Nunito', 'Tròn nhẹ, dễ đọc'], ['quicksand', 'Quicksand', 'Thanh, tròn, hiện đại'],
  ['lexend', 'Lexend', 'Rộng rãi, rất rõ nét'], ['mali', 'Mali', 'Như chữ bé viết tay'], ['patrick', 'Patrick Hand', 'Chữ viết tay bút dạ']
];
const BGS = [['forest', 'Rừng mèo'], ['meadow', 'Đồng cỏ'], ['sky', 'Mây trời'], ['garden', 'Vườn hoa'], ['sea', 'Biển xanh'], ['space', 'Vũ trụ'], ['candy', 'Lễ hội'], ['none', 'Không nền']];

const SVG = (() => {
  const at = (svg, style) => svg.replace('<svg', `<svg style="${style}"`);
  const rays = range8 => range8.map(i => { const a = i * Math.PI / 4, c = Math.cos(a), s = Math.sin(a); return `<line x1="${50 + 34 * c}" y1="${50 + 34 * s}" x2="${50 + 46 * c}" y2="${50 + 46 * s}"/>`; }).join('');
  const sun = `<svg viewBox="0 0 100 100"><g stroke="#FFC93C" stroke-width="6" stroke-linecap="round">${rays([0, 1, 2, 3, 4, 5, 6, 7])}</g><circle cx="50" cy="50" r="26" fill="#FFD95A"/><circle cx="41" cy="46" r="3" fill="#8a5a00"/><circle cx="59" cy="46" r="3" fill="#8a5a00"/><path d="M40 56q10 9 20 0" stroke="#8a5a00" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`;
  const cloud = (f = '#fff') => `<svg viewBox="0 0 120 60"><g fill="${f}"><ellipse cx="38" cy="40" rx="34" ry="18"/><ellipse cx="66" cy="30" rx="30" ry="24"/><ellipse cx="90" cy="42" rx="26" ry="15"/></g></svg>`;
  const rainbow = `<svg viewBox="0 0 200 100"><g fill="none" stroke-width="10">${['#F26D6D', '#FFA94D', '#FFD95A', '#69C779', '#5AB0F0', '#9B7FE0'].map((c, i) => `<path d="M${10 + i * 10} 100A${90 - i * 10} ${90 - i * 10} 0 0 1 ${190 - i * 10} 100" stroke="${c}"/>`).join('')}</g></svg>`;
  const flower = c => `<svg viewBox="0 0 40 60"><path d="M20 28V60" stroke="#3FA34D" stroke-width="4"/><path d="M20 46q-10-2-12-10q10 0 12 10" fill="#3FA34D"/><g fill="${c}"><circle cx="20" cy="9" r="7"/><circle cx="31" cy="17" r="7"/><circle cx="27" cy="29" r="7"/><circle cx="13" cy="29" r="7"/><circle cx="9" cy="17" r="7"/></g><circle cx="20" cy="20" r="6" fill="#FFD95A"/></svg>`;
  const tree = `<svg viewBox="0 0 80 110"><rect x="34" y="62" width="12" height="46" rx="4" fill="#9B6B43"/><g fill="#4CB25B"><circle cx="40" cy="34" r="28"/><circle cx="20" cy="52" r="20"/><circle cx="60" cy="52" r="20"/></g><circle cx="30" cy="40" r="4" fill="#F26D6D"/><circle cx="52" cy="50" r="4" fill="#F26D6D"/><circle cx="44" cy="24" r="4" fill="#F26D6D"/></svg>`;
  const wave = c => `<svg viewBox="0 0 400 60" preserveAspectRatio="none"><path d="M0 20Q25 0 50 20T100 20T150 20T200 20T250 20T300 20T350 20T400 20V60H0Z" fill="${c}"/></svg>`;
  const boat = `<svg viewBox="0 0 100 100"><path d="M48 10V70" stroke="#7A5230" stroke-width="4"/><path d="M52 14L88 62H52Z" fill="#fff"/><path d="M44 24L18 62H44Z" fill="#FFD95A"/><path d="M8 70H92L78 92H22Z" fill="#F26D6D"/></svg>`;
  const fish = c => `<svg viewBox="0 0 70 40"><path d="M50 20L68 6V34Z" fill="${c}"/><ellipse cx="30" cy="20" rx="26" ry="15" fill="${c}"/><circle cx="18" cy="16" r="4" fill="#fff"/><circle cx="17" cy="16" r="2" fill="#333"/></svg>`;
  const moon = `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="#FFE9A8"/><circle cx="36" cy="38" r="8" fill="#F2D27E"/><circle cx="62" cy="60" r="11" fill="#F2D27E"/><circle cx="64" cy="30" r="5" fill="#F2D27E"/></svg>`;
  const planet = `<svg viewBox="0 0 120 80"><circle cx="60" cy="40" r="26" fill="#FF9F68"/><path d="M38 30q22 10 44 0" stroke="#F27D52" stroke-width="5" fill="none"/><ellipse cx="60" cy="40" rx="52" ry="11" fill="none" stroke="#FFD95A" stroke-width="5"/></svg>`;
  const rocket = `<svg viewBox="0 0 80 120"><path d="M40 96L30 118L40 110L50 118Z" fill="#FFA94D"/><path d="M40 4C60 26 60 62 54 92H26C20 62 20 26 40 4Z" fill="#fff"/><path d="M40 4C49 14 53 26 55 36H25C27 26 31 14 40 4Z" fill="#F26D6D"/><circle cx="40" cy="54" r="10" fill="#5AB0F0" stroke="#3B2F4A" stroke-width="3"/><path d="M26 70L8 94H26Z" fill="#F26D6D"/><path d="M54 70L72 94H54Z" fill="#F26D6D"/></svg>`;
  const star = c => `<svg viewBox="0 0 50 50"><path d="M25 3l6.5 14 15 2-11 10.500 3 15.500L25 37.500 11.500 45l3-15.500-11-10.500 15-2Z" fill="${c}"/></svg>`;
  const balloon = c => `<svg viewBox="0 0 60 130"><path d="M30 76q-8 22 2 52" stroke="#8a7a99" stroke-width="2" fill="none"/><ellipse cx="30" cy="38" rx="26" ry="34" fill="${c}"/><path d="M24 70h12l-6 8Z" fill="${c}"/><ellipse cx="20" cy="24" rx="6" ry="10" fill="#fff" opacity=".45"/></svg>`;
  const bird = `<svg viewBox="0 0 40 16"><path d="M2 12Q11 1 20 11Q29 1 38 12" stroke="#5B6B8C" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`;
  const fly = (a, b) => `<svg viewBox="0 0 60 50"><g><ellipse cx="18" cy="17" rx="15" ry="13" fill="${a}"/><ellipse cx="42" cy="17" rx="15" ry="13" fill="${a}"/><ellipse cx="20" cy="36" rx="10" ry="9" fill="${b}"/><ellipse cx="40" cy="36" rx="10" ry="9" fill="${b}"/></g><rect x="27" y="10" width="6" height="34" rx="3" fill="#3B2F4A"/><path d="M29 11Q24 2 19 3M31 11Q36 2 41 3" stroke="#3B2F4A" stroke-width="2" fill="none"/></svg>`;
  const tulip = c => `<svg viewBox="0 0 40 70"><path d="M20 30V70" stroke="#3FA34D" stroke-width="4"/><path d="M20 56q-12-4-14-16q12 2 14 16M20 50q12-4 14-16q-12 2-14 16" fill="#55B95F"/><path d="M8 10l6 8 6-14 6 14 6-8v12a12 12 0 0 1-24 0Z" fill="${c}"/></svg>`;
  const cat = `<svg viewBox="0 0 120 110"><path d="M18 50L22 6L52 30Z" fill="#FFA94D"/><path d="M26 40L28 16L44 30Z" fill="#FFC9A8"/><path d="M102 50L98 6L68 30Z" fill="#FFA94D"/><path d="M94 40L92 16L76 30Z" fill="#FFC9A8"/>`
    + `<ellipse cx="60" cy="62" rx="50" ry="42" fill="#FFB466"/><path d="M60 22v14M48 24l3 12M72 24l-3 12" stroke="#E8873A" stroke-width="5" stroke-linecap="round"/>`
    + `<ellipse cx="42" cy="60" rx="7" ry="9" fill="#3B2F4A"/><ellipse cx="78" cy="60" rx="7" ry="9" fill="#3B2F4A"/><circle cx="44" cy="57" r="2.5" fill="#fff"/><circle cx="80" cy="57" r="2.5" fill="#fff"/>`
    + `<ellipse cx="60" cy="82" rx="20" ry="14" fill="#FFF3E6"/><path d="M55 74h10l-5 6z" fill="#F26D6D"/><path d="M60 80q0 7-7 7M60 80q0 7 7 7" stroke="#3B2F4A" stroke-width="2.5" fill="none" stroke-linecap="round"/>`
    + `<ellipse cx="28" cy="76" rx="8" ry="5" fill="#FF8F8F" opacity=".5"/><ellipse cx="92" cy="76" rx="8" ry="5" fill="#FF8F8F" opacity=".5"/>`
    + `<path d="M6 70l24 4M6 82l24-2M114 70l-24 4M114 82l-24-2" stroke="#3B2F4A" stroke-width="2" stroke-linecap="round"/></svg>`;
  return { cat, at, sun, cloud, rainbow, bird, fly, tulip, flower, tree, wave, boat, fish, moon, planet, rocket, star, balloon };
})();

/* ---------- Linh vật mèo trên đầu trang chủ: bố mẹ chọn mẫu trong ⚙️ ----------
   Kiểu chibi: đầu to, thân ngồi, lông có đổ bóng, mắt to long lanh. Mỗi mẫu = bảng màu + phụ kiện. */
const MHEAD = 'M20 70C18 40 40 24 70 24C100 24 122 40 120 70C123 75 118 79 121 84C112 104 92 110 70 110C48 110 28 104 19 84C22 79 17 75 20 70Z';
const MBODY = 'M40 142C36 114 50 100 70 100C90 100 104 114 100 142Z';
const kitty = o => {
  const id = o.id, f = o.fur, ol = o.ol, ink = o.ink || '#3B2F4A', iris = o.iris || '#6B5A80', paw = o.paw || f, wh = o.whisk || ol;
  const pawAt = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="8.5" ry="7.5" fill="${paw}" stroke="${ol}" stroke-width="2.5"/>`;
  const eye = (x, dy = 0, star) => `<ellipse cx="${x}" cy="70" rx="10" ry="12.5" fill="#2B2238"/><ellipse cx="${x}" cy="${74 + dy}" rx="7.5" ry="8" fill="${iris}"/><ellipse cx="${x}" cy="${73 + dy}" rx="4" ry="5.5" fill="#2B2238"/>` + (star ? `<path transform="translate(${x + 2} ${66 + dy})" d="M0-6l1.8 4.2 4.2 1.8-4.2 1.8L0 6l-1.8-4.2-4.2-1.8 4.2-1.8Z" fill="#fff"/>` : `<circle cx="${x + 4}" cy="${65 + dy}" r="4.2" fill="#fff"/>`) + `<circle cx="${x - 3.5}" cy="${77 + dy}" r="2" fill="#fff"/>`;
  const arc = (x, up) => `<path d="M${x - 9} ${up ? 74 : 68}q9 ${up ? -12 : 9} 18 0" stroke="${o.lineEye || '#2B2238'}" stroke-width="4.2" fill="none" stroke-linecap="round"/>`;
  const E = o.eyes || 'open';
  const eyesH = E === 'happy' ? arc(50, 1) + arc(90, 1) : E === 'closed' ? arc(50) + arc(90) : E === 'wink' ? eye(50) + arc(90, 1) : E === 'up' ? eye(50, -4) + eye(90, -4) : E === 'star' ? eye(50, 0, 1) + eye(90, 0, 1) : eye(50) + eye(90);
  const M = o.mouth || 'w';
  const mouthH = M === 'open' ? `<path d="M61 89.5q9 14 18 0Z" fill="#B8434F" stroke="${ink}" stroke-width="2" stroke-linejoin="round"/><path d="M65 95q5 4 10 0q-5-3-10 0Z" fill="#FF8FA3"/>` : M === 'o' ? `<ellipse cx="70" cy="94" rx="3.6" ry="4.6" fill="#B8434F" stroke="${ink}" stroke-width="1.6"/>` : M === 'small' ? `<path d="M65 93q5 2.5 10 0" stroke="${ink}" stroke-width="2.3" fill="none" stroke-linecap="round"/>` : `<path d="M70 89.5q-3 5.5-7.5 2.5M70 89.5q3 5.5 7.5 2.5" stroke="${ink}" stroke-width="2.3" fill="none" stroke-linecap="round"/>`;
  const ears = `<path d="M30 52L27 12Q28 5 35 9L62 30Z" fill="${o.earL || f}" stroke="${ol}" stroke-width="3" stroke-linejoin="round"/><path d="M35 43L33 18L52 31Z" fill="url(#gi-${id})"/>`
    + `<path d="M110 52L113 12Q112 5 105 9L78 30Z" fill="${o.earR || f}" stroke="${ol}" stroke-width="3" stroke-linejoin="round"/><path d="M105 43L107 18L88 31Z" fill="url(#gi-${id})"/>`;
  return `<svg viewBox="0 0 140 150"><defs>
    <radialGradient id="gf-${id}" cx=".35" cy=".28" r=".9"><stop offset="0" stop-color="${o.hi || '#fff'}"/><stop offset=".6" stop-color="${f}"/></radialGradient>
    <linearGradient id="gi-${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${o.inner || '#FFB8C8'}"/><stop offset="1" stop-color="${o.inner2 || '#FFD9E2'}"/></linearGradient>
    <clipPath id="ch-${id}"><path d="${MHEAD}"/></clipPath><clipPath id="cb-${id}"><path d="${MBODY}"/></clipPath></defs>
    ${o.back || ''}
    <path d="M98 136C124 136 134 112 126 96C122 88 113 90 115 98" stroke="${ol}" stroke-width="15" fill="none" stroke-linecap="round"/>
    <path d="M98 136C124 136 134 112 126 96C122 88 113 90 115 98" stroke="${o.tail || f}" stroke-width="9.5" fill="none" stroke-linecap="round"/>
    <path d="${MBODY}" fill="${o.body || `url(#gf-${id})`}" stroke="${ol}" stroke-width="3"/>
    <g clip-path="url(#cb-${id})"><ellipse cx="70" cy="128" rx="18" ry="15" fill="${o.belly || o.muz}"/>${o.bodyPatch || ''}</g>
    <ellipse cx="53" cy="141" rx="12" ry="7" fill="${paw}" stroke="${ol}" stroke-width="3"/><ellipse cx="87" cy="141" rx="12" ry="7" fill="${paw}" stroke="${ol}" stroke-width="3"/>
    ${o.mid || ''}${ears}
    <path d="${MHEAD}" fill="url(#gf-${id})"/><g clip-path="url(#ch-${id})">${o.patch || ''}</g>
    <path d="${MHEAD}" fill="none" stroke="${ol}" stroke-width="3"/>
    <ellipse cx="70" cy="90" rx="16" ry="11" fill="${o.muz}"/>
    ${eyesH}${o.brow ? `<path d="M39 52l14-5M101 52l-14-5" stroke="${ol}" stroke-width="3.5" stroke-linecap="round"/>` : ''}${o.lash ? `<path d="M41 63l-6-4M40 69l-7-1M99 63l6-4M100 69l7-1" stroke="${ink}" stroke-width="2.4" stroke-linecap="round"/>` : ''}
    <ellipse cx="34" cy="88" rx="9" ry="5.5" fill="#FF7FA2" opacity=".45"/><ellipse cx="106" cy="88" rx="9" ry="5.5" fill="#FF7FA2" opacity=".45"/>
    <path d="M65.5 84h9q-4.5 6-4.5 6q0 0-4.5-6Z" fill="#F2718A" stroke="#E05A78" stroke-width="1" stroke-linejoin="round"/>
    ${mouthH}
    <path d="M22 81l-15-3M22 89l-15 2M118 81l15-3M118 89l15 2" stroke="${wh}" stroke-width="2.2" stroke-linecap="round"/>
    ${o.hands !== undefined ? o.hands(f, ol, paw) : pawAt(57, 112) + pawAt(83, 112)}
    ${o.top || ''}${o.extra || ''}</svg>`;
};
const TABBY = c => `<path d="M70 26v12M59 28l2.5 10M81 28l-2.5 10" stroke="${c}" stroke-width="4.5" stroke-linecap="round"/><path d="M17 66h13M17 75h9M123 66h-13M123 75h-9" stroke="${c}" stroke-width="4.5" stroke-linecap="round"/>`;
const BOOK = (f, ol) => `<path d="M42 112L70 118V140L42 134Z" fill="#fff" stroke="#5AB0F0" stroke-width="3" stroke-linejoin="round"/><path d="M98 112L70 118V140L98 134Z" fill="#fff" stroke="#5AB0F0" stroke-width="3" stroke-linejoin="round"/>
  <path d="M48 120l16 3M48 126l16 3M76 123l16-3M76 129l10-2" stroke="#C9D6E8" stroke-width="2.2" stroke-linecap="round"/>
  <ellipse cx="44" cy="122" rx="8" ry="7" fill="${f}" stroke="${ol}" stroke-width="2.5"/><ellipse cx="96" cy="122" rx="8" ry="7" fill="${f}" stroke="${ol}" stroke-width="2.5"/>`;
const WAVE = (f, ol, paw) => `<ellipse cx="57" cy="112" rx="8.5" ry="7.5" fill="${paw}" stroke="${ol}" stroke-width="2.5"/>
  <path d="M90 108Q108 102 114 88" stroke="${ol}" stroke-width="15" fill="none" stroke-linecap="round"/><path d="M90 108Q108 102 114 88" stroke="${paw}" stroke-width="10" fill="none" stroke-linecap="round"/>
  <ellipse cx="115" cy="84" rx="10" ry="9" fill="${paw}" stroke="${ol}" stroke-width="2.5"/><circle cx="115" cy="86" r="3" fill="#FFB8C8"/><circle cx="110" cy="80" r="1.8" fill="#FFB8C8"/><circle cx="115" cy="78" r="1.8" fill="#FFB8C8"/><circle cx="120" cy="80" r="1.8" fill="#FFB8C8"/>`;
const MASCOT_DEF = {
  hoc: { fur: '#FFB25E', hi: '#FFE6C2', ol: '#D9802F', muz: '#FFF4E6', iris: '#9A6230', patch: TABBY('#EC8C38'), hands: BOOK,
    top: `<g fill="none" stroke="#7A5BCF" stroke-width="3"><circle cx="50" cy="71" r="15"/><circle cx="90" cy="71" r="15"/><path d="M65 70h10"/></g>
      <g transform="rotate(-8 70 22)"><path d="M70 2L118 17L70 32L22 17Z" fill="#3B2F4A"/><path d="M48 20h44v12q-22 7-44 0Z" fill="#2B2238"/><path d="M70 17L111 23V43" stroke="#FFD95A" stroke-width="3" fill="none"/><circle cx="111" cy="46" r="5" fill="#FFD95A"/></g>` },
  cam: { fur: '#FFB25E', hi: '#FFE6C2', ol: '#D9802F', muz: '#FFF4E6', iris: '#9A6230', patch: TABBY('#EC8C38'), hands: WAVE },
  trang: { fur: '#FFFFFF', hi: '#FFFFFF', ol: '#D3C4E4', muz: '#FFF7FB', iris: '#4FA8E8', lash: true, belly: '#FFF0F6',
    top: `<g transform="translate(104 24) rotate(18)"><path d="M0 0L-19 -12Q-23 0 -19 12Z" fill="#FF7EB6" stroke="#E2558F" stroke-width="2"/><path d="M0 0L19 -12Q23 0 19 12Z" fill="#FF7EB6" stroke="#E2558F" stroke-width="2"/><circle r="6" fill="#FF4F98"/></g>` },
  muop: { fur: '#BCB7CE', hi: '#ECEAF3', ol: '#7F7996', muz: '#F3F1F8', iris: '#6CC24A', patch: TABBY('#8B85A3'), bodyPatch: '<path d="M44 112h10M42 122h9M96 112h-10M98 122h-9" stroke="#8B85A3" stroke-width="4" stroke-linecap="round"/>',
    mid: `<path d="M42 102q28 14 56 0v11q-28 14-56 0Z" fill="#F26D6D" stroke="#C94A4A" stroke-width="2.5"/><path d="M52 106v11M62 108v11M72 108v11M82 107v11M92 104v10" stroke="#fff" stroke-width="3" opacity=".7"/><path d="M84 112l6 22h10l-4-22Z" fill="#F26D6D" stroke="#C94A4A" stroke-width="2.5"/>` },
  den: { fur: '#3B3450', hi: '#6E6488', ol: '#221D31', inner: '#C79AD6', inner2: '#8E6AA6', muz: '#5B5274', iris: '#F5C518', ink: '#F4EEFF', whisk: '#CFC6E2', belly: '#4C4463',
    mid: `<path d="M44 104q26 12 52 0" stroke="#E5484D" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="70" cy="114" r="7" fill="#FFD43B" stroke="#C99A12" stroke-width="2"/><path d="M66 115h8" stroke="#C99A12" stroke-width="2"/>` },
  tam: { fur: '#FFFFFF', ol: '#D3C4E4', muz: '#FFF7FB', iris: '#E39B2E', earL: '#FFA94D', earR: '#3B3450',
    patch: `<ellipse cx="28" cy="46" rx="34" ry="28" fill="#FFA94D"/><ellipse cx="110" cy="52" rx="26" ry="22" fill="#3B3450"/><ellipse cx="76" cy="30" rx="10" ry="7" fill="#FFA94D"/>`,
    bodyPatch: '<ellipse cx="94" cy="120" rx="12" ry="10" fill="#FFA94D"/><ellipse cx="46" cy="132" rx="9" ry="8" fill="#3B3450"/>', tail: '#FFA94D',
    top: `<g transform="translate(36 28)">${[0, 72, 144, 216, 288].map(a => `<ellipse cx="0" cy="-8" rx="6" ry="8" fill="#FF9FD0" stroke="#E2558F" stroke-width="1.5" transform="rotate(${a})"/>`).join('')}<circle r="5" fill="#FFD95A"/></g>` },
  congchua: { fur: '#F1E3FF', hi: '#FFFFFF', ol: '#B395D8', inner: '#FFB8D8', muz: '#FFF9FF', iris: '#A452D0', lash: true, belly: '#FFF2FB',
    mid: `<path d="M48 102q22 10 44 0l2 8q-24 12-48 0Z" fill="#FFD95A" stroke="#D9A82E" stroke-width="2"/><circle cx="70" cy="110" r="4" fill="#FF6FA8"/>`,
    top: `<path d="M46 30L50 8L60 20L70 2L80 20L90 8L94 30Z" fill="#FFD43B" stroke="#D9A82E" stroke-width="2.5" stroke-linejoin="round"/><circle cx="70" cy="22" r="4" fill="#FF4F98"/><circle cx="56" cy="25" r="3" fill="#5AB0F0"/><circle cx="84" cy="25" r="3" fill="#5AB0F0"/><circle cx="50" cy="8" r="2.5" fill="#FFF3B0"/><circle cx="70" cy="2" r="2.5" fill="#FFF3B0"/><circle cx="90" cy="8" r="2.5" fill="#FFF3B0"/>` },
  vutru: { fur: '#ECEAF2', hi: '#FFFFFF', ol: '#9890B0', muz: '#FFFFFF', iris: '#4F7BE8', body: '#F7F8FF', belly: '#E3E8FF', paw: '#C9D2F0',
    bodyPatch: '<rect x="56" y="114" width="28" height="16" rx="4" fill="#5AB0F0"/><circle cx="63" cy="122" r="3" fill="#F26D6D"/><circle cx="72" cy="122" r="3" fill="#FFD95A"/><circle cx="81" cy="122" r="3" fill="#69C779"/>',
    top: `<circle cx="70" cy="66" r="60" fill="#BFE6FF" fill-opacity=".16" stroke="#9FD3F5" stroke-width="4"/><path d="M28 44q12-26 40-30" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".9"/><path d="M70 6v-4" stroke="#9FD3F5" stroke-width="3"/><circle cx="70" cy="2" r="0"/><g transform="translate(112 20)"><path d="M0-9l2.6 6 6.4.6-4.9 4.3 1.5 6.3L0 4.9l-5.6 3.3 1.5-6.3-4.9-4.3 6.4-.6Z" fill="#FFD43B"/></g>` },
  hoasi: { fur: '#FFD27A', hi: '#FFF1C9', ol: '#CC952B', muz: '#FFF8E6', iris: '#8A5A2B', patch: TABBY('#F2B24A'),
    bodyPatch: '<circle cx="50" cy="114" r="3.5" fill="#5AB0F0"/><circle cx="90" cy="128" r="3.5" fill="#F26D6D"/><circle cx="84" cy="110" r="3" fill="#69C779"/>',
    hands: (f, ol, paw) => `<ellipse cx="57" cy="112" rx="8.5" ry="7.5" fill="${paw}" stroke="${ol}" stroke-width="2.5"/><g transform="rotate(28 92 108)"><rect x="89" y="82" width="7" height="32" rx="3.5" fill="#B07A45" stroke="#86592E" stroke-width="1.5"/><rect x="89" y="80" width="7" height="6" fill="#C9CDD8"/><path d="M89 80q3.5-14 7 0Z" fill="#9B7FE0"/></g><ellipse cx="85" cy="112" rx="8.5" ry="7.5" fill="${paw}" stroke="${ol}" stroke-width="2.5"/>`,
    top: `<g transform="rotate(-16 70 26)"><ellipse cx="68" cy="27" rx="40" ry="13" fill="#E5484D" stroke="#B5333A" stroke-width="3"/><path d="M40 30q28 10 56 0" stroke="#B5333A" stroke-width="2" fill="none" opacity=".6"/><path d="M68 14v-6" stroke="#B5333A" stroke-width="4" stroke-linecap="round"/></g>` },
  bacha: { fur: '#BDEFDF', hi: '#F2FFFA', ol: '#5ABF9E', inner: '#FFC2D6', muz: '#F5FFFB', iris: '#2F9C7E', belly: '#E8FFF7',
    top: `<path d="M17 66C14 16 126 16 123 66" stroke="#7A5BCF" stroke-width="7" fill="none" stroke-linecap="round"/><rect x="8" y="58" width="18" height="30" rx="8" fill="#9B7FE0" stroke="#7A5BCF" stroke-width="3"/><rect x="114" y="58" width="18" height="30" rx="8" fill="#9B7FE0" stroke="#7A5BCF" stroke-width="3"/>
      <g fill="#7A5BCF"><path d="M126 22v14a5 4 0 1 1-2.5-3.5V24l8-2v10a5 4 0 1 1-2.5-3.5V20Z"/><path d="M10 30v10a4 3.4 0 1 1-2-3V30Z"/></g>` },
  xiem: { fur: '#F7EBD9', hi: '#FFFBF3', ol: '#B48E6A', muz: '#9C7660', iris: '#4FA8E8', earL: '#7A5640', earR: '#7A5640', paw: '#7A5640', tail: '#7A5640', inner: '#E8A9A0', inner2: '#C98A80', belly: '#FFF7EC',
    patch: `<ellipse cx="70" cy="88" rx="30" ry="25" fill="#8A6550" opacity=".85"/>`, ink: '#3B2F4A' },
  balo: { fur: '#FFE7A3', hi: '#FFF8DE', ol: '#D4A93F', muz: '#FFFBEC', iris: '#8A5A2B', patch: TABBY('#F2C14E'),
    back: `<rect x="28" y="104" width="84" height="36" rx="14" fill="#5AB0F0" stroke="#3D8BD0" stroke-width="3"/><rect x="24" y="116" width="12" height="18" rx="5" fill="#3D8BD0"/>`,
    mid: `<path d="M53 103v32M87 103v32" stroke="#3D8BD0" stroke-width="6" stroke-linecap="round"/><circle cx="53" cy="122" r="3" fill="#FFD95A"/><circle cx="87" cy="122" r="3" fill="#FFD95A"/>`,
    top: `<path d="M34 34Q70 4 106 34Z" fill="#F26D6D" stroke="#C94A4A" stroke-width="3" stroke-linejoin="round"/><path d="M96 32q24 0 26 8q-14 2-28-2Z" fill="#F26D6D" stroke="#C94A4A" stroke-width="3" stroke-linejoin="round"/><circle cx="70" cy="14" r="4" fill="#C94A4A"/>` }
};
const MASCOTS = [['hoc', 'Mèo học trò'], ['balo', 'Mèo đi học'], ['cam', 'Mèo cam vẫy tay'], ['trang', 'Mèo trắng nơ hồng'], ['congchua', 'Mèo công chúa'], ['tam', 'Mèo tam thể'],
  ['muop', 'Mèo mướp quàng khăn'], ['xiem', 'Mèo Xiêm'], ['den', 'Mèo đen chuông vàng'], ['bacha', 'Mèo bạc hà nghe nhạc'], ['hoasi', 'Mèo họa sĩ'], ['vutru', 'Mèo phi hành gia']];
const mascot = id => kitty(Object.assign({ id: MASCOT_DEF[id] ? id : 'hoc' }, MASCOT_DEF[id] || MASCOT_DEF.hoc));

/* ---------- Bộ tư thế của "Mèo đi học" (linh vật chính, xuất hiện khắp các màn hình) ---------- */
const POSE_ARM = (ol, paw) => (sx, sy, x, y) => `<path d="M${sx} ${sy}L${x} ${y}" stroke="${ol}" stroke-width="15" stroke-linecap="round"/><path d="M${sx} ${sy}L${x} ${y}" stroke="${paw}" stroke-width="10" stroke-linecap="round"/><ellipse cx="${x}" cy="${y}" rx="8.5" ry="7.5" fill="${paw}" stroke="${ol}" stroke-width="2.5"/>`;
const PAW = (ol, paw) => (x, y) => `<ellipse cx="${x}" cy="${y}" rx="8.5" ry="7.5" fill="${paw}" stroke="${ol}" stroke-width="2.5"/>`;
const SVT = (x, y, s, c, txt, a = 'middle') => `<text x="${x}" y="${y}" text-anchor="${a}" font-family="Nunito, 'Baloo 2', sans-serif" font-weight="900" font-size="${s}" fill="${c}">${txt}</text>`;
const SPARK = (x, y, s, c) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0-10l3 7 7 3-7 3-3 7-3-7-7-3 7-3Z" fill="${c}"/>`;
const POSES = {
  chao: { name: 'Chào bạn', mouth: 'open', hands: WAVE },
  hocso: { name: 'Học số', hands: (f, ol, paw) => `<rect x="40" y="104" width="60" height="34" rx="8" fill="#fff" stroke="#5AB0F0" stroke-width="3"/>${SVT(56, 130, 22, '#F26D6D', '1')}${SVT(70, 130, 22, '#5AB0F0', '2')}${SVT(84, 130, 22, '#69C779', '3')}${PAW(ol, paw)(40, 118)}${PAW(ol, paw)(100, 118)}` },
  luyentap: { name: 'Luyện tập', eyes: 'wink', hands: (f, ol, paw) => `<g transform="rotate(-8 60 124)"><rect x="34" y="108" width="46" height="34" rx="4" fill="#fff" stroke="#C9D6E8" stroke-width="2.5"/><path d="M41 119h28M41 127h20" stroke="#C9D6E8" stroke-width="2.5"/><path d="M60 132l5 5 10-12" stroke="#43C16B" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>${PAW(ol, paw)(40, 128)}<g transform="rotate(35 98 112)"><rect x="94" y="86" width="9" height="34" rx="2" fill="#FFD95A" stroke="#D9A82E" stroke-width="1.5"/><rect x="94" y="82" width="9" height="7" rx="2" fill="#FF9FD0"/><path d="M94 120h9l-4.5 9Z" fill="#F4C7A0"/><path d="M97 125.5h3l-1.5 3.5Z" fill="#3B2F4A"/></g>${PAW(ol, paw)(92, 114)}` },
  tuduy: { name: 'Tư duy', mouth: 'o', hands: (f, ol, paw) => `${PAW(ol, paw)(57, 112)}<path d="M112 104l12 14" stroke="#7A5BCF" stroke-width="7" stroke-linecap="round"/><circle cx="104" cy="94" r="15" fill="#DFF3FF" fill-opacity=".6" stroke="#7A5BCF" stroke-width="5"/><path d="M96 88q4-5 10-4" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>${POSE_ARM(ol, paw)(84, 110, 114, 108)}` },
  congtru: { name: 'Cộng trừ', hands: (f, ol, paw) => `<rect x="38" y="104" width="64" height="38" rx="5" fill="#B07A45"/><rect x="43" y="109" width="54" height="28" rx="3" fill="#2F6B4F"/>${SVT(70, 130, 19, '#fff', '1+1=2')}${PAW(ol, paw)(42, 108)}${PAW(ol, paw)(98, 108)}` },
  tienganh: { name: 'Tiếng Anh', mouth: 'open', hands: (f, ol, paw) => BOOK(f, ol) + SVT(56, 131, 13, '#F26D6D', 'A') + SVT(84, 131, 13, '#5AB0F0', 'B'),
    extra: `<path d="M110 22h22q6 0 6 6v12q0 6-6 6h-12l-6 7v-7h-4q-6 0-6-6V28q0-6 6-6Z" fill="#fff" stroke="#5AB0F0" stroke-width="2.5"/>${SVT(121, 40, 14, '#3D8BD0', 'Hi!')}` },
  kynang: { name: 'Kỹ năng sống', eyes: 'happy', hands: (f, ol, paw) => `${PAW(ol, paw)(57, 112)}<path d="M126 148v-14" stroke="#4E9A4A" stroke-width="3"/><path d="M126 138q-10-2-12-10q10 0 12 10ZM126 136q8-6 14-2q-6 8-14 2Z" fill="#69C779"/><g fill="#5AB0F0"><circle cx="128" cy="118" r="2"/><circle cx="132" cy="124" r="2"/><circle cx="126" cy="126" r="1.8"/></g><path d="M112 104l16 8" stroke="#3FA34D" stroke-width="5" stroke-linecap="round"/><rect x="90" y="98" width="26" height="20" rx="6" fill="#69C779" stroke="#3FA34D" stroke-width="2.5"/><path d="M94 98q9-12 18 0" stroke="#3FA34D" stroke-width="3" fill="none"/>${PAW(ol, paw)(90, 112)}` },
  game: { name: 'Trò chơi', eyes: 'happy', mouth: 'open', hands: (f, ol, paw) => `<rect x="42" y="106" width="56" height="28" rx="14" fill="#7A5BCF" stroke="#5B3FA8" stroke-width="2.5"/><path d="M54 120h10M59 115v10" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/><circle cx="80" cy="116" r="3.5" fill="#FFD95A"/><circle cx="87" cy="122" r="3.5" fill="#F26D6D"/>${PAW(ol, paw)(46, 124)}${PAW(ol, paw)(94, 124)}` },
  dung: { name: 'Đúng rồi!', eyes: 'happy', mouth: 'open', hands: (f, ol, paw) => POSE_ARM(ol, paw)(56, 110, 22, 88) + POSE_ARM(ol, paw)(84, 110, 118, 88),
    extra: SPARK(14, 50, 1, '#FFD43B') + SPARK(128, 52, .8, '#FF9FD0') + SPARK(20, 124, .7, '#5AB0F0') + SPARK(124, 130, .8, '#69C779') },
  sai: { name: 'Thử lại nhé', eyes: 'up', mouth: 'small', brow: true, hands: (f, ol, paw) => `${PAW(ol, paw)(57, 112)}${POSE_ARM(ol, paw)(84, 112, 80, 106)}`, extra: SVT(124, 44, 30, '#9B7FE0', '?') },
  sao: { name: 'Sao vàng', eyes: 'star', mouth: 'open', hands: (f, ol, paw) => `<path transform="translate(70 120)" d="M0-24l7 14 15 2-11 11 3 15-14-7-14 7 3-15-11-11 15-2Z" fill="#FFD43B" stroke="#E0A800" stroke-width="3" stroke-linejoin="round"/><path d="M64 112l3 3" stroke="#fff" stroke-width="3" stroke-linecap="round"/>${PAW(ol, paw)(46, 118)}${PAW(ol, paw)(94, 118)}`, extra: SPARK(22, 52, .8, '#FFD43B') + SPARK(120, 48, .7, '#FFD43B') },
  cup: { name: 'Cúp vàng', eyes: 'happy', mouth: 'open', hands: (f, ol, paw) => `<path d="M52 104h36v10q0 18-18 18q-18 0-18-18Z" fill="#FFD43B" stroke="#E0A800" stroke-width="3"/><path d="M52 108q-12 0-10 10q2 6 12 6M88 108q12 0 10 10q-2 6-12 6" stroke="#E0A800" stroke-width="3.5" fill="none"/><rect x="64" y="131" width="12" height="7" fill="#E0A800"/><rect x="56" y="137" width="28" height="7" rx="2" fill="#B07A45"/><path d="M60 110q2 10 8 14" stroke="#FFF3B0" stroke-width="3" fill="none" stroke-linecap="round"/>${PAW(ol, paw)(46, 116)}${PAW(ol, paw)(94, 116)}`, extra: SPARK(22, 52, .8, '#FFD43B') + SPARK(122, 56, .9, '#FF9FD0') },
  ngu: { name: 'Ngủ ngon', eyes: 'closed', mouth: 'small', hands: (f, ol, paw) => `<ellipse cx="70" cy="128" rx="34" ry="12" fill="#C9B8FF" stroke="#9B7FE0" stroke-width="2.5"/>${PAW(ol, paw)(58, 118)}${PAW(ol, paw)(82, 118)}`, extra: SVT(112, 50, 16, '#9B7FE0', 'z') + SVT(122, 36, 21, '#9B7FE0', 'z') + SVT(132, 18, 26, '#9B7FE0', 'Z') },
  tim: { name: 'Thương con', eyes: 'happy', hands: (f, ol, paw) => `<path transform="translate(70 116)" d="M0 22C-26 6-24-14-12-16C-6-17-2-13 0-9C2-13 6-17 12-16C24-14 26 6 0 22Z" fill="#FF6F9C" stroke="#E2457A" stroke-width="3"/><path d="M58 108q4-3 7 0" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>${PAW(ol, paw)(50, 114)}${PAW(ol, paw)(90, 114)}`, extra: `<path transform="translate(122 40) scale(.45)" d="M0 22C-26 6-24-14-12-16C-6-17-2-13 0-9C2-13 6-17 12-16C24-14 26 6 0 22Z" fill="#FF9FC0"/>` },
  doc: { name: 'Đọc sách', hands: BOOK }
};
const POSE_BASE = Object.assign({}, MASCOT_DEF.balo);
/* ---------- Đội mèo siêu nhân: mỗi bạn giữ một môn (hình các ô trang chủ), cũng chọn được làm linh vật ---------- */
const HERO_CAPE = (c, d) => `<path d="M46 100Q16 116 4 146Q22 139 37 147Q53 139 70 147Q87 139 103 147Q118 139 136 146Q124 116 94 100Z" fill="${c}" stroke="${d}" stroke-width="3" stroke-linejoin="round"/>`;
const HERO_TIE = (c, d) => `<path d="M45 103q25 13 50 0" stroke="${d}" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M45 103q25 13 50 0" stroke="${c}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
const HERO_MASK = c => `<path d="M14 60Q42 46 70 60Q98 46 126 60Q124 92 94 89Q78 88 70 78Q62 88 46 89Q16 92 14 60Z" fill="${c}"/><ellipse cx="50" cy="70" rx="13" ry="15" fill="#fff"/><ellipse cx="90" cy="70" rx="13" ry="15" fill="#fff"/>`;
const HERO_FIST = (f, ol, paw) => PAW(ol, paw)(41, 119) + POSE_ARM(ol, paw)(92, 112, 117, 92) + `<circle cx="118" cy="90" r="9.5" fill="${paw}" stroke="${ol}" stroke-width="2.5"/>`;
const HERO_STAR = 'M0-10l3 6.500 7 1-5 5 1.200 7-6.200-3.400-6.200 3.400 1.200-7-5-5 7-1Z';
// [mã, tên, lông, viền, áo + choàng, viền choàng, mặt nạ, găng, mắt, huy hiệu trên ngực (tâm 0,0)]
const HEROES = [
  ['learn', 'Siêu nhân Số', '#FFE7A3', '#D4A93F', '#F0573E', '#C23A25', '#3D8BD0', '#5AB0F0', '#8A5A2B', () => SVT(0, 5, 13, '#F0573E', '123')],
  ['abc', 'Siêu nhân Chữ', '#FFFFFF', '#C9B8DC', '#F5A623', '#C97F0E', '#8E6FD8', '#B79CF0', '#4FA8E8', () => SVT(0, 5, 13, '#C97F0E', 'ABC')],
  ['practice', 'Siêu nhân Tinh Mắt', '#FFB25E', '#D9802F', '#1FA38F', '#137766', '#FFD23F', '#FFE38A', '#9A6230', () => '<circle r="10" fill="#F26D6D"/><circle r="6.500" fill="#fff"/><circle r="3.200" fill="#F26D6D"/>'],
  ['logic', 'Siêu nhân Tia Chớp', '#BCB7CE', '#7F7996', '#7A5BCF', '#563A9F', '#FFD23F', '#FFE38A', '#6CC24A', () => '<path d="M3-11L-8 2h6l-3 10L8-3H2Z" fill="#FFC21A" stroke="#D99A00" stroke-width="1.500" stroke-linejoin="round"/>'],
  ['math', 'Siêu nhân Cộng Trừ', '#F7EBD9', '#B48E6A', '#DB4537', '#A32C20', '#69C779', '#8FE09C', '#4FA8E8', () => '<path d="M-10-3h8M-6-7v8M3 4h7" stroke="#DB4537" stroke-width="3.600" stroke-linecap="round"/>'],
  ['english', 'Siêu nhân Trái Đất', '#BDEFDF', '#5ABF9E', '#2E86E0', '#1C5FA8', '#FF9FD0', '#FFC2E0', '#2F9C7E', () => '<circle r="10.500" fill="#5AB0F0"/><path d="M-8-5q5-6 9-3q0 5-5 5q0 5-4 3ZM2 1q6-3 8 1q-2 6-6 7q-3-4-2-8Z" fill="#5FC46E"/>'],
  ['life', 'Siêu nhân Trái Tim', '#FFD9E4', '#DE8CA8', '#EC6FA0', '#B9447A', '#E0508C', '#FFFFFF', '#A452D0', () => '<path transform="scale(.46)" d="M0 22C-26 6-24-14-12-16C-6-17-2-13 0-9C2-13 6-17 12-16C24-14 26 6 0 22Z" fill="#EC4F84"/>'],
  ['game', 'Siêu nhân Ngôi Sao', '#5A5274', '#2B2540', '#3CC47C', '#23905A', '#FF7A59', '#FFB59F', '#F5C518', () => `<path d="${HERO_STAR}" fill="#FFC21A" stroke="#D99A00" stroke-width="1.500" stroke-linejoin="round"/>`]
];
HEROES.forEach(([k, name, fur, ol, suit, suitD, mask, glove, iris, badge]) => {
  MASCOT_DEF['sn-' + k] = { fur, hi: fur === '#5A5274' ? '#8A81A8' : '#fff', ol, muz: '#FFFBF4', iris, body: suit, belly: suit, paw: glove, mouth: 'open', lash: k === 'life',
    ink: '#3B2F4A', whisk: ol, inner: '#FFB8C8', patch: HERO_MASK(mask), back: HERO_CAPE(suit, suitD), mid: HERO_TIE('#FFD23F', '#D99A00'),
    bodyPatch: `<g transform="translate(70 125)"><circle r="14" fill="#fff" stroke="#FFD23F" stroke-width="2.500"/>${badge()}</g>`, hands: HERO_FIST };
  MASCOTS.push(['sn-' + k, name]);
});
const hero = k => mascot('sn-' + k);

/* ---------- Đồ chơi mặt cười: hình các ô trang chủ (khung 180×140, viền trắng kiểu sticker nằm trong style.css) ---------- */
const TOY = (() => {
  let gid = 0;
  const grad = (a, b) => { const id = 'ty' + (++gid); return [`url(#${id})`, `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`]; };
  const face = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="-13" rx="5.500" ry="7" fill="#2B2238"/><ellipse cx="13" rx="5.500" ry="7" fill="#2B2238"/><circle cx="-11" cy="-3" r="2.300" fill="#fff"/><circle cx="15" cy="-3" r="2.300" fill="#fff"/><path d="M-7 7q7 11 14 0Z" fill="#B8344A" stroke="#2B2238" stroke-width="2" stroke-linejoin="round"/><ellipse cx="-23" cy="8" rx="5" ry="3.500" fill="#FF6F91" opacity=".6"/><ellipse cx="23" cy="8" rx="5" ry="3.500" fill="#FF6F91" opacity=".6"/></g>`;
  const shine = (x, y, w, r = 0) => `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${w * .36}" fill="#fff" opacity=".55" transform="rotate(${r} ${x} ${y})"/>`;
  const block = (x, y, r, a, b, dark, ch) => { const [f, d] = grad(a, b); return `${d}<g transform="translate(${x} ${y}) rotate(${r})"><rect x="-30" y="-24" width="60" height="60" rx="14" fill="${dark}"/><rect x="-30" y="-31" width="60" height="60" rx="14" fill="${f}"/>${shine(-11, -23, 11)}${SVT(1.500, 18, 46, dark, ch)}${SVT(0, 15, 46, '#fff', ch)}</g>`; };
  // khối dày: bóng tối ở dưới, mặt màu ở trên
  const puff = (d, a, b, dark, k = 7) => { const [f, g] = grad(a, b); return `${g}<path transform="translate(0 ${k})" d="${d}" fill="${dark}"/><path d="${d}" fill="${f}"/>`; };
  const plus = 'M-12-34Q-12-42-4-42H4Q12-42 12-34V-12H34Q42-12 42-4V4Q42 12 34 12H12V34Q12 42 4 42H-4Q-12 42-12 34V12H-34Q-42 12-42 4V-4Q-42-12-34-12H-12Z';
  const D = {
    learn: () => block(52, 94, -5, '#FFE066', '#FFB800', '#D98E00', '2') + block(126, 94, 5, '#6CC8FF', '#2B93EE', '#1A6BB8', '3') + block(89, 41, 2, '#FF8A8A', '#EF3E4E', '#B8232F', '1'),
    abc: () => { const [f, g] = grad('#7FD0FF', '#2B8BEA'); return `${g}<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M30 122L70 32L110 122M46 94H94" stroke="#1A62AE" stroke-width="30"/></g><path d="M30 115L70 25L110 115M46 88H94" stroke="#3FA2F5" stroke-width="30" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M60 26L36 80" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".5"/>${face(70, 86, .9)}
      <g transform="translate(143 72) rotate(16)"><path d="M-14-42H14V34L0 60L-14 34Z" fill="#FFC62E"/><path d="M-14-42H-5V36H-14Z" fill="#FFE07A"/><path d="M5-42H14V34L5 36Z" fill="#EFA20C"/><path d="M-14 34L0 60L14 34Q7 40 0 35Q-7 40-14 34Z" fill="#FFE3BF"/><path d="M-5 51L0 60L5 51Z" fill="#3B2F4A"/><rect x="-14" y="-50" width="28" height="11" fill="#C9D3E3"/><path d="M-14-49v-7q0-11 14-11t14 11v7Z" fill="#FF7EA8"/></g>`; },
    practice: () => `<circle cx="84" cy="78" r="56" fill="#B8232F"/><circle cx="84" cy="71" r="56" fill="#F4485A"/><circle cx="84" cy="71" r="43" fill="#fff"/><circle cx="84" cy="71" r="31" fill="#FFCF33"/>${shine(52, 33, 12, -38)}${face(84, 70, .95)}
      <g transform="translate(118 38) rotate(-45)"><rect x="-6" y="-4" width="48" height="8" rx="4" fill="#8A5A2B"/><path d="M34-4L46-17H60L50-2ZM34 4L46 17H60L50 2Z" fill="#3D9BF0"/><path d="M34-3H56V3H34Z" fill="#1F6FC0"/><path d="M-16 0L0-10V10Z" fill="#5A6478"/></g>`,
    logic: () => `${puff('M42 34H72Q66 8 90 8Q114 8 108 34H132Q142 34 142 44V62Q168 56 168 78Q168 100 142 94V116Q142 126 132 126H42Q32 126 32 116V94Q56 98 56 78Q56 58 32 62V44Q32 34 42 34Z', '#FFE873', '#FFB81C', '#CF8600')}${shine(52, 44, 11, -10)}${face(98, 80, 1.200)}`,
    math: () => `<g transform="translate(62 58) scale(1.32)">${puff(plus, '#FFEB70', '#FFB81C', '#CF8600')}${shine(-3, -33, 6)}${face(0, 0, .85)}</g><g transform="translate(130 112) scale(1.18)">${puff('M-30-15H30Q40-15 40-5V6Q40 16 30 16H-30Q-40 16-40 6V-5Q-40-15-30-15Z', '#8BE0FF', '#2B9BEE', '#1A6BB8')}${face(0, -1, .72)}</g>`,
    english: () => `<circle cx="76" cy="83" r="50" fill="#1A62AE"/><circle cx="76" cy="76" r="50" fill="#4DB4FA"/><g fill="#62CF72"><path d="M34 50Q48 26 74 27Q84 38 70 46Q66 58 50 58Q44 70 32 66Q28 58 34 50Z"/><path d="M96 98Q112 82 125 86Q120 112 98 121Q86 112 96 98Z"/><path d="M36 100q14-6 22 6t-2 16q-14-6-20-22Z"/></g>${shine(52, 38, 10, -35)}${face(76, 78, 1.150)}
      <path d="M106 8H158Q172 8 172 22V42Q172 56 158 56H132L114 70L117 56H106Q92 56 92 42V22Q92 8 106 8Z" fill="#FF6F9C"/>${SVT(132, 43, 31, '#fff', 'Hi!')}`,
    life: () => `<path d="M90 40Q88 22 92 14" stroke="#3E9E50" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M91 20Q62 24 54 4Q82-6 91 20Z" fill="#7BDB6E"/><path d="M92 18Q96-6 126 4Q120 26 92 18Z" fill="#55C25E"/>
      ${puff('M90 130C24 92 26 34 60 32C78 31 87 42 90 50C93 42 102 31 120 32C154 34 156 92 90 130Z', '#FF8296', '#EC2F55', '#A81A3C')}${shine(54, 50, 11, -35)}${face(90, 74, 1.250)}`,
    game: () => `${puff('M52 28H128Q160 28 168 74Q174 116 150 118Q134 119 120 96H60Q46 119 30 118Q6 116 12 74Q20 28 52 28Z', '#B79CFF', '#7448E0', '#4A2AA0')}${shine(56, 38, 14, -8)}<path d="M36 58H44V50Q44 47 47 47H53Q56 47 56 50V58H64Q67 58 67 61V67Q67 70 64 70H56V78Q56 81 53 81H47Q44 81 44 78V70H36Q33 70 33 67V61Q33 58 36 58Z" fill="#fff"/><circle cx="136" cy="49" r="8" fill="#FFD23F"/><circle cx="136" cy="79" r="8" fill="#5FD97A"/><circle cx="121" cy="64" r="8" fill="#FF6F7F"/><circle cx="151" cy="64" r="8" fill="#5AC8FF"/>${face(92, 74, .8)}`
  };
  return k => `<svg viewBox="0 -8 180 156">${(D[k] || D.learn)()}</svg>`;
})();

/* ---------- Bảng đen tai mèo: hình các ô trang chủ, mỗi bảng một ký hiệu to (khung 160×120, tâm bảng 80,68) ---------- */
const BOARD_IN = {
  learn: () => SVT(80, 84, 46, '#fff', '123'),
  abc: () => SVT(80, 85, 50, '#fff', 'Aa'),
  practice: () => '<path d="M54 69l18 18L108 49" stroke="#fff" stroke-width="13" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
  logic: () => SVT(80, 90, 62, '#fff', '?'),
  math: () => '<path d="M34 68h36M52 50v36M92 68h34" stroke="#fff" stroke-width="11" stroke-linecap="round"/>',
  english: () => SVT(80, 84, 42, '#fff', 'ABC'),
  life: () => '<path transform="translate(80 65) scale(1.25)" d="M0 22C-26 6-24-14-12-16C-6-17-2-13 0-9C2-13 6-17 12-16C24-14 26 6 0 22Z" fill="#fff"/>',
  game: () => '<path d="M66 44v48l40-24Z" fill="#fff" stroke="#fff" stroke-width="8" stroke-linejoin="round"/>'
};
const board = k => `<svg viewBox="0 0 160 120"><path d="M26 26L30 3L54 22ZM134 26L130 3L106 22Z" fill="#FFE7A3" stroke="#D4A93F" stroke-width="4" stroke-linejoin="round"/>
  <rect x="6" y="20" width="148" height="96" rx="16" fill="#C08A50"/><rect x="16" y="30" width="128" height="76" rx="9" fill="#2F7D5B"/>${(BOARD_IN[k] || BOARD_IN.learn)()}</svg>`;

const pose = id => { const p = POSES[id] || POSES.chao; return kitty(Object.assign({}, POSE_BASE, p, { id: 'p-' + (POSES[id] ? id : 'chao') })); };

/* ---------- Nền "Rừng mèo": rừng xanh, mèo con học bài trên cành cây cùng các bạn ---------- */
const FOREST = (() => {
  // lá rừng to (dùng cho các góc), màu tối/sáng khác nhau để có chiều sâu
  const leaf = (c, vein = '#0002') => `<svg viewBox="0 0 120 200"><path d="M60 196C58 150 20 130 12 88C4 46 30 10 60 4C90 10 116 46 108 88C100 130 62 150 60 196Z" fill="${c}"/><path d="M60 190V20M60 70L30 50M60 100L26 84M60 130L34 120M60 70L90 50M60 100L94 84M60 130L86 120" stroke="${vein}" stroke-width="4" stroke-linecap="round" fill="none"/></svg>`;
  const fern = c => `<svg viewBox="0 0 160 260"><path d="M80 258C82 180 78 90 70 6" stroke="${c}" stroke-width="7" fill="none" stroke-linecap="round"/>${[30, 62, 94, 126, 158, 190].map((y, i) => `<ellipse cx="${46 - i}" cy="${y + 8}" rx="${40 - i * 3}" ry="12" transform="rotate(-28 ${46 - i} ${y + 8})" fill="${c}"/><ellipse cx="${112 + i}" cy="${y + 2}" rx="${40 - i * 3}" ry="12" transform="rotate(28 ${112 + i} ${y + 2})" fill="${c}"/>`).join('')}</svg>`;
  const vine = (h, c = '#2F6B3A') => `<svg viewBox="0 0 60 ${h}"><path d="M30 0C10 ${h * .2} 50 ${h * .4} 30 ${h * .6}S20 ${h * .85} 30 ${h}" stroke="${c}" stroke-width="5" fill="none"/>${Array.from({ length: Math.floor(h / 50) }, (_, i) => { const y = 30 + i * 50, s = i % 2 ? 1 : -1; return `<path d="M30 ${y}q${s * 22} -6 ${s * 26} 10q${-s * 16} 6 ${-s * 26} -10Z" fill="#4E9A4A"/>`; }).join('')}</svg>`;
  const lf = (x, y, r, c = '#5DB255') => `<path transform="translate(${x} ${y}) rotate(${r})" d="M0 0C6 -10 20 -12 28 -4C20 6 8 8 0 0Z" fill="${c}"/>`;
  // cành cây + Mèo đi học (linh vật) ngồi đọc sách + bảng con + các bạn (viewBox 900×320)
  const branch = `<svg viewBox="0 0 900 320" class="cw">
    <path d="M-10 112Q300 222 450 206T910 82" stroke="#6E4527" stroke-width="26" fill="none" stroke-linecap="round"/>
    <path d="M-10 104Q300 212 450 198T910 74" stroke="#8C5A33" stroke-width="10" fill="none" stroke-linecap="round" opacity=".7"/>
    <path d="M700 138q30 20 30 60" stroke="#6E4527" stroke-width="7" fill="none" stroke-linecap="round"/>
    ${lf(730, 198, 80)}${lf(585, 180, -150, '#4E9A4A')}${lf(860, 86, -40)}${lf(90, 140, 20, '#4E9A4A')}${lf(352, 200, -20)}
    <g class="cw-board"><path d="M238 184L250 232M322 199L310 232" stroke="#8C6A4A" stroke-width="3"/>
      <rect x="222" y="230" width="116" height="74" rx="8" fill="#B07A45"/><rect x="230" y="237" width="100" height="60" rx="5" fill="#2F6B4F"/>
      <text x="280" y="276" text-anchor="middle" font-family="Nunito, sans-serif" font-weight="900" font-size="26" fill="#fff">1+2=3</text>
      <circle cx="244" cy="246" r="3" fill="#FFE38A"/><circle cx="316" cy="290" r="3" fill="#FF9FD0"/></g>
    <g class="cw-cat">${pose('doc').replace('<svg', '<svg x="372" y="40" width="156" height="167"')}</g>
    <g class="cw-z" font-family="Nunito, sans-serif" font-weight="900"><text x="356" y="60" font-size="30" fill="#5AB0F0">1</text><text x="538" y="58" font-size="32" fill="#F26D6D" style="animation-delay:-1s">A</text><text x="600" y="70" font-size="26" fill="#69C779" style="animation-delay:-2s">2</text><text x="572" y="116" font-size="28" fill="#9B7FE0" style="animation-delay:-1.5s">B</text><text x="326" y="112" font-size="24" fill="#FFA94D" style="animation-delay:-.5s">3</text></g>
    <g transform="translate(150 140)"><g class="cw-bird"><path d="M-30 4L-48 -2L-44 10Z" fill="#3D8BD0"/><ellipse cx="0" cy="0" rx="26" ry="18" fill="#5AB0F0"/><ellipse cx="2" cy="6" rx="15" ry="10" fill="#BFE3FF"/><path d="M-12 -6q14 -4 22 10q-14 6 -22 -10Z" fill="#3D8BD0"/><circle cx="20" cy="-14" r="13" fill="#5AB0F0"/><circle cx="25" cy="-16" r="3" fill="#3B2F4A"/><path d="M32 -14l12 3l-12 4Z" fill="#FFA94D"/><path d="M-4 18v8M6 18v8" stroke="#FFA94D" stroke-width="3" stroke-linecap="round"/></g></g>
    <g transform="translate(646 150)"><g class="cw-mouse"><path d="M16 8C40 10 44 -10 34 -18" stroke="#B9B2C4" stroke-width="4" fill="none" stroke-linecap="round"/><ellipse cx="2" cy="2" rx="20" ry="17" fill="#C9C2D4"/><circle cx="-14" cy="-14" r="10" fill="#C9C2D4"/><circle cx="-14" cy="-14" r="6" fill="#FFB8C8"/><circle cx="8" cy="-17" r="10" fill="#C9C2D4"/><circle cx="8" cy="-17" r="6" fill="#FFB8C8"/><ellipse cx="-4" cy="-4" rx="15" ry="13" fill="#D8D2E2"/><circle cx="-10" cy="-6" r="2.6" fill="#3B2F4A"/><circle cx="2" cy="-6" r="2.6" fill="#3B2F4A"/><circle cx="-4" cy="1" r="3" fill="#F27C8F"/><path d="M-8 6q4 3 8 0" stroke="#3B2F4A" stroke-width="1.6" fill="none"/><g transform="translate(-24 4) rotate(-35)"><rect x="-4" y="-26" width="8" height="30" rx="2" fill="#FFD95A"/><rect x="-4" y="-30" width="8" height="6" rx="2" fill="#FF9FD0"/><path d="M-4 4h8l-4 8Z" fill="#F4C7A0"/></g></g></g>
    <g transform="translate(768 116)"><path d="M-22 6h34q8 0 10 -8l3 -10" stroke="#C9A06A" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M28 -12l-4 -12M22 -10l-8 -10" stroke="#8C6A4A" stroke-width="2.5" stroke-linecap="round"/><circle cx="-6" cy="-8" r="15" fill="#F0A35E"/><path d="M-6 -8m-9 0a9 9 0 1 0 9 -9a5 5 0 1 0 5 5" stroke="#B4652A" stroke-width="3" fill="none"/></g>
  </svg>`;
  const flies = n => Array.from({ length: n }, (_, i) => `<i class="ff" style="left:${(i * 37 + 7) % 96}%;top:${(i * 53 + 11) % 88}%;animation-delay:${-(i * .7) % 4}s,${-(i * 1.3) % 6}s"></i>`).join('');
  return { leaf, fern, vine, branch, flies };
})();

// Trả về HTML các hình trang trí cho một nền (đặt trong khung position:relative)
// inner = true: bản nhẹ cho màn hình học (cố định sau nội dung, bỏ bớt hình ở giữa)
function scene(name, inner) {
  const { at } = SVG; let h = '';
  if (name === 'forest') {
    const F = FOREST;
    h += at(F.leaf('#8FD27A'), 'left:-40px;top:-30px;width:clamp(120px,22vw,220px);transform:rotate(140deg)');
    h += at(F.leaf('#A6DE8C'), 'right:-50px;top:-20px;width:clamp(110px,20vw,200px);transform:rotate(-150deg)');
    h += at(F.fern('#9ED98A'), 'left:-30px;top:30%;width:clamp(90px,16vw,170px);transform:rotate(-12deg)');
    h += at(F.fern('#9ED98A'), 'right:-30px;top:44%;width:clamp(90px,16vw,170px);transform:scaleX(-1) rotate(-12deg)');
    h += at(F.vine(320, '#5FAE55'), 'left:16%;top:-10px;width:clamp(30px,5vw,50px)');
    h += at(F.vine(220, '#6CBB5E'), 'right:22%;top:-10px;width:clamp(26px,4vw,42px)');
    h += at(SVG.sun, 'right:16%;top:84px;width:clamp(56px,9vw,90px)');
    h += at(SVG.cloud(), 'left:20%;top:40px;width:clamp(80px,16vw,150px);opacity:.9');
    if (!inner) {
      h += at(SVG.cloud(), 'right:20%;top:130px;width:clamp(60px,12vw,110px);opacity:.8');
      h += `<div style="left:-15%;bottom:-140px;width:130%;height:300px;border-radius:50%;background:#A6E28E"></div>`;
      h += at(F.vine(420, '#5FAE55'), 'right:7%;top:-10px;width:clamp(30px,5vw,50px)');
      h += at(F.leaf('#7CC96A'), 'left:-30px;bottom:180px;width:clamp(90px,14vw,150px);transform:rotate(60deg)');
      h += at(F.leaf('#93D57E'), 'right:-30px;bottom:210px;width:clamp(90px,14vw,150px);transform:rotate(-60deg)');
      h += at(SVG.fly('#FFA94D', '#FFD49A'), 'right:12%;bottom:min(34vw,330px);width:clamp(34px,5vw,54px);transform:rotate(14deg)');
      h += at(F.branch, 'left:50%;bottom:0;width:min(100%,1000px);transform:translateX(-50%)');
      // mèo chạy nhảy: 2 bên menu (màn hình rộng) + 1 chú chạy qua lại trên bãi cỏ
      h += `<div class="sidecat l">${pose('dung')}</div><div class="sidecat r"><div>${pose('sao')}</div></div><div class="runner"><div class="hop">${pose('chao')}</div></div>`;
    } else {
      h += at(F.leaf('#8FD27A'), 'left:-40px;bottom:-30px;width:clamp(110px,18vw,190px);transform:rotate(30deg)');
      h += at(F.leaf('#A6DE8C'), 'right:-40px;bottom:-30px;width:clamp(110px,18vw,190px);transform:rotate(-30deg)');
    }
    h += F.flies(inner ? 10 : 18);
  } else if (name === 'meadow' && !inner) {
    // Đồng cỏ (trang chủ): cầu vồng mọc từ sau đồi, đồi cỏ cao trải hết bề ngang, cây hoa cân đối 2 bên
    h += at(SVG.rainbow.replace('<svg', '<svg class="rbw"'), 'left:50%;bottom:110px;width:min(64%,780px);transform:translateX(-50%);opacity:.9'); // cầu vồng mọc lên từ sau đồi cỏ
    h += at(SVG.sun, 'left:5%;top:46px;width:clamp(80px,9vw,140px)');
    [['right:5%;top:60px', 'clamp(110px,12vw,200px)', 1], ['left:17%;top:150px', 'clamp(70px,8vw,130px)', .85], ['right:18%;top:190px', 'clamp(80px,9vw,140px)', .9],
     ['left:2%;top:38%', 'clamp(90px,10vw,160px)', .75], ['right:2%;top:44%', 'clamp(100px,11vw,180px)', .8]]
      .forEach(([pos, w, o]) => { h += at(SVG.cloud(), `${pos};width:${w};opacity:${o}`); });
    h += at(SVG.bird, 'left:12%;top:250px;width:34px') + at(SVG.bird, 'left:15%;top:272px;width:24px') + at(SVG.bird, 'right:12%;top:300px;width:30px');
    h += at(SVG.fly('#FF9FD0', '#FFC2E2'), 'left:7%;top:56%;width:clamp(36px,4vw,56px);transform:rotate(-12deg)');
    h += at(SVG.fly('#9B7FE0', '#C9B8FF'), 'right:8%;top:60%;width:clamp(34px,4vw,52px);transform:rotate(12deg)');
    h += '<div style="left:-15%;bottom:-260px;width:75%;height:560px;border-radius:50%;background:#A9E39E"></div>';
    h += '<div style="right:-15%;bottom:-280px;width:75%;height:580px;border-radius:50%;background:#9BDC8F"></div>';
    h += '<div style="left:-20%;bottom:-210px;width:85%;height:420px;border-radius:50%;background:#7ED386"></div>';
    h += '<div style="right:-22%;bottom:-220px;width:90%;height:430px;border-radius:50%;background:#62C571"></div>';
    h += at(SVG.tree, 'left:3%;bottom:150px;width:clamp(110px,12vw,210px)') + at(SVG.tree.replace('<svg', '<svg class="tr2"'), 'left:13%;bottom:110px;width:clamp(70px,7vw,130px)');
    h += at(SVG.tree, 'right:3%;bottom:160px;width:clamp(120px,13vw,220px)') + at(SVG.tree.replace('<svg', '<svg class="tr2"'), 'right:14%;bottom:100px;width:clamp(70px,7vw,120px)');
    ['#F26D6D', '#FFD95A', '#FF9FD0', '#fff', '#9B7FE0', '#FFA94D', '#F26D6D', '#5AB0F0', '#FF9FD0', '#FFD95A', '#fff', '#F26D6D', '#9B7FE0', '#FFA94D']
      .forEach((c, i) => { h += at(i % 3 === 1 ? SVG.tulip(c) : SVG.flower(c), `left:${2 + i * 7}%;bottom:${16 + (i * 37 % 5) * 14}px;width:${i % 3 === 1 ? 30 : 34 + (i % 2) * 6}px`); });
    h += `<div class="sidecat l">${pose('dung')}</div><div class="sidecat r"><div>${pose('sao')}</div></div><div class="runner"><div class="hop">${pose('chao')}</div></div>`;
  } else if (name === 'meadow') {
    if (!inner) h += at(SVG.rainbow, 'left:50%;top:14px;width:min(64%,460px);transform:translateX(-50%);opacity:.55');
    h += at(SVG.sun, 'right:4%;top:56px;width:clamp(70px,16vw,130px)');
    h += at(SVG.cloud(), 'left:3%;top:70px;width:clamp(90px,22vw,180px)');
    h += at(SVG.cloud(), 'right:22%;top:150px;width:clamp(60px,13vw,110px);opacity:.9');
    h += `<div style="left:-20%;bottom:-150px;width:80%;height:300px;border-radius:50%;background:#7ED386"></div>`;
    h += `<div style="right:-25%;bottom:-170px;width:90%;height:320px;border-radius:50%;background:#5FC46E"></div>`;
    h += at(SVG.tree, 'left:5%;bottom:86px;width:clamp(60px,13vw,110px)');
    h += at(SVG.flower('#F26D6D'), 'left:30%;bottom:60px;width:34px');
    h += at(SVG.flower('#fff'), 'left:44%;bottom:30px;width:28px');
    h += at(SVG.flower('#FF9FD0'), 'right:30%;bottom:70px;width:34px');
    h += at(SVG.flower('#FFD95A'), 'right:10%;bottom:96px;width:30px');
  } else if (name === 'sky') {
    h += at(SVG.sun, 'right:4%;top:64px;width:clamp(64px,13vw,110px)');
    [['left:2%;top:90px', 'clamp(110px,24vw,200px)', 1], ['left:38%;top:40px', 'clamp(70px,14vw,120px)', .8], ['right:16%;top:190px', 'clamp(80px,17vw,140px)', .9],
     ['left:8%;top:46%', 'clamp(90px,18vw,150px)', .75], ['right:3%;top:58%', 'clamp(110px,22vw,190px)', .85], ['left:30%;bottom:70px', 'clamp(120px,26vw,230px)', .95],
     ['right:30%;bottom:20px', 'clamp(90px,18vw,160px)', .8], ['left:-2%;bottom:0', 'clamp(130px,28vw,240px)', 1]]
      .forEach(([pos, w, o]) => { h += at(SVG.cloud(), `${pos};width:${w};opacity:${o}`); });
    h += at(SVG.bird, 'left:24%;top:150px;width:34px'); h += at(SVG.bird, 'left:29%;top:170px;width:24px'); h += at(SVG.bird, 'right:28%;top:36%;width:28px');
  } else if (name === 'garden') {
    h += at(SVG.fly('#FF9FD0', '#FFC2E2'), 'left:5%;top:90px;width:clamp(44px,9vw,70px);transform:rotate(-14deg)');
    h += at(SVG.fly('#9B7FE0', '#C9B8FF'), 'right:7%;top:150px;width:clamp(40px,8vw,62px);transform:rotate(12deg)');
    h += at(SVG.fly('#FFD95A', '#FFE9A8'), 'left:12%;top:52%;width:clamp(34px,7vw,52px);transform:rotate(8deg)');
    h += at(SVG.fly('#5AB0F0', '#A9D8FF'), 'right:12%;top:60%;width:clamp(34px,7vw,52px);transform:rotate(-10deg)');
    h += `<div style="left:-10%;bottom:-120px;width:120%;height:200px;border-radius:50%;background:#A6E3A1"></div>`;
    ['#F26D6D', '#FFD95A', '#FF9FD0', '#9B7FE0', '#FFA94D', '#F26D6D', '#5AB0F0', '#FF9FD0', '#FFD95A']
      .forEach((c, i) => { h += at(i % 2 ? SVG.tulip(c) : SVG.flower(c), `left:${2 + i * 11.5}%;bottom:${18 + (i % 3) * 10}px;width:${i % 2 ? 30 : 34}px`); });
  } else if (name === 'sea') {
    h += at(SVG.sun, 'left:5%;top:56px;width:clamp(70px,16vw,130px)');
    h += at(SVG.cloud(), 'right:5%;top:70px;width:clamp(90px,22vw,180px)');
    h += at(SVG.cloud(), 'left:30%;top:150px;width:clamp(60px,13vw,110px);opacity:.9');
    h += at(SVG.boat, 'right:12%;bottom:118px;width:clamp(70px,15vw,120px)');
    h += at(SVG.wave('#7CCBF2'), 'left:0;bottom:90px;width:100%;height:60px');
    h += at(SVG.wave('#4FB0E8'), 'left:-6%;bottom:45px;width:112%;height:70px');
    h += `<div style="left:0;bottom:0;width:100%;height:60px;background:#2F8FD0"></div>`;
    h += at(SVG.wave('#2F8FD0'), 'left:0;bottom:55px;width:100%;height:40px');
    h += at(SVG.fish('#FFA94D'), 'left:12%;bottom:18px;width:54px');
    h += at(SVG.fish('#FFD95A'), 'left:46%;bottom:40px;width:42px');
    h += at(SVG.fish('#FF9FD0'), 'right:18%;bottom:12px;width:50px;transform:scaleX(-1)');
  } else if (name === 'space') {
    h += at(SVG.moon, 'right:5%;top:60px;width:clamp(70px,16vw,130px)');
    h += at(SVG.planet, 'left:3%;top:80px;width:clamp(90px,20vw,160px)');
    h += at(SVG.rocket, 'right:8%;bottom:40px;width:clamp(56px,12vw,90px);transform:rotate(18deg)');
    [['12%', '200px', 26, '#FFD95A'], ['40%', '30px', 20, '#fff'], ['70%', '170px', 18, '#FFD95A'], ['8%', '62%', 22, '#fff'], ['52%', '78%', 24, '#FFD95A'], ['28%', '90%', 18, '#fff']]
      .forEach(([l, t, w, c]) => { h += at(SVG.star(c), `left:${l};top:${t};width:${w}px`); });
  } else if (name === 'candy') {
    h += `<div class="bunting" style="left:0;top:0;width:100%;height:44px"></div>`;
    h += at(SVG.balloon('#F26D6D'), 'left:4%;top:60px;width:clamp(44px,10vw,74px)');
    h += at(SVG.balloon('#5AB0F0'), 'left:15%;top:110px;width:clamp(36px,8vw,60px)');
    h += at(SVG.balloon('#FFD95A'), 'right:5%;top:70px;width:clamp(44px,10vw,74px)');
    h += at(SVG.balloon('#69C779'), 'right:17%;top:120px;width:clamp(36px,8vw,60px)');
    h += at(SVG.star('#FFD95A'), 'left:8%;bottom:60px;width:34px');
    h += at(SVG.star('#FF9FD0'), 'right:10%;bottom:90px;width:28px');
    h += at(SVG.balloon('#9B7FE0'), 'left:46%;bottom:6px;width:44px');
  }
  return `<div class="scene${inner ? ' in' : ''}">${h}</div>`;
}
