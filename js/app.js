document.addEventListener('DOMContentLoaded', () => {
  const burger = document.querySelector('.burger');
  const mobileMenu = document.getElementById('mobileMenu');
  const yearEl = document.getElementById('year');
  const bookingForm = document.getElementById('bookingForm');
  const formMessage = document.getElementById('formMessage');

  // Mobile menu toggle
  burger.addEventListener('click', () => {
    const expanded = burger.getAttribute('aria-expanded') === 'true';
    burger.setAttribute('aria-expanded', !expanded);
    mobileMenu.style.display = expanded ? 'none' : 'flex';
  });

  // Footer year
  yearEl.textContent = new Date().getFullYear();

  // Form validation and localStorage save
  bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    formMessage.textContent = '';
    const formData = new FormData(bookingForm);
    const data = Object.fromEntries(formData.entries());

    // Basic validation
    const missing = Object.entries(data).filter(([, v]) => !v);
    if (missing.length) {
      formMessage.textContent = 'Please fill out all fields.';
      formMessage.style.color = '#dc3545';
      return;
    }

    // Save to localStorage (demo)
    const bookings = JSON.parse(localStorage.getItem('bookings') || '[]');
    bookings.push({ ...data, time: new Date().toISOString() });
    localStorage.setItem('bookings', JSON.stringify(bookings));

    bookingForm.reset();
    formMessage.textContent = 'Your request has been saved.';
    formMessage.style.color = '#28a745';
  });
});