
 ganNutLoa(); 
chuChay($('#tieu-de'), 'chiêu lừa'); ghimGiaiMa(); trangTriCuon();

const iTuHash = () => Math.max(0, SCAMS.findIndex(s => s.id === idTuHash()));
const khung = (s, j) => { const k = s.truyen[j]; return `<div class="panel k${j + 1}"><span class="so-k">${j + 1}</span>${j === 4 ? '<span class="nhan5">CHẬM 5 GIÂY</span>' : ''}<div class="canh">${veKhung(s.so, j)}${j === 3 ? '<div class="tape-goc"></div>' : ''}</div><div class="thoai">${k[1]}</div><div class="moTa">${k[0]}</div></div>`; };
const bia = s => `<div class="bia" style="--mau:${mauNhom[s.nhom]}"><div class="bia-tren"><span>TỈNH TÁO</span><b>${s.so}</b></div><div class="bia-tranh">${veKhung(s.so, 0)}</div><div class="bia-ten">${s.moi[0]}</div><span class="nhan n-${slug[s.nhom]}">${s.nhom}</span><div class="bia-an" aria-hidden="true"><small>Chiêu ${s.so}</small><b>${s.ten}</b><span>${s.dauHieu[0]}</span></div></div>`;

// ===== Kệ truyện: 6 cuốn đứng trên kệ gỗ, bấm cuốn nào mở cuốn đó =====
const ke = (() => {
  let cur = iTuHash();
  const el = $('#ke');
  el.innerHTML = SCAMS.map((s, i) => `<button type="button" class="ke-cuon" data-i="${i}" aria-label="Truyện ${s.so}: ${s.moi[0]}. Bấm để đọc">${bia(s)}</button>`).join('');
  const muc = [...el.querySelectorAll('.ke-cuon')];
  const dat = () => muc.forEach((m, i) => m.classList.toggle('chon', i === cur));
  function den(i) { cur = i; dat(); history.replaceState(null, '', '#' + SCAMS[i].id); veGiaiMa(); }
  el.addEventListener('click', e => {
    const m = e.target.closest('.ke-cuon'); if (!m) return;
    den(+m.dataset.i);
    if (giamChuyenDong) $('#giai-ma').scrollIntoView(); else moSach(cur);
  });
  dat();
  if (!giamChuyenDong) { sachDungDay(el); kinhLup($('.ke-go')); }
  return { cur: () => cur, den, the: i => muc[i] };
})();

// ===== Phần giải mã của cuốn đang chọn: chỉ mở khi đã đọc hết truyện =====
const daDoc = new Set((() => { try { return JSON.parse(sessionStorage.getItem('tt-da-doc') || '[]'); } catch (e) { return []; } })());
function danhDau(id) { if (daDoc.has(id)) return; daDoc.add(id); try { sessionStorage.setItem('tt-da-doc', JSON.stringify([...daDoc])); } catch (e) {} veGiaiMa(); }
// Khung giải mã của truyện thứ i (Canva 19/12: hiện trong cửa sổ truyện, sau bìa sau)
function htmlGM(i) {
  const s = SCAMS[i], truoc = SCAMS[(i + 5) % 6], sau = SCAMS[(i + 1) % 6], n = NGAN[s.id];
  return `<div class="gm-gon troi" style="--mau:${mauNhom[s.nhom]}">
      <div class="gm-dau"><span class="nhan n-${slug[s.nhom]}">Giải mã truyện ${s.so}</span><button class="btn ghost" type="button" data-mo-truyen>Đọc lại →</button></div>
      <div class="gm-hai">
        <div><h3>Minh đã nhận ra</h3><ul>${s.dauHieu.map(d => `<li>${d}</li>`).join('')}</ul></div>
        <div><h3>Bạn gặp thì</h3><ol>${n.lam.map(d => `<li>${d}</li>`).join('')}</ol></div>
      </div>
      <div class="gm-cuoi"><a href="${TRANG3}#${s.id}">Hồ sơ chiêu ${s.so} và vụ thật →</a><span><a href="#${truoc.id}">← ${truoc.ten}</a> · <a href="#${sau.id}">${sau.ten} →</a></span></div>
    </div>
    <div class="nguon">Tình huống trong truyện là giả định dựa trên vụ việc thật (${s.vuThat.map(v => `<a href="${v.nguon[1]}" target="_blank" rel="noopener">${v.nguon[0]}</a>`).join('; ')}). Tên nhân vật là hư cấu.</div>`;
}
function veGiaiMa() {
  const i = ke.cur(), s = SCAMS[i];
  document.title = `Giải mã: ${s.ten}`;
  if (!giamChuyenDong) { $('#giai-ma').innerHTML = ''; return; }   // có hiệu ứng: giải mã nằm trong cửa sổ truyện
  if (!daDoc.has(s.id)) {
    $('#giai-ma').innerHTML = `<div class="truyen-dau"><div><span class="nhan n-${slug[s.nhom]}">Truyện ${s.so} · ${s.nhom}</span><h2>${s.moi[0]}</h2></div></div><div class="comic">${s.truyen.map((k, j) => khung(s, j)).join('')}</div><div class="khoa-gm"><h2>Đọc xong truyện ${s.so}?</h2><button class="btn" type="button" data-doc-xong>Xem giải mã ↓</button></div>`;
    return;
  }
  $('#giai-ma').innerHTML = `<div class="comic">${s.truyen.map((k, j) => khung(s, j)).join('')}</div>${htmlGM(i)}`;
}
$('#giai-ma').addEventListener('click', e => {
  if (e.target.closest('[data-mo-truyen]')) moSach(ke.cur());
  if (e.target.closest('[data-doc-xong]')) { danhDau(SCAMS[ke.cur()].id); $('#giai-ma').scrollIntoView(); }
});
veGiaiMa();
addEventListener('hashchange', () => { const i = iTuHash(); if (i !== ke.cur()) { ke.den(i); veGiaiMa(); } if (sach.open) { if (!giamChuyenDong) { sach.addEventListener('close', () => moSach(i), { once: true }); return sach.close(); } sach.close(); } $('.ke-wrap').scrollIntoView({ behavior: giamChuyenDong ? 'auto' : 'smooth' }); });

