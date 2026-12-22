# eBike Installment, clickable demo (EV Mandi)

Open `index.html` with a double click. It works on a phone or computer, without internet and without installation.

## Show it to a client in 5 minutes
1. Settings: type the client's showroom name and phone. They now appear on receipts and messages.
2. Customers: open one record and show the CNIC and guarantor.
3. New Sale: choose the bike, advance and months. The monthly qist changes at once. Save the order.
4. Receive a payment, print the receipt and open the PDF message for WhatsApp.
5. Installments Due: who pays today, who is late.
6. Open Faisal Iqbal: calls, visits and the promise to pay.
7. Ledgers: every sale and qist is already posted, debit equals credit.
8. Settings, Reset demo data, before the next client.

## Change the code
The source of both eBike demos is in `ebike-dms/src/`. Edit it, then run `node build.mjs` inside `ebike-dms` to make both `index.html` files again.
- `data.js`: sample dealers, customers, bikes, prices, plans
- `style.css`: colors
- `app.js`: calculations, AI rules, menu
- `views.js`: screens
- `actions.js`: buttons and forms

## What this is
A front-end demo. Data stays in the browser of the device, the AI reminders follow fixed rules, and WhatsApp messages are not really sent. Login, a shared online database, the real WhatsApp API and real AI are part of the production version.
