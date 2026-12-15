import { BRAND, CONTACT, SERVICES, CLIENTS, OTA_PLATFORMS } from "./constants";

// Arun answers from this fixed knowledge base only — no invented facts.
// Each topic has matching keywords and a short, concrete answer.
// This runs entirely in the browser: no external AI API call, no key required.

export type Topic = {
  id: string;
  keywords: string[];
  answer: string;
};

const listServices = SERVICES.map((s) => s.title).join(", ");

const topics: Topic[] = [
  { id: "influencer-marketing", keywords: ["influencer", "creator visit", "creator marketing"], answer: "Work with travel creators who reach your ideal guests. Track enquiries from each visit. Which guests would you like to reach? Share your property location, preferred stay dates and the experience you want to feature." },
  { id: "trade-show-visits", keywords: ["trade show", "trade fair", "travel expo", "trade exhibition"], answer: "Meet travel agents and tour operators, present your property and follow up on group enquiries. Share the event you have in mind, your room count and the types of groups you can host." },
  { id: "performance-marketing", keywords: ["performance marketing", "performance ads", "cost per booking", "return on ad spend"], answer: "See which ads bring confirmed bookings and where to spend your next rupee. Share your target dates, current advertising budget and how your team records bookings." },
  {
    id: "services-overview",
    keywords: ["service", "services", "what do you do", "what does revcraft", "offer"],
    answer: `RevCraft Hospitality covers ${listServices}. In short: we manage OTA distribution and channel synchronization, build hospitality websites and booking engines, automate guest communication, and run AI-powered review management. Ask me about any of these and I can go deeper.`,
  },
  {
    id: "ota-management",
    keywords: ["ota", "online travel agenc", "booking.com", "expedia", "distribution"],
    answer: `OTA management is the day-to-day work of keeping your listings on platforms like ${OTA_PLATFORMS.slice(0, 4).map((o) => o.name).join(", ")} and others accurate — content, pricing, promotions and performance — so every channel represents your property consistently. RevCraft handles this as an ongoing service, not a one-time setup.`,
  },
  {
    id: "channel-manager",
    keywords: ["channel manager", "channel management", "sync", "synchroniz"],
    answer: `A channel manager is the software layer that pushes your rates and room availability out to every OTA at once, instead of updating each one by hand. RevCraft configures and operates this for hotels, so a change made once is reflected everywhere within minutes — reducing overbookings and pricing mismatches.`,
  },
  {
    id: "booking-engine",
    keywords: ["booking engine", "direct booking", "website booking"],
    answer: `A booking engine lets guests reserve directly on your own website rather than only through OTAs. RevCraft designs and sets these up as part of hospitality website development, which helps properties grow direct bookings over time and reduce commission dependence.`,
  },
  {
    id: "ai-review-management",
    keywords: ["review management", "ai review", "review analysis", "sentiment"],
    answer: `AI review management is how RevCraft turns guest reviews into a clear operational picture: each review is read for sentiment (positive, negative, neutral) and topic (cleanliness, staff, food, location, rooms, service, value, facilities), then surfaced as insight your team can act on.`,
  },
  {
    id: "automated-review-response",
    keywords: ["automated review response", "respond to reviews", "review reply", "reply to review"],
    answer: `Automated review response means a draft reply is generated from the substance of each guest review, so your team replies faster and more consistently instead of starting from a blank page each time. Final responses can still be reviewed by your team before posting.`,
  },
  {
    id: "automation",
    keywords: ["automation", "automate", "workflow", "guest communication"],
    answer: `RevCraft's hospitality workflow automation connects the repetitive parts of running a property — guest inquiries, checkout messages, review requests, booking notifications, and alerts for negative feedback — so they run on their own instead of relying on manual follow-up.`,
  },
  {
    id: "help-my-resort",
    keywords: ["help my resort", "help my hotel", "how can revcraft help", "why revcraft"],
    answer: `RevCraft helps by bringing OTA distribution, channel management, guest communication and AI review management into one coordinated system — so your team spends less time on manual channel updates and more time on guests. The best next step is a short conversation about your property specifically — I can connect you with the RevCraft team.`,
  },
  {
    id: "clients",
    keywords: ["client", "clients", "customers", "who do you work with"],
    answer: `RevCraft currently works with ${CLIENTS.map((c) => c.name).join(" and ")}. Both are hospitality clients supported with OTA and channel management services.`,
  },
  {
    id: "cloudsview",
    keywords: ["cloudsview"],
    answer: `Cloudsview Resort is a RevCraft hospitality client, supported with OTA management and rate & inventory synchronization.`,
  },
  {
    id: "wayanadway",
    keywords: ["wayanadway"],
    answer: `Wayanadway Resort is a RevCraft hospitality client, supported with OTA management and channel manager management.`,
  },
  {
    id: "mystery-maze",
    keywords: ["mystery maze", "maze resort", "forest maze"],
    answer: `Mystery Maze Resort & Spa is a resort in Wayanad, Kerala, near Kuruva Island and the Kabini River. It's split into two zones — the village-style "Mystery Maze" side and the more immersive "Forest Maze" side — with stays ranging from private pool villas, tree houses and wooden cottages to jacuzzi villas and a cave house. On-site facilities include a swimming pool, multi-cuisine restaurant, spa, indoor games, free Wi-Fi and free parking. This is reference information about the property, not a live booking system — for current rates and availability, check mysterymazeresort.com directly.`,
  },
  {
    id: "mystery-maze-rooms",
    keywords: ["rooms available", "room types", "what rooms", "villa", "tree house", "cottage", "cave house"],
    answer: `Mystery Maze Resort's stay options include private pool villas, a honeymoon suite, comfy rooms and wooden cottages on the Mystery Maze side, plus tree houses, bamboo huts, independent villas, luxury villas, jacuzzi villas and a cave house on the Forest Maze side. Exact availability and pricing are best confirmed on mysterymazeresort.com.`,
  },
  {
    id: "mystery-maze-activities",
    keywords: ["activities", "attractions", "nearby", "what to do", "kuruva", "kabini"],
    answer: `Near Mystery Maze Resort, guests typically explore Kuruva Island, the Kabini River area, Tholpetty Wildlife Sanctuary and Edakkal Caves, alongside on-site facilities like the pool, spa and indoor games (carrom, foosball, billiards). It suits families, couples and nature-focused travelers.`,
  },
  {
    id: "mystery-maze-location",
    keywords: ["where is mystery maze", "mystery maze location", "mystery maze address"],
    answer: `Mystery Maze Resort & Spa is located in Palvelicham, Wayanad, Kerala (near Chekadi), within the Western Ghats close to Kuruva Island and the Kabini River.`,
  },
  {
    id: "contact",
    keywords: ["contact", "phone", "call", "email", "whatsapp", "reach", "talk to revcraft", "location", "address"],
    answer: `You can reach RevCraft Hospitality by phone or WhatsApp at ${CONTACT.phoneDisplay}, or by email at ${CONTACT.email}. I can open any of those for you from the quick actions below, or the contact buttons on this page.`,
  },
  {
    id: "about",
    keywords: ["about revcraft", "who are you", "what is revcraft", "company"],
    answer: `${BRAND.name} is a hospitality technology and operations company. We combine hospitality knowledge with practical technology — OTA operations, automation, AI and digital presence — to help hotels and resorts run smarter. "${BRAND.tagline}"`,
  },
];

