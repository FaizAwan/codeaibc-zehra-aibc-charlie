document.addEventListener('DOMContentLoaded', () => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Mobile menu ---------- */
  const menuBtn = document.getElementById('menuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  menuBtn.addEventListener('click', () => {
    const open = menuBtn.getAttribute('aria-expanded') === 'true';
    menuBtn.setAttribute('aria-expanded', String(!open));
    menuBtn.setAttribute('aria-label', open ? 'Open menu' : 'Close menu');
    mobileMenu.classList.toggle('hidden', open);
  });
  mobileMenu.addEventListener('click', e => {
    if (e.target.tagName === 'A') {
      menuBtn.setAttribute('aria-expanded', 'false');
      mobileMenu.classList.add('hidden');
    }
  });

  /* ---------- Sample data ---------- */
  const plans = [
    {
      name: 'Starter', monthly: 0, yearly: 0, featured: false,
      blurb: 'For trying things out.',
      features: ['1 agent', '500 conversations / mo', 'Email support', 'Basic analytics']
    },
    {
      name: 'Growth', monthly: 79, yearly: 63, featured: true,
      blurb: 'For teams in production.',
      features: ['10 agents', '10,000 conversations / mo', 'All integrations', 'Priority support', 'Custom knowledge base']
    },
    {
      name: 'Enterprise', monthly: 299, yearly: 239, featured: false,
      blurb: 'For scale and compliance.',
      features: ['Unlimited agents', 'SSO and RBAC', 'EU data residency', 'Dedicated success manager', '99.9% uptime SLA']
    }
  ];
  const faqs = [
    { q: 'How is Nexora different from a chatbot builder?', a: 'Nexora agents take actions, not just answer questions — they can issue refunds, update records and trigger workflows in your connected tools.' },
    { q: 'Do I need engineers to set it up?', a: 'No. Templates cover common use cases and setup is point-and-click. A developer is only needed for custom API actions.' },
    { q: 'Where is my data stored?', a: 'In the EU or US region you choose, encrypted at rest. Your data is never used to train shared models.' },
    { q: 'Can I cancel anytime?', a: 'Yes. Monthly plans cancel at the end of the billing period and yearly plans are refunded pro-rata in the first 30 days.' }
  ];

  /* ---------- Pricing ---------- */
  const pricingGrid = document.getElementById('pricingGrid');
  const billingToggle = document.getElementById('billingToggle');

  function renderPlans(yearly) {
    pricingGrid.innerHTML = plans.map(p => `
      <article class="plan ${p.featured ? 'plan-featured' : ''}">
        ${p.featured ? '<p class="plan-badge">Most popular</p>' : ''}
        <h3 class="font-display text-xl text-white">${p.name}</h3>
        <p class="mt-1 text-sm text-mist/60">${p.blurb}</p>
        <p class="mt-4 font-display text-4xl text-white">
          $${yearly ? p.yearly : p.monthly}
          <span class="text-sm font-body font-normal text-mist/50">/ mo</span>
        </p>
        ${yearly && p.monthly > 0 ? '<p class="text-xs text-mist/50 mt-1">billed yearly</p>' : '<p class="text-xs text-mist/50 mt-1">billed monthly</p>'}
        <ul>${p.features.map(f => `<li>${f}</li>`).join('')}</ul>
        <a href="#cta" class="btn-cta mt-auto">${p.monthly === 0 ? 'Start free' : 'Choose ' + p.name}</a>
      </article>`).join('');
  }
  renderPlans(false);

  billingToggle.addEventListener('click', () => {
    const yearly = billingToggle.getAttribute('aria-checked') !== 'true';
    billingToggle.setAttribute('aria-checked', String(yearly));
    document.getElementById('monthlyLabel').classList.toggle('text-white', !yearly);
    document.getElementById('monthlyLabel').classList.toggle('text-mist/60', yearly);
    document.getElementById('yearlyLabel').classList.toggle('text-white', yearly);
    document.getElementById('yearlyLabel').classList.toggle('text-mist/60', !yearly);
    renderPlans(yearly);
  });

  /* ---------- FAQ ---------- */
  const faqList = document.getElementById('faqList');
  faqList.innerHTML = faqs.map((f, i) => `
    <div class="faq-item">
      <button class="faq-q" aria-expanded="false" aria-controls="faq-a-${i}" id="faq-q-${i}">
        <span>${f.q}</span>
        <svg class="faq-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
        </svg>
      </button>
      <div class="faq-a" id="faq-a-${i}" role="region" aria-labelledby="faq-q-${i}">
        <p>${f.a}</p>
      </div>
    </div>`).join('');

  faqList.addEventListener('click', e => {
    const btn = e.target.closest('.faq-q');
    if (!btn) return;
    const answer = document.getElementById(btn.getAttribute('aria-controls'));
    const open = btn.getAttribute('aria-expanded') === 'true';
    faqList.querySelectorAll('.faq-q').forEach(b => {
      b.setAttribute('aria-expanded', 'false');
      document.getElementById(b.getAttribute('aria-controls')).classList.remove('open');
    });
    if (!open) {
      btn.setAttribute('aria-expanded', 'true');
      answer.classList.add('open');
    }
  });

  /* ---------- Sparkline ---------- */
  const sparkline = document.getElementById('sparkline');
  const heights = [30, 55, 40, 70, 50, 85, 60, 95, 75, 100, 65, 88];
  heights.forEach(h => {
    const bar = document.createElement('span');
    bar.className = 'bar';
    bar.style.height = h + '%';
    sparkline.appendChild(bar);
  });

  /* ---------- Trial form ---------- */
  const trialForm = document.getElementById('trialForm');
  const trialStatus = document.getElementById('trialStatus');
  trialForm.addEventListener('submit', e => {
    e.preventDefault();
    const email = document.getElementById('trialEmail');
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());
    if (!valid) {
      trialStatus.textContent = 'Please enter a valid work email.';
      trialStatus.style.color = '#f87171';
      email.focus();
      return;
    }
    trialStatus.textContent = 'Creating your workspace…';
    trialStatus.style.color = '';
    setTimeout(() => {
      trialStatus.textContent = 'Trial started! Check your inbox for the setup link. (Demo only — nothing is sent.)';
      trialStatus.style.color = 'var(--c-accent)';
      trialForm.reset();
    }, 900);
  });

  /* ---------- GSAP reveals & counters ---------- */
  const reveals = document.querySelectorAll('.reveal');
  if (reduceMotion || typeof gsap === 'undefined') {
    reveals.forEach(el => { el.style.opacity = 1; });
    document.querySelectorAll('.counter').forEach(c => {
      c.textContent = c.dataset.to;
    });
    return;
  }
  gsap.registerPlugin(ScrollTrigger);
  reveals.forEach(el => {
    gsap.fromTo(el,
      { opacity: 0, y: 28 },
      {
        opacity: 1, y: 0, duration: .7, ease: 'power2.out',
        scrollTrigger: { trigger: el, start: 'top 85%', once: true }
      }
    );
  });
  document.querySelectorAll('.counter').forEach(el => {
    const target = Number(el.dataset.to);
    const obj = { v: 0 };
    gsap.to(obj, {
      v: target, duration: 1.6, ease: 'power1.out',
      scrollTrigger: { trigger: el, start: 'top 90%', once: true },
      onUpdate: () => { el.textContent = Math.round(obj.v).toLocaleString(); }
    });
  });
  gsap.fromTo('#sparkline .bar',
    { scaleY: 0 },
    { scaleY: 1, duration: .8, stagger: .05, ease: 'power2.out', transformOrigin: 'bottom' }
  );
});