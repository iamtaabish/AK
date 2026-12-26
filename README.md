# AK Graphics Designer Academy: website

Static site (HTML, CSS, vanilla JS). No build step and no back end.

- Run locally: `python3 -m http.server 8000` then open http://localhost:8000
- Edit content in **`data.js`**: courses, fees, dates, mentors, portfolio, services, FAQ, WhatsApp number and payment details.
  Items marked `sample: true` are placeholders until the academy confirms them.
- Registration, project orders and contact forms open WhatsApp with a ready message (no server needed).
- Images: `assets/posters/` (academy posters), `assets/gen/` (generated course art), `assets/` (logo, founder, favicon).
- Hosting: pushes to `main` auto-deploy on Vercel (framework preset "Other").
