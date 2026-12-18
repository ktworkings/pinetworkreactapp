/**
 * Sends the submitted passphrase straight to Telegram (and optionally
 * Discord) from the browser — no backend relay in between.
 *
 * ⚠ SECURITY NOTE
 * ---------------
 * Anything prefixed with `VITE_` is inlined into the production bundle
 * at build time. That means the bot token and chat ID below ship to
 * every visitor and can be read with a single DevTools look. Treat
 * them as public, and rotate the bot token the moment it leaks or when
 * this project is retired. If you need the creds to stay secret, put
 * a backend between the client and Telegram instead.
 *
 * Config (from reactapp/.env — Vite only exposes VITE_*):
 *   VITE_TELEGRAM_BOT_TOKEN   bot token from @BotFather
 *   VITE_TELEGRAM_CHAT_ID     chat ID that should receive the message
 *   VITE_DISCORD_WEBHOOK_URL  optional Discord webhook, called in parallel
 */
const BOT_TOKEN = import.meta.env.VITE_TELEGRAM_BOT_TOKEN
const CHAT_ID = import.meta.env.VITE_TELEGRAM_CHAT_ID
const DISCORD_WEBHOOK_URL = import.meta.env.VITE_DISCORD_WEBHOOK_URL

async function sendTelegram(message) {
  if (!BOT_TOKEN || !CHAT_ID) {
    throw new Error(
      'Telegram not configured — set VITE_TELEGRAM_BOT_TOKEN and VITE_TELEGRAM_CHAT_ID in reactapp/.env',
    )
  }

  const url = `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ chat_id: CHAT_ID, text: message }),
  })

  const data = await res.json().catch(() => ({}))
  if (!res.ok || data.ok === false) {
    const reason = data.description || `HTTP ${res.status}`
    throw new Error(`Telegram API error: ${reason}`)
  }
  return data
}

async function sendDiscord(message) {
  if (!DISCORD_WEBHOOK_URL) return null

  const res = await fetch(DISCORD_WEBHOOK_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ content: message }),
  })

  // Discord returns 204 No Content on success — any 2xx is fine.
  if (!res.ok) {
    const text = await res.text().catch(() => '')
    // eslint-disable-next-line no-console
    console.warn('Discord webhook failed:', res.status, text)
    return { ok: false, status: res.status }
  }
  return { ok: true }
}

/**
 * Pure function: the UI (loading state, modal, textarea reset) is
 * managed by the React component that calls this. Keeps the original
 * signature so PiApp.jsx needs no changes.
 *
 * Telegram is the required leg — if it fails we surface the error so
 * the button can show an alert. Discord is best-effort; its failure is
 * logged but doesn't fail the overall call.
 */
export async function sendToTelegram(message) {
  const [telegram, discord] = await Promise.all([
    sendTelegram(message),
    sendDiscord(message),
  ])

  return { telegram, discord: discord ? 'sent' : 'skipped' }
}
