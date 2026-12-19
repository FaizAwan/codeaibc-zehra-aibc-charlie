document.addEventListener("DOMContentLoaded", () => {
  const burger = document.querySelector(".burger");
  const mobileMenu = document.getElementById("mobileMenu");

  burger.addEventListener("click", () => {
    const expanded = burger.getAttribute("aria-expanded") === "true";
    burger.setAttribute("aria-expanded", String(!expanded));
    mobileMenu.style.display = expanded ? "none" : "block";
  });

  const form = document.getElementById("bookingForm");
  const message = document.getElementById("formMessage");
  const yearEl = document.getElementById("year");

  yearEl.textContent = new Date().getFullYear();

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    message.textContent = "";
    const data = new FormData(form);
    const booking = Object.fromEntries(data.entries());
    booking.id = Date.now();

    const stored = JSON.parse(localStorage.getItem("bookings") || "[]");
    stored.push(booking);
    localStorage.setItem("bookings", JSON.stringify(stored));

    form.reset();
    message.textContent = "Your request has been saved. Thank you!";
    message.style.color = "green";
  });
});