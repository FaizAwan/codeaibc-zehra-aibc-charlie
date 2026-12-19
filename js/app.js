document.addEventListener("DOMContentLoaded", () => {
  /* Mobile menu toggle */
  const burger = document.querySelector(".burger");
  const mobileMenu = document.getElementById("mobileMenu");
  burger.addEventListener("click", () => {
    const expanded = burger.getAttribute("aria-expanded") === "true";
    burger.setAttribute("aria-expanded", !expanded);
    mobileMenu.style.display = expanded ? "none" : "flex";
  });

  /* Smooth scrolling for internal links */
  document.querySelectorAll("a[href^='#']").forEach(link => {
    link.addEventListener("click", e => {
      e.preventDefault();
      const target = document.querySelector(link.getAttribute("href"));
      if (target) target.scrollIntoView({ behavior: "smooth" });
    });
  });

  /* Form validation and localStorage demo */
  const form = document.getElementById("bookingForm");
  const message = document.getElementById("formMessage");
  form.addEventListener("submit", e => {
    e.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      message.textContent = "";
      return;
    }
    const data = Object.fromEntries(new FormData(form));
    const key = "booking_" + Date.now();
    localStorage.setItem(key, JSON.stringify(data));
    message.textContent = "Your request has been saved locally.";
    form.reset();
    setTimeout(() => (message.textContent = ""), 3000);
  });

  /* Reduced motion preference */
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.documentElement.classList.add("reduced-motion");
  }

  /* Update year */
  document.getElementById("year").textContent = new Date().getFullYear();
});