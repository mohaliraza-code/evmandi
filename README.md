# EVMandi

Pakistan's EV software marketplace: evmandi.com

Static website, no framework and no dependencies. Every page is plain HTML, so the `public/` folder can be uploaded as-is to Hostinger (hPanel > File Manager > `public_html`).

## Structure

- `src/data.mjs` – the catalogue: categories, all software (name, URL slug, features, audience) and site settings (domain, WhatsApp number, taglines).
- `src/icons.mjs` – inline SVG icons.
- `build.mjs` – generates the pages.
- `public/` – the finished website:
  - `index.html` – home page with category tabs, search and software cards
  - `<software-slug>/index.html` – one page per software (e.g. `/ebike-showroom-software-pakistan/`)
  - `assets/` – CSS, JS, favicon
  - `sitemap.xml`, `robots.txt`

## Edit and rebuild

1. Change text or add a software in `src/data.mjs`.
2. Run `node build.mjs` (Node 18+).
3. Preview: `python3 -m http.server -d public 8000` and open http://localhost:8000
4. Upload the contents of `public/` to the host.

## Before launch

- Set the real WhatsApp number in `src/data.mjs` (`whatsapp`, currently a placeholder).
- Check the email address `hello@evmandi.com` exists.
