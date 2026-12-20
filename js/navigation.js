// Sticky header shadow, dropdown keyboard support, mobile menu toggle.
(function () {
  const header = document.querySelector('.site-header');
  const burger = document.querySelector('.burger');
  const mobileNav = document.getElementById('mobileNav');

  if (header) {
    const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // Dropdown buttons: open on click/Enter, close on Escape
  document.querySelectorAll('.nav-link[data-dropdown]').forEach((btn) => {
    const menu = btn.parentElement.querySelector('.dropdown');
    if (!menu) return;
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const open = menu.style.visibility === 'visible';
      if (open) {
        menu.style.visibility = 'hidden';
        menu.style.opacity = '0';
      } else {
        menu.style.visibility = 'visible';
        menu.style.opacity = '1';
        const first = menu.querySelector('a');
        if (first) first.focus();
      }
    });
    menu.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        menu.style.visibility = 'hidden';
        menu.style.opacity = '0';
        btn.focus();
      }
    });
  });

  if (burger && mobileNav) {
    burger.addEventListener('click', () => {
      const open = mobileNav.classList.toggle('is-open');
      burger.setAttribute('aria-expanded', String(open));
    });
    mobileNav.addEventListener('click', (e) => {
      if (e.target.closest('a')) {
        mobileNav.classList.remove('is-open');
        burger.setAttribute('aria-expanded', 'false');
      }
    });
  }
})();