// ===== Sách lật trang =====
const sach = $('#sach');
let SB = null;   // trạng thái cuốn đang mở
// Sách mở 2 trang khi màn đủ rộng và nằm ngang; điện thoại dọc thì 1 trang
const sachDoi = () => innerWidth >= 700 && innerWidth > innerHeight * 0.85;
function moSach(i, trangDau = 0, imLang = false) {
  const s = SCAMS[i], doi = sachDoi();
  const trang = [
    `<div class="trang bia-trang"><div class="bia bia-mo" style="--mau:${mauNhom[s.nhom]}"><div class="bia-tren"><span>TỈNH TÁO</span><b>${s.so}</b></div>${khung(s, 0)}<div class="bia-ten">${s.moi[0]}</div><span class="nhan n-${slug[s.nhom]}">${s.nhom}</span></div></div>`,
    ...s.truyen.map((k, j) => j === 0 ? '' : `<div class="trang k${j + 1}">${khung(s, j)}${j === 4 ? '<div class="con-dau">CHẬM<br>5 GIÂY</div><div class="dem-nguoc" hidden>Dừng lại cùng Minh <b>5</b><button type="button" data-bo-qua>Bỏ qua</button></div>' : ''}<div class="so-trang">${j + 1} / 6</div></div>`).filter(Boolean),
    `<div class="trang trang-chu"><h3>Minh đã dừng lại đúng lúc</h3><p>Bạn có nhận ra 3 dấu hiệu bất thường trong truyện không?</p><button class="btn" type="button" data-giai-ma>Xem giải mã ↓</button></div>`
  ];
  trang.push(`<div class="trang bia-sau" style="--mau:${mauNhom[s.nhom]}"><span class="bs-logo">TỈNH TÁO</span><b>Chậm 5 giây</b><span>trước khi chuyển tiền</span><small>Gặp lừa đảo, gọi 113 hoặc đến công an gần nhất</small></div>`);
  const giay = '<div class="trang"></div>';
  const la = doi ? Array.from({ length: trang.length / 2 }, (_, k) => [trang[2 * k], trang[2 * k + 1]]) : trang.map(t => [t, giay]);
  SB = { s, i, gm: false, cuoi: s.truyen.length, doi, idx: 0, max: doi ? la.length : la.length - 1, chan: false, daDap: false, n: la.length, hen: null, T: trang.length, dang: false };
  sach.innerHTML = `
    <div class="sach-dau"><span id="sach-ten">Truyện ${s.so}: ${s.moi[0]}</span><button class="dong" type="button" data-dong aria-label="Đóng truyện">✕</button></div>
    <div class="sach-san"><div class="sach ${doi ? '' : 'don'}" id="cuon">${la.map((p, k) => `<div class="la" data-k="${k}"><div class="mat-la truoc">${p[0]}</div><div class="mat-la sau">${p[1]}</div></div>`).join('')}</div></div>
    <div class="sach-gm" aria-live="polite"></div>
    <div class="sach-dk"><button class="sach-mui" type="button" data-lat="-1" aria-label="Trang trước"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></button><span class="sach-so an-chu" aria-live="polite"></span><button class="sach-mui" type="button" data-lat="1" aria-label="Trang sau"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div>`;
  sach.classList.remove('xem-gm');
  if (trangDau) { SB.idx = Math.min(SB.max, doi ? Math.ceil(trangDau / 2) : trangDau); SB.daDap = SB.idx > (doi ? 2 : 4); }
  coSach(); capNhat(true);
  if (imLang) return;
  sach.showModal();
  // Phóng từ bìa trên kệ ra giữa màn hình
  const goc = ke.the(i), cuon = $('#cuon');
  if (goc && cuon) { const a = goc.getBoundingClientRect(), b = cuon.getBoundingClientRect(); cuon.style.setProperty('--dx', (a.left + a.width / 2 - b.left - b.width / 2) + 'px'); cuon.style.setProperty('--dy', (a.top + a.height / 2 - b.top - b.height / 2) + 'px'); cuon.classList.add('tu-bia'); const xong = e => { if (e.target === cuon) { cuon.classList.remove('tu-bia'); cuon.removeEventListener('animationend', xong); } }; cuon.addEventListener('animationend', xong); }
  // Không tự lật: giữ ở bìa đầu, chỉ lật khi người xem bấm/vuốt/dùng phím
}
// Mở sách: xòe nhanh vài trang rồi gập lại về đầu (giống lướt ngón tay qua mép sách)
function rifle() {
  if (giamChuyenDong || !SB) return;
  const phien = SB, so = Math.min(SB.doi ? 3 : 4, SB.max), buoc = [...Array(so).fill(1), ...Array(so).fill(-1)];
  const cuon = $('#cuon'); SB.riffle = true; cuon.classList.add('rifle');
  let k = 0;
  const tiep = () => {
    if (SB !== phien) return;
    if (SB.dang) return setTimeout(tiep, 16);
    if (k >= buoc.length) { SB.riffle = false; cuon.classList.remove('rifle'); return capNhat(true); }
    const t = k / (buoc.length - 1), ms = 170 + 170 * Math.sin(Math.PI * t);   // chậm ở giữa, nhanh ở hai đầu
    lat(buoc[k++], ms); setTimeout(tiep, ms * 0.55);
  };
  setTimeout(tiep, 650);
}
function coSach() {
  if (!SB) return;
  const pw = SB.doi ? Math.min(400, (innerWidth - 200) / 2, (innerHeight - 170) * 0.72) : Math.min(420, innerWidth - 32, (innerHeight - 170) * 0.72);
  const c = $('#cuon'); c.style.setProperty('--pw', pw + 'px'); c.style.setProperty('--ph', pw / 0.72 + 'px'); sach.style.setProperty('--nua-sach', (SB.doi ? pw : pw / 2) + 'px');
}
addEventListener('resize', () => {
  // Đổi cỡ cửa sổ qua ngưỡng 1 trang ↔ 2 trang thì dựng lại cuốn sách, giữ nguyên trang đang đọc
  if (SB && !SB.gm && !SB.dang && sachDoi() !== SB.doi) { const p = SB.doi ? Math.max(0, 2 * SB.idx - 1) : SB.idx; return moSach(SB.i, p, true); }
  coSach();
});
function trangDangThay() { return SB.doi ? [2 * SB.idx - 1, 2 * SB.idx] : [SB.idx]; }
function capNhat(dau) {
  const las = [...sach.querySelectorAll('.la')];
  // Trang đang lật giữ lớp trên cùng tới khi lật xong, tránh bị trang bên dưới che mất giữa chừng
  las.forEach((l, k) => { const lat = k < SB.idx; l.classList.toggle('lat', lat); l.style.zIndex = lat ? k : SB.n - k; });
  const c = $('#cuon');
  if (SB.doi) { c.classList.toggle('dong-dau', SB.idx === 0); c.classList.toggle('dong-cuoi', SB.idx === SB.n); }
  const thay = trangDangThay(), so = thay.filter(x => x >= 0 && x < SB.T).map(x => x + 1);
  sach.querySelector('.sach-so').textContent = SB.gm ? `Giải mã truyện ${SB.s.so}` : `Trang ${so.join('–')} / ${SB.T}`;
  sach.querySelector('[data-lat="-1"]').disabled = (SB.idx === 0 && !SB.gm) || SB.dang;
  sach.querySelector('[data-lat="1"]').disabled = SB.gm || SB.chan || SB.dang;   // sau bìa sau: bấm tiếp để xem giải mã
  if (SB.riffle) return;
  if (thay.includes(SB.cuoi) || SB.idx >= SB.max) danhDau(SB.s.id);   // tới trang cuối truyện thì mở khóa giải mã
  if (dau) return;
  // Khung 5 (trang số 4 trong mảng): dập dấu CHẬM 5 GIÂY, đếm ngược rồi mới lật tiếp
  if (thay.includes(4) && !SB.daDap) {
    SB.daDap = true;
    const t5 = sach.querySelector('.trang.k5');
    setTimeout(() => { t5.classList.add('dap'); am.phat('dap'); }, 500);
    batDem(t5);
  }
  if (thay.includes(5)) { const t6 = sach.querySelector('.trang.k6'); setTimeout(() => { t6.classList.add('sang'); am.phat('ding'); }, 600); }
}
function batDem(t5) {
  if (SB.idx >= SB.max) return;
  const dn = t5.querySelector('.dem-nguoc'); let con = 5;
  SB.chan = true; capNhat(true);
  setTimeout(() => { if (!SB || !SB.chan) return; dn.hidden = false; dn.querySelector('b').textContent = con; }, 900);
  SB.hen = setInterval(() => {
    if (dn.hidden) return;
    con--; am.phat('tich');
    if (con <= 0) return moKhoa(dn);
    dn.querySelector('b').textContent = con;
  }, 1000);
}
function moKhoa(dn) { clearInterval(SB.hen); SB.chan = false; if (dn) dn.hidden = true; capNhat(true); }
// Lật trang 3D: dựng tạm 1 trang cong từ nhiều dải dọc lồng nhau, mỗi dải xoay thêm một chút
// nên mép giấy cong mềm như trang thật; hình trong từng dải chỉ bị cắt, không bị kéo méo.
const LAT_MS = 850;
// gần cubic-bezier(.42,.05,.25,1): vào chậm, ra êm
const emDan = p => { let a = 0, b = 1; for (let i = 0; i < 18; i++) { const m = (a + b) / 2, x = 3 * m * (1 - m) * (1 - m) * .42 + 3 * m * m * (1 - m) * .25 + m * m * m; x < p ? a = m : b = m; } const m = (a + b) / 2; return 3 * m * (1 - m) * (1 - m) * .05 + 3 * m * m * (1 - m) + m * m * m; };
function taoCong(l) {
  const W = l.offsetWidth, H = l.offsetHeight, N = SB.doi ? 12 : 10, w = W / N;
  const truoc = l.querySelector('.mat-la.truoc').innerHTML, sau = l.querySelector('.mat-la.sau').innerHTML;
  const g = document.createElement('div');
  g.className = 'cong'; g.setAttribute('aria-hidden', 'true'); g.inert = true;
  g.style.cssText = `left:${l.offsetLeft}px;width:${W}px;height:${H}px`;
  let cha = g; const dai = [];
  for (let i = 0; i < N; i++) {
    const d = document.createElement('div');
    d.className = 'cong-dai';
    d.style.cssText = `left:${i ? w : 0}px;width:${w + 0.6}px`;   // +0.6px để không hở khe giữa các dải
    d.innerHTML = `<div class="cong-mat truoc"><div class="cong-nd" style="width:${W}px;left:${-i * w}px">${truoc}</div><i></i></div><div class="cong-mat sau"><div class="cong-nd" style="width:${W}px;left:${-(W - (i + 1) * w)}px">${sau}</div><i></i></div>`;
    cha.appendChild(d); cha = d;
    dai.push({ d, bt: d.children[0].lastElementChild, bs: d.children[1].lastElementChild });
  }
  $('#cuon').appendChild(g);
  return { g, dai, N };
}
function veCong(c, p, buoc) {
  const e = emDan(p), cong = (SB.doi ? 46 : 38) * Math.sin(Math.PI * p);
  // góc ở gáy và phần cong thêm cho mỗi dải; mép ngoài luôn đi trước gáy
  let goc = buoc > 0 ? 180 * e - cong / 2 : 180 * (1 - e) + cong / 2;
  goc = Math.max(0, Math.min(180, goc));
  const them = (buoc > 0 ? 1 : -1) * cong / (c.N - 1);
  let tuyet = goc;
  c.dai.forEach((x, i) => {
    x.d.style.transform = `rotateY(${-(i ? them : goc)}deg)`;
    if (i) tuyet += them;
    const sang = Math.sin(Math.max(0, Math.min(180, tuyet)) * Math.PI / 180);
    x.bt.style.opacity = (sang * 0.5).toFixed(3);          // mặt trước tối dần khi dựng đứng
    x.bs.style.opacity = (sang * 0.42).toFixed(3);
  });
  $('#cuon').style.setProperty('--bong-lat', (Math.sin(Math.PI * p) * 0.9).toFixed(3));
}
function lat(buoc, ms = LAT_MS) {
  if (!SB || SB.dang) return;                     // đang lật thì khóa thao tác
  if (SB.gm) { if (buoc < 0) dongGM(); return; }
  if (buoc > 0 && !SB.chan && SB.idx >= SB.max) return moGM();
  if (buoc > 0 && (SB.chan || SB.idx >= SB.max)) return;
  if (buoc < 0 && SB.idx <= 0) return;
  const k = buoc > 0 ? SB.idx : SB.idx - 1, l = sach.querySelectorAll('.la')[k], cuon = $('#cuon');
  if (giamChuyenDong) { SB.idx += buoc; return capNhat(); }
  const c = taoCong(l);
  SB.dang = true; l.style.visibility = 'hidden'; cuon.classList.add('dang-lat');
  veCong(c, 0, buoc);
  SB.idx += buoc; capNhat();
  const t0 = performance.now(), phien = SB;
  (function khung(t) {
    if (SB !== phien) return c.g.remove();
    const p = Math.min(1, (t - t0) / ms);
    veCong(c, p, buoc);
    if (p < 1) return requestAnimationFrame(khung);
    l.style.visibility = ''; c.g.remove(); cuon.classList.remove('dang-lat'); cuon.style.setProperty('--bong-lat', 0);
    SB.dang = false; capNhat(true);
  })(t0);
}
// Giải mã hiện ngay trong cửa sổ truyện, thay chỗ cuốn sách
function moGM() {
  if (!SB) return;
  danhDau(SB.s.id); SB.gm = true;
  const g = sach.querySelector('.sach-gm');
  g.innerHTML = htmlGM(SB.i);
  sach.classList.add('xem-gm');
  capNhat(true);
  am.phat('ding');
}
function dongGM(veDau) {
  if (!SB || !SB.gm) return;
  SB.gm = false; sach.classList.remove('xem-gm');
  if (veDau) { SB.idx = 0; SB.daDap = false; sach.querySelectorAll('.trang.k5, .trang.k6').forEach(t => t.classList.remove('dap', 'sang')); }
  capNhat(true);
}
function xemGiaiMa() {
  if (!SB || SB.dang) return;
  danhDau(SB.s.id);
  const phien = SB;
  const diChuyen = () => {
    if (SB !== phien) return;
    if (giamChuyenDong) return moGM();
    const san = sach.querySelector('.sach-san');
    san.classList.add('roi-di'); am.phat('luot');
    setTimeout(() => { if (SB !== phien) return; moGM(); san.classList.remove('roi-di'); }, 750);
  };
  if (SB.idx < SB.max) { lat(1); setTimeout(diChuyen, LAT_MS + 450); } else diChuyen();
}
sach.addEventListener('click', e => {
  if (e.target.closest('[data-dong]')) return sach.close();
  if (e.target.closest('[data-mo-truyen]')) return dongGM(true);
  if (e.target.closest('[data-bo-qua]')) return moKhoa(sach.querySelector('.dem-nguoc'));
  if (e.target.closest('[data-giai-ma]')) return xemGiaiMa();
  const b = e.target.closest('[data-lat]'); if (b) return lat(+b.dataset.lat);
  const c = e.target.closest('#cuon'); if (!c || keoSach.daKeo) return;
  const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width;
  lat(x < (SB.doi ? 0.5 : 0.35) ? -1 : 1);
});
sach.addEventListener('keydown', e => { if (e.key === 'ArrowRight') lat(1); if (e.key === 'ArrowLeft') lat(-1); });
const keoSach = { x: null, daKeo: false };
sach.addEventListener('pointerdown', e => { if (e.target.closest('.sach-san')) { keoSach.x = e.clientX; keoSach.daKeo = false; } });
sach.addEventListener('pointerup', e => { if (keoSach.x === null) return; const dx = e.clientX - keoSach.x; keoSach.x = null; if (Math.abs(dx) > 40) { keoSach.daKeo = true; lat(dx < 0 ? 1 : -1); setTimeout(() => { keoSach.daKeo = false; }, 0); } });
sach.addEventListener('close', () => { if (SB) clearInterval(SB.hen); SB = null; sach.innerHTML = ''; sach.classList.remove('xem-gm'); });

if (idTuHash() && !giamChuyenDong) moSach(ke.cur());
