# Pi Network React App

Standalone React + Vite frontend for the Pi Wallet UI. There is no
backend in this project — the submit button POSTs **directly** to the
Telegram Bot API (and optionally a Discord webhook) from the browser.

The UI is mobile-first and specifically tuned for iPhone Safari and the
Pi Browser:

- `viewport-fit=cover` plus `apple-mobile-web-app-*` meta tags in
  `index.html` so the page respects the notch and renders in standalone
  web-app mode when added to the Home Screen.
- The passphrase textarea forces 16px on focus so Safari doesn't zoom.
- The Landing → Home transition tries the `pi://host/#home` custom
  scheme before falling back to an in-page view swap, which is the
  smoothest handoff into Pi Browser from Safari.

## ⚠ Security note

Because Vite inlines `VITE_*` env vars into the built JS bundle, the
Telegram bot token and chat ID below **ship to every visitor** of the
deployed site. Anyone can open DevTools, read them, and send messages
as your bot. Rotate the token if it ever falls into the wrong hands,
and don't reuse this bot for anything sensitive. If you need the creds
to stay private, put a backend (like the old `backend/` folder) in
front of Telegram instead.

## Setup

```powershell
npm install
Copy-Item .env.example .env   # then fill in the Telegram values
```

The `.env` already in the repo has the project's existing creds so you
can run it out of the box.

## Development

```powershell
npm run dev        # Vite dev server on http://localhost:5173
```

## Production

```powershell
npm run build      # outputs ./dist
npm run preview    # serves ./dist locally for a quick sanity check
```

Deploy `./dist` to any static host. A `vercel.json` is included so
`vercel deploy` will set up the SPA fallback automatically.

## Environment variables

| Name                        | Required | Purpose                                  |
| --------------------------- | -------- | ---------------------------------------- |
| `VITE_TELEGRAM_BOT_TOKEN`   | yes      | Bot token from @BotFather                |
| `VITE_TELEGRAM_CHAT_ID`     | yes      | Chat that receives the message           |
| `VITE_DISCORD_WEBHOOK_URL`  | no       | Also POSTs the message here if set       |
