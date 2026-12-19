document.addEventListener('DOMContentLoaded', () => {
  // Set current year
  document.getElementById('year').textContent = new Date().getFullYear();

  // Mobile menu toggle
  const burger = document.querySelector('.burger');
  const mobileMenu = document.getElementById('mobileMenu');
  burger.addEventListener('click', () => {
    const expanded = burger.getAttribute('aria-expanded') === 'true' || false;
    burger.setAttribute('aria-expanded', !expanded);
    mobileMenu.style.display = expanded ? 'none' : 'flex';
  });

  // Form handling with localStorage (demo only)
  const form = document.getElementById('bookingForm');
  const messageEl = document.getElementById('formMessage');

  form.addEventListener('submit', e => {
    e.preventDefault();
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const service = form.service.value;
    const date = form.date.value;

    // Simple validation
    if (!name || !email || !service || !date) {
      messageEl.textContent = 'Please fill out all fields.';
      messageEl.style.color = 'var(--color-rose)';
      return;
    }

    const booking = { name, email, service, date };
    // Save to localStorage
    const bookings = JSON.parse(localStorage.getItem('glowBookings') || '[]');
    bookings.push(booking);
    localStorage.setItem('glowBookings', JSON.stringify(bookings));

    form.reset();
    messageEl.textContent = 'Your request has been saved locally. We will contact you soon!';
    messageEl.style.color = 'green';
  });
});