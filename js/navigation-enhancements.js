// Navigation Enhancements: dropdown handling, mobile burger menu, and focus management
// This script works with the existing HTML structure in index.html and other pages.
// No external libraries are required.

(() => {
  // ---------- Dropdowns ----------
  const dropdownButtons = document.querySelectorAll('[data-dropdown]');

  dropdownButtons.forEach((btn) => {
    const dropdown = btn.parentElement.querySelector('.dropdown');
    if (!dropdown) return;

    // Toggle dropdown visibility
    const toggleDropdown = (e) => {
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!expanded));
      dropdown.hidden = expanded;
    };

    // Click on button
    btn.addEventListener('click', (e) => {
      e.stopPropagation(); // Prevent body click from immediately closing
      toggleDropdown();
    });

    // Close when clicking outside
    document.addEventListener('click', (e) => {
      if (!btn.contains(e.target) && !dropdown.contains(e.target)) {
        btn.setAttribute('aria-expanded', 'false');
        dropdown.hidden = true;
      }
    });

    // Keyboard accessibility
    btn.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleDropdown();
        if (!dropdown.hidden) {
          // Focus first link inside dropdown
          const firstLink = dropdown.querySelector('a');
          firstLink && firstLink.focus();
        }
      } else if (e.key === 'Escape') {
        btn.setAttribute('aria-expanded', 'false');
        dropdown.hidden = true;
        btn.focus();
      }
    });
  });

  // ---------- Mobile Burger Menu ----------
  const burger = document.querySelector('.burger');
  const mobileNav = document.getElementById('mobileNav');

  if (burger && mobileNav) {
    const openMenu = () => {
      burger.setAttribute('aria-expanded', 'true');
      mobileNav.hidden = false;
      // Trap focus inside mobile nav
      const focusable = mobileNav.querySelectorAll('a, button');
      focusable[0] && focusable[0].focus();
    };

    const closeMenu = () => {
      burger.setAttribute('aria-expanded', 'false');
      mobileNav.hidden = true;
      burger.focus();
    };

    burger.addEventListener('click', () => {
      const expanded = burger.getAttribute('aria-expanded') === 'true';
      expanded ? closeMenu() : openMenu();
    });

    // Close on Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && burger.getAttribute('aria-expanded') === 'true') {
        closeMenu();
      }
    });

    // Close when clicking a link inside mobile nav
    mobileNav.addEventListener('click', (e) => {
      if (e.target.tagName.toLowerCase() === 'a') {
        closeMenu();
      }
    });
  }
})();