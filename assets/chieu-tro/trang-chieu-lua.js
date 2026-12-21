
 ganNutLoa();  batXemAnh();
document.querySelectorAll('#tieu-de > span').forEach(s => chuChay(s, s.classList.contains('td-lon') ? 'lừa đảo' : '')); truotLen($('#mo-ta'));
trangTriCuon(); phuLen($('.hero'), $('#phu-len'));

function veThe() {
  const tin = BAN_TIN.map(t => `<a href="#${t[2]}"><b>${t[0]}</b>${t[1]}</a>`).join('');
  $('#bantin').innerHTML = `<div class="nhan-bt"><i></i><span>CẢNH BÁO</span></div><div class="chay"><div class="dai">${tin}<span aria-hidden="true" style="display:contents">${tin}</span></div></div>`;
}

// ===== 6 thẻ chữ nhật xếp kiểu đường hầm: thẻ giữa phẳng, hai bên lùi sâu =====
let vong;
const toNen = i => $('.vong-wrap').style.setProperty('--nen', mauNhom[SCAMS[i].nhom]);
const theNgang = s => { const v = s.vuThat[0], a = v.anh; return `<div class="the-n" style="--mau:${mauNhom[s.nhom]}">
  <div class="tn-anh"><img src="${a[0]}" alt="" loading="lazy"${a[3] ? ` style="object-position:${a[3]}"` : ''}></div>
  <div class="tn-chu">
    <div class="tn-tren">${icon(s)}<span class="nhan n-${slug[s.nhom]}">${s.nhom}</span></div>
    <div class="so">${s.so}</div>
    <h3>${s.ten}</h3>
    <div class="tn-vu"><small>Vụ gần nhất · ${v.noi}</small><b>${v.so}</b></div>
  </div>
  <span class="tn-nguon">${a[2]}</span>
  <div class="bao-lop" aria-hidden="true"><b>CẢNH BÁO</b><span>${s.ten}</span></div>
</div>`; };
function veVong() {
  vong = (giamChuyenDong ? vongCung : truTron)($('#vong'), {
    kieu: 'ham', vong: true,
    so: SCAMS.length,
    dau: Math.max(0, SCAMS.findIndex(s => s.id === idTuHash())),
    mau: i => theNgang(SCAMS[i]),
    ten: i => `<b class="an-chu">${SCAMS[i].ten}</b><span class="tru-goi"><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M6 3l13 7.5-5.6 1.4 3.4 6.2-2.6 1.4-3.4-6.2L6.6 17z" fill="currentColor"/><path d="M2 7h2M3 3.5l1.4 1.4M7 1v2" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>${matchMedia('(pointer:coarse)').matches ? 'Chạm vào từng thẻ để xem chi tiết' : 'Click vào từng thẻ để xem chi tiết'}</span>`,
    nhan: (i, giua) => `Chiêu ${SCAMS[i].so}: ${SCAMS[i].ten}. ${giua ? 'Bấm để mở hồ sơ' : 'Bấm để đưa vào giữa'}`,
    doi: toNen,
    mo: (i, node) => baoDong(i, node)
  });
}
let dangBao = false;
function baoDong(i, node) {
  const s = SCAMS[i];
  if (giamChuyenDong) return moHoSo(s.id, node);
  if (dangBao) return; dangBao = true;
  node.classList.add('bao'); am.phat('bao', s.id);
  setTimeout(() => { node.classList.remove('bao'); dangBao = false; moHoSo(s.id, node); }, 720);
}

