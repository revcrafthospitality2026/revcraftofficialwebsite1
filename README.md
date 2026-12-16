# RevCraft Hospitality

Next.js 16 website for independent hotels, resorts and homestays in Coorg, Wayanad and Ooty. Built with the App Router, React 19 and TypeScript.

## Local development and verification

Install the locked dependencies with `npm ci`. Use `npm run dev` for development. Before deployment run `npm run lint` and `npm run build`, then start the production server with `npm run start`.

In a second terminal run `node scripts/check-site.mjs`. The check crawls the sitemap and verifies titles, canonical URLs, descriptions, headings, structured data, internal navigation and assets. Pass an origin as an argument to check a deployment.

## Project structure

- `app/(marketing)/` contains the homepage, service and destination pages, client work, guide, contact form and sample review editor. The route group keeps existing public paths such as `/about` and `/contact`.
- `app/solutions/` has its own layout to isolate the Tailwind dashboard, chat and contact dock from the marketing styles. The Solutions & chat link is in the footer.
- `lib/pages.ts` defines search titles, descriptions, breadcrumbs and service coverage. Add an entry for each new marketing route. The sitemap includes these pages and `/solutions`.
- `lib/marketing.tsx` defines social sharing metadata and JSON-LD. `lib/site.mjs` defaults to the working Vercel origin. When a custom domain is connected, set `REVCRAFT_PUBLIC_ORIGIN` to its full HTTPS origin and rebuild. Use the same value when running the site check.
- `lib/constants.ts` contains contact links. The WhatsApp form creates a draft for the owner to review. Messages are sent by the user in WhatsApp.
- `app/api/chat/route.ts` can use a server-only `ANTHROPIC_API_KEY`. Without a key the assistant uses the local answers in `lib/knowledge.ts`.
- `public/` includes responsive WebP illustrations and locally served fonts with license files. The resort images and campaign examples are illustrative. Use approved property photos for client-specific photography.

## Weather

The homepage defaults to Wayanad. `/api/weather?place=wayanad`, `?place=coorg` and `?place=ooty` use Kalpetta, Madikeri and Ooty respectively. The displayed temperature is a rounded current-hour estimate. The server caches forecast series for one hour and the widget checks every ten minutes while visible. A failed request shows “Unavailable”. The browser does not request geolocation.

The endpoint without a place parameter also accepts the previous server settings `WEATHER_LATITUDE`, `WEATHER_LONGITUDE` and `WEATHER_LOCATION`. Weather data is supplied by [MET Norway](https://api.met.no/weatherapi/locationforecast/2.0/documentation) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The application converts weather symbols to condition labels and rounds temperatures to whole degrees Celsius.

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


## RevCraft service pages

The site includes dedicated pages for the core service categories, indicative monthly packages at ₹15,000 / ₹30,000 / ₹50,000, industries served, portfolio placeholders and hospitality insights. The **Property Operations & Marketing Partnership** page explains individual assessment, negotiated revenue share, documented expense allocation and owner-retained property ownership. The property enquiry form creates a WhatsApp draft; it does not save submissions to a database.

Operating destinations promoted on the website: Coorg, Wayanad and Ooty only. Do not add an unverified office address, client testimonial, campaign result or guarantee.

Copy `.env.example` to `.env.local` for local configuration. The AI assistant uses the optional server-side `ANTHROPIC_API_KEY`; without it, the local FAQ fallback remains available.
