
// Tỉnh Táo – hiệu ứng theo góp ý Canva. Không dùng thư viện ngoài: tự tính theo vị trí cuộn bằng requestAnimationFrame.
// Tham khảo (dimaac.com/projects): flowart, cylinder-gallery, stack-scroll, alexandra, settle-text, book, scroll-stand, cursor-text-masking.

const viTriDoc = el => { let y = 0; for (let e = el; e; e = e.offsetParent) y += e.offsetTop; return y; };   // không bị ảnh hưởng bởi transform
const kep = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const emVao = t => -(Math.cos(Math.PI * t) - 1) / 2;          // ~ power1.inOut
const emRa3 = t => 1 - Math.pow(1 - t, 3);                     // ~ power3.out

// ===== Vòng lặp cuộn chung: mỗi việc nhận tiến độ đã làm mượt (giống scrub:1) =====
const viecCuon = [];
function theoCuon(tinh, ve, muot = 0.12) {
  const v = { tinh, ve, muot, gt: null };
  viecCuon.push(v);
  return v;
}
(function vongCuon() {
  for (const v of viecCuon) {
    const dich = v.tinh();
    v.gt = v.gt === null || giamChuyenDong ? dich : v.gt + (dich - v.gt) * v.muot;
    if (Math.abs(dich - v.gt) < 0.0005) v.gt = dich;
    v.ve(v.gt);
  }
  requestAnimationFrame(vongCuon);
})();

// Element trang trí trôi theo cuộn (data-cuon = hệ số trôi, âm là trôi lên) và xoay nhẹ
function trangTriCuon() {
  document.querySelectorAll('[data-cuon]').forEach(el => {
    const k = +el.dataset.cuon;
    theoCuon(() => Math.min(scrollY, innerHeight * 1.2), y => {
      el.style.translate = `0 ${(y * k).toFixed(1)}px`;
      el.style.transform = `rotate(${(y * k * 0.06).toFixed(2)}deg) scale(${(1 + Math.abs(y * k) / 1600).toFixed(3)})`;
    });
  });
}

// Flowart: hero đứng yên, phần nội dung phía dưới vươn lên từ góc nghiêng 30° rồi thẳng ra, che dần hero
function phuLen(hero, khoi, goc = 30) {
  if (giamChuyenDong) return;
  hero.classList.add('hero-ghim');
  const datTop = () => { const h = document.querySelector('header'); hero.style.setProperty('--cao-header', (h ? h.offsetHeight : 64) + 'px'); };
  datTop(); addEventListener('resize', datTop);
  theoCuon(() => {
    const top = viTriDoc(khoi) - scrollY;
    return kep((innerHeight - top) / (innerHeight * 0.75));    // top chạm đáy màn → top ở 25% màn
  }, p => {
    khoi.style.transform = `rotate(${((innerWidth < 700 ? goc * 0.4 : goc) * (1 - p)).toFixed(2)}deg)`;
    hero.style.opacity = (1 - p * 0.55).toFixed(3);
    hero.style.transform = `scale(${(1 - p * 0.06).toFixed(4)})`;
    // khi khối nội dung đã che kín màn hình thì ẩn hẳn hero, tránh element trang trí lộ ra ở cuối trang
    hero.style.visibility = viTriDoc(khoi) - scrollY < -innerHeight * 0.1 ? 'hidden' : '';
  }, 0.14);
}

