/* navigation-enhancements.js
 *
 * Enhances the site navigation:
 * - Toggles mobile menu visibility.
 * - Handles dropdown open/close.
 * - Adds smooth scrolling for intra-page anchors.
 * - Debounces resize events for performance.
 *
 * All selectors are relative to the DOM structure in index.html.
 * No external dependencies.
 */

(function () {
  // Utility: debounce function
  function debounce(fn, wait = 200) {
    let timeout;
    return function (...args) {
      clearTimeout(timeout);
      timeout = setTimeout(() => fn.apply(this, args), wait);
    };
  }

  // Mobile menu toggle
  const burger = document.querySelector('.burger');
  const mobileNav = document.getElementById('mobileNav');

  if (burger && mobileNav) {
    burger.addEventListener('click', () => {
      const expanded = burger.getAttribute('aria-expanded') === 'true';
      burger.setAttribute('aria-expanded', !expanded);
      mobileNav.style.display = expanded ? 'none' : 'block';
      mobileNav.setAttribute('aria-hidden', expanded);
    });

    // Close mobile menu when a link is clicked
    mobileNav.addEventListener('click', (e) => {
      if (e.target.tagName === 'A') {
        burger.setAttribute('aria-expanded', 'false');
        mobileNav.style.display = 'none';
        mobileNav.setAttribute('aria-hidden', 'true');
      }
    });
  }

  // Dropdown menu handling
  const dropdownButtons = document.querySelectorAll('[data-dropdown]');
  dropdownButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', !expanded);
      const nextUl = btn.nextElementSibling;
      if (nextUl && nextUl.classList.contains('dropdown')) {
        nextUl.style.display = expanded ? 'none' : 'block';
        nextUl.setAttribute('aria-hidden', expanded);
      }
    });

    // Close dropdown if clicking outside
    document.addEventListener('click', (e) => {
      if (!btn.contains(e.target) && !btn.nextElementSibling.contains(e.target)) {
        btn.setAttribute('aria-expanded', 'false');
        const nextUl = btn.nextElementSibling;
        if (nextUl && nextUl.classList.contains('dropdown')) {
          nextUl.style.display = 'none';
          nextUl.setAttribute('aria-hidden', 'true');
        }
      }
    });
  });

  // Smooth scrolling for anchor links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href').substring(1);
      const targetEl = document.getElementById(targetId);
      if (targetEl) {
        e.preventDefault();
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // Handle window resize for accessibility
  window.addEventListener(
    'resize',
    debounce(() => {
      if (window.innerWidth > 768) {
        // Ensure mobile nav hidden on larger screens
        if (mobileNav) {
          mobileNav.style.display = 'none';
          mobileNav.setAttribute('aria-hidden', 'true');
          burger.setAttribute('aria-expanded', 'false');
        }
      }
    })
  );
})();