'use strict';
/* ===================== HỒ SƠ TỪNG BÉ =====================
   Mỗi bé có sao, sticker, nhà mèo, chuyến tàu, tranh… riêng. Nạp trước app.js vì app.js cần biết đọc hồ sơ nào.
   'hocso-be': { cur: id bé đang học, list: [{ id, n: tên }] }. Bé đầu (id 0) giữ khóa cũ 'hocso' nên dữ liệu đã có còn nguyên. */
const kidKey = (id, art) => 'hocso' + (art ? '-tranh' : '') + (id ? '-' + id : '');
const kidRead = id => { try { return JSON.parse(localStorage.getItem(kidKey(id)) || '{}') || {}; } catch (e) { return {}; } };
let KIDS = {};
try { KIDS = JSON.parse(localStorage.getItem('hocso-be') || '{}') || {}; } catch (e) { }
KIDS.list = (Array.isArray(KIDS.list) ? KIDS.list : []).filter(k => k && Number.isInteger(k.id) && k.id >= 0).map(k => ({ id: k.id, n: String(k.n || '').slice(0, 20) }));
if (!KIDS.list.length) KIDS.list = [{ id: 0, n: '' }];
if (!KIDS.list.some(k => k.id === KIDS.cur)) KIDS.cur = KIDS.list[0].id;
const KID = KIDS.cur, SAVE_KEY = kidKey(KID), ART_KEY = kidKey(KID, true);
const kidsSave = () => { try { localStorage.setItem('hocso-be', JSON.stringify(KIDS)); return true; } catch (e) { return false; } };

const KID_MAX = 6, KID_PIC = ['🐰', '🐻', '🐸', '🦊', '🐼', '🐥'];
const kidEsc = s => s.replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const kidName = i => kidEsc(KIDS.list[i].n) || `Bé ${i + 1}`;
const kidData = k => k.id === KID ? S : kidRead(k.id);
// cài đặt của máy: bé mới dùng lại, còn sao và bài học thì bắt đầu từ đầu
const KID_KEEP = ['sound', 'music', 'mic', 'rate', 'voice', 'len', 'ico', 'txt', 'bg', 'bgIn', 'masc', 'hic', 'sea', 'rest', 'gmin', 'masV', 'bgV', 'fontV', 'hicV'];

