(() => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  // Approach and capability cards respond to the pointer with a soft spotlight
  // and restrained 3D movement. Touch devices keep their native interaction.
  if (finePointer && !reducedMotion) {
    const pointerCards = document.querySelectorAll('.v5-process-card, .v5-cap-card, .v5-timeline-item');
    pointerCards.forEach((card) => {
      let frame = 0;
      let lastEvent = null;
      const maxTilt = card.classList.contains('v5-timeline-item') ? 1.15 : 3.2;

      const paint = () => {
        frame = 0;
        if (!lastEvent) return;
        const rect = card.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const x = Math.min(1, Math.max(0, (lastEvent.clientX - rect.left) / rect.width));
        const y = Math.min(1, Math.max(0, (lastEvent.clientY - rect.top) / rect.height));
        const rotateY = (x - 0.5) * maxTilt * 2;
        const rotateX = (0.5 - y) * maxTilt * 2;
        card.style.setProperty('--v6-pointer-x', `${(x * 100).toFixed(1)}%`);
        card.style.setProperty('--v6-pointer-y', `${(y * 100).toFixed(1)}%`);
        card.style.setProperty('--v6-tilt-x', `${rotateX.toFixed(2)}deg`);
        card.style.setProperty('--v6-tilt-y', `${rotateY.toFixed(2)}deg`);
      };

      card.addEventListener('pointerenter', () => card.classList.add('pointer-active'));
      card.addEventListener('pointermove', (event) => {
        lastEvent = event;
        if (!frame) frame = window.requestAnimationFrame(paint);
      }, { passive: true });
      card.addEventListener('pointerleave', () => {
        if (frame) window.cancelAnimationFrame(frame);
        frame = 0;
        lastEvent = null;
        card.classList.remove('pointer-active');
        card.style.setProperty('--v6-pointer-x', '50%');
        card.style.setProperty('--v6-pointer-y', '50%');
        card.style.setProperty('--v6-tilt-x', '0deg');
        card.style.setProperty('--v6-tilt-y', '0deg');
      });
    });

    const approach = document.querySelector('.v5-approach');
    if (approach) {
      approach.addEventListener('pointermove', (event) => {
        const rect = approach.getBoundingClientRect();
        approach.style.setProperty('--v6-section-x', `${event.clientX - rect.left}px`);
        approach.style.setProperty('--v6-section-y', `${event.clientY - rect.top}px`);
      }, { passive: true });
    }
  }

  // Journey timeline fills its rail as the reader moves down the page and
  // highlights the milestone nearest the viewport's reading line.
  const timeline = document.querySelector('.v5-timeline');
  if (timeline) {
    const items = [...timeline.querySelectorAll('.v5-timeline-item')];
    let raf = 0;
    const update = () => {
      raf = 0;
      const rect = timeline.getBoundingClientRect();
      const readingLine = window.innerHeight * 0.58;
      const progress = rect.height > 0
        ? Math.min(1, Math.max(0, (readingLine - rect.top) / rect.height))
        : 0;
      timeline.style.setProperty('--v6-timeline-progress', `${(progress * 100).toFixed(2)}%`);

      let activeIndex = -1;
      items.forEach((item, index) => {
        const itemRect = item.getBoundingClientRect();
        if (itemRect.top <= readingLine) activeIndex = index;
      });
      items.forEach((item, index) => item.classList.toggle('is-active', index === activeIndex));
    };
    const requestUpdate = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };
    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate, { passive: true });
    if (window.portfolioLenis && typeof window.portfolioLenis.on === 'function') {
      window.portfolioLenis.on('scroll', requestUpdate);
    }
    requestUpdate();
  }

})();
