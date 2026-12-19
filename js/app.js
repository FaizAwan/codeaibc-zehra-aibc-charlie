// Mobile menu toggle
document.addEventListener('DOMContentLoaded', () => {
  const burger = document.querySelector('.burger');
  const mobileMenu = document.getElementById('mobileMenu');

  const setMenu = (open) => {
    burger.setAttribute('aria-expanded', String(open));
    mobileMenu.style.display = open ? 'flex' : 'none';
  };

  burger.addEventListener('click', () => {
    const expanded = burger.getAttribute('aria-expanded') === 'true';
    setMenu(!expanded);
  });

  // Close the mobile menu when a link inside it is tapped
  mobileMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setMenu(false));
  });

  // Update year in footer
  document.getElementById('year').textContent = new Date().getFullYear();

  // Form handling
  const form = document.getElementById('bookingForm');
  const messageEl = document.getElementById('formMessage');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    const data = {
      name: form.name.value.trim(),
      email: form.email.value.trim(),
      service: form.service.value,
      date: form.date.value
    };
    try {
      const bookings = JSON.parse(localStorage.getItem('bookings') || '[]');
      bookings.push(data);
      localStorage.setItem('bookings', JSON.stringify(bookings));
      messageEl.textContent = 'Your request has been saved!';
      form.reset();
    } catch (err) {
      messageEl.textContent = 'Error saving your request.';
    }
  });
});