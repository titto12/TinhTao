/* Intro dem nguoc 5s: thanh trang day dan, man hinh do dan, tick moi giay + canh bao khi het gio */
(() => {
  const DURATION = 5000;                                  // ms
  const NEXT_PAGE = 'trang-chu.html';                     // trang chuyen den sau khi bam "Click de xem tiep"
  /* ===== AM THANH: bo file vao thu muc assets/intro/audio/ =====
     tick  : phat moi giay (05, 04, 03, 02, 01)
     alarm : phat khi het gio, lap lai den khi bam "Click de xem tiep" */
  const DIRS = ['assets/intro/audio/'];                 // thu muc chua tick.mp3 va alarm.mp3 (tinh tu trang index.html)
  const FILES = { tick: 'tick.mp3', alarm: 'alarm.mp3' };
  const VOLUME = { tick: 1, alarm: 1 };                   // 0 -> 1
  const LOOP_ALARM = true;

  const root = document.getElementById('intro');
  if (!root) return;

  /* ---- Am thanh ---- */
  const A = {};
  for (const k in FILES) {
    const a = new Audio(); a.preload = 'auto'; a.volume = VOLUME[k]; a.loop = k === 'alarm' && LOOP_ALARM; A[k] = a;
    let i = 0;
    a.addEventListener('error', () => {                    // khong tai duoc -> thu thu muc ke tiep
      if (++i < DIRS.length) { a.src = DIRS[i] + FILES[k]; a.load(); }
      else console.warn('[intro] Khong tim thay file am thanh:', FILES[k], '(da thu:', DIRS.join(', ') + ')');
    });
    a.src = DIRS[0] + FILES[k];
  }
  const play = a => { a.currentTime = 0; a.play().catch(() => {}); };
  const stop = a => { a.pause(); a.currentTime = 0; };
  /* ---- Gauge ---- */
  const NS = 'http://www.w3.org/2000/svg', CX = 230, CY = 215, R = 160, A0 = -118, A1 = 118;
  const pt = (a, r) => [CX + r * Math.sin(a * Math.PI / 180), CY - r * Math.cos(a * Math.PI / 180)];
  const el = (n, at, p) => { const e = document.createElementNS(NS, n); for (const k in at) e.setAttribute(k, at[k]); p && p.appendChild(e); return e; };
  const svg = root.querySelector('.i-gauge svg');
  const defs = el('defs', {}, svg);
  const flt = el('filter', { id: 'gl', x: '-30%', y: '-30%', width: '160%', height: '160%' }, defs);
  el('feGaussianBlur', { stdDeviation: 4, result: 'b' }, flt);
  const mg = el('feMerge', {}, flt); el('feMergeNode', { in: 'b' }, mg); el('feMergeNode', { in: 'SourceGraphic' }, mg);
  el('circle', { class: 'ring', cx: CX, cy: CY, r: 190 }, svg);
  el('circle', { class: 'ring', cx: CX, cy: CY, r: 135, opacity: .45 }, svg);
  el('line', { class: 'cross', x1: CX - 12, x2: CX + 12, y1: CY, y2: CY }, svg);
  el('line', { class: 'cross', x1: CX, x2: CX, y1: CY - 12, y2: CY + 12 }, svg);
  const ticks = [];
  for (let a = A0, i = 0; a <= A1; a += 4, i++) {
    const [x1, y1] = pt(a, 176), [x2, y2] = pt(a, i % 5 ? 186 : 194);
    const t = el('line', { class: 'tk', x1, y1, x2, y2 }, svg); t.dataset.a = a; ticks.push(t);
  }
  const d = `M${pt(A0, R)} A${R} ${R} 0 1 1 ${pt(A1, R)}`;
  el('path', { class: 'track', d }, svg);
  const fill = el('path', { class: 'fill', d, pathLength: 100 }, svg);

  /* ---- Chay ---- */
  const digits = root.querySelector('.d');
  let t0, last = 99, lit = -1, finished = false;
  function frame(now) {
    t0 = t0 || now;
    const p = Math.min((now - t0) / DURATION, 1), n = Math.ceil((1 - p) * 5);
    fill.style.strokeDashoffset = 100 * (1 - p);
    root.style.setProperty('--flood', Math.pow(p, 1.6).toFixed(3));
    const w = Math.round(59 + 196 * p * p); root.style.setProperty('--dg', `rgb(255,${w},${w})`);
    const ang = A0 + p * (A1 - A0), idx = ticks.filter(t => +t.dataset.a <= ang).length;
    if (idx !== lit) { ticks.forEach((t, i) => t.classList.toggle('on', i < idx)); lit = idx; }
    if (n !== last) { last = n; digits.textContent = String(n).padStart(2, '0'); if (n > 0) play(A.tick); }
    if (p < 1) return requestAnimationFrame(frame);
    finished = true; root.classList.add('is-done', 'is-alarm'); play(A.alarm);
    navigator.vibrate && navigator.vibrate([200, 100, 200]);
  }
  function leave() {
    stop(A.alarm); root.classList.add('is-leaving'); document.body.classList.remove('intro-lock');
    setTimeout(() => { location.href = NEXT_PAGE; }, 650);
  }
  root.addEventListener('click', () => finished && leave());

  /* ---- Man hinh chao mung: click xong moi bat dau intro ---- */
  const ready = Promise.race([document.fonts.load('700 1em "DSEG7 Classic"'), new Promise(r => setTimeout(r, 1500))]);
  const begin = () => ready.then(() => requestAnimationFrame(frame));
  const welcome = document.getElementById('welcome');
  if (!welcome) begin();
  else {
    /* ---- Go chu + tieng go phim ---- */
    const title = welcome.querySelector('.w-title'), sub = welcome.querySelector('.w-sub'), full = title.textContent.trim().normalize('NFC');
    title.setAttribute('aria-label', full); title.textContent = '';
    const chars = [];
    full.split(' ').forEach((word, i) => {
      if (i) title.append(' ');
      const w = document.createElement('span'); w.style.display = 'inline-block'; w.setAttribute('aria-hidden', 'true');
      [...word].forEach(c => { const e = document.createElement('span'); e.textContent = c; e.style.visibility = 'hidden'; w.append(e); chars.push(e); });
      title.append(w);
    });
    const AC = window.AudioContext || window.webkitAudioContext, ctx = AC ? new AC() : null;
    let noise;
    function key() {
      if (!ctx || ctx.state !== 'running') return;
      if (!noise) { noise = ctx.createBuffer(1, ctx.sampleRate * .035, ctx.sampleRate); const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 4); }
      const src = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
      src.buffer = noise; src.playbackRate.value = .85 + Math.random() * .3; f.type = 'bandpass'; f.frequency.value = 2400; g.gain.value = .55;
      src.connect(f).connect(g).connect(ctx.destination); src.start();
    }
    function type() {
      sub.style.visibility = 'hidden';
      let i = 0;
      const step = () => {
        if (!welcome.isConnected) return;
        chars[i++].style.visibility = 'visible'; key();
        if (i < chars.length) return setTimeout(step, 75 + Math.random() * 55);
        sub.textContent = 'Click chuột để tiếp tục'; sub.style.visibility = 'visible';
      };
      setTimeout(step, 250);
    }
    /* go luon khi vao trang; tieng chi co neu trinh duyet cho phep tu phat */
    sub.style.visibility = 'hidden';
    if (ctx) ctx.resume().catch(() => {});
    type();
    let went = false; root.inert = true; welcome.focus({ preventScroll: true });
    const go = () => {
      if (went) return; went = true;
      // "mo khoa" cac file am thanh ngay trong cu click (Safari/iOS yeu cau), roi moi chay dem nguoc
      const primed = Object.values(A).map(a => { a.muted = true; return a.play().then(() => { a.pause(); a.currentTime = 0; a.muted = false; }).catch(() => { a.muted = false; }); });
      welcome.classList.add('is-leaving'); root.inert = false; setTimeout(() => welcome.remove(), 500);
      Promise.all(primed).then(begin);
    };
    welcome.addEventListener('click', go);
    welcome.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
  }
  /* quay lai bang nut Back (bfcache): tai lai de intro chay lai tu dau */
  addEventListener('pageshow', e => { if (e.persisted) location.reload(); });
})();
