# Govt Scheme (PAVE), clickable demo (EV Mandi)

Open `index.html` with a double click. It works on a phone or computer, without internet and without installation.

## Show it to a client in 5 minutes
1. Scheme Settings: type the client's company name and phone, and check the subsidy amount of each scheme.
2. New Application: use the client's own bike price. The expected pay order is calculated.
3. Open the new case and move it step by step. Give the bike and save its chassis, motor and battery number.
4. AI Workflow: stuck cases and who has to act. Open the WhatsApp message.
5. Subsidy Claims: submit a claim, mark it received, and show the Double Entry lines.
6. PITB Integration: turn on practice mode. Explain that the live connection needs an API key from PITB.
7. Scheme Settings, Reset demo data, before the next client.

## Change the code
Edit the files in `src/`, then run `node build.mjs` to make `index.html` again.
- `src/data.js`: sample cases, schemes, models, prices
- `src/style.css`: colors
- `src/app.js`: calculations, AI rules, menu
- `src/views.js`: pages
- `src/actions.js`: buttons and forms

## What is only a demo
Data stays in the browser. The WhatsApp message is not sent, reminders follow fixed rules, and nothing goes to PITB. A real product needs login, an online database and the PITB connection.
All names, numbers and prices are invented.
