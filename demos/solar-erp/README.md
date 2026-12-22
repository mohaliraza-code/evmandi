# Solar ERP, clickable demo (EV Mandi)

Open `index.html` with a double click. It works on a phone or computer, without internet and without installation.

## Show it to a client in 5 minutes
1. Settings: type the client's company name, phone and city. They now appear on purchase orders and payslips.
2. Dashboard: AI Workflow shows what to order, collect and pay today. Press "Order now".
3. Projects & Costing: open Al Noor School, planned cost next to actual cost.
4. Issue to Site: press "Sample scan", then "Issue". Stock and project cost change together.
5. Double Entry: the new entry is already in the ledger, debit equals credit.
6. Payroll: "Pay all salaries".
7. Project Profit: one project made a loss, and the reason is written there.
8. Settings, Reset demo data, before the next client.

## Change the code
Edit the files in `src/`, then run `node build.mjs` to make `index.html` again.
- `src/data.js`: sample projects, items, prices, team
- `src/style.css`: colors
- `src/app.js`: calculations, AI rules, menu
- `src/views.js`: screens
- `src/actions.js`: buttons and forms

## What this is
A front-end demo. Data stays in the browser of the device and the AI reminders follow fixed rules. Login, a shared online database, real WhatsApp messages and real AI are part of the production version.