// ===== Vòng trụ xoay 3D (cylinder gallery) – thẻ DOM thật để vẫn bấm mở hồ sơ được =====
// o: { so, mau(i) -> html, ten(i) -> html, doi(i), mo(i, node), dau }
function truTron(el, o) {
  const n = o.so, buocGoc = 360 / n;
  el.classList.add('tru');
  el.innerHTML = `<p class="tru-dem" aria-live="polite"></p>
    <div class="tru-san" tabindex="0" aria-roledescription="vòng trụ" aria-label="6 chiêu lừa. Kéo hoặc dùng phím mũi tên để xoay, Enter để mở hồ sơ">
      <div class="tru-nghieng"><div class="tru-vong">${Array.from({ length: n }, (_, i) => `<div class="tru-the" data-i="${i}" role="button" tabindex="-1"><div class="mat">${o.mau(i)}<i class="toi"></i></div><div class="lung"></div></div>`).join('')}</div></div>
    </div>
    <div class="tru-dk"><button class="vc-nut" type="button" data-buoc="-1" aria-label="Chiêu trước">←</button><div class="vc-ten" aria-live="polite"></div><button class="vc-nut" type="button" data-buoc="1" aria-label="Chiêu sau">→</button></div>`;
  const san = el.querySelector('.tru-san'), nghieng = el.querySelector('.tru-nghieng'), vong = el.querySelector('.tru-vong');
  const the = [...el.querySelectorAll('.tru-the')];
  let W = 0, H = 0, R = 0;
  function co() {
    const rong = san.clientWidth;
    W = Math.min(560, rong * (rong < 700 ? 0.74 : 0.38), rong < 700 ? 1e9 : san.clientHeight * 0.75 / 0.7); H = W * (rong < 700 ? 1.22 : 0.7);
    R = (W / 2) / Math.tan(Math.PI / n) + 26;
    vong.style.setProperty('--w', W + 'px'); vong.style.setProperty('--h', H + 'px');
    the.forEach((t, i) => { t.style.transform = `rotateY(${i * buocGoc}deg) translateZ(${R}px)`; });
    vong.style.transform = `translateZ(${-R}px) rotateY(${-goc}deg)`;
  }
  // Trạng thái quay: góc hiện tại, tốc độ, đích khi bấm mũi tên
  const NGHI = 0.06;                                   // tốc độ tự quay khi để yên (độ/khung)
  let keo = null;
  let goc = (o.dau || 0) * buocGoc, toc = 0, dich = null, nghiengT = 0, cur = -1, dungTay = 0, tre = performance.now();
    if (!giamChuyenDong) { goc -= 360 * 1.5; toc = 9; } // vào trang: quay nhanh rồi chậm lại
  const truoc = () => ((Math.round(goc / buocGoc) % n) + n) % n;
  function capNhatTruoc() {
    const k = truoc(); if (k === cur) return;
    cur = k;
    the.forEach((t, i) => { t.classList.toggle('truoc', i === k); t.setAttribute('aria-label', o.nhan ? o.nhan(i, i === k) : ''); });
    el.querySelector('.vc-ten').innerHTML = o.ten(k);
    el.querySelector('.tru-dem').innerHTML = `<b>${String(k + 1).padStart(2, '0')}</b> / ${String(n).padStart(2, '0')}`;
    o.doi && o.doi(k);
  }
  function khung(t) {
    const dt = Math.min(3, (t - tre) / 16.67); tre = t;
    if (dich !== null) {                              // bấm mũi tên / Enter: trượt êm tới đích
      const d = dich - goc; goc += d * Math.min(1, 0.12 * dt);
      if (Math.abs(d) < 0.05) { goc = dich; dich = null; }
    } else {
      goc += toc * dt;
      const nen = t < dungTay ? 0 : (san.matches(':hover') ? 0 : NGHI);
      toc += (nen - toc) * Math.min(1, 0.03 * dt);
    }
    nghiengT += dt / 60;
    const ng = -(0.20 + Math.sin(nghiengT * Math.PI / 4) * 0.04);   // nghiêng nhẹ, lắc chậm 4 giây
    nghieng.style.transform = `rotateX(-8deg) rotateZ(${(ng * 18).toFixed(2)}deg)`;
    vong.style.transform = `translateZ(${-R}px) rotateY(${(-goc).toFixed(3)}deg)`;
    the.forEach((tt, i) => {                           // càng quay ra sau càng tối
      const a = ((i * buocGoc - goc) % 360 + 540) % 360 - 180;
      tt.style.setProperty('--toi', (Math.min(1, Math.abs(a) / 150) * 0.7).toFixed(3));
    });
    capNhatTruoc();
    requestAnimationFrame(khung);
  }
  function den(i) {
    const hien = goc / buocGoc; let k = Math.round(hien);
    const lech = ((i - k) % n + n) % n; k += lech > n / 2 ? lech - n : lech;
    dich = k * buocGoc; toc = 0; dungTay = performance.now() + 2500;
  }
  const buoc = s => { const k = Math.round(goc / buocGoc) + s; dich = k * buocGoc; toc = 0; dungTay = performance.now() + 2500; };
  el.querySelectorAll('[data-buoc]').forEach(b => b.addEventListener('click', () => { buoc(+b.dataset.buoc); am.phat('luot'); }));
  san.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') { e.preventDefault(); buoc(1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); buoc(-1); }
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); o.mo(cur, the[cur]); }
  });
  // Kéo / vuốt: truyền đà quay; cuộn ngang trên bàn di chuột cũng quay
  san.addEventListener('pointerdown', e => { keo = { x: e.clientX, x0: e.clientX, t: performance.now(), di: 0 }; san.classList.add('keo'); dich = null; });
  addEventListener('pointermove', e => {
    if (!keo) return;
    const dx = e.clientX - keo.x; keo.x = e.clientX; keo.di += Math.abs(dx);
    goc -= dx * 0.18; toc = -dx * 0.18; dungTay = performance.now() + 1500;
  });
  addEventListener('pointerup', e => {
    if (!keo) return;
    const daKeo = keo.di > 8; keo = null; san.classList.remove('keo');
    if (daKeo) return;
    const t = e.target.closest && e.target.closest('.tru-the');
    if (!t) return;
    const i = +t.dataset.i;
    if (i === cur) o.mo(i, t); else { den(i); am.phat('luot'); }
  });
  san.addEventListener('wheel', e => {
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;      // cuộn dọc vẫn cuộn trang
    e.preventDefault(); toc = kep(e.deltaX * 0.04, -8, 8); dich = null; dungTay = performance.now() + 1200;
  }, { passive: false });
  co(); addEventListener('resize', co);
  capNhatTruoc(); requestAnimationFrame(khung);
  return { cur: () => cur, den };
}

