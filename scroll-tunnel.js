(() => {
  const cards = [...document.querySelectorAll('.tunnel-card')];
  if (!cards.length || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  let frame = 0;
  const update = () => {
    frame = 0;
    const vh = window.innerHeight || 1;
    cards.forEach(card => {
      const rect = card.getBoundingClientRect();
      const distance = (rect.top + rect.height / 2 - vh * .52) / (vh * .78);
      const depth = Math.min(1, Math.abs(distance));
      const direction = Math.sign(distance);
      const mobile = window.innerWidth < 768;
      card.style.setProperty('--tunnel-tilt', `${(mobile ? 2.4 : 9) * distance}deg`);
      card.style.setProperty('--tunnel-y', `${-direction * depth * (mobile ? 8 : 24)}px`);
      card.style.setProperty('--tunnel-z', `${-depth * (mobile ? 0 : 80)}px`);
      card.style.setProperty('--tunnel-scale', `${1 - depth * (mobile ? .018 : .08)}`);
    });
  };
  const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule, { passive: true });
  update();
})();
