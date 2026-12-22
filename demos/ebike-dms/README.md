# eBike DMS, clickable demo (EV Mandi)

Open `index.html` with a double click. It works on a phone or computer, without internet and without installation.

## Show it to a client in 5 minutes
1. Settings: type the client's company name and phone. They now appear on gate passes, receipts and messages.
2. Dealers: add one of the client's own dealers with city, territory and credit limit.
3. Change "Owner" to "Dealer" at the top. Choose bikes and send an order.
4. Back to "Owner", Dealer Orders: approve the order, then dispatch it. The gate pass lists every chassis, motor and battery.
5. AI Workflow: late payments, low stock, new orders. Open the WhatsApp message.
6. Targets & Incentives: who is ahead and who is behind.
7. Open a dealer and see the Dealer ledger, then Ledgers for Double Entry.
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
