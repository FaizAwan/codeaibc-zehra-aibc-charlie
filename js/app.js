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

  // Booking form handling
  const form = document.getElementById('bookingForm');
  const messageEl = document.getElementById('formMessage');

  form.addEventListener('submit', e => {
    e.preventDefault();
    // Simple validation
    if (!form.checkValidity()) {
      messageEl.textContent = 'Please fill out all required fields.';
      messageEl.style.color = 'red';
      return;
    }
    const data = {
      name: form.name.value.trim(),
      email: form.email.value.trim(),
      service: form.service.value,
      date: form.date.value
    };
    // Save to localStorage as demo
    const bookings = JSON.parse(localStorage.getItem('bookings') || '[]');
    bookings.push(data);
    localStorage.setItem('bookings', JSON.stringify(bookings));
    messageEl.textContent = 'Your request has been saved! (demo only)';
    messageEl.style.color = 'green';
    form.reset();
  });
});