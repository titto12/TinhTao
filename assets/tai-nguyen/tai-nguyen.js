/* ---------- Alternate column scroll: cột lẻ trôi lên, cột chẵn trôi xuống, có lerp ---------- */
(function(){
  const runway = document.getElementById('runway');
  if(!runway) return;
  const stage = runway.querySelector('.stage');
  const cols = [...runway.querySelectorAll('.col')];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const EASE = 0.08;           // 0.05 = mượt/trễ hơn, 0.2 = bám sát hơn
  const SCROLL_RATIO = 1;      // 1 = quãng cuộn bằng đúng quãng ảnh trôi; >1 = trôi chậm hơn
  let overflow = [], vh = 0, p = 0, target = 0;

  function measure(){
    vh = stage.clientHeight;
    if(!vh) return;
    overflow = cols.map(c => Math.max(0, c.offsetHeight - vh));
    runway.style.height = (vh + Math.max(...overflow) * SCROLL_RATIO) + 'px';
    read();
  }
  function read(){
    const range = runway.offsetHeight - vh;
    target = range > 0 ? Math.min(1, Math.max(0, (-runway.getBoundingClientRect().top) / range)) : 0;
  }
  addEventListener('scroll', read, {passive:true});
  const ro = new ResizeObserver(measure);
  ro.observe(stage); cols.forEach(c => ro.observe(c));
  runway.querySelectorAll('img').forEach(i => i.addEventListener('load', measure));
  measure(); p = target;

  (function tick(){
    p += (target - p) * (reduce ? 1 : EASE);
    cols.forEach((c, i) => {
      const o = overflow[i] || 0;
      const y = c.dataset.dir === 'down' ? -(1 - p) * o : -p * o;   // 2 chiều ngược nhau
      c.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0)`;
    });
    requestAnimationFrame(tick);
  })();

  /* ---------- Lightbox xem ảnh + zoom ---------- */
  const lb = document.getElementById('lightbox');
  if(!lb) return;
  const img = lb.querySelector('img'), out = lb.querySelector('output');
  let zoom = 100, lastFocus = null;
  const apply = () => { img.style.height = `calc((100vh - 100px) * ${zoom/100})`; out.textContent = zoom + '%'; };
  const open = (src, alt) => { lastFocus = document.activeElement; img.src = src; img.alt = alt || ''; zoom = 100; apply(); lb.classList.add('open'); document.body.style.overflow='hidden'; lb.querySelector('.lb-close').focus(); };
  const close = () => { lb.classList.remove('open'); document.body.style.overflow=''; lastFocus && lastFocus.focus(); };
  document.querySelectorAll('.card').forEach(c => c.addEventListener('click', () => { const i = c.querySelector('img'); open(i.src, i.alt); }));
  lb.querySelector('.lb-close').addEventListener('click', close);
  lb.querySelector('[data-z="in"]').addEventListener('click', () => { zoom = Math.min(300, zoom + 25); apply(); });
  lb.querySelector('[data-z="out"]').addEventListener('click', () => { zoom = Math.max(50, zoom - 25); apply(); });
  lb.addEventListener('click', e => { if(e.target.classList.contains('lb-stage')) close(); });
  addEventListener('keydown', e => { if(e.key === 'Escape' && lb.classList.contains('open')) close(); });
})();
