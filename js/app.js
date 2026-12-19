document.addEventListener('DOMContentLoaded', () => {
  // Set current year
  document.getElementById('year').textContent = new Date().getFullYear();

  // Mobile menu toggle
  const burger = document.querySelector('.burger');
  const mobileMenu = document.getElementById('mobileMenu');
  burger.addEventListener('click', () => {
    const expanded = burger.getAttribute('aria-expanded') === 'true' || false;
    burger.setAttribute('aria-expanded', !expanded);
    mobileMenu.classList.toggle('show');
  });

  // Booking form handling
  const form = document.getElementById('bookingForm');
  const message = document.getElementById('formMessage');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = {
      name: form.name.value.trim(),
      email: form.email.value.trim(),
      service: form.service.value,
      date: form.date.value
    };

    // Simple validation
    if (!data.name || !data.email || !data.service || !data.date) {
      message.textContent = 'Please fill in all fields.';
      message.style.color = '#c43b5d';
      return;
    }

    // Save to localStorage (demo only)
    const bookings = JSON.parse(localStorage.getItem('bookings') || '[]');
    bookings.push(data);
    localStorage.setItem('bookings', JSON.stringify(bookings));

    form.reset();
    message.textContent = 'Thank you! Your request has been saved.';
    message.style.color = 'green';
  });
});