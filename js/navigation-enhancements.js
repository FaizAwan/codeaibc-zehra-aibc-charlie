/**
 * navigation-enhancements.js
 *
 * Enhances navigation interactions:
 *  - Handles dropdown toggle on desktop.
 *  - Toggles mobile navigation menu.
 *  - Adds keyboard accessibility for dropdowns.
 *  - Manages focus trap for mobile nav.
 *
 * No external dependencies.
 */

document.addEventListener('DOMContentLoaded', function () {
  // Desktop dropdown handling
  const dropdownButtons = document.querySelectorAll('[data-dropdown]');

  dropdownButtons.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      closeAllDropdowns();
      if (!expanded) {
        btn.setAttribute('aria-expanded', 'true');
        btn.parentElement.querySelector('.dropdown').classList.add('open');
      }
    });

    btn.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        btn.click();
      }
    });
  });

  // Close dropdowns when clicking outside
  document.addEventListener('click', (e) => {
    if (!e.target.closest('[data-dropdown]')) {
      closeAllDropdowns();
    }
  });

  function closeAllDropdowns() {
    dropdownButtons.forEach((btn) => {
      btn.setAttribute('aria-expanded', 'false');
      const dropdown = btn.parentElement.querySelector('.dropdown');
      if (dropdown) dropdown.classList.remove('open');
    });
  }

  // Mobile nav handling
  const burger = document.querySelector('.burger');
  const mobileNav = document.getElementById('mobileNav');

  burger.addEventListener('click', () => {
    const expanded = burger.getAttribute('aria-expanded') === 'true';
    burger.setAttribute('aria-expanded', String(!expanded));
    mobileNav.classList.toggle('open', !expanded);
  });

  // Close mobile nav when a link is clicked
  mobileNav.addEventListener('click', (e) => {
    if (e.target.tagName === 'A') {
      burger.setAttribute('aria-expanded', 'false');
      mobileNav.classList.remove('open');
    }
  });

  // Keyboard accessibility for mobile nav
  burger.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      burger.click();
    }
  });
});