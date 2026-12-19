document.addEventListener('DOMContentLoaded', () => {
  /* Mobile menu toggle */
  const burger = document.querySelector('.burger');
  const mobileMenu = document.getElementById('mobileMenu');
  burger.addEventListener('click', () => {
    const expanded = burger.getAttribute('aria-expanded') === 'true';
    burger.setAttribute('aria-expanded', !expanded);
    mobileMenu.style.display = !expanded ? 'flex' : 'none';
  });

  /* Year in footer */
  document.getElementById('year').textContent = new Date().getFullYear();

  /* Booking form handling */
  const form = document.getElementById('bookingForm');
  const messageEl = document.getElementById('formMessage');
  form.addEventListener('submit', e => {
    e.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    const data = {
      name: form.name.value,
      email: form.email.value,
      service: form.service.value,
      date: form.date.value
    };
    try {
      const stored = JSON.parse(localStorage.getItem('bookings') || '[]');
      stored.push(data);
      localStorage.setItem('bookings', JSON.stringify(stored));
      messageEl.textContent = 'Your request has been saved locally.';
      form.reset();
    } catch (err) {
      messageEl.textContent = 'Error saving your request. Please try again.';
    }
  });
});