// ===== Hồ sơ tương tác: 5 màn lướt ngang, ít chữ, các màn tự chạy =====
const MAN = ['Lời dụ', 'Tin nhắn mô phỏng', 'Các bước lừa', 'Vụ việc thực tế', 'Cách xử lý'];
const dlg = $('#chi-tiet');
let HS = null, theTruoc = null;
const chuVet = (t, lop = '') => { let k = 0; return `<span class="chu-vet ${lop}" aria-label="${q(t)}">${t.split(' ').map(w => `<b class="tu" aria-hidden="true">${[...w].map(c => `<span style="--k:${k++}">${c}</span>`).join('')}</b>`).join(' ')}</span>`; };
const chuRoi = t => { let k = 0; return t.split(' ').map(w => `<span class="lang" aria-hidden="true">${[...w].map(c => `<span class="roi" style="--k:${k++};--q:${(Math.random() * 50 - 25).toFixed(0)}deg">${c}</span>`).join('')}</span>`).join(' '); };
const cauDau = t => (t.match(/^.{24,}?[.!?](\s|$)/) || [t])[0].trim();
const doi = ms => new Promise(r => { const h = setTimeout(r, giamChuyenDong ? 0 : ms); HS && HS.hen.push(h); });
const conMan = (phien, k) => HS && HS.phien === phien && HS.man === k;   // còn đứng ở màn này không

