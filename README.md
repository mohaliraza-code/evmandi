# EV Mandi

Pakistan's EV marketplace: buy and sell electric bikes, scooty, EV cars and spare parts. Live at [evmandi.com](https://evmandi.com).

Built with Next.js (App Router), Supabase and Vercel. English and Roman Urdu.

## Run it locally

```bash
npm install
npm run dev        # http://localhost:3000
```

With no Supabase keys the site runs in **demo mode**: 12 sample e-bike ads, kept in memory, reset on restart. Admin is at `/admin` (password `evmandi-admin` in development).

## Go live

1. **Supabase**: create a project, open SQL Editor, paste `supabase/migrations/0001_init.sql`, Run.
2. **Hostinger** (Business plan, Node.js web app): hPanel > Websites > Add website > Node.js app > import this GitHub repo.
   Framework Next.js, Node 22, build `npm run build`, start `npm start`. Add the variables from `.env.example`:
   `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `ADMIN_PASSWORD`, `JAZZCASH_NUMBER`, `EASYPAISA_NUMBER`, `PAYMENT_ACCOUNT_TITLE`.
   Every push to `main` redeploys. (Vercel also works: import the repo and add the same variables.)

The old Hostinger pages (blog posts, EV Softwares, EV car price calculator, Google verification file) are in `public/` and keep their exact URLs.

## What's here

| Path | What |
| --- | --- |
| `/` | Home: search, categories, featured and latest ads |
| `/e-bikes` | Browse with filters (city, brand, price, new/used, battery) and sort |
| `/e-scooty`, `/e-cars`, `/spare-parts` | Coming soon until `live: true` in `src/lib/config.ts` |
| `/ad/[slug]` | Ad page: photos, specs, WhatsApp and call buttons, similar ads, Product schema for Google |
| `/post-ad` | 4 steps: details, photos (compressed in the browser), contact, then **Free or Featured** |
| `/post-ad/done/[id]` | Confirmation, and JazzCash/Easypaisa payment upload for Featured |
| `/admin` | Approve or reject ads, confirm Featured payments, mark sold, bulk CSV upload for dealers |

## How things work

- **Every ad is reviewed** before it goes live (status `pending` → `active`).
- **Featured** prices live in `src/lib/config.ts` (bikes/scooty/parts Rs 299/499/899, EV cars Rs 1,529/2,299/3,099 for 7/15/30 days). Featured starts when the admin presses *Payment received*, and expires by itself.
- **Open a category**: set `live: true` for it in `src/lib/config.ts`.
- **Language**: the header button switches English / Roman Urdu (saved in a cookie). Text is in `src/lib/i18n.ts`.
- **Dealers bulk upload**: `/admin/bulk`, template at `public/dealer-template.csv`.
