const carousels = Array.from(document.querySelectorAll<HTMLElement>('[data-carousel]'));

carousels.forEach((carousel) => {
  const track = carousel.querySelector<HTMLElement>('[data-carousel-track]');
  const prev = carousel.querySelector<HTMLButtonElement>('[data-carousel-prev]');
  const next = carousel.querySelector<HTMLButtonElement>('[data-carousel-next]');
  const status = carousel.querySelector<HTMLElement>('[data-carousel-status]');
  const viewAll = carousel.querySelector<HTMLButtonElement>('[data-carousel-viewall]');
  if (!track || !prev || !next || !status) return;

  const slides = Array.from(track.children) as HTMLElement[];
  const total = slides.length;
  if (total === 0) return;

  let slideStep = 0;
  let lastStatus = '';

  const update = () => {
    const width = slides[0].getBoundingClientRect().width;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    slideStep = width + gap;

    const visible = Math.max(1, Math.round((track.clientWidth + gap) / slideStep));
    const index = Math.min(total - 1, Math.round(track.scrollLeft / slideStep));
    const end = Math.min(total, index + visible);
    const label =
      end - index > 1 ? `Slides ${index + 1}-${end} of ${total}` : `Slide ${index + 1} of ${total}`;
    if (label !== lastStatus) {
      status.textContent = label;
      lastStatus = label;
    }

    prev.disabled = track.scrollLeft <= 1;
    next.disabled = track.scrollLeft >= track.scrollWidth - track.clientWidth - 1;
  };

  const go = (direction: number) => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    track.scrollBy({ left: direction * slideStep, behavior: reduce ? 'auto' : 'smooth' });
  };

  prev.addEventListener('click', () => go(-1));
  next.addEventListener('click', () => go(1));
  track.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);

  if (viewAll) {
    viewAll.addEventListener('click', () => {
      const expanded = carousel.classList.toggle('is-expanded');
      viewAll.setAttribute('aria-expanded', String(expanded));
      viewAll.textContent = expanded ? 'Collapse' : 'View all';
      track.scrollLeft = 0;
      update();
    });
  }

  update();
});