// ===== Chữ rơi rồi lắng thành từ (settle-text): chạy theo thời gian khi màn hiện ra =====
function tachChu(el) {
  if (el.dataset.tach) return [...el.querySelectorAll('.ch')];
  const t = el.textContent; el.dataset.tach = 1; el.setAttribute('aria-label', t);
  el.classList.add('lang-khung');
  el.innerHTML = `<span class="lang-ray" aria-hidden="true">${t.split(' ').map(w => `<span class="lang">${[...w].map(c => `<span class="ch">${c}</span>`).join('')}</span>`).join(' ')}</span>`;
  return [...el.querySelectorAll('.ch')];
}
function langChu(el, { ms = 1400, nguoc = false, tu = 100 } = {}) {
  const ch = tachChu(el), n = ch.length, ray = el.querySelector('.lang-ray');
  if (giamChuyenDong) { ch.forEach(c => c.style.transform = ''); ray.style.transform = ''; return Promise.resolve(); }
  const t0 = performance.now();
  return new Promise(xong => (function f(t) {
    const p = kep((t - t0) / ms);
    ray.style.transform = `translateX(${(tu * (1 - emRa3(p))).toFixed(2)}%)`;
    ch.forEach((c, i) => {
      const si = nguoc ? n - 1 - i : i, d = 0.1 + (si / n) * 0.6, du = 0.3;
      const cp = emRa3(kep((p - d) / du));
      c.style.transform = `translateY(${((i % 2 ? 150 : -150) * (1 - cp)).toFixed(1)}px)`;
      c.style.opacity = kep(cp * 3).toFixed(2);
    });
    p < 1 && el.isConnected ? requestAnimationFrame(f) : xong();
  })(t0));
}

// ===== Trang 4: sách trên kệ đứng dậy khi cuộn tới (scroll-stand) + chữ mô tả đổi màu từng từ =====
function sachDungDay(ke, cot = () => (innerWidth <= 700 ? 2 : 3)) {
  if (giamChuyenDong) return;
  const TU = { 3: [[70, 14, 36], [90, 0, 18], [70, -14, 36]], 2: [[78, 10, 26], [78, -10, 26]] };
  theoCuon(() => {
    const r = ke.getBoundingClientRect();
    return kep((innerHeight * 0.95 - r.top) / (innerHeight * 0.55));
  }, p => {
    const c = cot(), tu = TU[c];
    [...ke.querySelectorAll('.ke-cuon')].forEach((b, i) => {
      const hang = Math.floor(i / c), q = kep((p - hang * 0.18) / (1 - 0.18)), e = 1 - emVao(q);
      const [rx, ry, y] = tu[i % c];
      b.style.transform = e < 0.001 ? '' : `perspective(1400px) translateY(${(y * e).toFixed(1)}px) rotateX(${(rx * e).toFixed(2)}deg) rotateY(${(ry * e).toFixed(2)}deg)`;
    });
  }, 0.1);
}
function chuDoiMau(p, tienDo) {
  if (!p || giamChuyenDong) return;
  // giữ nguyên phần in nghiêng (<em>): chữ trong em đổi sang vàng thay vì trắng
  p.innerHTML = [...p.childNodes].map(n => { const em = n.nodeName === 'EM', t = n.textContent.trim(); if (!t) return ''; const w = t.split(/\s+/).map(x => `<span class="doi-mau${em ? ' vang' : ''}">${x}</span>`).join(' '); return em ? `<em>${w}</em>` : w; }).filter(Boolean).join(' ');
  const tu = [...p.querySelectorAll('.doi-mau')];
  theoCuon(tienDo || (() => { const r = p.getBoundingClientRect(); return kep((innerHeight * 0.85 - r.top) / (innerHeight * 0.45)); }), v => {
    tu.forEach((w, i) => { const xong = v > 0.05 + i * (0.9 / tu.length); w.style.color = xong ? (w.classList.contains('vang') ? 'var(--vang)' : 'var(--trang)') : '#FF6B76'; w.style.opacity = xong ? 1 : 0.55; });
  }, 0.15);
}

