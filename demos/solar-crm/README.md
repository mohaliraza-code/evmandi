# Solar CRM, clickable demo (EV Mandi)

Open `index.html` with a double click. It works on a phone or computer, without internet and without installation.

## Show it to a client in 5 minutes
1. Settings: type the client's company name, phone and city. They now appear on quotations and receipts.
2. New lead: add the client's own monthly units.
3. WhatsApp Inbox: type "1200 units" as the customer, the AI Agent answers.
4. Quotation: choose a system, let the client sign on the screen.
5. Project, Net Billing, Payments, then Double Entry.
6. Change "Owner" to "Sales" at the top: cost and profit disappear.
7. Settings, Reset demo data, before the next client.

## Change the code
Edit the files in `src/`, then run `node build.mjs` to make `index.html` again.
- `src/data.js`: sample customers, prices, team
- `src/style.css`: colors
- `src/app.js`: calculations, AI rules, menu
- `src/views.js`: screens
- `src/actions.js`: buttons and forms

## What this is
A front-end demo. Data stays in the browser of the device, AI answers follow fixed rules, and WhatsApp messages are recorded in the demo only. Login, shared online database, the real WhatsApp API and real AI are part of the production version.
