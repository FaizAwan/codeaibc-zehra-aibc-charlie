/**
 * Navigation Enhancements
 * Handles dropdown toggles, mobile menu, and keyboard accessibility.
 * This script is loaded after the main.js file.
 */

(function () {
  // Utility to close all open dropdowns
  function closeAllDropdowns() {
    document.querySelectorAll('[data-dropdown][aria-expanded="true"]').forEach((btn) => {
      btn.setAttribute('aria-expanded', 'false');
      const dropdown = btn.parentElement.querySelector('.dropdown');
      if (dropdown) dropdown.setAttribute('hidden', '');
    });
  }

  // Toggle a dropdown menu
  function toggleDropdown(btn) {
    const isOpen = btn.getAttribute('aria-expanded') === 'true';
    if (isOpen) {
      btn.setAttribute('aria-expanded', 'false');
      const dropdown = btn.parentElement.querySelector('.dropdown');
      if (dropdown) dropdown.setAttribute('hidden', '');
    } else {
      closeAllDropdowns();
      btn.setAttribute('aria-expanded', 'true');
      const dropdown = btn.parentElement.querySelector('.dropdown');
      if (dropdown) dropdown.removeAttribute('hidden');
    }
  }

  // Click handler for dropdown buttons
  document.querySelectorAll('[data-dropdown]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      toggleDropdown(btn);
    });
  });

  // Close dropdowns when clicking outside
  document.addEventListener('click', (e) => {
    if (!e.target.closest('[data-dropdown]') && !e.target.closest('.dropdown')) {
      closeAllDropdowns();
    }
  });

  // Keyboard navigation for dropdowns
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAllDropdowns();
    }
  });

  // Mobile navigation toggle
  const burger = document.querySelector('.burger');
  const mobileNav = document.getElementById('mobileNav');

  if (burger && mobileNav) {
    burger.addEventListener('click', () => {
      const expanded = burger.getAttribute('aria-expanded') === 'true';
      burger.setAttribute('aria-expanded', String(!expanded));
      mobileNav.toggleAttribute('hidden');
    });

    // Close mobile menu when a link is clicked
    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        burger.setAttribute('aria-expanded', 'false');
        mobileNav.setAttribute('hidden', '');
      });
    });
  }
})();