// ===== Trang 4: kính lúp theo chuột – vòng tròn đi theo chuột, rê vào bìa thì phóng to và lộ lớp "giải mã" =====
function kinhLup(vung, chon = '.bia') {
  if (giamChuyenDong) return;
  // Kiểm tra chuột mỗi lần di chuyển (không chỉ lúc tải trang) để đổi máy/thu nhỏ cửa sổ vẫn có hiệu ứng
  const coChuot = e => e.pointerType === 'mouse' || e.pointerType === 'pen';
  const dot = document.createElement('div'); dot.className = 'kinh-lup'; dot.setAttribute('aria-hidden', 'true'); document.body.appendChild(dot);
  let tx = -999, ty = -999, x = tx, y = ty, s = 20, ts = 20, vx = 0, vy = 0, vs = 0, trong = false, tren = null;
  vung.addEventListener('pointermove', e => { if (!coChuot(e)) return; tx = e.clientX; ty = e.clientY; trong = true; const b = e.target.closest(chon); tren = b; ts = b ? 170 : 20; });
  vung.addEventListener('pointerleave', () => { trong = false; tren = null; ts = 20; });
  (function f() {
    // lò xo có vượt nhẹ (giống back.out)
    vx = (vx + (tx - x) * 0.12) * 0.75; x += vx;
    vy = (vy + (ty - y) * 0.12) * 0.75; y += vy;
    vs = (vs + (ts - s) * 0.12) * 0.75; s += vs;
    dot.style.transform = `translate(${x}px, ${y}px)`;
    dot.classList.toggle('hien', trong); dot.classList.toggle('to', !!tren);
    vung.querySelectorAll(chon).forEach(b => {
      const an = b.querySelector('.bia-an'); if (!an) return;
      const r = b.getBoundingClientRect();
      an.style.setProperty('--ks', (trong ? Math.max(0, s) : 0).toFixed(1) + 'px');
      an.style.setProperty('--kx', (x - r.left - s / 2).toFixed(1) + 'px');
      an.style.setProperty('--ky', (y - r.top - s / 2).toFixed(1) + 'px');
    });
    requestAnimationFrame(f);
  })();
}

// ===== Trang 4: ghim cả hero (tiêu đề + băng vàng đen + mô tả) để lướt dài hơn; chữ mô tả đổi màu dần theo quãng cuộn, băng trượt ngang =====
function ghimGiaiMa() {
  const ghim = document.getElementById('gm-ghim'), p = document.getElementById('mo-ta'), bang = ghim && ghim.querySelector('.bang-cheo');
  if (!ghim) return;
  const datTop = () => { const h = document.querySelector('header'); ghim.style.setProperty('--cao-header', (h ? h.offsetHeight : 64) + 'px'); };
  datTop(); addEventListener('resize', datTop);
  if (giamChuyenDong) { ghim.classList.add('khong-ghim'); return; }
  const tienDo = () => kep((scrollY - viTriDoc(ghim)) / Math.max(1, ghim.offsetHeight - innerHeight));
  const dinh = ghim.querySelector('.gm-dinh'), td = ghim.querySelector('.td-khung'), moTa = p.closest('.wrap');
  const em = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  // độ lệch để tiêu đề nằm đúng giữa màn lúc đầu (đo lại khi đổi cỡ màn)
  let d = 0, to = 1;
  const doLech = () => { [td, bang, moTa].forEach(x => x.style.transform = ''); const r = td.getBoundingClientRect(), k = dinh.getBoundingClientRect(); d = k.top + k.height / 2 - (r.top + r.height / 2); const rg = document.createRange(); rg.selectNodeContents(td.querySelector("h1")); const wc = rg.getBoundingClientRect().width || r.width; to = Math.max(1, Math.min(1.25, innerWidth * (innerWidth < 700 ? 0.72 : 0.55) / wc, k.height * 0.45 / r.height)); };
  doLech(); addEventListener('resize', () => { doLech(); });
  // 1) 0–12%: chỉ có tiêu đề ở giữa  2) 12–40%: tiêu đề nhích lên, băng + mô tả hiện ra  3) 40–85%: chữ mô tả đổi màu  4) giữ lại rồi mới tới kệ
  chuDoiMau(p, () => kep((tienDo() - 0.4) / 0.45));
  theoCuon(tienDo, v => {
    const e = em(kep((v - 0.12) / 0.28)), lech = (d * (1 - e)).toFixed(1);
    td.style.transform = `translateY(${lech}px) scale(${(to - (to - 1) * e).toFixed(4)})`;
    bang.style.transform = `translateY(${(d * (1 - e) + 60 * (1 - e)).toFixed(1)}px)`; bang.style.opacity = e.toFixed(3);
    moTa.style.transform = `translateY(${(d * (1 - e) + 90 * (1 - e)).toFixed(1)}px)`; moTa.style.opacity = e.toFixed(3);
    bang.style.setProperty('--lech', ((v - 0.5) * 12).toFixed(2) + '%');
  }, 0.15);
}

