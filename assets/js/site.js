(() => {
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.site-nav');
  const progress = document.querySelector('.v4-progress span, .page-progress span');
  const year = document.querySelector('[data-year]');
  const header = document.querySelector('.site-header');

  if (year) year.textContent = new Date().getFullYear();

  // Lenis smooths mouse-wheel and trackpad input while preserving native touch
  // behaviour and respecting the operating system's reduced-motion setting.
  let lenis = null;
  if (window.Lenis && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    try {
      lenis = new Lenis({
        autoRaf: true,
        anchors: true,
        lerp: 0.085,
        smoothWheel: true,
        wheelMultiplier: 0.92,
        touchMultiplier: 1,
        syncTouch: false,
        respectReducedMotion: true,
        stopInertiaOnNavigate: true
      });
      window.portfolioLenis = lenis;
    } catch (error) {
      // Native browser scrolling remains available if the optional library fails.
      console.warn('Smooth scrolling unavailable; using native scrolling.', error);
    }
  }

  const closeMenu = () => {
    if (!menuButton || !nav) return;
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
    document.body.classList.remove('nav-open');
  };

  if (menuButton && nav) {
    menuButton.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      menuButton.setAttribute('aria-expanded', String(isOpen));
      menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
      document.body.classList.toggle('nav-open', isOpen);
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape') closeMenu();
    });
  }

  const updateProgress = () => {
    if (!progress) return;
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const current = lenis ? lenis.animatedScroll : window.scrollY;
    const ratio = scrollable > 0 ? current / scrollable : 0;
    progress.style.width = `${Math.min(100, Math.max(0, ratio * 100))}%`;
  };
  window.addEventListener('scroll', updateProgress, { passive: true });
  if (lenis) lenis.on('scroll', updateProgress);
  updateProgress();

  // On the landing page the header remains a dark signature bar. On project
  // detail pages it uses the same treatment for visual consistency.
  if (header) header.classList.add('on-dark');

  document.body.classList.add('motion-ready');
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -36px 0px' });
    revealItems.forEach(item => revealObserver.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add('is-visible'));
  }

  document.querySelectorAll('.timeline-trigger').forEach(button => {
    button.addEventListener('click', () => {
      const expanded = button.getAttribute('aria-expanded') === 'true';
      const panel = button.nextElementSibling;
      button.setAttribute('aria-expanded', String(!expanded));
      if (panel) panel.hidden = expanded;
      const indicator = button.querySelector('.timeline-plus');
      if (indicator) indicator.textContent = expanded ? '+' : '−';
    });
  });
})();
