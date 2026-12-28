# Expo & Event Management software, clickable demo (EV Mandi)

Open `index.html` with a double click. It works on a phone or computer, without internet and without installation.

## Show it to a client in 5 minutes
At the top right choose who the client is: Exhibitor (a company with a stall) or Organiser.
1. Settings: type the client's company and exhibition name. They appear in every message.
2. Exhibitor, Visitors: press "New visitor". Details, query, interest, saved in three short steps.
3. Try the same phone number again. The software says it is already saved.
4. AI Follow-ups: hot leads first, with the WhatsApp message ready. Press "Call done" or "Sold".
5. Exhibition ROI: stall cost, leads and sales in one report. A new sale changes it at once.
6. Organiser, Stall Booking: tap a free stall and book it. The payment that is left stays on the list.
7. Registration: register the client and show their QR ticket.
8. Gate Check-in: scan the next visitor, then type the same ticket number again. It is refused.
9. Settings, Reset demo data, before the next client.

## Change the code
Edit the files in `src/`, then run `node build.mjs` to make `index.html` again.
- `src/data.js`: sample visitors, stalls, tickets
- `src/style.css`: colors
- `src/app.js`: ROI, Double Entry, reminders, menu
- `src/views.js`: pages
- `src/actions.js`: buttons and forms
- `src/qrcode.js`: QR code maker by Kazuhiko Arase, MIT licence

## What is only a demo
Data stays in the browser, the gate button picks the next ticket and does not open the camera, reminders follow fixed rules on dates, and WhatsApp messages are not sent. A real system needs login, an online database, camera scanning, online payment and a WhatsApp Business connection.
ROI here is profit on expo sales minus stall cost, divided by stall cost. The 12% margin is a sample, change it in Settings.
All names, numbers, companies and prices are invented.
