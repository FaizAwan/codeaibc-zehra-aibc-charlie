/**
 * Navigation enhancement script for Phoenix Armour website.
 * Handles:
 *   - Mobile hamburger menu toggle
 *   - Desktop dropdown menus
 *   - Accessible focus/blur handling
 *   - Smooth close on outside click / Escape key
 *
 * No external dependencies – pure vanilla JS.
 * Assumes the following markup:
 *   - <button class="burger" data-attr="..."> for mobile
 *   - <button class="nav-link" data-dropdown> for desktop dropdown triggers
 *   - <ul class="dropdown"> inside each dropdown parent
 *   - <div class="mobile-nav" id="mobileNav"> for mobile navigation container
 */

(() => {
  /* ---------- Utility helpers ---------- */
  const isTouchDevice = () => 'ontouchstart' in window || navigator.maxTouchPoints > 0;

  /* ---------- Mobile navigation ---------- */
  const burgerBtn = document.querySelector('.burger');
  const mobileNav = document.getElementById('mobileNav');

  const closeMobileNav = () => {
    burgerBtn.setAttribute('aria-expanded', 'false');
    burgerBtn.setAttribute('aria-label', 'Open menu');
    mobileNav.classList.remove('open');
  };

  const openMobileNav = () => {
    burgerBtn.setAttribute('aria-expanded', 'true');
    burgerBtn.setAttribute('aria-label', 'Close menu');
    mobileNav.classList.add('open');
  };

  const toggleMobileNav = () => {
    const expanded = burgerBtn.getAttribute('aria-expanded') === 'true';
    expanded ? closeMobileNav() : openMobileNav();
  };

  burgerBtn.addEventListener('click', toggleMobileNav);

  // Close on Escape key
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && mobileNav.classList.contains('open')) {
      closeMobileNav();
    }
  });

  // Close when clicking outside
  document.addEventListener('click', e => {
    if (!mobileNav.contains(e.target) && !burgerBtn.contains(e.target) && mobileNav.classList.contains('open')) {
      closeMobileNav();
    }
  });

  /* ---------- Desktop dropdowns ---------- */
  const dropdownToggles = document.querySelectorAll('button[data-dropdown]');

  const closeAllDropdowns = () => {
    dropdownToggles.forEach(btn => {
      btn.setAttribute('aria-expanded', 'false');
      const menu = btn.nextElementSibling;
      if (menu && menu.classList.contains('dropdown')) {
        menu.setAttribute('hidden', '');
      }
    });
  };

  const toggleDropdown = (e) => {
    const btn = e.currentTarget;
    const expanded = btn.getAttribute('aria-expanded') === 'true';
    closeAllDropdowns();
    if (!expanded) {
      btn.setAttribute('aria-expanded', 'true');
      const menu = btn.nextElementSibling;
      if (menu && menu.classList.contains('dropdown')) {
        menu.removeAttribute('hidden');
      }
    }
    e.stopPropagation();
  };

  dropdownToggles.forEach(btn => {
    btn.addEventListener('click', toggleDropdown);
    // Keyboard accessibility
    btn.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleDropdown(e);
      }
    });
  });

  // Close dropdowns when clicking elsewhere
  document.addEventListener('click', closeAllDropdowns);

  // Close on Escape key
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      closeAllDropdowns();
    }
  });
})();