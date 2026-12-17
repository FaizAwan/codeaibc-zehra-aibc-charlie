/* Northgate University — shared site behaviour:
   mobile nav, scroll reveals, stat counters, program filters,
   accordion, and demo form validation (no backend; forms show a
   friendly message only). */

(function () {
  "use strict";

  /* ---------- Mobile navigation ---------- */
  var navToggle = document.getElementById("navToggle");
  var mainNav = document.getElementById("mainNav");

  if (navToggle && mainNav) {
    navToggle.addEventListener("click", function () {
      var open = mainNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(open));
      navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    // Close the menu when a link inside it is followed.
    mainNav.addEventListener("click", function (e) {
      if (e.target.closest("a")) {
        mainNav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ---------- Scroll reveal ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    // Older browsers: show everything immediately.
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ---------- Animated stat counters ---------- */
  function animateCounter(el) {
    var target = parseInt(el.getAttribute("data-count"), 10) || 0;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.textContent = target.toLocaleString();
      return;
    }
    var duration = 1400;
    var start = null;
    function step(ts) {
      if (!start) start = ts;
      var progress = Math.min((ts - start) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(target * eased).toLocaleString();
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  var statNums = document.querySelectorAll(".stat-num[data-count]");
  if ("IntersectionObserver" in window && statNums.length) {
    var statIo = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          statIo.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });
    statNums.forEach(function (el) { statIo.observe(el); });
  } else {
    statNums.forEach(function (el) { el.textContent = el.getAttribute("data-count"); });
  }

  /* ---------- Program filters ---------- */
  var filterBtns = document.querySelectorAll(".filter-btn");
  var programCards = document.querySelectorAll(".program-card");
  var emptyMsg = document.getElementById("emptyMsg");

  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var filter = btn.getAttribute("data-filter");
      filterBtns.forEach(function (b) {
        var active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      var visible = 0;
      programCards.forEach(function (card) {
        var match = filter === "all" || card.getAttribute("data-level") === filter;
        card.hidden = !match;
        if (match) visible++;
      });
      if (emptyMsg) emptyMsg.hidden = visible !== 0;
    });
  });

  /* ---------- Accordion ---------- */
  document.querySelectorAll(".accordion-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var panel = document.getElementById(btn.getAttribute("aria-controls"));
      if (!panel) return;
      var expanded = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!expanded));
      panel.hidden = expanded;
    });
  });

  /* ---------- Demo form helpers (no backend) ---------- */
  function setError(form, name, message) {
    var slot = form.querySelector('.field-error[data-for="' + name + '"]');
    if (slot) slot.textContent = message || "";
    var field = form.querySelector('[name="' + name + '"]');
    if (field) field.setAttribute("aria-invalid", message ? "true" : "false");
  }

  function validateField(form, field) {
    var value = field.value.trim();
    if (field.hasAttribute("required") && !value) {
      setError(form, field.name, "This field is required.");
      return false;
    }
    if (field.type === "email" && value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      setError(form, field.name, "Please enter a valid email address.");
      return false;
    }
    setError(form, field.name, "");
    return true;
  }

  function wireForm(formId, msgId, successText) {
    var form = document.getElementById(formId);
    if (!form) return;
    var msg = document.getElementById(msgId);
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var valid = true;
      form.querySelectorAll("input[required], select[required], textarea[required]").forEach(function (field) {
        if (!validateField(form, field)) valid = false;
      });
      if (!msg) return;
      msg.classList.remove("is-success", "is-error");
      if (!valid) {
        msg.textContent = "Please fix the highlighted fields and try again.";
        msg.classList.add("is-error");
        return;
      }
      msg.textContent = successText;
      msg.classList.add("is-success");
      form.reset();
    });
    // Clear errors as the user types.
    form.addEventListener("input", function (e) {
      if (e.target.matches("input, select, textarea")) setError(form, e.target.name, "");
    });
  }

  wireForm("applyForm", "applyMsg",
    "Thank you — your request was received. This is a demo, so nothing was sent; on the live site you would get a portal link by email within two working days.");
  wireForm("contactForm", "contactMsg",
    "Thank you — your message was received. This is a demo, so nothing was sent; on the live site our team would reply within two working days.");

  /* ---------- Footer newsletter (demo) ---------- */
  var footerForm = document.getElementById("footerForm");
  if (footerForm) {
    var footerMsg = document.getElementById("footerMsg");
    footerForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var input = footerForm.querySelector("input[type='email']");
      var value = input.value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        footerMsg.textContent = "Please enter a valid email address.";
        footerMsg.classList.add("is-error");
        footerMsg.classList.remove("is-success");
        return;
      }
      footerMsg.textContent = "You're on the list. (Demo only — no email was stored.)";
      footerMsg.classList.add("is-success");
      footerMsg.classList.remove("is-error");
      footerForm.reset();
    });
  }
})();