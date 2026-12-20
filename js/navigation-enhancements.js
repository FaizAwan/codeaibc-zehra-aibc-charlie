/**
 * Navigation enhancements for Phoenix Armour site.
 * Handles:
 *  - Mobile burger menu toggle
 *  - Dropdown toggles for desktop navigation
 *  - Closing dropdowns when clicking outside
 * Accessible with ARIA attributes.
 */

document.addEventListener('DOMContentLoaded', () => {
  const burger = document.querySelector('.burger');
  const mobileNav = document.getElementById('mobileNav');
  const dropdownButtons = document.querySelectorAll('[data-dropdown]');

  // Mobile menu toggle
  if (burger && mobileNav) {
    burger.addEventListener('click', () => {
      const expanded = burger.getAttribute('aria-expanded') === 'true';
      burger.setAttribute('aria-expanded', String(!expanded));
      mobileNav.hidden = expanded;
    });
  }

  // Desktop dropdown toggle
  dropdownButtons.forEach(button => {
    const dropdown = button.parentElement.querySelector('.dropdown');
    if (!dropdown) return;

    button.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = button.getAttribute('aria-expanded') === 'true';
      closeAllDropdowns();
      if (!isOpen) {
        button.setAttribute('aria-expanded', 'true');
        dropdown.hidden = false;
      }
    });
  });

  // Close dropdowns on click outside
  document.addEventListener('click', (e) => {
    if (!e.target.closest('[data-dropdown]')) {
      closeAllDropdowns();
    }
  });

  // Keyboard accessibility for dropdown buttons
  dropdownButtons.forEach(button => {
    button.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        button.click();
      }
      if (e.key === 'Escape') {
        closeAllDropdowns();
        button.focus();
      }
    });
  });

  // Helper to close all open dropdowns
  function closeAllDropdowns() {
    dropdownButtons.forEach(btn => {
      const dd = btn.parentElement.querySelector('.dropdown');
      if (dd) {
        btn.setAttribute('aria-expanded', 'false');
        dd.hidden = true;
      }
    });
  }

  // Ensure mobile nav is hidden by default for accessibility
  if (mobileNav) {
    mobileNav.hidden = true;
  }
});