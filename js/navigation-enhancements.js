/**
 * Navigation enhancements for Phoenix Armour website.
 * Adds keyboard accessibility, focus management, and
 * smooth scrolling for in-page anchors.
 * Uses no external dependencies.
 */

(() => {
  const navLinks = document.querySelectorAll('nav a, .mobile-nav a');
  const dropdownButtons = document.querySelectorAll('[data-dropdown]');

  /* -------------------- Keyboard navigation -------------------- */

  // Allow tabbing into dropdowns and open with Enter/Space
  dropdownButtons.forEach(button => {
    button.setAttribute('tabindex', '0');
    button.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleDropdown(button);
      }
    });
  });

  // Close dropdown when focus leaves
  document.addEventListener('focusin', e => {
    dropdownButtons.forEach(btn => {
      const open = btn.getAttribute('aria-expanded') === 'true';
      if (open && !btn.contains(e.target)) {
        closeDropdown(btn);
      }
    });
  });

  /* -------------------- Dropdown handling -------------------- */

  function toggleDropdown(button) {
    const isOpen = button.getAttribute('aria-expanded') === 'true';
    if (isOpen) {
      closeDropdown(button);
    } else {
      openDropdown(button);
    }
  }

  function openDropdown(button) {
    button.setAttribute('aria-expanded', 'true');
    const dropdown = button.nextElementSibling;
    if (dropdown && dropdown.classList.contains('dropdown')) {
      dropdown.style.display = 'block';
      // Focus first link inside dropdown for accessibility
      const firstLink = dropdown.querySelector('a');
      if (firstLink) firstLink.focus();
    }
  }

  function closeDropdown(button) {
    button.setAttribute('aria-expanded', 'false');
    const dropdown = button.nextElementSibling;
    if (dropdown && dropdown.classList.contains('dropdown')) {
      dropdown.style.display = 'none';
    }
  }

  /* -------------------- Smooth scroll -------------------- */

  navLinks.forEach(link => {
    link.addEventListener('click', e => {
      const href = link.getAttribute('href');
      if (href && href.startsWith('#')) {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
          history.pushState(null, '', href);
        }
      }
    });
  });

  /* -------------------- Burger menu -------------------- */

  const burger = document.querySelector('.burger');
  const mobileNav = document.getElementById('mobileNav');

  if (burger && mobileNav) {
    burger.addEventListener('click', () => {
      const expanded = burger.getAttribute('aria-expanded') === 'true';
      burger.setAttribute('aria-expanded', String(!expanded));
      mobileNav.style.display = expanded ? 'none' : 'block';
      mobileNav.setAttribute('aria-hidden', String(expanded));
    });

    // Close mobile nav when clicking a link
    const mobileLinks = mobileNav.querySelectorAll('a');
    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        burger.setAttribute('aria-expanded', 'false');
        mobileNav.style.display = 'none';
        mobileNav.setAttribute('aria-hidden', 'true');
      });
    });
  }
})();