// FAQ accordion, news filtering, city directory search, back-to-top, scroll reveal.
(function () {
  // Accordion
  document.querySelectorAll('.accordion-trigger').forEach((trigger) => {
    const panel = document.getElementById(trigger.getAttribute('aria-controls'));
    if (!panel) return;
    trigger.addEventListener('click', () => {
      const open = trigger.getAttribute('aria-expanded') === 'true';
      trigger.setAttribute('aria-expanded', String(!open));
      panel.hidden = open;
    });
  });

  // News filter + search
  const newsGrid = document.getElementById('newsGrid');
  if (newsGrid) {
    const items = Array.from(newsGrid.querySelectorAll('[data-category]'));
    const search = document.getElementById('newsSearch');
    const chips = document.querySelectorAll('.chip[data-filter]');
    const empty = document.getElementById('newsEmpty');
    let category = 'all';

    const apply = () => {
      const q = (search ? search.value : '').trim().toLowerCase();
      let visible = 0;
      items.forEach((item) => {
        const matchCat = category === 'all' || item.dataset.category === category;
        const matchText = !q || item.textContent.toLowerCase().includes(q);
        const show = matchCat && matchText;
        item.style.display = show ? '' : 'none';
        if (show) visible++;
      });
      if (empty) empty.hidden = visible !== 0;
    };
    chips.forEach((chip) =>
      chip.addEventListener('click', () => {
        category = chip.dataset.filter;
        chips.forEach((c) => c.setAttribute('aria-pressed', String(c === chip)));
        apply();
      })
    );
    if (search) search.addEventListener('input', apply);
  }

  // City directory search
  const cityRows = document.querySelectorAll('[data-city]');
  const citySearch = document.getElementById('citySearch');
  if (citySearch && cityRows.length) {
    citySearch.addEventListener('input', () => {
      const q = citySearch.value.trim().toLowerCase();
      let visible = 0;
      cityRows.forEach((row) => {
        const show = !q || row.dataset.city.toLowerCase().includes(q);
        row.style.display = show ? '' : 'none';
        if (show) visible++;
      });
      const empty = document.getElementById('cityEmpty');
      if (empty) empty.hidden = visible !== 0;
    });
  }

  // Back to top
  const toTop = document.querySelector('.to-top');
  if (toTop) {
    window.addEventListener('scroll', () => {
      toTop.classList.toggle('is-visible', window.scrollY > 600);
    }, { passive: true });
    toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  // Scroll reveal
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const reveals = document.querySelectorAll('.reveal');
  if (reduced || !('IntersectionObserver' in window)) {
    reveals.forEach((el) => el.classList.add('is-in'));
  } else {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      }),
      { threshold: 0.15 }
    );
    reveals.forEach((el) => io.observe(el));
  }
})();