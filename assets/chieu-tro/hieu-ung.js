
// Tỉnh Táo – hiệu ứng dùng chung trang 3 và 4: âm thanh tự tạo, chữ chạy, vòng cung lướt thẻ
const giamChuyenDong = matchMedia('(prefers-reduced-motion: reduce)').matches;

// ===== Âm thanh: tự tạo bằng Web Audio API, không dùng file có sẵn. Mặc định tắt. =====
const am = (() => {
  let ctx = null, bat = false, nhieu = null;
  try { bat = localStorage.getItem('tt-am') === '1'; } catch (e) {}
  const lay = () => {
    if (!ctx) { const A = window.AudioContext || window.webkitAudioContext; if (!A) return null; ctx = new A(); }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  };
  // Một nốt: tần số f, bắt đầu sau t0 giây, dài dur giây
  function ton(f, t0, dur, o = {}) {
    const a = ctx, t = a.currentTime + t0, osc = a.createOscillator(), g = a.createGain();
    osc.type = o.kieu || 'sine';
    osc.frequency.setValueAtTime(f, t);
    if (o.f2) osc.frequency.exponentialRampToValueAtTime(o.f2, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(o.am || 0.12, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(g).connect(a.destination);
    osc.start(t); osc.stop(t + dur + 0.05);
  }
  // Tiếng xào xạc: nhiễu trắng qua bộ lọc (giấy lật, thẻ lướt, tiếng dập)
  function xao(t0, dur, o = {}) {
    const a = ctx, t = a.currentTime + t0;
    if (!nhieu) { nhieu = a.createBuffer(1, a.sampleRate, a.sampleRate); const d = nhieu.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
    const src = a.createBufferSource(), loc = a.createBiquadFilter(), g = a.createGain();
    src.buffer = nhieu; loc.type = o.loai || 'bandpass'; loc.frequency.value = o.tan || 2000; loc.Q.value = o.q || 0.7;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(o.am || 0.2, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(loc).connect(g).connect(a.destination);
    src.start(t, Math.random() * 0.5); src.stop(t + dur + 0.05);
  }
  // Mỗi chiêu lừa 1 âm báo riêng
  const BAO_CHIEU = {
    "viec-nhe-luong-cao": () => { ton(1046, 0.42, 0.22, { am: 0.1 }); ton(1568, 0.56, 0.4, { am: 0.1 }); },                         // ting tin nhắn tuyển dụng
    "lam-nhiem-vu-chot-don": () => { [784, 988, 1318].forEach((f, k) => ton(f, 0.42 + k * 0.08, 0.22, { kieu: "triangle", am: 0.09 })); }, // ví điện tử báo cộng tiền
    "bat-coc-online": () => { for (let k = 0; k < 16; k++) ton(k % 2 ? 480 : 440, 0.42 + k * 0.04 + (k > 7 ? 0.18 : 0), 0.045, { am: 0.08 }); }, // chuông điện thoại reo gấp
    "vay-tien-online": () => { ton(1976, 0.42, 0.08, { kieu: "square", am: 0.04 }); ton(2637, 0.5, 0.35, { kieu: "square", am: 0.035 }); ton(2637, 0.78, 0.2, { kieu: "square", am: 0.02 }); }, // đồng xu rơi
    "dau-tu-tien-ao": () => { [600, 760, 920, 1180].forEach((f, k) => ton(f, 0.42 + k * 0.11, 0.07, { kieu: "square", am: 0.035 })); }, // tít tít biểu đồ tăng
    "chiem-doat-otp": () => { for (let k = 0; k < 3; k++) ton(2000, 0.42 + k * 0.14, 0.07, { kieu: "square", am: 0.035 }); }          // bíp báo mã OTP
  };
  const KIEU = {
    luot: () => xao(0, 0.09, { tan: 3200, am: 0.1 }),
    giay: () => { xao(0, 0.28, { tan: 1600, q: 0.4, am: 0.22 }); xao(0.06, 0.18, { tan: 4200, am: 0.1 }); },
    ding: () => { ton(1320, 0, 0.9, { am: 0.1 }); ton(1980, 0.02, 0.6, { am: 0.04 }); },
    dap: () => { ton(170, 0, 0.28, { am: 0.35, f2: 55 }); xao(0, 0.12, { tan: 800, am: 0.3 }); },
    tich: () => ton(1100, 0, 0.05, { kieu: 'square', am: 0.03 }),
    bao: id => { ton(880, 0, 0.18, { kieu: 'sawtooth', am: 0.05, f2: 620 }); ton(880, 0.2, 0.18, { kieu: 'sawtooth', am: 0.05, f2: 620 }); (BAO_CHIEU[id] || (() => {}))(); }
  };
  return {
    phat(k, ...a) { if (!bat) return; try { if (lay()) KIEU[k](...a); } catch (e) {} },
    dangBat: () => bat,
    dat(v) { bat = v; try { localStorage.setItem('tt-am', v ? '1' : '0'); } catch (e) {} if (v) this.phat('ding'); }
  };
})();

// Nút loa trên menu (gọi sau veHeader)
function ganNutLoa() {
  const hd = $('.hd'); if (!hd || $('#nut-loa')) return;
  const loa = '<path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/>';
  const ve = on => `<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">${loa}${on ? '<path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>' : '<path d="M16.5 9.5l5 5M21.5 9.5l-5 5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>'}</svg>`;
  hd.insertAdjacentHTML('beforeend', '<button class="nut-loa" id="nut-loa" type="button"></button>');
  const b = $('#nut-loa');
  const cap = () => { const on = am.dangBat(); b.innerHTML = ve(on); b.setAttribute('aria-pressed', on); b.setAttribute('aria-label', on ? 'Tắt âm thanh' : 'Bật âm thanh'); b.title = on ? 'Tắt âm thanh' : 'Bật âm thanh'; };
  b.onclick = () => { am.dat(!am.dangBat()); cap(); };
  cap();
  // Màn rộng: bản des không có nút loa trên thanh menu → nổi ở góc dưới phải màn hình
  const mq = matchMedia('(min-width:1121px)');
  const doi = () => { mq.matches ? (document.body.appendChild(b), b.classList.add('loa-noi')) : (hd.appendChild(b), b.classList.remove('loa-noi')); };
  doi(); mq.addEventListener('change', doi);
}

// ===== Chữ chạy: tiêu đề hiện như đang được giải mã, cụm cảnh báo nháy đỏ =====
function chuChay(el, cumDo) {
  const goc = el.textContent.trim();
  const xong = () => { el.innerHTML = cumDo && goc.includes(cumDo) ? goc.replace(cumDo, `<span class="nhay-do">${cumDo}</span>`) : goc; el.removeAttribute('aria-label'); el.style.minHeight = ''; el.classList.add('chu-xong'); };
  if (giamChuyenDong) return xong();
  const KT = 'ABCDĐEGHKLMNOPQRSTUVXY#%&?!0123456789', n = goc.length, T = 1200, t0 = performance.now();
  el.setAttribute('aria-label', goc);
  el.style.minHeight = el.offsetHeight + 'px';
  (function buoc(t) {
    const p = Math.min(1, (t - t0) / T), lo = Math.floor(p * p * n * 1.05);
    let s = '';
    for (let i = 0; i < n; i++) s += i < lo || goc[i] === ' ' ? goc[i] : KT[Math.random() * KT.length | 0];
    el.textContent = s;
    p < 1 ? requestAnimationFrame(buoc) : xong();
  })(t0);
}
// Đoạn mô tả trượt lên từng chữ, nối nhau như từng dòng
function truotLen(el) {
  if (giamChuyenDong) return;
  el.innerHTML = el.textContent.trim().split(/\s+/).map((w, i) => `<span class="tu" style="animation-delay:${300 + i * 22}ms">${w}</span>`).join(' ');
}

// ===== Vòng cung: lướt từng thẻ bằng cuộn chuột, kéo, vuốt, phím mũi tên =====
// o: { so, mau(i) -> html, ten(i) -> html, doi(i), mo(i, node), dau }
function vongCung(el, o) {
  const n = o.so;
  let cur = Math.max(0, Math.min(n - 1, o.dau || 0)), khoaCuon = 0, tichCuon = 0;
  el.classList.add('vc'); if (o.kieu) el.classList.add(o.kieu); if (giamChuyenDong) el.classList.add('giam');
  el.innerHTML = `
    <div class="vc-dem" aria-hidden="true"><b>01</b> / ${String(n).padStart(2, '0')}</div>
    <div class="vc-san">${Array.from({ length: n }, (_, i) => `<div class="vc-muc" data-i="${i}" role="button">${o.mau(i)}</div>`).join('')}</div>
    <div class="vc-dk"><button type="button" class="vc-nut" data-buoc="-1" aria-label="Thẻ trước">←</button><div class="vc-ten" aria-live="polite"></div><button type="button" class="vc-nut" data-buoc="1" aria-label="Thẻ sau">→</button></div>`;
  const san = el.querySelector('.vc-san'), muc = [...el.querySelectorAll('.vc-muc')];

  function dat() {
    const w = muc[0].offsetWidth || 280;
    muc.forEach((m, i) => {
      let d = i - cur; if (o.vong) { d = ((d % n) + n) % n; if (d > n / 2) d -= n; }   // vòng lặp: luôn có thẻ ở cả hai bên
      const a = Math.abs(d), s = Math.sign(d);
      m.classList.toggle('giua', d === 0);
      m.tabIndex = d === 0 ? 0 : -1;
      m.setAttribute('aria-label', o.nhan ? o.nhan(i, d === 0) : '');
      if (giamChuyenDong) return;
      if (o.kieu === 'ham') {
        // Đường hầm: thẻ giữa phẳng, thẻ hai bên nối mép nhau thành bức tường lùi sâu (kiểu Folioir)
        const g = 14, th = 48 * Math.PI / 180, sx = a === 0 ? 0 : s * (w + g + (a - 1) * (w * Math.cos(th) + g * 0.6)), z = a === 0 ? 0 : -(a - 1) * w * Math.sin(th);
        m.style.transformOrigin = s > 0 ? 'left center' : s < 0 ? 'right center' : m.style.transformOrigin;
        m.style.transform = `translateX(-50%) translate3d(${sx}px, 0, ${z}px) rotateY(${s * (a ? 48 : 0)}deg)`;
        m.style.opacity = a > 2 ? 0 : 1;
        m.style.filter = a ? `brightness(${0.78 - (a - 1) * 0.16})` : '';
        m.style.zIndex = 10 - a;
        m.style.pointerEvents = a > 2 ? 'none' : '';
        return;
      }
      const x = a === 0 ? 0 : s * (w * 0.62 + (a - 1) * w * 0.38);
      m.style.transform = `translateX(-50%) translateX(${x}px) translateZ(${-a * 150}px) rotateY(${-s * Math.min(a, 2) * 30}deg)`;
      m.style.opacity = a > 2 ? 0 : 1;
      m.style.filter = a ? `brightness(${1 - Math.min(a, 2) * 0.28})` : '';
      m.style.zIndex = 10 - a;
      m.style.pointerEvents = a > 2 ? 'none' : '';
    });
    el.querySelector('.vc-dem b').textContent = String(cur + 1).padStart(2, '0');
    el.querySelector('.vc-ten').innerHTML = o.ten(cur);
    el.querySelector('[data-buoc="-1"]').disabled = !o.vong && cur === 0;
    el.querySelector('[data-buoc="1"]').disabled = !o.vong && cur === n - 1;
  }
  function den(i, im) {
    i = o.vong ? ((i % n) + n) % n : Math.max(0, Math.min(n - 1, i));
    if (i === cur) return;
    cur = i; dat();
    if (!im) am.phat('luot');
    o.doi && o.doi(cur);
  }
  el.addEventListener('click', e => {
    const b = e.target.closest('.vc-nut'); if (b) return den(cur + +b.dataset.buoc);
    const m = e.target.closest('.vc-muc'); if (!m || keo.daKeo) return;
    const i = +m.dataset.i;
    if (giamChuyenDong || i === cur) o.mo(i, m); else den(i);
  });
  el.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); den(cur + (e.key === 'ArrowRight' ? 1 : -1)); muc[cur].focus({ preventScroll: true }); }
    else if ((e.key === 'Enter' || e.key === ' ') && e.target.classList.contains('vc-muc')) { e.preventDefault(); o.mo(+e.target.dataset.i, e.target); }
  });
  // Cuộn chuột trên vòng cung: lướt thẻ; ở thẻ đầu/cuối thì trả lại cuộn trang
  // Cuộn chuột/trackpad: mỗi lần vuốt chỉ sang đúng 1 thẻ; phải dừng tay mới sang thẻ tiếp
  let dangCuon = false, nghi = 0;
  san.addEventListener('wheel', e => {
    if (giamChuyenDong) return;
    const v = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY, sau = cur + (v > 0 ? 1 : -1);
    if (!o.vong && (sau < 0 || sau >= n)) return;
    e.preventDefault();
    clearTimeout(nghi); nghi = setTimeout(() => { dangCuon = false; tichCuon = 0; }, 260);
    if (dangCuon) return;
    tichCuon += v;
    if (Math.abs(tichCuon) < 30) return;
    dangCuon = true; den(sau);
  }, { passive: false });
  // Kéo bằng chuột hoặc vuốt
  const keo = { x: null, daKeo: false };
  san.addEventListener('pointerdown', e => { keo.x = e.clientX; keo.daKeo = false; });
  san.addEventListener('pointermove', e => { if (keo.x !== null && Math.abs(e.clientX - keo.x) > 8) keo.daKeo = true; });
  const tha = e => {
    if (keo.x === null) return;
    const dx = e.clientX - keo.x; keo.x = null;
    if (Math.abs(dx) > 40) den(cur + (dx < 0 ? 1 : -1));
    setTimeout(() => { keo.daKeo = false; }, 0);
  };
  san.addEventListener('pointerup', tha); san.addEventListener('pointercancel', () => { keo.x = null; });
  addEventListener('resize', dat);
  dat();
  return { den: i => den(i, true), cur: () => cur, the: i => muc[i] };
}

