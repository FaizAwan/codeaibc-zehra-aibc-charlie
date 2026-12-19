/* Mobile menu toggle */
const burger = document.querySelector('.burger');
const mobileMenu = document.getElementById('mobileMenu');

burger.addEventListener('click', () => {
  const expanded = burger.getAttribute('aria-expanded') === 'true';
  burger.setAttribute('aria-expanded', !expanded);
  mobileMenu.style.display = expanded ? 'none' : 'flex';
});

/* Set current year */
document.getElementById('year').textContent = new Date().getFullYear();

/* Booking form handling */
const form = document.getElementById('bookingForm');
const messageEl = document.getElementById('formMessage');

function showMessage(text, type) {
  messageEl.textContent = text;
  messageEl.className = `form-message ${type}`;
  setTimeout(() => { messageEl.textContent = ''; messageEl.className = 'form-message'; }, 5000);
}

form.addEventListener('submit', (e) => {
  e.preventDefault();

  // Simple validation
  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const service = form.service.value;
  const date = form.date.value;

  if (!name || !email || !service || !date) {
    showMessage('Please complete all fields.', 'error');
    return;
  }

  // Save to localStorage as demo data
  const bookings = JSON.parse(localStorage.getItem('glowBookings') || '[]');
  bookings.push({ name, email, service, date, id: Date.now() });
  localStorage.setItem('glowBookings', JSON.stringify(bookings));

  showMessage('Your request has been saved locally. We will contact you soon.', 'success');
  form.reset();
});