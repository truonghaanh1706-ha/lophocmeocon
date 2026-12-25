'use strict';
/* ===================== Bé trả lời bằng giọng nói =====================
   Câu hỏi có đáp án là con số (opts có v): dưới các ô đáp án có thêm nút 🎤.
   Bé nói to con số, mèo nghe rồi bấm hộ đúng ô đó — nên đúng/sai, khen, thử lại đều y như khi bé chạm.
   Dùng bộ nhận giọng nói có sẵn của trình duyệt (Chrome, Edge): cần mạng và cần cho phép micro.
   Chỉ tự nghe sau khi đọc đề khi trình duyệt ĐÃ cho phép micro; chưa thì phải bấm 🎤 —
   kẻo mỗi câu hỏi trình duyệt lại bật bảng xin quyền micro. */
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
const micCan = () => !!SR && S.mic !== 0;
function micSeg(seg) {
  if (!SR) return `<p class="hint">Trình duyệt này chưa nghe được giọng nói. Hãy mở web bằng <b>Chrome</b> hoặc <b>Microsoft Edge</b>.</p>`;
  return seg('mic', [[1, '🎤 Bật'], [0, 'Tắt']]) +
    `<p class="hint">Bé nói to con số thay cho chạm (các bài đếm, số tiếp theo, cộng trừ…). Cần mạng và cho phép micro; tiếng bé nói được gửi tới dịch vụ nhận giọng nói của trình duyệt để chuyển thành chữ.</p>`;
}

// ----- nghe ra con số trong câu bé nói -----
// bỏ dấu để dễ khớp: máy hay nghe "sáu" thành "sau", "ba" thành "bà"
const bare = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
const NUM_HEAR = new Map(range(0, 21).map(n => [bare(vn(n)), n]));
[['muoi nam', 15], ['mot chuc', 10], ['hai chuc', 20]].forEach(([k, n]) => NUM_HEAR.set(k, n));
// các số nghe được, theo thứ tự bé nói ("một hai ba" → [1, 2, 3]; "15" → [15])
function heardNums(text) {
  const w = bare(text).replace(/[^a-z0-9\s]/g, ' ').trim().split(/\s+/), out = [];
  for (let i = 0; i < w.length; i++) {
    const two = w[i] + ' ' + w[i + 1];
    if (NUM_HEAR.has(two)) { out.push(NUM_HEAR.get(two)); i++; }
    else if (/^\d+$/.test(w[i])) out.push(+w[i]);
    else if (NUM_HEAR.has(w[i]) && (w[i] !== 'khong' || i === w.length - 1)) out.push(NUM_HEAR.get(w[i])); // "không biết" không phải là số 0
  }
  return out;
}
// bé đếm thành tiếng "một, hai, ba" thì đáp án là số cuối cùng
const lastNum = t => heardNums(t).pop();

// ----- micro -----
let rec = null; // lượt nghe đang mở
// Quyền micro trong lần mở trang này. Không lưu lại: "Cho phép lần này" hết hiệu lực khi tải lại trang.
let micPerm = 'prompt', micPermApi = false;
let micAuto = true; // false: lượt tự nghe vừa rồi bị kẹt ở bảng xin quyền → thôi tự nghe, chờ bé bấm 🎤
if (SR && navigator.permissions && navigator.permissions.query)
  navigator.permissions.query({ name: 'microphone' }).then(st => { micPermApi = true; micPerm = st.state; st.onchange = () => { micPerm = st.state; }; }).catch(() => { });
const micReady = () => micPerm === 'granted' && micAuto;
function micAbort() {
  if (!rec) return;
  const r = rec; rec = null;
  r.onresult = r.onerror = r.onend = r.onaudiostart = null;
  if (r.auto && !r.live && Date.now() - r.t0 > 1500) micAuto = false; // tự nghe mà mãi chưa thu được tiếng: nhiều khả năng đang kẹt ở bảng xin quyền
  try { r.abort(); } catch (e) { }
  r.off();
}
// máy còn đang đọc/phát lời thì chưa nghe, kẻo micro thu luôn tiếng của máy
const talking = () => !!clip || ttsBusy || !!(synth && (synth.speaking || synth.pending));

