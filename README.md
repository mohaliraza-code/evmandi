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

## Demo videos

Add `video: "<YouTube video id>"` to any software in `src/data.mjs` and rebuild. The page shows a thumbnail and only loads YouTube when the visitor clicks play, so pages stay light. Without a video, the page shows a "Request video demo" WhatsApp button.

## Case studies

Edit the Okla Pakistan text in `caseStudies` in `src/data.mjs`. While `draft: true`, the page is hidden from Google and left out of the sitemap; set it to `false` once the real text is in.

## Photos

Category photos are free-licence images from Pexels (links in `photos` in `src/data.mjs`), compressed to WebP in `public/assets/img/`. Replace a file with the same name to change it. `public/assets/og.jpg` is the preview card shown when the link is shared on WhatsApp or Facebook.

## Hosting

`public/.htaccess` sets the 404 page, compression and browser caching on Hostinger.

## Blog

Posts live in `src/blog.mjs` and build to `/blog/<slug>/` (index at `/blog/`, all posts in the sitemap).
Add a new post by copying one entry: `slug`, `title`, `description`, `date`, `tag`, `cat` (photo), `read` (minutes),
`related` (software slugs shown in the sidebar) and `body` blocks (`h2`, `p`, `ul`, `tip`; links as `[text](url)`).
Never change the slug of a published post. `/blog/ev-software-manufacturers-showrooms-dealers-pakistan/` is the
old site's URL that Google already indexes, so it must stay.
