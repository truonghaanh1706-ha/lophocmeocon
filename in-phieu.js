'use strict';
/* ===================== PHIẾU IN RA GIẤY =====================
   Bố mẹ chọn loại phiếu, xem trước rồi in (hoặc “Lưu thành PDF” trong hộp in). Nét chữ lấy từ GLYPH của phần Tập tô. */
const PR = { k: 'num', i: 0 };
const PR_KIND = { num: ['🔢 Tô số', () => [[1, 5], [6, 10], [11, 15], [16, 20]].map(r => `Số ${r[0]}–${r[1]}`)], abc: ['✍🏻 Tô chữ', () => ABC_GROUPS.map(([a, b]) => ABC.slice(a, b + 1).map(x => prUp(x)).join(' '))], count: ['🍎 Đếm và khoanh', () => ['Đếm 1–5', 'Đếm 1–10']], color: ['🎨 Tô màu', () => ['Mèo con', 'Ngôi nhà', 'Con cá', 'Bông hoa', 'Con bướm']] };
const prUp = L => L[0];
// một ô chữ: lead = nét chấm để tô, trống = chỉ có dòng kẻ
function prGlyph(text, lead) {
  const ch = [...text], W = 200 + (ch.length - 1) * 172;
  return `<svg viewBox="0 0 ${W} 310" class="prg"><path d="M4 60H${W - 4}M4 240H${W - 4}" stroke="#9BB7D4" stroke-width="2"/><path d="M4 150H${W - 4}" stroke="#C9D8E8" stroke-width="2" stroke-dasharray="8 8"/>
    ${lead ? ch.map((c, i) => `<g transform="translate(${i * 172},0)">${GLYPH[c].map(d => `<path d="${d}" fill="none" stroke="${lead === 1 ? '#222' : '#8a8a8a'}" stroke-width="${lead === 1 ? 14 : 6}" stroke-linecap="round" stroke-linejoin="round" ${lead === 1 ? '' : 'stroke-dasharray="1 13"'}/>`).join('')}</g>`).join('') : ''}</svg>`;
}
function prSheet() {
  const { k, i } = PR, head = t => `<div class="prh"><span>${petCat('chao')}</span><div><b>Lớp học mèo con</b><h2>${t}</h2></div><p>Bé: ………………………<br>Ngày: ……………………</p></div>`;
  const rows = list => list.map(t => `<div class="prrow">${prGlyph(t, 1)}${range(0, t.length > 1 ? 2 : 4).map(() => prGlyph(t, 2)).join('')}${prGlyph(t, 0)}</div>`).join('');
  if (k === 'num') { const [a] = [[1], [6], [11], [16]][i]; return head('Con tô các số nhé!') + rows(range(a, 5).map(String)); }
  if (k === 'abc') { const [a, b] = ABC_GROUPS[i]; return head('Con tô các chữ nhé!') + rows(ABC.slice(a, b + 1).map(prUp)); }
  if (k === 'count') {
    const max = i ? 10 : 5, ns = i ? sample(range(2, 9), 5) : shuffle(range(1, 5)), es = sample(['🍎', '⭐', '🐟', '🎈', '🌸', '🍓', '🐥'], 5);
    return head('Con đếm rồi khoanh vào số đúng nhé!') + ns.map((n, j) => `<div class="prcount"><div>${`<i>${es[j]}</i>`.repeat(n)}</div><p>${near(n, { lo: 1, hi: max }).map(x => `<b>${x}</b>`).join('')}</p></div>`).join('');
  }
  return head('Con tô màu thật đẹp nhé!') + `<div class="prcolor"><svg viewBox="0 0 300 300">${PAGES[i]()}</svg></div>`;
}
function printHome() {
  const area = frame('Phiếu in ra giấy', 'nook', nookHome);
  let sheet = '';
  const draw = () => {
    const opts = PR_KIND[PR.k][1](); if (PR.i >= opts.length) PR.i = 0; sheet = prSheet();
    area.innerHTML = `<div class="chips">${Object.entries(PR_KIND).map(([k, v]) => `<button data-pk="${k}" class="${k === PR.k ? 'on' : ''}">${v[0]}</button>`).join('')}</div>
      <div class="chips">${opts.map((t, i) => `<button data-pi="${i}" class="${i === PR.i ? 'on' : ''}">${t}</button>`).join('')}</div>
      <div class="row"><button class="pill pri" id="pr">🖨️ In phiếu này</button></div><p class="hint" style="text-align:center">Khổ giấy A4. Chưa có máy in thì chọn “Lưu dưới dạng PDF” trong hộp in.</p><div class="tiles prprev"><div class="prsheet">${sheet}</div></div>`;
    $('#pr').onclick = () => {
      document.getElementById('print')?.remove();
      const d = document.createElement('div'); d.id = 'print'; d.className = 'prsheet'; d.innerHTML = sheet; document.body.append(d); window.print();
    };
  };
  area.onclick = e => { const a = e.target.closest('[data-pk]'), b = e.target.closest('[data-pi]'); if (a) { PR.k = a.dataset.pk; PR.i = 0; } else if (b) PR.i = +b.dataset.pi; else return; tick(); draw(); };
  draw();
}
