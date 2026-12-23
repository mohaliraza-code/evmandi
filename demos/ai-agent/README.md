# AI Agent, clickable demo (EV Mandi)

Open `index.html` with a double click. It works on a phone or computer, without internet and without installation.

## Show it to a client in 5 minutes
1. Agent Settings: type the client's showroom name.
2. Price List: change one bike to the client's own price.
3. Test the Agent: let the client write as a customer, in Urdu, Roman Urdu or English.
4. Write a name and city, for example "Bilal Ahmed, Lahore". The lead is saved.
5. Write "Kisi se baat karni hai". The chat goes to staff.
6. Questions & Answers: teach one new answer, then ask it on the test page.
7. Agent Settings, Reset demo data, before the next client.

## Change the code
Edit the files in `src/`, then run `node build.mjs` to make `index.html` again.
- `src/data.js`: sample chats, models, prices, answers
- `src/style.css`: colors
- `src/app.js`: how the agent understands and replies, menu
- `src/views.js`: pages
- `src/actions.js`: buttons and forms

## What is only a demo
The agent follows fixed rules, it is not connected to WhatsApp, and data stays in the browser. A real agent needs an AI model, a WhatsApp Business connection and an online database.
All names, numbers and prices are invented.
