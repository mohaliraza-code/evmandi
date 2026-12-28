# EV Car Rental software, clickable demo (EV Mandi)

Open `index.html` with a double click. It works on a phone or computer, without internet and without installation.

## Show it to a client in 5 minutes
1. Settings: type the client's company name. It appears on the agreement, the bill and in every message.
2. Calendar: press a free day, choose dates and save a booking. Then try the same car on the same dates, the software refuses it.
3. Agreements: press "Open and sign" and let the client sign on the screen.
4. Handover & Return: press "Start handover". Take real photos with the phone camera, or press "Use sample photos".
5. Handover & Return: press "Check and bill" on Sadia Noor. Lower the battery, add a scratch, and the bill changes at once.
6. AI Reminders: who is coming back today and who is late, with the message ready.
7. Income per Car, then Accounts: the same rental is in the trial balance, debit equal to credit.
8. Change "Owner" to "Staff" at the top. Income and accounts are hidden.
9. Settings, Reset demo data, before the next client.

## Change the code
Edit the files in `src/`, then run `node build.mjs` to make `index.html` again.
- `src/data.js`: sample cars, rates, bookings
- `src/style.css`: colors
- `src/app.js`: calculations, Double Entry, reminders, menu
- `src/views.js`: pages
- `src/actions.js`: buttons and forms

## What is only a demo
Data stays in the browser, photos stay in the browser and are not uploaded, reminders follow fixed rules on dates, and WhatsApp messages are not sent. A real system needs login, an online database, photo storage and a WhatsApp Business connection.
All names, numbers, cars and rates are invented. The agreement is a sample layout, not legal wording.
