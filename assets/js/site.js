// Scroll interactions: progress bar, active nav link, yellow band, the RAG
// pipeline walk-through and the delivery route. Content is visible without it.
(() => {
  const root = document.documentElement;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const wide = window.matchMedia('(min-width: 961px)');
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

  const nav = document.querySelector('.nav');
  const band = document.querySelector('.band__fill');
  const rag = document.querySelector('.rag');
  const pipe = rag && rag.querySelector('.pipe');
  const steps = pipe ? [...pipe.querySelectorAll('.pipe__step')] : [];
  const ship = document.querySelector('.ship');
  const map = ship && ship.querySelector('.map');
  const route = document.getElementById('route');
  const car = document.getElementById('car');
  const events = ship ? [...ship.querySelectorAll('.events li')] : [];
  const routeLen = route ? route.getTotalLength() : 0;

  const setMode = () => {
    const still = reduce.matches;
    root.classList.toggle('no-motion', still);
    if (rag) rag.classList.toggle('is-pinned', !still && wide.matches);
    if (route) {
      route.style.strokeDasharray = still ? 'none' : `${routeLen} ${routeLen}`;
    }
    if (still) {
      if (band) band.style.setProperty('--band', 1);
      if (car && route) { const p = route.getPointAtLength(routeLen); car.setAttribute('transform', `translate(${p.x} ${p.y})`); }
      if (map) map.classList.add('is-otp');
    }
    update();
  };

  const progressThrough = (el, startFrac, endFrac) => {
    // 0 when el's top reaches startFrac of the viewport, 1 when its bottom reaches endFrac.
    const r = el.getBoundingClientRect();
    const vh = window.innerHeight;
    const start = r.top - vh * startFrac;
    const total = r.height - vh * endFrac + vh * startFrac;
    return clamp(-start / Math.max(total, 1));
  };

  let ticking = false;
  const update = () => {
    ticking = false;
    const vh = window.innerHeight;
    const max = root.scrollHeight - vh;
    const y = window.scrollY;

    nav.style.setProperty('--progress', max > 0 ? (y / max).toFixed(4) : 0);
    nav.classList.toggle('is-scrolled', y > 8);

    if (reduce.matches) return;

    if (band) {
      const r = band.getBoundingClientRect();
      band.style.setProperty('--band', clamp((vh - r.top) / (vh * 0.55)).toFixed(3));
    }

    if (rag && rag.classList.contains('is-pinned')) {
      const track = rag.querySelector('.rag__pin');
      const r = track.getBoundingClientRect();
      const span = r.height - (vh - nav.offsetHeight);
      const p = clamp((nav.offsetHeight - r.top) / Math.max(span, 1));
      const n = steps.length;
      const active = Math.min(n - 1, Math.floor(p * n * 0.999));
      steps.forEach((s, i) => {
        s.classList.toggle('is-active', i === active);
        s.classList.toggle('is-done', i < active);
      });
      pipe.style.setProperty('--fill', (active / (n - 1)).toFixed(3));
    }

    if (ship && route) {
      // Wide: the map is sticky, so follow the whole section. Narrow: follow the map itself.
      const p = wide.matches ? progressThrough(ship, 0.7, 0.55) : progressThrough(map, 0.85, 0.35);
      route.style.strokeDashoffset = (routeLen * (1 - p)).toFixed(1);
      const pt = route.getPointAtLength(routeLen * p);
      car.setAttribute('transform', `translate(${pt.x.toFixed(1)} ${pt.y.toFixed(1)})`);
      events.forEach((li) => li.classList.toggle('is-on', p >= parseFloat(li.dataset.at)));
      map.classList.toggle('is-otp', p >= 0.8);
    }
  };

  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  reduce.addEventListener('change', setMode);
  wide.addEventListener('change', setMode);

  // Active section in the nav
  const links = new Map([...document.querySelectorAll('.nav__links a')].map((a) => [a.getAttribute('href').slice(1), a]));
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      links.forEach((a) => { a.classList.remove('is-active'); a.removeAttribute('aria-current'); });
      const a = links.get(e.target.id);
      if (a) { a.classList.add('is-active'); a.setAttribute('aria-current', 'true'); }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  links.forEach((_, id) => { const s = document.getElementById(id); if (s) spy.observe(s); });

  // Mobile menu
  const toggle = document.querySelector('.nav__toggle');
  const menu = document.getElementById('menu');
  const setMenu = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    menu.hidden = !open;
  };
  toggle.addEventListener('click', () => setMenu(menu.hidden));
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !menu.hidden) { setMenu(false); toggle.focus(); }
  });

  // Copy email
  const copy = document.getElementById('copy');
  const status = document.getElementById('copy-status');
  copy.addEventListener('click', async () => {
    const email = copy.dataset.email;
    try {
      await navigator.clipboard.writeText(email);
      status.textContent = 'Email address copied.';
    } catch {
      status.textContent = `Copy failed. The address is ${email}.`;
    }
    clearTimeout(copy._t);
    copy._t = setTimeout(() => { status.textContent = ''; }, 3000);
  });

  setMode();
})();