// p: câu hỏi đang hiện (từ prompt()); items: các đáp án {b: nút, ok, v: con số}
function voiceAnswer(p, items) {
  if (!micCan()) return;
  const body = p.stage.parentNode, scr = tok, right = items.find(o => o.ok);
  if (!right || body.querySelector('.microw')) return;
  const row = document.createElement('div'); row.className = 'microw';
  row.innerHTML = `<button class="mic" aria-label="Trả lời bằng giọng nói">🎤</button><span></span>`;
  body.append(row);
  const btn = row.querySelector('button'), msg = row.querySelector('span');
  const idle = () => micReady() ? 'Con nói to con số, hoặc chạm vào số nhé' : 'Bấm 🎤 rồi nói to con số nhé';
  msg.textContent = idle();
  const alive = () => scr === tok && body.isConnected && !p.opts.querySelector('.ok');

  const judge = alts => {
    const got = alts.map(lastNum);
    // máy nghe trẻ nhỏ hay lẫn: chỉ cần một trong các cách hiểu ra đúng đáp án là tính đúng
    const hit = got.includes(right.v) ? right : items.find(o => o.v === got[0]);
    msg.textContent = `Mèo nghe: “${alts[0]}”` + (hit ? '' : ' · Con nói lại con số nhé');
    if (hit) hit.b.click();
  };
  const start = auto => {
    micAbort();
    const r = rec = new SR(); let heard = false;
    r.lang = 'vi-VN'; r.maxAlternatives = 5; r.interimResults = false; r.continuous = false;
    r.owner = row; r.auto = auto; r.t0 = Date.now(); r.off = () => btn.classList.remove('on');
    btn.classList.add('on'); msg.textContent = 'Mèo đang nghe…';
    r.onaudiostart = () => { r.live = true; if (!micPermApi) micPerm = 'granted'; if (!auto) micAuto = true; };
    r.onresult = e => {
      const res = e.results[e.results.length - 1]; if (!res.isFinal || !alive()) return;
      heard = true; judge([...res].map(a => a.transcript.trim()).filter(Boolean));
    };
    r.onerror = e => {
      heard = true;
      if (e.error === 'not-allowed' || e.error === 'service-not-allowed') { if (!micPermApi) micPerm = 'prompt'; if (auto) micAuto = false; msg.textContent = 'Chưa được dùng micro. Bố mẹ bấm 🎤 rồi chọn cho phép nhé'; }
      else if (e.error === 'network') msg.textContent = 'Cần có mạng thì mèo mới nghe được';
      else if (e.error === 'audio-capture') msg.textContent = 'Máy chưa có micro';
      else msg.textContent = 'Mèo chưa nghe rõ. Bấm 🎤 rồi nói lại nhé';
    };
    r.onend = () => { if (rec === r) rec = null; r.off(); if (!heard) msg.textContent = 'Mèo chưa nghe rõ. Bấm 🎤 rồi nói lại nhé'; };
    try { r.start(); } catch (e) { if (rec === r) rec = null; r.off(); msg.textContent = idle(); }
  };
  btn.onclick = () => {
    if (rec && rec.owner === row) { micAbort(); msg.textContent = idle(); return; } // bấm lần nữa để thôi nghe
    hush(); want = false; start(false);
  };

  // tự nghe một lượt mỗi khi máy vừa nói xong (đọc đề, hoặc nhắc "thử lại nhé")
  let want = true;
  const iv = setInterval(() => {
    if (!alive()) { clearInterval(iv); if (rec && rec.owner === row) micAbort(); row.classList.add('off'); return; }
    if (talking()) { want = true; return; }
    if (want && micReady() && !rec) { want = false; start(true); }
  }, 300);
}
