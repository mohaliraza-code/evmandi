# Solar AMC, clickable demo (EV Mandi)

Open `index.html` with a double click. It works on a phone or computer, without internet and without installation.

## Show it to a client in 5 minutes
1. Settings: type the client's company name, phone and technicians. They now appear on reports, receipts and messages.
2. New Contract: type the client's own system size and choose a plan. All visits of the year are planned at once.
3. AI Workflow: visits today, missed visits, renewals and complaints. Open the WhatsApp message for Mehmood Cold Store.
4. Change "Owner" to "Technician" at the top. Open today's job, tick the checklist, add photos and let the client sign.
5. The visit report opens by itself, with output before and after.
6. Complaints: create a ticket, send a technician and move it to Solved.
7. Back to "Owner", Renewals: renew a contract for one year.
8. Double Entry: contracts, payments and visit costs are already in the ledger, debit equals credit.
9. Settings, Reset demo data, before the next client.

## Change the code
Edit the files in `src/`, then run `node build.mjs` to make `index.html` again.
- `src/data.js`: sample customers, plans, prices, checklist
- `src/style.css`: colors
- `src/app.js`: calculations, AI rules, menu
- `src/views.js`: screens
- `src/actions.js`: buttons and forms

## What this is
A front-end demo. Data stays in the browser of the device, the AI reminders follow fixed rules, and WhatsApp messages are not really sent. Login, a shared online database, the real WhatsApp API and real AI are part of the production version.
