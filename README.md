# MoodBite — React + TypeScript

A cute, mobile-first mood-to-food picker that prepares a personalized WhatsApp message.

## Requirements
- Node.js 20 or newer
- npm

## Setup
1. Extract the project and open the `moodbite-react-ts` folder in VS Code.
2. Open `src/config.ts` and replace `639XXXXXXXXX` with your WhatsApp number.
   - Use international format.
   - For a Philippine number, use `63` followed by the mobile number without its leading `0`.
   - Do not include `+`, spaces, or hyphens.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open the local URL shown in the terminal.

## Build
Run `npm run build` to type-check and create a production build in `dist/`.

## How it works
1. She selects a mood.
2. She chooses a food.
3. MoodBite generates a message from the selected mood template and food.
4. The button opens WhatsApp chat with your configured number and a pre-filled message.
5. She taps Send in WhatsApp.

No database, backend, WhatsApp API, or authentication is required. The app does not send messages automatically; WhatsApp requires the user to press Send.

## Customize
- Add/edit moods in `src/data/moods.json`.
- Add/edit food choices in `src/data/foods.json`.
- Edit the WhatsApp destination and recipient label in `src/config.ts`.


## Styling

This project uses Tailwind CSS 3.4 with PostCSS. Tailwind configuration is in `tailwind.config.js`; custom theme tokens are available under `moodbite` colors and `font-display`.