function moHoSo(id, tuThe) {
  const i = SCAMS.findIndex(x => x.id === id); if (i < 0) return;
  const s = SCAMS[i], n = NGAN[s.id], truoc = SCAMS[(i + 5) % 6], sau = SCAMS[(i + 1) % 6], mp = MO_PHONG[s.id] || [];
  const vu = [...s.vuThat].reverse();   // trục thời gian: cũ bên trái, mới bên phải
  const xem = $('#xem'); if (xem && dlg.contains(xem)) { xem.hidden = true; document.body.appendChild(xem); }
  if (HS) HS.hen.forEach(clearTimeout);
  dlg.style.setProperty('--mau', mauNhom[s.nhom]);
  dlg.innerHTML = `
  <div class="hs-dau">
    <div class="hs-ten"><span class="so">${s.so}</span><div><span class="nhan n-${slug[s.nhom]}">${s.nhom}</span><h2 id="hs-ten">${s.ten}</h2></div></div>
    <nav class="hs-cham" aria-label="Các màn">${MAN.map((m, k) => `<button type="button" data-man="${k}"><b>${k + 1}</b><span>${m}</span></button>`).join('')}</nav>
    <button class="dong" type="button" data-dong aria-label="Đóng">✕</button>
  </div>
  <div class="hs-ray-khung"><div class="hs-ray">

    <section class="man m-mo" aria-label="${MAN[0]}">
      <p class="m-nho">Chiêu ${s.so} · nghe quen không?</p>
      <h3 class="m-lon">${chuVet(s.ten)}</h3>
      <div class="m-bong"><span class="go" data-go="${q(s.loiDu)}"></span><i class="nhay-tro"></i></div>
      <button class="btn" type="button" data-man-sau>Xem tin nhắn mô phỏng →</button>
    </section>

    <section class="man m-soi" aria-label="${MAN[1]}">
      <div class="soi-dts so-${mp.length}">${mp.map(m => `<div class="soi-dt">${moPhong(m).replace(/<figcaption[\s\S]*?<\/figcaption>/, '')}</div>`).join('')}<span class="soi-bien" aria-hidden="true">⚠️</span></div>
      <div class="soi-the">
        <h3 class="an-chu"><span class="dem-co">0</span>/${s.dauHieu.length} dấu hiệu đỏ</h3>
        <ol class="soi-ds">${s.dauHieu.map(d => `<li>${d}</li>`).join('')}</ol>
        <button class="btn hien-sau" type="button" data-man-sau>Tiếp: Các bước lừa →</button>
      </div>
      <div class="bao-dong" aria-hidden="true"><b>CẢNH BÁO</b><span>Đây là chiêu lừa đảo</span></div>
    </section>

    <section class="man m-bay" aria-label="${MAN[2]}">
      <h3 class="m-tieu">Các bước lừa</h3>
      <div class="bay-duong">
        ${n.buoc.map((b, k) => `<button type="button" class="tram ${k === 2 ? 'nguy' : ''}" data-tram="${k}"><i>${k + 1}</i><b>${b}</b></button>`).join('')}
        <div class="bay-day"><div class="bay-lap"></div></div>
      </div>
      <div class="chong" aria-live="polite">${s.kichBan.map((k, j) => `<div class="chong-the ${j === 2 ? 'nguy' : ''}" data-the="${j}"><i>${j + 1}</i><span>Bước ${j + 1}${j === 2 ? ' · lúc bị đòi tiền' : ''}</span><b>${n.buoc[j]}</b><p>${k}</p></div>`).join('')}</div>
      <div class="bay-dk"><p class="m-nho bay-goi-y">Bấm để xem các bước</p><button class="btn tiep-vu" type="button" data-man-sau tabindex="-1">Tiếp: Vụ việc thực tế →</button></div>
    </section>

    <section class="man m-vu" aria-label="${MAN[3]}">
      <div class="exo">
        <div class="exo-nen" aria-hidden="true">${s.vuThat.map((v, k) => `<div class="exo-lop" data-k="${k}"><img src="${v.anh[0]}" alt=""${v.anh[3] ? ` style="object-position:${v.anh[3]}"` : ''}></div>`).join('')}</div>
        <h3 class="exo-nhan">3 vụ có thật</h3>
        <div class="exo-giua">
          <button type="button" class="exo-khung" aria-label="Xem vụ tiếp theo">${s.vuThat.map((v, k) => `<figure class="exo-lop" data-k="${k}"><img src="${v.anh[0]}" alt="${q(v.anh[1])}"${v.anh[3] ? ` style="object-position:${v.anh[3]}"` : ''}></figure>`).join('')}</button>
          <div class="exo-chu" aria-live="polite"></div>
          <button class="btn exo-tiep" type="button" data-man-sau tabindex="-1">Tiếp: Cách xử lý →</button>
        </div>
        <div class="exo-cham" role="group" aria-label="Chọn vụ">${s.vuThat.map((v, k) => `<button type="button" data-exo="${k}" aria-label="Vụ ${k + 1}: ${v.ngay}"></button>`).join('')}</div>
        <p class="exo-goi"><span class="chi-may">Cuộn hoặc bấm ảnh để xem vụ tiếp</span><span class="chi-dt">Vuốt lên hoặc chạm ảnh để xem vụ tiếp</span></p>
        <div class="exo-dem"><b>01</b><span> / ${String(s.vuThat.length).padStart(2, '0')}</span></div>
      </div>
    </section>

    <section class="man m-lam" aria-label="${MAN[4]}">
      <h3 class="m-tieu">Gặp chiêu này, làm ngay</h3>
      <div class="lam-o">
        ${n.lam.map((l, k) => `<div class="lam" data-lam="${k}"><i>${k + 1}</i><b>${l}</b><span>${s.canLam[k]}</span></div>`).join('')}
      </div>
      <div class="lam-dau" aria-hidden="true">TỈNH TÁO</div>
      <p class="m-nho">Lỡ chuyển tiền? Gọi <b>113</b> hoặc đến công an gần nhất.</p>
      <div class="lam-di">
        <a class="btn" href="${TRANG4}#${s.id}">Đọc truyện: ${s.moi[0]} →</a>
        <div class="lam-chuyen"><button class="btn ghost" type="button" data-sang="${truoc.id}">← ${truoc.ten}</button><button class="btn ghost" type="button" data-sang="${sau.id}">${sau.ten} →</button></div>
      </div>
    </section>

  </div></div>
  <div class="hs-cuoi"><button class="vc-nut" type="button" data-buoc="-1" aria-label="Màn trước">←</button><span class="hs-so" aria-live="polite"></span><button class="vc-nut" type="button" data-buoc="1" aria-label="Màn sau">→</button></div>`;

  HS = { s, man: -1, hen: [], phien: Math.random() };
  if (!dlg.open) {
    theTruoc = document.activeElement;
    if (tuThe && !giamChuyenDong) { const r = tuThe.getBoundingClientRect(); dlg.style.transformOrigin = `${r.left + r.width / 2}px ${r.top + r.height / 2}px`; dlg.classList.add('tu-the'); }
    dlg.showModal();
  }
  if (vong && vong.cur() !== i) vong.den(i);
  dlg.appendChild($('#xem'));
  ganBay();
  denMan(0);
  history.replaceState(null, '', '#' + s.id);
  document.title = `${s.ten} · Sáu chiêu lừa phổ biến`;
  dlg.querySelector('.dong').focus();
}

