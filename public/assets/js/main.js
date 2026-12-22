// Theme toggle, mobile menu, payment lifecycle demo, copy email and WAT clock.
(() => {
  const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Theme: dark by default, remembered per browser.
  const root = document.getElementById('theme');
  const toggles = document.querySelectorAll('[data-theme-toggle]');
  const label = document.querySelector('[data-theme-label]');
  const applyTheme = (light) => {
    if (!root) return;
    root.classList.toggle('t-light', light);
    root.classList.toggle('t-dark', !light);
    if (label) label.textContent = light ? 'Dark' : 'Light';
    toggles.forEach((t) => t.setAttribute('aria-label', light ? 'Switch to dark theme' : 'Switch to light theme'));
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', light ? '#FFFFFF' : '#0A0A0A');
  };
  let light = false;
  try { light = localStorage.getItem('theme') === 'light'; } catch (e) {}
  applyTheme(light);
  toggles.forEach((t) => t.addEventListener('click', () => {
    light = !light;
    applyTheme(light);
    try { localStorage.setItem('theme', light ? 'light' : 'dark'); } catch (e) {}
  }));

  // Mobile menu: a modal dialog that wipes down, then closes once the wipe back up ends.
  const menu = document.querySelector('[data-menu]');
  const menuBtn = document.querySelector('[data-menu-open]');
  if (menu && menuBtn) {
    let closing = false;
    let fallback;
    const finish = () => {
      closing = false;
      clearTimeout(fallback);
      if (menu.open) menu.close();
    };
    const finishAndRefocus = () => { finish(); menuBtn.focus({ preventScroll: true }); };
    const hide = (instant) => {
      if (!menu.open) return;
      menu.classList.remove('is-open');
      document.documentElement.classList.remove('menu-open');
      menuBtn.setAttribute('aria-expanded', 'false');
      if (instant) return finish();
      if (reduced()) return finishAndRefocus();
      if (closing) return;
      closing = true;
      fallback = setTimeout(finishAndRefocus, 900);
    };
    menuBtn.addEventListener('click', () => {
      closing = false;
      clearTimeout(fallback);
      if (!menu.open) menu.showModal();
      document.documentElement.classList.add('menu-open');
      menuBtn.setAttribute('aria-expanded', 'true');
      requestAnimationFrame(() => menu.classList.add('is-open'));
    });
    menu.querySelector('[data-menu-close]').addEventListener('click', () => hide());
    menu.addEventListener('cancel', (e) => { e.preventDefault(); hide(); });
    // The browser can close the dialog itself (a second Escape), so always reset.
    menu.addEventListener('close', () => {
      closing = false;
      clearTimeout(fallback);
      menu.classList.remove('is-open');
      document.documentElement.classList.remove('menu-open');
      menuBtn.setAttribute('aria-expanded', 'false');
    });
    menu.addEventListener('transitionend', (e) => {
      if (closing && e.target === menu && e.propertyName === 'clip-path') finishAndRefocus();
    });
    menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => hide(true)));
    window.matchMedia('(min-width: 768px)').addEventListener('change', (e) => { if (e.matches) hide(true); });
  }

  // Payment lifecycle demo.
  const paths = {
    capture: { seq: ['created', 'authorized', 'captured', 'refunded'], done: 'Charged, then refunded. Each step is recorded once, even if the request is retried.' },
    void: { seq: ['created', 'authorized', 'voided'], done: 'Authorized, then voided before capture. No money moved.' },
  };
  const states = document.querySelectorAll('[data-state]');
  const stLabel = document.querySelector('[data-st-label]');
  let timer;
  const show = (seq, step, doneText) => {
    const lit = seq.slice(0, step);
    states.forEach((el) => el.classList.toggle('on', lit.includes(el.dataset.state)));
    if (stLabel) stLabel.textContent = step >= seq.length ? doneText : 'Now: ' + lit[lit.length - 1];
  };
  document.querySelectorAll('[data-run]').forEach((btn) => {
    btn.addEventListener('click', () => {
      clearInterval(timer);
      const { seq, done } = paths[btn.dataset.run];
      if (reduced()) return show(seq, seq.length, done);
      let step = 1;
      show(seq, step, done);
      timer = setInterval(() => {
        step += 1;
        show(seq, step, done);
        if (step >= seq.length) clearInterval(timer);
      }, 380);
    });
  });

  // Copy email.
  document.querySelectorAll('[data-copy]').forEach((btn) => {
    const lbl = btn.querySelector('[data-copy-label]');
    let t;
    btn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(btn.dataset.copy);
        if (lbl) lbl.textContent = 'Copied';
        clearTimeout(t);
        t = setTimeout(() => { if (lbl) lbl.textContent = 'Copy email'; }, 2000);
      } catch (e) {}
    });
  });

  // Local time in Lagos (WAT).
  const clocks = document.querySelectorAll('[data-clock]');
  const tick = () => {
    try {
      const time = new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Africa/Lagos' });
      clocks.forEach((c) => { c.textContent = time; });
    } catch (e) {}
  };
  tick();
  setInterval(tick, 30000);
})();
