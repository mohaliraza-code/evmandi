# EV Car Showroom software, clickable demo (EV Mandi)

Open `index.html` with a double click. It works on a phone or computer, without internet and without installation.

## Show it to a client in 5 minutes
1. Settings: type the client's showroom name. It appears on the invoice and in every message.
2. Inventory: press "Take bayana" on a car and book it in the client's name.
3. Bayana: press "Make the deal", choose Installments and change the advance. The monthly qist changes at once.
4. Papers & File Transfer: move the file one step, then press "Tell the customer".
5. AI Reminders: show who is late today, with the message ready.
6. Accounts: the deal is already in the trial balance, debit equal to credit.
7. Change "Owner" to "Sales" at the top. Cost, investors and accounts are hidden.
8. Settings, Reset demo data, before the next client.

## Change the code
Edit the files in `src/`, then run `node build.mjs` to make `index.html` again.
- `src/data.js`: sample cars, prices, customers, investors
- `src/style.css`: colors
- `src/app.js`: calculations, Double Entry, reminders, menu
- `src/views.js`: pages
- `src/actions.js`: buttons and forms

## What is only a demo
Data stays in the browser, reminders follow fixed rules on dates, and WhatsApp messages are not sent. A real system needs login, an online database and a WhatsApp Business connection.
All names, numbers, cars and prices are invented. The sale deed is a sample layout, not legal wording.