function denMan(k) {
  if (!HS) return;
  k = Math.max(0, Math.min(MAN.length - 1, k));
  if (k === HS.man) return;
  const cu = HS.man; HS.man = k;
  HS.hen.forEach(clearTimeout); HS.hen = [];
  dlg.querySelector('.hs-ray').style.transform = `translateX(${-k * 100}%)`;
  dlg.querySelector('.hs-ray-khung').scrollLeft = 0;
  dlg.querySelectorAll('.man').forEach((m, j) => { m.classList.toggle('on', j === k); m.inert = j !== k; });
  dlg.querySelectorAll('[data-man]').forEach((b, j) => { b.classList.toggle('on', j === k); b.classList.toggle('qua', j < k); });
  dlg.querySelector('.hs-so').textContent = `${k + 1} / ${MAN.length} · ${MAN[k]}`;
  dlg.querySelector('.hs-cuoi [data-buoc="-1"]').disabled = k === 0;
  dlg.querySelector('.hs-cuoi [data-buoc="1"]').disabled = k === MAN.length - 1;
  if (cu >= 0) am.phat('luot');
  if (k === 0) goChu();
  if (k === 1) chaySoi();
  if (k === 2) chayBay();
  if (k === 3) chayGom();
  if (k === 4) chayLam();
}

// Màn 1: chữ gõ từng ký tự trong bong bóng lời dụ
function goChu() {
  const el = dlg.querySelector('.go'), t = el.dataset.go;
  if (giamChuyenDong) { el.textContent = t; return; }
  el.textContent = ''; let k = 0;
  const h = setInterval(() => { if (!HS || !el.isConnected) return clearInterval(h); el.textContent = t.slice(0, ++k); if (k % 3 === 0) am.phat('tich'); if (k >= t.length) clearInterval(h); }, 28);
  HS.hen.push(h);
}

// Màn 2: tự soi tin nhắn, cắm cờ đỏ từng dấu hiệu, xong thì báo động đỏ
async function chaySoi() {
  const p = HS.phien, m = dlg.querySelector('.m-soi'), ds = [...m.querySelectorAll('.soi-ds li')];
  const dich = [...m.querySelectorAll('.dt .b:not(.toi):not(.he), .dt .bai, .dt .giay, .dt .loi')];
  m.classList.remove('xong', 'bao'); m.querySelectorAll('.co-do').forEach(x => x.classList.remove('co-do')); m.querySelectorAll('.cam-co').forEach(x => x.remove());
  ds.forEach(li => li.classList.remove('hien')); m.querySelector('.dem-co').textContent = 0;
  await doi(700);
  for (let k = 0; k < ds.length; k++) {
    if (!conMan(p, 1)) return;
    const d = dich[Math.min(k, dich.length - 1)] || dich[0];
    if (d) { d.classList.add('co-do'); d.insertAdjacentHTML('beforeend', '<span class="cam-co" aria-hidden="true">🚩</span>'); d.scrollIntoView({ block: 'nearest' }); }
    ds[k].classList.add('hien'); m.querySelector('.dem-co').textContent = k + 1; am.phat('dap');
    await doi(1200);
  }
  if (!conMan(p, 1)) return;
  m.classList.add('bao'); am.phat('bao', HS.s.id);
  await doi(2200);
  if (!conMan(p, 1)) return;
  m.classList.remove('bao'); m.classList.add('xong');
}

