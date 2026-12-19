// GlowStudio — page interactions
// 1) Mobile menu toggle, 2) footer year, 3) booking form validation + demo save.

document.addEventListener('DOMContentLoaded', function () {
  // ---------- Mobile menu ----------
  var burger = document.querySelector('.burger');
  var mobileMenu = document.getElementById('mobileMenu');

  if (burger && mobileMenu) {
    burger.addEventListener('click', function () {
      var open = mobileMenu.classList.toggle('open');
      burger.classList.toggle('open', open);
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    // Close the menu when a link inside it is clicked
    mobileMenu.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        mobileMenu.classList.remove('open');
        burger.classList.remove('open');
        burger.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // ---------- Footer year ----------
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // ---------- Booking form ----------
  var form = document.getElementById('bookingForm');
  var message = document.getElementById('formMessage');

  function showMessage(text, isError) {
    message.textContent = text;
    message.style.color = isError ? '#c0392b' : '#27ae60';
  }

  if (form && message) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var name = document.getElementById('name');
      var email = document.getElementById('email');
      var service = document.getElementById('service');
      var date = document.getElementById('date');

      // Simple validation
      if (!name.value.trim() || !email.value.trim() || !service.value || !date.value) {
        showMessage('Please fill in all fields.', true);
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
        showMessage('Please enter a valid email address.', true);
        return;
      }

      // Save booking to localStorage (demo only — no backend in this project)
      var booking = {
        name: name.value.trim(),
        email: email.value.trim(),
        service: service.value,
        date: date.value,
        createdAt: new Date().toISOString()
      };

      try {
        var bookings = JSON.parse(localStorage.getItem('glowstudio-bookings') || '[]');
        bookings.push(booking);
        localStorage.setItem('glowstudio-bookings', JSON.stringify(bookings));
      } catch (err) {
        showMessage('Could not save your booking in this browser.', true);
        return;
      }

      showMessage('Thank you, ' + booking.name + '! Your request for ' +
        booking.service + ' on ' + booking.date + ' has been received.', false);
      form.reset();
    });
  }
});