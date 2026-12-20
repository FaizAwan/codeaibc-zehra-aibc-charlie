// Shared front-end validation for contact, consultation and careers forms.
// NOTE: there is no backend yet, so submission shows an honest
// "not connected" state with an email fallback — never a fake success.
(function () {
  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  const validateForm = (form) => {
    let firstInvalid = null;
    form.querySelectorAll('.field input, .field select, .field textarea').forEach((input) => {
      const errorEl = form.querySelector(`[data-error-for="${input.id}"]`);
      const required = input.hasAttribute('required');
      let message = '';
      const value = input.value.trim();
      if (required && !value) message = 'This field is required.';
      else if (value && input.type === 'email' && !EMAIL_RE.test(value))
        message = 'Please enter a valid email address.';
      if (errorEl) errorEl.textContent = message;
      input.setAttribute('aria-invalid', message ? 'true' : 'false');
      if (message && !firstInvalid) firstInvalid = input;
    });
    if (firstInvalid) firstInvalid.focus();
    return !firstInvalid;
  };

  document.querySelectorAll('form[data-validate]').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const status = form.querySelector('.form-status');
      // Honeypot check (spam protection): bots fill the hidden field.
      const honeypot = form.querySelector('.honeypot input');
      if (honeypot && honeypot.value) return;

      if (!validateForm(form)) {
        if (status) {
          status.textContent = 'Please correct the highlighted fields and try again.';
          status.className = 'form-status form-status--err';
        }
        return;
      }
      if (status) {
        status.textContent =
          'Your details are complete. The secure online submission service is not connected yet — please email info@phoenix.com.pk and our team will respond.';
        status.className = 'form-status form-status--err';
      }
    });
  });
})();