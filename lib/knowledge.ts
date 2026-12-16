import { BRAND, CONTACT, SERVICES, CLIENTS, OTA_PLATFORMS } from "./constants";

// Arun answers from this fixed knowledge base only — no invented facts.
// Each topic has matching keywords and a short, concrete answer.
// This runs entirely in the browser: no external AI API call, no key required.

export type Topic = {
  id: string;
  keywords: string[];
  answer: string;
};

const overview = "RevCraft provides OTA management, revenue management, digital marketing, Meta advertising, social media management, AI-assisted video and creative production, hotel website development, online reputation management and hospitality consulting. Selected properties may also be considered for a property operations and marketing partnership.";

const topics: Topic[] = [
  {
    id: "leadership",
    keywords: ["founder", "founded", "ceo", "chief executive", "arunkumar", "arun kumar", "who runs revcraft", "who leads revcraft", "who started revcraft"],
    answer: `${BRAND.founder.name} is the ${BRAND.founder.jobTitle} of ${BRAND.name}. I’m Arun, the website’s virtual assistant.`,
  },
  {
    id: "ai-generated-videos",
    keywords: ["ai video", "ai-generated", "ai generated", "ai content", "photo to video"],
    answer: "We use your approved photos and offers to create short AI-generated videos with motion, voiceovers and captions. We check that rooms, facilities and activities match your property.",
  },
  {
    id: "resort-activity-videos",
    keywords: ["on-site video", "on site video", "resort activity", "resort activities", "in-house activities", "inhouse activities", "video shoot", "filming", "normal video"],
    answer: "We film real activities at your resort, such as plantation walks, cooking sessions or campfires. We can also edit footage captured by your team into short reels and ads.",
  },
  {
    id: "video-production",
    keywords: ["video", "reels", "content creation", "videography"],
    answer: "We create AI-generated videos from approved property photos and also film real activities at your resort. Both can be edited for Instagram Reels, YouTube Shorts and ads. Which style would you like?",
  },
  {
    id: "pricing",
    keywords: ["price","pricing","how much","charges","fees","cost","quote","packages","budget"],
    answer: "Our indicative monthly packages start at ₹15,000 (Essential), ₹30,000 (Growth) and ₹50,000 (Premium). Final pricing depends on property size and scope. Advertising spend is separate; photography, major video production and website development may be quoted separately. Revenue-share partnerships are negotiated independently.",
  },
  {
    id: "guest-markets",
    keywords: ["guest cities","guest markets","target cities","target markets","guest locations","guests from","north india","karnataka","tamil nadu","andhra","hyderabad","bengaluru","bangalore","chennai","delhi"],
    answer: "Our operating destinations are Coorg, Wayanad and Ooty. Guest-market targeting is planned according to each property’s audience and campaign brief.",
  },
  {
    id: "destinations",
    keywords: ["destinations","areas","where do you work","where do you operate","locations","coorg","wayanad","ooty","where do you serve"],
    answer: "We focus on hotels, homestays and resorts in Coorg, Wayanad and Ooty. If your property is elsewhere, choose Another destination on the contact form and tell us the town.",
  },
  {
    id: "advertising",
    keywords: ["google ads","meta ads","chatgpt ads","advertising","digital marketing","facebook","instagram","ads"],
    answer: "We plan Google Ads and Meta Ads (Facebook and Instagram) around the property, target audience and campaign objective. Advertising budgets are paid separately by the client. Campaign performance is reviewed without promising guaranteed bookings or revenue.",
  },
  {
    id: "seo",
    keywords: ["seo","website","google ranking"],
    answer: "We help guests find your hotel in search, compare rooms on mobile and book through your website or WhatsApp.",
  },
  {
    id: "office",
    keywords: ["office","address","based","located","office location"],
    answer: "RevCraft serves hospitality businesses in Coorg, Karnataka; Wayanad, Kerala; and Ooty, Tamil Nadu. We do not claim a physical office in each destination.",
  },
  {
    id: "audit",
    keywords: ["callback","call back","audit","get started","sign up"],
    answer: "Use Request a callback in the footer, or open the contact form to request a hotel marketing audit. You can review your message before sending it on WhatsApp.",
  },
  { id: "influencer-marketing", keywords: ["influencer", "creator visit", "creator marketing"], answer: "Work with travel creators who reach your ideal guests. Track enquiries from each visit. Which guests would you like to reach? Share your property location, preferred stay dates and the experience you want to feature." },
  { id: "trade-show-visits", keywords: ["trade show", "trade fair", "travel expo", "trade exhibition"], answer: "Meet travel agents and tour operators, present your property and follow up on group enquiries. Share the event you have in mind, your room count and the types of groups you can host." },
  { id: "performance-marketing", keywords: ["performance marketing", "performance ads", "cost per booking", "return on ad spend"], answer: "See which ads bring confirmed bookings and where to spend your next rupee. Share your target dates, current advertising budget and how your team records bookings." },
  {
    id: "services-overview",
    keywords: ["service", "services", "what do you offer", "what do you do", "what does revcraft", "offer"],
    answer: overview,
  },
  {
    id: "ota-management",
    keywords: ["ota", "otas", "ota management", "makemytrip", "goibibo", "agoda", "online travel agenc", "booking.com", "expedia", "distribution"],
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
    keywords: ["ai reviews", "review management", "ai review", "review analysis", "sentiment"],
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
    answer: "RevCraft helps hospitality businesses strengthen their brand, digital visibility, OTA distribution, revenue decisions and marketing. Selected property owners can also enquire about a separately negotiated property operations and marketing partnership. The best next step is a conversation about your property and goals.",
  },
  {
    id: "clients",
    keywords: ["client", "clients", "customers", "who do you work with"],
    answer: "We can explain our service approach and share approved project references when available. We do not publish unverified client counts, testimonials or performance claims.",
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
    answer: `Call or WhatsApp ${CONTACT.phoneDisplay}, or email ${CONTACT.email}.`,
  },
  {
    id: "about",
    keywords: ["about revcraft", "who are you", "what is revcraft", "company"],
    answer: `${BRAND.name} is a hospitality technology and operations company. We combine hospitality knowledge with practical technology — OTA operations, automation, AI and digital presence — to help hotels and resorts run smarter. "${BRAND.tagline}"`,
  },
];

