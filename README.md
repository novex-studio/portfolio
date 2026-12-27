# portfolio

Official website and portfolio of NOVEX Studio.

Built with Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion and Lucide React.

## Run locally

Requires Node.js 20.9 or newer.

```bash
npm install
cp .env.example .env.local   # optional, see below
npm run dev                  # http://localhost:3000
```

Production build: `npm run build && npm start`.
Checks: `npm run lint && npm run typecheck`.

## Environment variables

| Variable | Purpose |
| --- | --- |
| `TELEGRAM_BOT_TOKEN` | Bot that delivers contact form messages (server only) |
| `TELEGRAM_CHAT_ID` | Chat that receives them (server only) |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Public email, hidden if empty |
| `NEXT_PUBLIC_TELEGRAM_URL` | Main contact link. Production default is in `.env.production` |
| `NEXT_PUBLIC_SITE_URL` | Canonical URL, detected on Vercel if empty |

Until the two `TELEGRAM_*` variables are set, the form tells visitors that the
message was not sent and lets them copy it.

To get the chat ID: create a bot with @BotFather, send it a message, then open
`https://api.telegram.org/bot<TOKEN>/getUpdates`.

## Deploy to Vercel

1. In Vercel choose **Add New → Project** and import `novex-studio/portfolio`.
2. Keep the detected Next.js settings.
3. Add the environment variables and deploy. `NEXT_PUBLIC_*` values are read at
   build time, so redeploy after changing them.

## Editing content

- Projects: `src/content/projects.ts` (previews in `src/components/previews/`)
- Services: `src/content/services.ts`
- Name, contacts, navigation: `src/lib/site.ts`

All projects are concepts and are labelled as such on the site.
