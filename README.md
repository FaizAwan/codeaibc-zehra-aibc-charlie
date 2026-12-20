# Phoenix Armour (Pvt.) Ltd. — Corporate Website

A complete, static, enterprise-level corporate website built with HTML5, CSS3 and vanilla JavaScript (ES6+). No frameworks, no build step, no backend required to view it.

## Overview

- **Company:** Phoenix Armour (Pvt.) Ltd. — cash management, secure transportation and corporate security services, Pakistan.
- **Design direction:** Swiss-corporate style; deep navy + executive gold; Source Serif 4 display + Inter body.
- **Pages:** 19 HTML pages plus a custom 404 page.
- **Accessibility:** targets WCAG 2.2 AA (keyboard navigation, focus states, contrast, reduced-motion support, accessible form errors).
- **SEO:** unique titles, meta descriptions, canonical URLs, Open Graph tags, `sitemap.xml`, `robots.txt`, semantic headings, alt text.

## Folder structure

```
/
├── index.html                  Home
├── about.html                  About (history, vision, mission, values)
├── services.html               All services
├── cash-in-transit.html        Cash-in-Transit service page
├── cash-management.html        Cash Management service page
├── safekeeping.html            Vault & Safekeeping service page
├── electronic-security.html    Electronic Security (alarms / CCTV / access control)
├── industries.html             Industries we serve
├── network.html                Our network + city directory
├── leadership.html             Leadership & management
├── careers.html                Careers + general application form
├── news.html                   News & insights (search + category filters)
├── faq.html                    Frequently asked questions
├── contact.html                Contact + map + message form
├── consultation.html           Business consultation request form
├── privacy.html                Privacy policy
├── terms.html                  Terms & conditions
├── accessibility.html          Accessibility statement
├── 404.html                    Custom error page
├── css/
│   ├── style.css               Design tokens, base styles, header, hero
│   ├── components.css          Buttons, cards, forms, accordion, footer
│   └── responsive.css          Breakpoint refinements
├── js/
│   ├── navigation.js           Sticky header, dropdowns, mobile menu
│   ├── components.js           Accordion, news filters, city search, back-to-top, reveal
│   ├── forms.js                Shared form validation
│   └── main.js                 Footer year, active nav highlighting
├── sitemap.xml
└── robots.txt
```

## How to run

No build step. Open `index.html` directly in a browser, or serve the folder with any static file server:

```bash
npx serve .
# or: python3 -m http.server 8080
```

## Forms — integration instructions

All three forms (contact, consultation, careers) are validated on the front end and currently show an **honest "service not connected" state** with an email fallback — they never fake a successful submission. To connect a real backend:

1. Create a secure endpoint (e.g. `POST /api/inquiry`) on your server with server-side validation, CSRF protection, rate limiting and spam checks (the honeypot field `website` is already included in every form).
2. In `js/forms.js`, replace the final status message inside the submit handler with a `fetch()` call to your endpoint, e.g.:

```js
const response = await fetch('api/inquiry', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(Object.fromEntries(new FormData(form)))
});
if (response.ok) { /* show success state */ } else { /* show error state */ }
```

3. For the careers form, add server-side upload validation (type and size checks) for the CV file field.
4. Keep all API keys and credentials in server-side environment variables — never in front-end code.

## Deployment

1. Upload the entire folder to any HTTPS static hosting (or a server with a reverse proxy serving static files).
2. Configure your web server to serve `404.html` for missing pages with a 404 status code (e.g. `error_page 404 /404.html;` in nginx).
3. Update the domain in `sitemap.xml` and the `robots.txt` sitemap line to the production domain.
4. Replace the placeholder visuals (labelled "Approved photography to be supplied") with the company's official brand assets, and swap the `PA` monogram in the header for the official logo file in `assets/logo/` once supplied.

## Testing checklist

- [ ] Every page opens without console errors.
- [ ] All navigation links, dropdowns and footer links resolve (including `accessibility.html`).
- [ ] Mobile menu opens/closes; dropdowns work with keyboard (Enter/Escape).
- [ ] Forms: required-field errors, email format errors, honeypot, honest submission state.
- [ ] News search + category filters; city directory search; empty states show.
- [ ] Back-to-top appears after scrolling; scroll reveals respect reduced-motion.
- [ ] Layouts checked at 320 / 375 / 768 / 1024 / 1440 px widths.
- [ ] `404.html` served with a 404 status by the web server.

## Notes

- All published company information (address, phone, email, service descriptions) is limited to the official details supplied by the company. No statistics, testimonials or certifications are invented.
- Operational details (routes, schedules, vehicle specifications, facility configurations) are deliberately excluded from the site content, as required by the company's security policy.