/**
 * Navigation Enhancements
 * Handles dropdown toggles, mobile burger menu, and keyboard accessibility.
 */
document.addEventListener('DOMContentLoaded', () => {
  // Dropdown toggle buttons
  const dropdownButtons = document.querySelectorAll('[data-dropdown]');
  dropdownButtons.forEach((button) => {
    const dropdown = button.nextElementSibling;
    if (!dropdown) return;

    // Click to toggle
    button.addEventListener('click', (e) => {
      const expanded = button.getAttribute('aria-expanded') === 'true';
      button.setAttribute('aria-expanded', !expanded);
      dropdown.style.display = expanded ? 'none' : 'block';
    });

    // Close dropdown when clicking outside
    document.addEventListener('click', (e) => {
      if (!button.contains(e.target) && !dropdown.contains(e.target)) {
        button.setAttribute('aria-expanded', 'false');
        dropdown.style.display = 'none';
      }
    });

    // Keyboard navigation (Enter / Space)
    button.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        button.click();
      }
    });
  });

  // Mobile burger menu
  const burger = document.querySelector('.burger');
  const mobileNav = document.getElementById('mobileNav');
  if (burger && mobileNav) {
    const toggleMenu = () => {
      const expanded = burger.getAttribute('aria-expanded') === 'true';
      burger.setAttribute('aria-expanded', !expanded);
      mobileNav.style.display = expanded ? 'none' : 'block';
    };

    burger.addEventListener('click', toggleMenu);

    // Close mobile menu when a link is clicked
    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        burger.setAttribute('aria-expanded', 'false');
        mobileNav.style.display = 'none';
      });
    });
  }
});