/* APURV SINGH PORTFOLIO — V7 global cursor glow */
(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (reduceMotion || !finePointer) return;

  const selector = 'main > section, .v5-header, .v5-footer, .p6-footer, .error-page';
  const targets = [...document.querySelectorAll(selector)];
  if (!targets.length) return;

  targets.forEach((target) => target.classList.add('v7-glow-target'));

  let active = null;
  let pointerX = window.innerWidth * .5;
  let pointerY = window.innerHeight * .5;
  let currentX = pointerX;
  let currentY = pointerY;
  let raf = 0;
  let hasPointer = false;

  const setActive = (next) => {
    if (next === active) return;
    if (active) active.classList.remove('v7-pointer-in');
    active = next;
    if (active) active.classList.add('v7-pointer-in');
  };

  const render = () => {
    raf = 0;
    if (!hasPointer) return;
    const target = document.elementFromPoint(pointerX, pointerY)?.closest(selector) || null;
    setActive(target);
    if (!active) return;

    const rect = active.getBoundingClientRect();
    const goalX = pointerX - rect.left;
    const goalY = pointerY - rect.top;
    currentX += (goalX - currentX) * .17;
    currentY += (goalY - currentY) * .17;
    active.style.setProperty('--v7-glow-x', `${currentX.toFixed(1)}px`);
    active.style.setProperty('--v7-glow-y', `${currentY.toFixed(1)}px`);

    if (Math.abs(goalX - currentX) > .45 || Math.abs(goalY - currentY) > .45) {
      raf = window.requestAnimationFrame(render);
    }
  };

  const requestRender = () => {
    if (!raf) raf = window.requestAnimationFrame(render);
  };

  window.addEventListener('pointermove', (event) => {
    hasPointer = true;
    pointerX = event.clientX;
    pointerY = event.clientY;
    requestRender();
  }, { passive: true });

  window.addEventListener('scroll', requestRender, { passive: true });
  window.addEventListener('resize', requestRender, { passive: true });
  window.addEventListener('pointerout', (event) => {
    if (!event.relatedTarget && active) {
      active.classList.remove('v7-pointer-in');
      active = null;
    }
  }, { passive: true });

})();
