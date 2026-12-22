# Owner Setup Guide (`OWNER-SETUP.md`)

Follow these steps to enable live notifications, bot protection, and custom-domain SEO on production. Add keys in Vercel -> Project Settings -> Environment Variables. For local work, use `.env.local`, which Git ignores. All variables are safe to leave blank during local previews — the app degrades gracefully and reports exact delivery status without leaking secrets.

## 1. Telegram Order Alerts (`TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`)
1. Message `@BotFather` on Telegram -> `/newbot` -> copy the generated HTTP API token into `TELEGRAM_BOT_TOKEN`.
2. Start a chat with your new bot (send `/start`), then visit `https://api.telegram.org/bot<TOKEN>/getUpdates` to copy your numeric `chat.id` into `TELEGRAM_CHAT_ID`.
3. Every submitted order in `/order` arrives formatted safely in HTML with reference ID, contact method, scope, timeline, and brief.

## 2. Order Email Delivery (`ORDER_TO_EMAIL`, optional SMTP)
1. Default recipient: Orders are wired directly to `farruxwebsitedeveloper@gmail.com` (`ORDER_TO_EMAIL` defaults to `farruxwebsitedeveloper@gmail.com`).
2. Client flow: On submission, `/order` immediately generates a prefilled `mailto:farruxwebsitedeveloper@gmail.com` link with formatted subject and body, plus a one-click "Copy order brief" button and clean confirmation state. No third-party email API key or verified domain is required.
3. Optional backend SMTP: If you wish to send order notification emails from your server via standard SMTP, configure `SMTP_HOST`, `SMTP_PORT` (e.g. `587` or `465`), `SMTP_USER`, `SMTP_PASS`, `SMTP_SECURE` (`true`/`false`), and `SMTP_FROM`. Delivery uses `nodemailer` with strict timeouts so the UI never hangs.

## 3. Cloudflare Turnstile Bot Guard (`NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY`)
1. Register your site widget in Cloudflare Dashboard -> Turnstile (Managed mode).
2. Add your production domain and `localhost` to Allowed Hostnames.
3. Paste Site Key into `NEXT_PUBLIC_TURNSTILE_SITE_KEY` and Secret Key into `TURNSTILE_SECRET_KEY`.

## 4. Upstash Redis Rate Limiting (`UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`)
1. Create a free serverless Redis DB on [Upstash](https://console.upstash.com/).
2. Copy the REST URL and REST Token into Vercel Environment Variables.
3. When unset, the Server Action falls back to an in-memory sliding-window limiter (5 submissions / 15 min per IP).

## 5. Custom Domain & Deployment Protection
1. In Vercel -> Project Settings -> Deployment Protection, switch protection to **Preview Deployments Only** so Googlebot, Yandexbot, and clients can access Production cleanly.
2. Connect your custom domain in Vercel. Canonical links, the sitemap and link previews follow it after the next deployment. Set `APP_URL` only when the site runs outside Vercel.
3. Verify ownership in Google Search Console & Yandex Webmaster.

## 6. Turning On Public Pricing (`NEXT_PUBLIC_PRICING_PUBLIC`)
1. Open `config/pricing.config.ts` and adjust the base prices, multipliers, add-on prices, and `USD_TO_UZS_RATE`.
2. Set `NEXT_PUBLIC_PRICING_PUBLIC="true"` in Vercel Settings. Until enabled, all UI packages and calculator screens display `"Get a quote"` / `"По запросу"` / `"So‘rov bo‘yicha"`.
