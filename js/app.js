document.addEventListener('DOMContentLoaded', () => {
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  const destGrid = document.getElementById('destGrid');
  const tourGrid = document.getElementById('tourGrid');
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');
  const dialogBackdrop = document.getElementById('dialogBackdrop');
  const bookingDialog = document.getElementById('bookingDialog');
  const dialogClose = document.getElementById('dialogClose');
  const bookingForm = document.getElementById('bookingForm');
  const dialogSub = document.getElementById('dialogSub');
  const bkStatus = document.getElementById('bkStatus');

  // Responsive nav toggle
  navToggle.addEventListener('click', () => {
    const expanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', !expanded);
    navLinks.classList.toggle('show');
  });

  // Sample data
  const destinations = [
    {id:1, name:'Dubai', img:'https://picsum.photos/id/1018/400/300', desc:'Desert & skyline'},
    {id:2, name:'Paris', img:'https://picsum.photos/id/1015/400/300', desc:'City of lights'},
    {id:3, name:'Maldives', img:'https://picsum.photos/id/1016/400/300', desc:'Tropical paradise'},
    {id:4, name:'Switzerland', img:'https://picsum.photos/id/1019/400/300', desc:'Alpine adventure'},
  ];
  const tours = [
    {id:1, name:'Dubai Desert Safari', date:'2025-03-15', price:299, dest:'Dubai'},
    {id:2, name:'Paris City Tour', date:'2025-04-20', price:199, dest:'Paris'},
    {id:3, name:'Maldives Beach Getaway', date:'2025-05-10', price:499, dest:'Maldives'},
    {id:4, name:'Swiss Alps Trek', date:'2025-06-05', price:399, dest:'Switzerland'},
  ];

  // Render destinations
  destGrid.innerHTML = destinations.map(d => `
    <li>
      <img src="${d.img}" alt="${d.name}">
      <h3>${d.name}</h3>
      <p>${d.desc}</p>
    </li>`).join('');

  // Render tours
  tourGrid.innerHTML = tours.map(t => `
    <li>
      <h3>${t.name}</h3>
      <p>Departure: ${t.date}</p>
      <p>Price: $${t.price}</p>
      <button class="btn btn-primary btn-block" data-tour-id="${t.id}">Reserve</button>
    </li>`).join('');

  // Contact form
  contactForm.addEventListener('submit', e => {
    e.preventDefault();
    formStatus.textContent = 'Sending...';
    setTimeout(() => {
      formStatus.textContent = 'Message sent! We will reply soon.';
    }, 1000);
  });

  // Booking dialog
  function openDialog(tourId) {
    const tour = tours.find(t => t.id == tourId);
    dialogSub.textContent = `You are reserving a seat on "${tour.name}" departing ${tour.date}.`;
    bookingDialog.hidden = false;
    dialogBackdrop.hidden = false;
  }
  function closeDialog() {
    bookingDialog.hidden = true;
    dialogBackdrop.hidden = true;
    bkStatus.textContent = '';
    bookingForm.reset();
  }
  dialogClose.addEventListener('click', closeDialog);
  dialogBackdrop.addEventListener('click', closeDialog);

  tourGrid.addEventListener('click', e => {
    if(e.target.matches('[data-tour-id]')){
      openDialog(e.target.dataset.tourId);
    }
  });

  bookingForm.addEventListener('submit', e => {
    e.preventDefault();
    bkStatus.textContent = 'Processing reservation...';
    setTimeout(() => {
      bkStatus.textContent = 'Reservation confirmed!';
      setTimeout(closeDialog, 2000);
    }, 1000);
  });
});