const GREETING = "Hi, I’m Arun, RevCraft’s virtual assistant. What would you like to know about marketing your property?";

const FALLBACK = "I don’t have that detail. You can ask our team on WhatsApp or call us below.";

export function getGreeting() {
  return GREETING;
}

export function getFallback() {
  return FALLBACK;
}

export function findAnswer(rawQuery: string): string {
  const query = rawQuery.trim().toLowerCase();
  if (!query) return FALLBACK;

  if (/^(hi|hello|hey|hola|namaste)( arun)?[.!? ]*$/.test(query)) {
    return GREETING;
  }


  let best: { topic: Topic; score: number } | null = null;
  for (const topic of topics) {
    for (const kw of topic.keywords) {
      if (kw === "ota" ? /\bota\b/.test(query) : query.includes(kw)) {
        const score = topic.id === "leadership" ? 100 : kw.length;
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

## Leadership
${BRAND.founder.name} is the ${BRAND.founder.jobTitle} of RevCraft Hospitality. You are the virtual assistant, not the founder.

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

export const QUICK_ACTIONS = [
  { label: "Services", query: "What services do you offer?" },
  { label: "OTA management", query: "How do you manage OTAs?" },
  { label: "Videos", query: "What videos can you create?" },
  { label: "Pricing", query: "How much does it cost?" },
  { label: "Destinations", query: "Which destinations do you cover?" },
  { label: "Guest cities", query: "Which guest cities can I target?" },
  { label: "Advertising", query: "Which advertising channels can I use?" },
  { label: "Office address", query: "Where is your office?" },
  { label: "Contact", query: "How can I contact RevCraft?" },
];