const GREETING =
  "Hello, I'm Arun. I can answer questions about RevCraft's services, OTA and channel management, AI review management, our clients, or Mystery Maze Resort in Wayanad. What would you like to know?";

const FALLBACK =
  "I don't have that information yet. I can connect you with the RevCraft team — use the contact options below, or ask me about services, OTA management, AI reviews, clients, or Mystery Maze Resort.";

export function getGreeting() {
  return GREETING;
}

export function getFallback() {
  return FALLBACK;
}

export function findAnswer(rawQuery: string): string {
  const query = rawQuery.trim().toLowerCase();
  if (!query) return FALLBACK;

  if (["hi", "hello", "hey", "hola"].some((g) => query === g || query.startsWith(g + " "))) {
    return GREETING;
  }

  let best: { topic: Topic; score: number } | null = null;
  for (const topic of topics) {
    for (const kw of topic.keywords) {
      if (query.includes(kw)) {
        const score = kw.length;
        if (!best || score > best.score) {
          best = { topic, score };
        }
      }
    }
  }

  return best ? best.topic.answer : FALLBACK;
}

// Used only by the optional server-side AI route (app/api/chat/route.ts) as the
// grounding context for a real model, so it answers from the same facts as the
// local rule-based engine above rather than inventing anything.
export function buildSystemPrompt(): string {
  const services = SERVICES.map((s) => `- ${s.title}: ${s.description}`).join("\n");
  const clients = CLIENTS.map(
    (c) => `- ${c.name}: ${c.description}, supported with ${c.services.join(" and ")}.`
  ).join("\n");
  const otas = OTA_PLATFORMS.map((o) => o.name).join(", ");

  return `You are Arun, the hospitality AI assistant for ${BRAND.name} (${BRAND.tagline}). You speak as a knowledgeable, concise hospitality concierge and RevCraft consultant.

Answer ONLY using the facts below. Never invent details, prices, integrations, or partnerships that are not stated here. If something is not covered, say: "I don't have that information yet. I can connect you with the RevCraft team." Keep answers short (2-4 sentences) unless the person asks for more detail.

## RevCraft services
${services}

## OTA platforms commonly managed by hospitality businesses (RevCraft does not claim official partnerships)
${otas}

## RevCraft clients
${clients}

## Reference knowledge: Mystery Maze Resort & Spa (Wayanad, Kerala) — NOT a RevCraft client, general knowledge only
Location: Palvelicham, Wayanad, Kerala, near Chekadi, in the Western Ghats close to Kuruva Island and the Kabini River.
Two zones: "Mystery Maze" (village-style) and "Forest Maze" (forest-immersive).
Stay types: private pool villas, honeymoon suite, comfy rooms, wooden cottages (Mystery Maze side); tree houses, bamboo huts, independent villas, luxury villas, jacuzzi villas, cave house (Forest Maze side).
Facilities: swimming pool, multi-cuisine restaurant, spa, indoor games (carrom, foosball, billiards), free Wi-Fi, free parking.
Nearby attractions: Kuruva Island, Kabini River, Tholpetty Wildlife Sanctuary, Edakkal Caves.
Good fit for: families, couples/romantic getaways, nature and wellness travelers.
Rates and live availability change — always direct guests to mysterymazeresort.com or the RevCraft team for current pricing, not a number you generate.

## Contact
Phone/WhatsApp: ${CONTACT.phoneDisplay} · Email: ${CONTACT.email}`;
}

export const QUICK_ACTIONS: { label: string; query: string }[] = [
  { label: "Services", query: "What services does RevCraft provide?" },
  { label: "OTA Management", query: "What is OTA management?" },
  { label: "AI Reviews", query: "What is AI review management?" },
  { label: "Clients", query: "Tell me about RevCraft's clients." },
  { label: "Mystery Maze Resort", query: "Tell me about Mystery Maze Resort." },
  { label: "Contact RevCraft", query: "How can I contact RevCraft?" },
];
