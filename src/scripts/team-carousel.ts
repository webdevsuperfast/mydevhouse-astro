const carousels = Array.from(document.querySelectorAll<HTMLElement>('[data-carousel]'));

carousels.forEach((carousel) => {
  const track = carousel.querySelector<HTMLElement>('[data-carousel-track]');
  const prev = carousel.querySelector<HTMLButtonElement>('[data-carousel-prev]');
  const next = carousel.querySelector<HTMLButtonElement>('[data-carousel-next]');
  const status = carousel.querySelector<HTMLElement>('[data-carousel-status]');
  if (!track || !prev || !next || !status) return;

  const slides = Array.from(track.children) as HTMLElement[];
  const total = slides.length;
  if (total === 0) return;

  const step = () => {
    const width = slides[0].getBoundingClientRect().width;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    return width + gap;
  };

  const update = () => {
    const index = Math.min(total - 1, Math.round(track.scrollLeft / step()));
    status.textContent = `${String(index + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
    prev.disabled = track.scrollLeft <= 1;
    next.disabled = track.scrollLeft >= track.scrollWidth - track.clientWidth - 1;
  };

  const go = (direction: number) => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    track.scrollBy({ left: direction * step(), behavior: reduce ? 'auto' : 'smooth' });
  };

  prev.addEventListener('click', () => go(-1));
  next.addEventListener('click', () => go(1));
  track.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();
});
