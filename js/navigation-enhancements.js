/**
 * navigation-enhancements.js
 * Enhances the primary navigation with accessible dropdowns,
 * keyboard navigation, and a mobile burger menu.
 * No external dependencies; pure vanilla JavaScript.
 */

document.addEventListener('DOMContentLoaded', () => {
  const nav = document.querySelector('nav[aria-label="Primary"]');
  const burger = document.querySelector('.burger');
  const mobileNav = document.getElementById('mobileNav');

  // ---------- Dropdown handling ----------
  const dropdownButtons = nav.querySelectorAll('button[data-dropdown]');

  dropdownButtons.forEach(btn => {
    const dropdown = btn.nextElementSibling; // the <ul class="dropdown">
    btn.addEventListener('click', e => {
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      closeAllDropdowns();
      if (!expanded) {
        btn.setAttribute('aria-expanded', 'true');
        dropdown.classList.add('open');
        // focus first link in dropdown
        const firstLink = dropdown.querySelector('a');
        if (firstLink) firstLink.focus();
      }
    });

    // Keyboard support: Enter / Space toggles, ArrowDown opens
    btn.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        btn.click();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        btn.click();
      }
    });
  });

  // Close dropdowns when clicking outside or pressing Escape
  document.addEventListener('click', e => {
    if (!nav.contains(e.target)) {
      closeAllDropdowns();
    }
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      closeAllDropdowns();
    }
  });

  function closeAllDropdowns() {
    dropdownButtons.forEach(btn => {
      btn.setAttribute('aria-expanded', 'false');
      const dropdown = btn.nextElementSibling;
      if (dropdown) dropdown.classList.remove('open');
    });
  }

  // ---------- Mobile burger menu ----------
  if (burger && mobileNav) {
    burger.addEventListener('click', () => {
      const expanded = burger.getAttribute('aria-expanded') === 'true';
      burger.setAttribute('aria-expanded', String(!expanded));
      mobileNav.classList.toggle('open', !expanded);
    });

    // Close mobile menu when a link is clicked
    mobileNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        burger.setAttribute('aria-expanded', 'false');
        mobileNav.classList.remove('open');
      });
    });
  }
});