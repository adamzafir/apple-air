/* ============================================================
   Air — shared motion + interaction layer
   Reusable primitives that every variation opts into.
   ============================================================ */
(function () {
  'use strict';
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;

  /* --- 1. Scroll reveals ----------------------------------- */
  const forceShow = /[?&]reveal=all\b/.test(location.search);

  function initReveals() {
    const els = document.querySelectorAll('.reveal');
    if (reduced || forceShow || !('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('in'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
    );
    els.forEach((el) => io.observe(el));
  }

  /* --- 2. Count-up numbers (data-count="78" data-suffix="%") */
  function initCounters() {
    const els = document.querySelectorAll('[data-count]');
    if (!els.length) return;
    const run = (el) => {
      const target = parseFloat(el.dataset.count);
      const suffix = el.dataset.suffix || '';
      const prefix = el.dataset.prefix || '';
      const decimals = (el.dataset.count.split('.')[1] || '').length;
      const dur = 1400;
      if (reduced || forceShow) { el.textContent = prefix + target + suffix; return; }
      let start = null;
      const step = (ts) => {
        if (!start) start = ts;
        const p = clamp((ts - start) / dur, 0, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = prefix + (target * eased).toFixed(decimals) + suffix;
        if (p < 1) requestAnimationFrame(step);
        else el.textContent = prefix + target + suffix;
      };
      requestAnimationFrame(step);
    };
    if (forceShow) { els.forEach((el) => { el.textContent = (el.dataset.prefix || '') + el.dataset.count + (el.dataset.suffix || ''); }); return; }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { run(e.target); io.unobserve(e.target); }
      }),
      { threshold: 0.6 }
    );
    els.forEach((el) => io.observe(el));
  }

  /* --- 3. Pinned-scroll scrub helper ------------------------
     Drives a 0→1 progress value across a tall pinned section. */
  function pinScrub(section, cb) {
    if (typeof section === 'string') section = document.querySelector(section);
    if (!section) return;
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const total = section.offsetHeight - window.innerHeight;
        const p = clamp(-section.getBoundingClientRect().top / total, 0, 1);
        cb(p);
        ticking = false;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    onScroll();
  }

  /* --- 4. Drifting "air" particle field --------------------- */
  function initAirField(canvas) {
    const ctx = canvas.getContext('2d');
    let w, h, dpr, particles = [];
    const tint = canvas.dataset.tint || '255,255,255';
    const density = parseFloat(canvas.dataset.density || '0.00008');

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(w * h * density);
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 2.2 + 0.4,
        vx: (Math.random() - 0.5) * 0.25,
        vy: -(Math.random() * 0.35 + 0.08),
        a: Math.random() * 0.5 + 0.15,
        tw: Math.random() * Math.PI * 2,
      }));
    }
    function frame() {
      ctx.clearRect(0, 0, w, h);
      for (const p of particles) {
        p.x += p.vx; p.y += p.vy; p.tw += 0.02;
        if (p.y < -10) { p.y = h + 10; p.x = Math.random() * w; }
        if (p.x < -10) p.x = w + 10;
        if (p.x > w + 10) p.x = -10;
        const alpha = p.a * (0.6 + 0.4 * Math.sin(p.tw));
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${tint},${alpha})`;
        ctx.fill();
      }
      requestAnimationFrame(frame);
    }
    resize();
    window.addEventListener('resize', resize);
    if (!reduced) frame();
  }
  function initAirFields() {
    document.querySelectorAll('canvas[data-airfield]').forEach(initAirField);
  }

  /* --- 5. Parallax on [data-parallax] (speed factor) -------- */
  function initParallax() {
    const els = [...document.querySelectorAll('[data-parallax]')];
    if (!els.length || reduced) return;
    let ticking = false;
    const update = () => {
      const vh = window.innerHeight;
      els.forEach((el) => {
        const speed = parseFloat(el.dataset.parallax);
        const rect = el.getBoundingClientRect();
        const center = rect.top + rect.height / 2 - vh / 2;
        el.style.transform = `translate3d(0, ${(-center * speed).toFixed(1)}px, 0)`;
      });
      ticking = false;
    };
    window.addEventListener('scroll', () => {
      if (!ticking) { requestAnimationFrame(update); ticking = true; }
    }, { passive: true });
    update();
  }

  /* --- 6. Shrinking global nav on first scroll -------------- */
  function initNavScroll() {
    const nav = document.querySelector('.gnav');
    if (!nav) return;
    const onScroll = () => nav.classList.toggle('gnav--solid', window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* expose the helpers pages may want to drive themselves */
  window.Air = { pinScrub, clamp, lerp, initAirField };

  document.addEventListener('DOMContentLoaded', () => {
    initReveals();
    initCounters();
    initAirFields();
    initParallax();
    initNavScroll();
  });
})();
