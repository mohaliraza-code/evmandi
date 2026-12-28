# EV Sales CRM, clickable demo (EV Mandi)

Open `index.html` with a double click. It works on a phone or computer, without internet and without installation.

## Show it to a client in 5 minutes
1. Settings: type the client's showroom name and phone. They now appear on quotations and receipts.
2. Models & Prices: change one bike to the client's own price.
3. New lead: add a customer and see the AI score.
4. WhatsApp Inbox: type "installment?" as the customer, the AI Agent answers from the price list.
5. Quotation: choose cash or installment, let the client sign on the screen.
6. Order, Payments, then Double Entry.
7. Change "Owner" to "Sales" at the top: accounts and settings disappear.
8. Settings, Reset demo data, before the next client.

## Change the code
Edit the files in `src/`, then run `node build.mjs` to make `index.html` again.
- `src/data.js`: sample customers, models, prices, team
- `src/style.css`: colors
- `src/app.js`: calculations, AI rules, menu
- `src/views.js`: pages
- `src/actions.js`: buttons and forms

## What is only a demo
Data stays in the browser, WhatsApp messages are not sent and the AI follows fixed rules. A real product needs login, an online database and a WhatsApp Business connection.
All names, numbers and prices are invented.
