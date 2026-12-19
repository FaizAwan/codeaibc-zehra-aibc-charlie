/* TravelNest Explorer — demo data, menu, reveal, booking dialog, contact form. */

const destinations = [
  {
    flag: '🏜️',
    name: 'Dubai',
    meta: 'United Arab Emirates',
    desc: 'Desert dunes at sunrise, skyline dinners at dusk, and a souk crawl that ends in mint tea.',
  },
  {
    flag: '🗼',
    name: 'Paris',
    meta: 'France',
    desc: 'Croissant mornings in Le Marais, an afternoon in Montmartre, the Louvre without the queue.',
  },
  {
    flag: '🏝️',
    name: 'Maldives',
    meta: 'Indian Ocean',
    desc: 'An overwater villa, a snorkel reef ten steps from your ladder, and absolutely no itinerary.',
  },
  {
    flag: '🏔️',
    name: 'Switzerland',
    meta: 'The Alps',
    desc: 'Cogwheel trains, glacier viewpoints, and fondue in a village that still closes for lunch.',
  },
];

const tours = [
  {
    name: 'Dubai Golden Week',
    route: 'Downtown · Desert camp · Palm Jumeirah',
    desc: 'Seven days split between the city and the dunes, with a private desert dinner under the stars.',
    price: '$1,890',
    facts: ['7 days', 'Flights included', 'Max 12 travellers'],
  },
  {
    name: 'Paris Slow City',
    route: 'Le Marais · Montmartre · Seine',
    desc: 'Five days of walking, market lunches and museum evenings — built for people who hate rushing.',
    price: '$1,450',
    facts: ['5 days', 'Flights included', 'Max 12 travellers'],
  },
  {
    name: 'Maldives Reef Retreat',
    route: 'Malé · Ari Atoll',
    desc: 'Four nights over the water, daily guided snorkelling, and a sandbank picnic on the last day.',
    price: '$2,150',
    facts: ['5 days', 'Seaplane transfer', 'Couples friendly'],
  },
  {
    name: 'Alpine Rail Journey',
    route: 'Zürich · Interlaken · Zermatt',
    desc: 'Six days on Switzerland’s most scenic trains, ending face to face with the Matterhorn.',
    price: '$2,340',
    facts: ['6 days', 'Rail pass included', 'Max 12 travellers'],
  },
];

/* Render destination cards */
function renderDestinations() {
  const grid = document.getElementById('destGrid');
  if (!grid) return;
  destinations.forEach((d) => {
    const li = document.createElement('li');
    li.className = 'dest-card reveal';
    const flag = document.createElement('p');
    flag.className = 'dest-flag';
    flag.textContent = d.flag;
    const name = document.createElement('h3');
    name.className = 'dest-name';
    name.textContent = d.name;
    const meta = document.createElement('p');
    meta.className = 'dest-meta';
    meta.textContent = d.meta;
    const desc = document.createElement('p');
    desc.className = 'dest-desc';
    desc.textContent = d.desc;
    li.append(flag, name, meta, desc);
    grid.appendChild(li);
  });
}

/* Render tour cards with booking buttons */
function renderTours() {
  const grid = document.getElementById('tourGrid');
  if (!grid) return;
  tours.forEach((t) => {
    const li = document.createElement('li');
    li.className = 'tour-card reveal';
    const top = document.createElement('div');
    top.className = 'tour-top';
    const name = document.createElement('h3');
    name.className = 'tour-name';
    name.textContent = t.name;
    const price = document.createElement('p');
    price.className = 'tour-price';
    price.textContent = t.price;
    top.append(name, price);
    const route = document.createElement('p');
    route.className = 'tour-route';
    route.textContent = t.route;
    const desc = document.createElement('p');
    desc.className = 'tour-desc';
    desc.textContent = t.desc;
    const facts = document.createElement('div');
    facts.className = 'tour-facts';
    t.facts.forEach((f) => {
      const s = document.createElement('span');
      s.textContent = f;
      facts.appendChild(s);
    });
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'btn btn-primary';
    btn.textContent = 'Reserve a seat';
    btn.addEventListener('click', () => openDialog(t));
    li.append(top, route, desc, facts, btn);
    grid.appendChild(li);
  });
}

/* Mobile menu */
function initMenu() {
  const toggle = document.getElementById('navToggle');
  const links = document.getElementById('navLinks');
  if (!toggle || !links) return;
  toggle.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });
  links.addEventListener('click', (e) => {
    if (e.target.tagName === 'A') {
      links.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    }
  });
}

/* Scroll reveal */
function initReveal() {
  const items = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('visible'));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  items.forEach((el) => io.observe(el));
}

/* Booking dialog */
let lastFocus = null;

function openDialog(tour) {
  const backdrop = document.getElementById('dialogBackdrop');
  const dialog = document.getElementById('bookingDialog');
  const sub = document.getElementById('dialogSub');
  const status = document.getElementById('bkStatus');
  if (!backdrop || !dialog) return;
  lastFocus = document.activeElement;
  sub.textContent = tour.name + ' — ' + tour.price + ' per person, ' + tour.route + '.';
  status.textContent = '';
  status.className = 'form-status';
  backdrop.hidden = false;
  dialog.hidden = false;
  document.getElementById('bkName').focus();
}

function closeDialog() {
  const backdrop = document.getElementById('dialogBackdrop');
  const dialog = document.getElementById('bookingDialog');
  if (backdrop) backdrop.hidden = true;
  if (dialog) dialog.hidden = true;
  if (lastFocus) lastFocus.focus();
}

function initDialog() {
  const closeBtn = document.getElementById('dialogClose');
  const backdrop = document.getElementById('dialogBackdrop');
  const form = document.getElementById('bookingForm');
  if (closeBtn) closeBtn.addEventListener('click', closeDialog);
  if (backdrop) backdrop.addEventListener('click', closeDialog);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !document.getElementById('bookingDialog').hidden) closeDialog();
  });
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const status = document.getElementById('bkStatus');
    const name = document.getElementById('bkName').value.trim();
    const email = document.getElementById('bkEmail').value.trim();
    if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      status.textContent = 'Please enter your name and a valid email address.';
      status.className = 'form-status err';
      return;
    }
    status.textContent = 'Reserved! A confirmation email is on its way (demo only).';
    status.className = 'form-status ok';
    form.reset();
    setTimeout(closeDialog, 2200);
  });
}

/* Contact form (demo only — no backend, nothing is sent) */
function initContact() {
  const form = document.getElementById('contactForm');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const status = document.getElementById('formStatus');
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !message) {
      status.textContent = 'Please fill in your name, a valid email and a message.';
      status.className = 'form-status err';
      return;
    }
    status.textContent = 'Thanks, ' + name + '! We will reply within two working days (demo only).';
    status.className = 'form-status ok';
    form.reset();
  });
}

renderDestinations();
renderTours();
initMenu();
initReveal();
initDialog();
initContact();