// Màn 3: chồng 4 thẻ các bước; thẻ trước bay vụt lên (xoay -25°) để lộ thẻ sau (stack-scroll)
function datChong(k, vao) {
  if (!HS) return;
  HS.tram = k;
  const cs = [...dlg.querySelectorAll('.chong-the')];
  cs.forEach((c, j) => {
    const d = j - k;
    c.classList.toggle('bay', d < 0);
    c.style.zIndex = cs.length - j;
    c.style.opacity = d > 2 ? 0 : 1;
    if (d >= 0) c.style.transform = vao ? `translateY(72vh) scale(${(1 - d * 0.045) * 0.9})` : `translateY(${d * 34}px) scale(${1 - d * 0.045})`;
    c.inert = d !== 0;
  });
  dlg.querySelector('.bay-lap').style.width = (k / 3 * 100) + '%';
  const het = k >= cs.length - 1, mb = dlg.querySelector('.m-bay');   // tới thẻ cuối: hiện nút sang màn sau
  mb.classList.toggle('het', het); mb.querySelector('.tiep-vu').tabIndex = het ? 0 : -1;
  dlg.querySelectorAll('.tram').forEach((t, j) => { t.classList.toggle('qua', j < k); t.classList.toggle('dang', j === k); });
  if (!vao && HS.man === 2) am.phat(k === 2 ? 'dap' : 'tich');
}
function ganBay() {
  dlg.querySelectorAll('.tram').forEach((t, j) => t.addEventListener('click', () => { HS.hen.forEach(clearTimeout); HS.phien = Math.random(); datChong(j); }));
  dlg.querySelector('.chong').addEventListener('click', e => { const c = e.target.closest('.chong-the'); if (!c || +c.dataset.the !== HS.tram || HS.tram >= 3) return; HS.hen.forEach(clearTimeout); HS.phien = Math.random(); datChong(HS.tram + 1); });
}
async function chayBay() {
  const p = HS.phien;
  datChong(0, true);
  await doi(60);
  dlg.querySelectorAll('.chong-the').forEach((c, j) => { c.style.transitionDelay = j * 60 + 'ms'; });
  datChong(0);
  await doi(1400);
  dlg.querySelectorAll('.chong-the').forEach(c => { c.style.transitionDelay = ''; });
  // Không tự lật nữa: người xem bấm thẻ trên cùng thì thẻ bay đi, lộ bước tiếp theo
}

