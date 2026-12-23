# Solar Installment, clickable demo (EV Mandi)

Open `index.html` with a double click. It works on a phone or computer, without internet and without installation.

## Show it to a client in 5 minutes
1. Settings: type the client's company name and phone. They now appear on receipts and reminders.
2. Customers & KYC: open Hamza Yousaf. Two papers are missing, so no plan can be made for this customer.
3. New Plan: type the client's own price, advance and months. The installment and schedule appear at once.
4. Due & Late: see who pays today and who is late, then open the WhatsApp reminder.
5. Receive a payment: the receipt opens and the balance is already updated.
6. Installment Plans, Shahid Mehmood: calls, visits, promises and the guarantor's number.
7. Double Entry: the payment is already in the ledger, debit equals credit.
8. Settings, Reset demo data, before the next client.

## Change the code
Edit the files in `src/`, then run `node build.mjs` to make `index.html` again.
- `src/data.js`: sample customers, plans, prices
- `src/style.css`: colors
- `src/app.js`: calculations, AI rules, menu
- `src/views.js`: screens
- `src/actions.js`: buttons and forms

## What this is
A front-end demo. Data stays in the browser of the device, the AI reminders follow fixed rules, and WhatsApp reminders are recorded in the demo only. Login, a shared online database, the real WhatsApp API and real AI are part of the production version.
