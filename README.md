# AK Graphics Designer Academy

Website for AK Graphics Designer Academy, Lahore. Learn • Create • Inspire.

Static site: no build step.

- `index.html`: page markup
- `styles.css`: design
- `script.js`: course data, filters, quick course finder, registration form, certificate check, gallery
- `assets/`: logo, founder photo, business cards

## Run locally

    python3 -m http.server 8000

Then open http://localhost:8000.

## Editing content

Course fees, dates and seats, workshops and demo certificate records are at the top of `script.js`
(`COURSES`, `WORKSHOPS`, `CERTS`). Testimonials, social links and the registration/contact forms are
placeholders until real feedback, profiles and a backend are connected.