// nút ở trang chủ: một bé thì đổi tuổi, nhiều bé thì đổi bé
function kidChip() {
  const i = KIDS.list.findIndex(k => k.id === KID), many = KIDS.list.length > 1;
  if (!many && !KIDS.list[i].n) return `🎂 ${S.age ? `Bé ${S.age} tuổi · <u>Đổi</u>` : 'Chọn tuổi của bé'}`;
  return `${KID_PIC[i % 6]} ${kidName(i)}${S.age ? ` · ${S.age} tuổi` : ''} · <u>${many ? 'Đổi bé' : 'Đổi'}</u>`;
}
const kidOpen = () => KIDS.list.length > 1 ? kidsHome() : askAge(() => home('quiet'));
// đổi bé: nạp lại trang để mọi phần đọc đúng dữ liệu của bé đó
function kidGo(id) {
  if (id === KID) return home('quiet');
  KIDS.cur = id;
  if (kidsSave()) location.reload(); else { KIDS.cur = KID; alert('Trình duyệt này không lưu được nên chưa đổi bé được.'); }
}
function kidsHome() {
  const area = frame('Ai học nào?', 'train', home);
  area.innerHTML = `<div class="kids">${KIDS.list.map((k, i) => { const d = kidData(k); return `<div class="kid ${k.id === KID ? 'on' : ''}"><button data-go="${k.id}"><span>${KID_PIC[i % 6]}</span><b>${kidName(i)}</b><small>${[3, 4, 5].includes(d.age) ? d.age + ' tuổi · ' : ''}⭐ ${+d.stars || 0}</small></button><button class="pill" data-ed="${k.id}">✏️ Sửa</button></div>`; }).join('')}</div>
    ${KIDS.list.length < KID_MAX ? '<div class="row"><button class="pill pri" id="kadd">➕ Thêm bé</button></div>' : ''}
    <p class="hint">Mỗi bé có sao, sticker, nhà mèo và chuyến tàu riêng.</p>`;
  area.querySelector('.kids').onclick = e => {
    const b = e.target.closest('button'); if (!b) return; tick();
    if (b.dataset.go !== undefined) kidGo(+b.dataset.go); else kidForm(+b.dataset.ed);
  };
  if ($('#kadd')) $('#kadd').onclick = () => { tick(); kidForm(); };
}
// id trống = thêm bé mới
function kidForm(id) {
  const old = KIDS.list.find(k => k.id === id), d = old ? kidData(old) : {};
  let age = [3, 4, 5].includes(d.age) ? d.age : 0;
  const area = frame(old ? 'Sửa hồ sơ bé' : 'Thêm bé', 'train', KIDS.list.length > 1 ? () => kidsHome() : home);
  area.innerHTML = `<div class="kform"><label for="kn">Tên ở nhà của bé</label><input id="kn" maxlength="20" autocomplete="off" placeholder="Ví dụ: Na">
    <label>Bé mấy tuổi?</label><div class="bigpick" id="ka">${[3, 4, 5].map(n => `<button data-a="${n}" class="${n === age ? 'pri' : ''}">${n} tuổi</button>`).join('')}</div>
    <p class="hint" id="kmsg"></p>
    <div class="row">${old && KIDS.list.length > 1 ? '<button class="pill" id="kdel">🗑️ Xóa bé</button>' : ''}<button class="pill pri" id="kok">✔ Lưu</button></div></div>`;
  $('#kn').value = old ? old.n : '';
  $('#ka').onclick = e => { const b = e.target.closest('[data-a]'); if (!b) return; age = +b.dataset.a; tick(); area.querySelectorAll('#ka button').forEach(x => x.classList.toggle('pri', x === b)); };
  $('#kok').onclick = () => {
    const n = $('#kn').value.trim();
    if (!old && !n) { $('#kmsg').textContent = 'Bố mẹ nhập tên bé nhé!'; return $('#kn').focus(); }
    if (!age) { $('#kmsg').textContent = 'Bố mẹ chọn tuổi cho bé nhé!'; return; }
    try {
      if (old && id === KID) { if (S.age !== age) setAge(age); }
      else if (old) { if (d.age !== age) localStorage.setItem(kidKey(id), JSON.stringify(Object.assign(d, { age, all: 0 }))); }
      else {
        id = Date.now();
        localStorage.setItem(kidKey(id), JSON.stringify(Object.assign(Object.fromEntries(KID_KEEP.filter(k => S[k] !== undefined).map(k => [k, S[k]])), { age })));
        KIDS.list.push({ id, n });
        if (!kidsSave()) { KIDS.list.pop(); localStorage.removeItem(kidKey(id)); throw Error('đầy'); }
        ding(); return kidsHome();
      }
      old.n = n; if (!kidsSave()) throw Error('đầy');
      ding(); KIDS.list.length > 1 ? kidsHome() : home('quiet');
    } catch (e) { $('#kmsg').textContent = 'Trình duyệt này không lưu được (bộ nhớ đầy hoặc đang ẩn danh).'; }
  };
  if ($('#kdel')) $('#kdel').onclick = () => {
    if (!confirm(`Xóa ${old.n || 'bé này'} cùng toàn bộ sao, sticker, nhà mèo và tranh? Không lấy lại được.`)) return;
    const list = KIDS.list; KIDS.list = list.filter(k => k.id !== id); if (id === KID) KIDS.cur = KIDS.list[0].id;
    if (!kidsSave()) { KIDS.list = list; KIDS.cur = KID; return; }
    localStorage.removeItem(kidKey(id)); localStorage.removeItem(kidKey(id, true));
    if (id === KID) location.reload(); else kidsHome();
  };
}
