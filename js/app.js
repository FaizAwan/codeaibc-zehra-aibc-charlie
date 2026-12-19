document.addEventListener('DOMContentLoaded', () => {
  const burger = document.querySelector('.burger');
  const mobileMenu = document.getElementById('mobileMenu');
  burger?.addEventListener('click', () => {
    const expanded = burger.getAttribute('aria-expanded') === 'true';
    burger.setAttribute('aria-expanded', !expanded);
    mobileMenu.style.display = expanded ? 'none' : 'flex';
  });

  const form = document.getElementById('bookingForm');
  const messageEl = document.getElementById('formMessage');
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const formData = new FormData(form);
    const entries = Object.fromEntries(formData.entries());
    if (!entries.name || !entries.email || !entries.service || !entries.date) {
      messageEl.textContent = 'Please fill all fields.';
      messageEl.style.color = '#e91e63';
      return;
    }
    const key = 'booking_' + Date.now();
    localStorage.setItem(key, JSON.stringify(entries));
    messageEl.textContent = 'Your request has been saved.';
    messageEl.style.color = '#4caf50';
    form.reset();
  });

  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});