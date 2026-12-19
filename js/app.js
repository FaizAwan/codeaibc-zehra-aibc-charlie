document.addEventListener('DOMContentLoaded', () => {
  // Mobile menu toggle
  const burger = document.querySelector('.burger');
  const mobileMenu = document.getElementById('mobileMenu');
  burger?.addEventListener('click', () => {
    const expanded = burger.getAttribute('aria-expanded') === 'true';
    burger.setAttribute('aria-expanded', String(!expanded));
    mobileMenu.style.display = expanded ? 'none' : 'flex';
  });
  // Close the menu after tapping a link (better mobile UX)
  mobileMenu?.addEventListener('click', (e) => {
    if (e.target.tagName === 'A') {
      mobileMenu.style.display = 'none';
      burger.setAttribute('aria-expanded', 'false');
    }
  });

  // Booking form: validate and save to localStorage (demo only)
  const form = document.getElementById('bookingForm');
  const messageEl = document.getElementById('formMessage');
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const entries = Object.fromEntries(new FormData(form).entries());
    if (!entries.name || !entries.email || !entries.service || !entries.date) {
      messageEl.textContent = 'Please fill in all fields.';
      messageEl.style.color = '#e91e63';
      return;
    }
    try {
      localStorage.setItem('booking_' + Date.now(), JSON.stringify(entries));
      messageEl.textContent = 'Thank you! Your booking request has been saved.';
      messageEl.style.color = '#2e7d32';
      form.reset();
    } catch {
      messageEl.textContent = 'Could not save your request. Please try again.';
      messageEl.style.color = '#e91e63';
    }
  });

  // Current year in the footer
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});