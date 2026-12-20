/*
 * navigation-enhancements.js
 * Enhances the primary navigation with accessible dropdowns,
 * mobile burger menu toggle, and keyboard interactions.
 * No external dependencies.
 */

document.addEventListener('DOMContentLoaded', () => {
  const nav = document.querySelector('header.site-header nav');
  const burger = document.querySelector('.burger');
  const mobileNav = document.getElementById('mobileNav');

  // Toggle mobile menu
  if (burger && mobileNav) {
    burger.addEventListener('click', () => {
      const expanded = burger.getAttribute('aria-expanded') === 'true';
      burger.setAttribute('aria-expanded', String(!expanded));
      mobileNav.hidden = expanded;
    });

    // Close mobile menu when a link is clicked
    mobileNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        burger.setAttribute('aria-expanded', 'false');
        mobileNav.hidden = true;
      });
    });
  }

  // Dropdown handling for desktop navigation
  const dropdownButtons = nav.querySelectorAll('button[data-dropdown]');

  dropdownButtons.forEach(button => {
    const dropdown = button.parentElement.querySelector('.dropdown');

    // Open/close on click
    button.addEventListener('click', (e) => {
      const isOpen = button.getAttribute('aria-expanded') === 'true';
      closeAllDropdowns();
      button.setAttribute('aria-expanded', String(!isOpen));
      dropdown.hidden = isOpen;
    });

    // Close when clicking outside
    document.addEventListener('click', (e) => {
      if (!button.contains(e.target) && !dropdown.contains(e.target)) {
        button.setAttribute('aria-expanded', 'false');
        dropdown.hidden = true;
      }
    });

    // Keyboard navigation
    button.addEventListener('keydown', (e) => {
      // Space or Enter opens the menu
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        button.click();
      }
      // Escape closes the menu
      if (e.key === 'Escape') {
        button.setAttribute('aria-expanded', 'false');
        dropdown.hidden = true;
        button.focus();
      }
      // ArrowDown moves into the menu
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (dropdown.hidden) {
          button.click();
        }
        const firstItem = dropdown.querySelector('a');
        if (firstItem) firstItem.focus();
      }
    });

    // Keyboard navigation inside dropdown
    const links = dropdown.querySelectorAll('a');
    links.forEach((link, idx) => {
      link.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          const next = links[(idx + 1) % links.length];
          next.focus();
        }
        if (e.key === 'ArrowUp') {
          e.preventDefault();
          const prev = links[(idx - 1 + links.length) % links.length];
          prev.focus();
        }
        if (e.key === 'Escape') {
          button.setAttribute('aria-expanded', 'false');
          dropdown.hidden = true;
          button.focus();
        }
      });
    });
  });

  function closeAllDropdowns() {
    dropdownButtons.forEach(btn => {
      const dd = btn.parentElement.querySelector('.dropdown');
      btn.setAttribute('aria-expanded', 'false');
      if (dd) dd.hidden = true;
    });
  }

  // Ensure dropdowns are hidden on load (helps with no-JS fallback)
  dropdownButtons.forEach(btn => {
    const dd = btn.parentElement.querySelector('.dropdown');
    if (dd) dd.hidden = true;
  });
});