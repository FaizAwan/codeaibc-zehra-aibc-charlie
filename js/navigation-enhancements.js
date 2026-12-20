/**
 * Navigation Enhancements
 * Handles mobile burger menu toggle and dropdown accessibility for desktop.
 * All elements are referenced relatively, no external dependencies.
 */

document.addEventListener('DOMContentLoaded', () => {
  const burger = document.querySelector('.burger');
  const mobileNav = document.getElementById('mobileNav');
  const dropdownButtons = document.querySelectorAll('[data-dropdown]');

  // Mobile menu toggle
  if (burger && mobileNav) {
    burger.addEventListener('click', () => {
      const expanded = burger.getAttribute('aria-expanded') === 'true' || false;
      burger.setAttribute('aria-expanded', !expanded);
      mobileNav.hidden = expanded;
    });

    // Ensure mobile menu is hidden on load (for accessibility)
    mobileNav.hidden = true;
  }

  // Desktop dropdown handling
  dropdownButtons.forEach(btn => {
    const dropdown = btn.nextElementSibling;
    if (!dropdown) return;

    // Click to toggle
    btn.addEventListener('click', (e) => {
      const isOpen = btn.getAttribute('aria-expanded') === 'true';
      closeAllDropdowns();
      btn.setAttribute('aria-expanded', !isOpen);
      if (!isOpen) {
        dropdown.style.display = 'block';
      }
    });

    // Keyboard navigation (Enter / Space)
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

  // Helper to close all dropdowns
  function closeAllDropdowns() {
    dropdownButtons.forEach(btn => {
      btn.setAttribute('aria-expanded', 'false');
      const dd = btn.nextElementSibling;
      if (dd) dd.style.display = 'none';
    });
  }

  // Keyboard navigation for mobile links (focus trap)
  const focusableSelectors = 'a, button';
  const focusableElements = mobileNav ? mobileNav.querySelectorAll(focusableSelectors) : [];

  if (mobileNav) {
    mobileNav.addEventListener('keydown', (e) => {
      if (e.key === 'Tab') {
        const first = focusableElements[0];
        const last = focusableElements[focusableElements.length - 1];
        if (e.shiftKey) {
          if (document.activeElement === first) {
            e.preventDefault();
            last.focus();
          }
        } else {
          if (document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
      }
    });
  }
});