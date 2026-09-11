# RevCraft Hospitality

Marketing site for RevCraft Hospitality — a hospitality technology and
operations company (OTA management, channel management, guest communication
automation, AI review management).

Built with Next.js 16 (App Router, Turbopack), React 19, TypeScript, and
Tailwind CSS v4.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Scripts

| Command         | What it does                          |
| --------------- | -------------------------------------- |
| `npm run dev`   | Local development server               |
| `npm run build` | Production build (also runs type checks) |
| `npm run start` | Serve the production build             |
| `npm run lint`  | ESLint                                 |

## Environment variables

None are required to run the site. One optional variable:

| Variable            | Required? | Purpose                                                                 |
| ------------------- | --------- | ------------------------------------------------------------------------ |
| `ANTHROPIC_API_KEY` | No        | Upgrades the Arun chat assistant to real Claude-generated answers. Without it, Arun uses the built-in local knowledge engine and still works fully. |

Copy `.env.example` to `.env.local` and fill it in if you want the upgrade.
The key is only ever read server-side in `app/api/chat/route.ts` and is
never sent to the browser.

## Project structure

```
app/
  layout.tsx            Root layout: fonts, SEO metadata, global chrome
  page.tsx               Homepage
  about/  services/  solutions/  clients/  ai-review-management/  contact/
                          Interior pages (App Router)
  api/chat/route.ts      Optional server route that proxies to Claude
  components/            All UI sections (see below)
  globals.css             Design tokens (Tailwind v4 @theme) + base styles
lib/
  constants.ts            Brand copy, contact info, services, clients, process steps
  knowledge.ts             Arun's knowledge base, local Q&A engine, system prompt
  weather.ts                Open-Meteo integration + weather-code mapping
  chatBus.ts                 Tiny event bus so any button can open/ask Arun
```

### Components

`Navbar`, `Hero`, `WeatherHero`, `ContactButtons` (floating dock + inline row),
`ChatAgent` (Arun), `Services`, `OTASection`, `AIReviewSection`,
`DashboardPreview`, `ReviewWorkflow`, `Clients`, `Process`, `Footer`,
`PageIntro`.

## What's LIVE vs DEMO

**Live / fully functional out of the box:**

- Real-time weather in the hero (Open-Meteo, no key required), with a
  weather-driven atmosphere effect and a "Weather unavailable" fallback if
  the request fails.
- Arun, the floating AI assistant — answers from a fixed local knowledge
  base (services, OTA/channel management, AI review management, clients,
  and reference info about Mystery Maze Resort). No external API needed.
- All contact actions: WhatsApp, Call, Email, and Google Maps location —
  every button opens a real, working link.
- Full responsive navigation, all six pages, and the floating contact dock.

**Optional upgrade (needs configuration):**

- Arun can be upgraded to real Claude-generated answers by setting
  `ANTHROPIC_API_KEY`. It's still grounded only in the same knowledge base
  (see `buildSystemPrompt` in `lib/knowledge.ts`) and falls back to the
  local engine automatically if the call fails or the key isn't set.

**Demo / clearly labeled as such:**

- The operations dashboard (`DashboardPreview`) uses sample data and is
  labeled "Demo dashboard" in the UI.
- The automated post-stay review flow is labeled "Workflow concept" — it
  illustrates the process rather than running a live integration.
- OTA platform names are shown as "platforms commonly managed by
  hospitality businesses"; no official partnership is claimed.

## Photography

The current build uses generated gradients, SVG linework, and texture in
place of photography (no image CDN is reachable from the build
environment this project was created in). Swap in real, licensed property
photography before launch — the hero, client cards, and interior page
intros are the highest-impact places to add it.

## Deployment

Any Next.js host works (Vercel, Netlify, a Node server, etc.). Typical
steps for Vercel:

1. Push this project to a Git repository.
2. Import it in Vercel.
3. (Optional) add `ANTHROPIC_API_KEY` in the project's environment
   variables if you want the AI upgrade.
4. Deploy — no build configuration changes needed.

For a self-hosted Node server: `npm run build` then `npm run start`
(defaults to port 3000; set `PORT` to change it).
