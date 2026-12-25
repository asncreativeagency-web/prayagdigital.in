// Premium layer: scroll reveals, counting numbers, phone WhatsApp button.
export default defineNuxtPlugin((nuxtApp) => {
  const still = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const count = (el) => {
    const m = el.textContent.trim().match(/^(\d+)(%?)$/);
    if (!m) return;
    const end = +m[1], t0 = performance.now();
    const step = (t) => {
      const k = Math.min((t - t0) / 1600, 1);
      el.textContent = Math.round(end * (1 - Math.pow(1 - k, 3))) + m[2];
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  let themeReady = false;
  const theme = () => {
    if (themeReady) return;
    themeReady = true;
    const root = document.documentElement;
    document.addEventListener('click', (e) => {
      if (!e.target.closest('.pd-theme')) return;
      const dark = !root.classList.contains('pd-dark');
      root.classList.toggle('pd-dark', dark);
      try { localStorage.setItem('pd-theme', dark ? 'dark' : 'light'); } catch (err) {}
    });
    const atFooter = () => {
      const f = document.querySelector('footer');
      root.classList.toggle('pd-at-footer', !!f && window.scrollY > 300 && f.getBoundingClientRect().top < window.innerHeight * 0.6);
    };
    window.addEventListener('scroll', atFooter, { passive: true });
  };
  const run = () => {
    theme();
    if (!document.querySelector('.pd-wa')) {
      const a = document.createElement('a');
      a.className = 'pd-wa';
      a.href = 'https://whatsapp.com/channel/0029VbBFNw9DzgT3yoACmM3J';
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.innerHTML = '<i class="fab fa-whatsapp"></i>';
      a.setAttribute('aria-label', 'WhatsApp channel');
      const show = () => a.classList.toggle('pd-show', window.scrollY > 500);
      window.addEventListener('scroll', show, { passive: true });
      document.body.appendChild(a);
    }
    if (still() || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver((list) => list.forEach((e) => {
      if (!e.isIntersecting) return;
      io.unobserve(e.target);
      if (e.target.dataset.pdCount) count(e.target);
      else e.target.classList.add('pd-in');
    }), { rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('.sec-head, .serv-item, .services .item, .blog .item, .numbers-crev .item, .cont-info').forEach((el) => {
      if (el.getBoundingClientRect().top > window.innerHeight) { el.classList.add('pd-reveal'); io.observe(el); }
    });
    document.querySelectorAll('.numbers-crev h3, .numb h2').forEach((el) => { el.dataset.pdCount = '1'; io.observe(el); });
  };
  nuxtApp.hook('page:finish', () => setTimeout(run, 300));
  nuxtApp.hook('app:mounted', () => setTimeout(run, 300));
});
