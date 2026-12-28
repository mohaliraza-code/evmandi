# EV Car Leasing & Finance software, clickable demo (EV Mandi)

Open `index.html` with a double click. It works on a phone or computer, without internet and without installation.

## Show it to a client in 5 minutes
1. Settings: type the client's company name and their markup. The name appears in every message.
2. Applications: open the file of Kamran Akhtar. The bank statement is missing. Tap it when it is received.
3. Press "Check and decide", choose Approve or Reject and save with a reason. The name and date stay on record.
4. Lease Plan: change price, down payment and months. The monthly payment changes while you type.
5. Press "Make the lease". The full schedule is ready under Leases & Schedule.
6. AI Reminders: who is late and whose insurance is ending, with the message ready.
7. Early Settlement: open Ayesha Khan. The amount to close today is ready, line by line.
8. Money in Market, then Accounts: the same leases are in the trial balance, debit equal to credit.
9. Change "Manager" to "Officer" at the top. Approval, profit and accounts are hidden.
10. Settings, Reset demo data, before the next client.

## Change the code
Edit the files in `src/`, then run `node build.mjs` to make `index.html` again.
- `src/data.js`: sample customers, cars, leases
- `src/style.css`: colors
- `src/app.js`: lease calculation, settlement, Double Entry, reminders, menu
- `src/views.js`: pages
- `src/actions.js`: buttons and forms

## What is only a demo
Data stays in the browser, papers are only ticked and not uploaded, reminders follow fixed rules on dates, and WhatsApp messages are not sent. A real system needs login, an online database, file storage and a WhatsApp Business connection.
Lease income is posted when a payment is received. The company's accountant should confirm the method, markup, late charges and tax before real use.
All names, numbers, incomes, cars and prices are invented.
