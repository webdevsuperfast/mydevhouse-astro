const workCards = Array.from(document.querySelectorAll<HTMLElement>('.work-card'));
const filterButtons = Array.from(document.querySelectorAll<HTMLButtonElement>('.filter-btn'));
const workGrid = document.getElementById('workGrid');
const workStatus = document.getElementById('workStatus');
const indexToggle = document.getElementById('indexToggle');

if (workGrid && workStatus && indexToggle && workCards.length > 0) {
  const indexToggleLabel = indexToggle.querySelector<HTMLElement>('.index-toggle-label');
  const indexToggleCount = indexToggle.querySelector<HTMLElement>('.filter-count');
  const totalProjects = workCards.length;
  const featuredProjects = workCards.filter((card) => card.classList.contains('is-featured')).length;
  const filterNames: Record<string, string> = {
    'web-development': 'Web',
    'application-development': 'App',
    'mobile-development': 'Mobile',
  };
  let expanded = false;
  let currentFilter = 'all';

  const renderWork = () => {
    const filtered = currentFilter !== 'all';
    const featuredOnly = !expanded && !filtered;
    let visible = 0;

    workGrid.classList.toggle('is-featured-only', featuredOnly);
    workCards.forEach((card) => {
      const show = filtered
        ? (card.dataset.category ?? '').split(/\s+/).includes(currentFilter)
        : featuredOnly
          ? card.classList.contains('is-featured')
          : true;
      card.hidden = !show;
      if (show) visible += 1;
    });

    filterButtons.forEach((button) => {
      const active = button.dataset.filter === currentFilter;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });

    if (filtered) {
      workStatus.textContent = `Showing ${visible} of ${totalProjects} projects — ${filterNames[currentFilter] ?? currentFilter}`;
    } else if (featuredOnly) {
      workStatus.textContent = `Showing ${featuredProjects} featured of ${totalProjects} projects`;
    } else {
      workStatus.textContent = `Showing all ${totalProjects} projects`;
    }

    indexToggle.hidden = filtered;
    indexToggle.setAttribute('aria-expanded', String(expanded));
    if (indexToggleLabel) indexToggleLabel.textContent = expanded ? 'Close full index' : 'Open full index';
    if (indexToggleCount) indexToggleCount.hidden = expanded;
  };

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      currentFilter = button.dataset.filter ?? 'all';
      renderWork();
    });
  });
  indexToggle.addEventListener('click', () => {
    expanded = !expanded;
    renderWork();
  });
  renderWork();
}