// Màn 4: 3 ảnh hiện lên, khép lại, 2 ảnh bên bị cuốn lên, ảnh giữa nở to thành ảnh chính, chữ trượt lên (alexandra)
const PW = (el, kf, o) => giamChuyenDong ? Promise.resolve() : el.animate(kf, { fill: 'forwards', ...o }).finished.catch(() => {});
// Màn 4 (ref exo-work): ảnh nền phóng to mờ + khung ảnh nhỏ sắc nét ở giữa; cuộn/bấm thì vụ mới trượt từ dưới lên ở cả nền lẫn khung
const EXO = { i: 0, khoa: 0 };
// Tên bài báo: tối đa 2 dòng; dài quá thì giảm cỡ chữ từng bước cho vừa
function vua2Dong(el) {
  if (!el) return;
  el.style.fontSize = '';
  let co = parseFloat(getComputedStyle(el).fontSize);
  const soDong = () => Math.round(el.getBoundingClientRect().height / parseFloat(getComputedStyle(el).lineHeight));
  while (soDong() > 2 && co > 13) { co -= 1; el.style.fontSize = co + 'px'; }
}
function chuExo(v, huong = 1) {
  const c = dlg.querySelector('.exo-chu'); if (!c) return;
  c.innerHTML = `<div class="dong-an"><span class="g-noi">${v.ngay} · ${v.noi}</span></div>
    <div class="dong-an"><b class="g-so g-bao">${v.tieuDe || v.so}</b></div>
    <div class="dong-an"><small>${v.anh[2]} · <a href="${v.nguon[1]}" target="_blank" rel="noopener">Đọc bài: ${v.nguon[0]} ↗</a></small></div>`;
  vua2Dong(c.querySelector('.g-bao'));
  [...c.querySelectorAll('.dong-an > *')].forEach((x, k) => PW(x, [{ transform: `translateY(${huong > 0 ? 110 : -110}%)` }, { transform: 'none' }], { duration: 900, delay: 120 + k * 70, easing: 'cubic-bezier(.16,1,.3,1)' }));
}
function datExo(k, huong = 1, dau = false) {
  const m = dlg.querySelector('.m-vu'); if (!m || !HS) return;
  const n = HS.s.vuThat.length; k = Math.max(0, Math.min(n - 1, k));
  if (!dau && k === EXO.i) return;
  const cu = EXO.i; EXO.i = k;
  m.querySelectorAll('.exo-nen, .exo-khung').forEach(nhom => {
    const lop = [...nhom.querySelectorAll('.exo-lop')];
    lop.forEach((l, j) => { l.getAnimations().forEach(a => a.cancel()); l.style.zIndex = j === k ? 2 : (j === cu ? 1 : 0); l.style.visibility = j === k || j === cu ? 'visible' : 'hidden'; });
    const moi = lop[k], anhCu = lop[cu] && lop[cu].querySelector('img');
    if (dau) { lop.forEach((l, j) => { if (j !== k) l.style.visibility = 'hidden'; }); return; }
    PW(moi, [{ clipPath: huong > 0 ? 'inset(100% 0 0 0)' : 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0 0)' }], { duration: 1100, easing: 'cubic-bezier(.76,0,.24,1)' });
    PW(moi.querySelector('img'), [{ transform: `scale(1.25) translateY(${huong > 0 ? 8 : -8}%)` }, { transform: 'scale(1)' }], { duration: 1300, easing: 'cubic-bezier(.76,0,.24,1)' });
    if (anhCu && cu !== k) PW(anhCu, [{ transform: 'scale(1)' }, { transform: `scale(1.12) translateY(${huong > 0 ? -6 : 6}%)` }], { duration: 1100, easing: 'cubic-bezier(.76,0,.24,1)' });
  });
  m.querySelector('.exo-dem b').textContent = String(k + 1).padStart(2, '0');
  m.querySelectorAll('[data-exo]').forEach((b, j) => b.classList.toggle('on', j === k));
  const het = k === n - 1; m.classList.toggle('het', het); m.querySelector('.exo-tiep').tabIndex = het ? 0 : -1;
  chuExo(HS.s.vuThat[k], huong);
}
function buocExo(d) { const t = performance.now(); if (t < EXO.khoa) return; EXO.khoa = t + 1000; datExo(EXO.i + d, d); }
function chayGom() {
  const m = dlg.querySelector('.m-vu'), khung = m.querySelector('.exo-khung'), nen = m.querySelector('.exo-nen');
  EXO.i = 0; EXO.khoa = 0; datExo(0, 1, true);
  [khung, nen, m.querySelector('.exo-dem'), m.querySelector('.exo-nhan')].forEach(x => x.getAnimations().forEach(a => a.cancel()));
  PW(nen, [{ opacity: 0, transform: 'scale(1.12)' }, { opacity: 1, transform: 'none' }], { duration: 1400, easing: 'cubic-bezier(.33,1,.68,1)' });
  PW(khung, [{ clipPath: 'inset(50% 50% 50% 50%)', transform: 'scale(.9)' }, { clipPath: 'inset(0 0 0 0)', transform: 'none' }], { duration: 1200, delay: 150, easing: 'cubic-bezier(.76,0,.24,1)' });
  chuExo(HS.s.vuThat[0]);
}
dlg.addEventListener('click', e => {
  if (!HS) return;
  const c = e.target.closest('[data-exo]'); if (c) { const k = +c.dataset.exo; EXO.khoa = 0; return datExo(k, k > EXO.i ? 1 : -1); }
  if (e.target.closest('.exo-khung')) buocExo(EXO.i >= HS.s.vuThat.length - 1 ? -(HS.s.vuThat.length - 1) : 1);
});
dlg.addEventListener('wheel', e => {
  if (!HS || HS.man !== 3 || !e.target.closest('.exo') || Math.abs(e.deltaY) < 8) return;
  e.preventDefault(); buocExo(e.deltaY > 0 ? 1 : -1);
}, { passive: false });
dlg.addEventListener('keydown', e => {
  if (!HS || HS.man !== 3) return;
  if (e.key === 'ArrowDown') { e.preventDefault(); buocExo(1); }
  if (e.key === 'ArrowUp') { e.preventDefault(); buocExo(-1); }
});
(() => { let y0 = null;
  dlg.addEventListener('pointerdown', e => { if (e.pointerType === 'touch' && e.target.closest('.exo')) y0 = e.clientY; });
  dlg.addEventListener('pointerup', e => { if (y0 === null) return; const dy = e.clientY - y0; y0 = null; if (Math.abs(dy) > 50) buocExo(dy < 0 ? 1 : -1); });
})();

// Màn 5: tiêu đề và từng việc cần làm: chữ rơi lộn xộn rồi lắng thành từ (settle-text), xong đóng dấu TỈNH TÁO
async function chayLam() {
  const p = HS.phien, m = dlg.querySelector('.m-lam'), ds = [...m.querySelectorAll('.lam')];
  m.classList.remove('du'); ds.forEach(x => x.classList.remove('xong'));
  langChu(m.querySelector('.m-tieu'), { ms: 1500 });
  await doi(700);
  for (let k = 0; k < ds.length; k++) {
    if (!conMan(p, 4)) return;
    ds[k].classList.add('xong'); am.phat('tich');
    langChu(ds[k].querySelector('b'), { ms: 1000, nguoc: k % 2 === 1, tu: k % 2 ? -100 : 100 });
    await doi(800);
  }
  if (!conMan(p, 4)) return;
  m.classList.add('du'); am.phat('dap');
}

function dongHoSo() { if (dlg.open) dlg.close(); }
dlg.addEventListener('animationend', e => { if (e.target === dlg) dlg.classList.remove('tu-the'); });
dlg.addEventListener('close', () => {
  if (HS) HS.hen.forEach(clearTimeout); HS = null;
  document.body.appendChild($('#xem')); $('#xem').hidden = true;
  history.replaceState(null, '', '#');
  document.title = 'Sáu chiêu lừa phổ biến';
  if (theTruoc && theTruoc.focus) theTruoc.focus();
});
dlg.addEventListener('click', e => {
  if (e.target === dlg) return dongHoSo();
  if (e.target.closest('[data-dong]')) return dongHoSo();
  const sang = e.target.closest('[data-sang]'); if (sang) return moHoSo(sang.dataset.sang);
  const man = e.target.closest('[data-man]'); if (man) return denMan(+man.dataset.man);
  if (e.target.closest('[data-man-sau]')) return denMan(HS.man + 1);
  const b = e.target.closest('.hs-cuoi [data-buoc]'); if (b) return denMan(HS.man + +b.dataset.buoc);
  const moc = e.target.closest('.moc');
  if (moc && !e.target.closest('a')) dlg.querySelectorAll('.moc').forEach(x => x.classList.toggle('mo', x === moc && !x.classList.contains('mo')));
});
dlg.addEventListener('keydown', e => {
  if (e.target.matches('input')) return;
  if (e.key === 'ArrowRight') { e.preventDefault(); denMan(HS.man + 1); }
  if (e.key === 'ArrowLeft') { e.preventDefault(); denMan(HS.man - 1); }
});
// Vuốt ngang trên điện thoại để sang màn
(() => { let x0 = null, y0 = 0;
  dlg.addEventListener('pointerdown', e => { if (e.pointerType !== 'touch' || e.target.closest('input')) return; x0 = e.clientX; y0 = e.clientY; });
  dlg.addEventListener('pointerup', e => { if (x0 === null) return; const dx = e.clientX - x0, dy = e.clientY - y0; x0 = null; if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) denMan(HS.man + (dx < 0 ? 1 : -1)); });
})();

veThe(); veVong(); toNen(vong.cur());
const moTuHash = () => { const id = idTuHash(); if (id) moHoSo(id); };
moTuHash();
window.addEventListener('hashchange', moTuHash);
