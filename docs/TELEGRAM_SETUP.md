# Telegram Error Reporting Setup

## 1) Create bot
1. Open Telegram and chat with **@BotFather**.
2. Send `/newbot` and follow prompts.
3. Copy the bot token (keep it secret).

## 2) Get chat ID
1. Start a chat with your bot and send any message.
2. Call: `https://api.telegram.org/bot<YOUR_TOKEN>/getUpdates`
3. Find `chat.id` in the response. That is `TELEGRAM_CHAT_ID`.

## 3) Configure Cloudflare Worker
From `backend/worker`:
```bash
npm install
npx wrangler secret put TELEGRAM_BOT_TOKEN
npx wrangler secret put TELEGRAM_CHAT_ID
# optional
npx wrangler secret put GEMINI_API_KEY
```
Set `ALLOWED_ORIGINS` in `wrangler.toml` to your GitHub Pages origin:
`https://boywithdragons.github.io`

Deploy:
```bash
npm run deploy
```
Worker endpoint will be like:
`https://uc-case-study-error-reporter.<your-subdomain>.workers.dev/report`

## 4) Connect frontend
Set a GitHub Actions/Pages variable in the case-study repo:
- `VITE_ERROR_REPORT_ENDPOINT` = your worker `/report` URL

The deploy workflow passes this into the build.

## 5) Test safely
- Run the site locally and set `VITE_ERROR_REPORT_ENDPOINT` in `.env.local`.
- Use the "Simulate error" button (dev mode) to open the popup, then click "Report it to Aditya".
- Confirm the Telegram message arrives.
- Do not send test spam to production.

## Notes
- The worker validates payload size, required fields, and origin.
- It redacts obvious tokens/keys and rate-limits (best-effort).
- AI diagnosis is optional and rule-based fallback is used when unavailable.
