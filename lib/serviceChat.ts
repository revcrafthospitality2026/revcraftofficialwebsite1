import { services, type ServiceSlug } from "../app/(marketing)/catalogue";
import { events, buyers } from "./tradeCalendar";

export type ChatAnswer = {
  content: string;
  service?: ServiceSlug;
  choices?: string[];
  quote?: boolean;
  browse?: boolean;
  careers?: boolean;
};

const categories = ["Branding & design", "Content & creators", "Digital campaigns", "Bookings & sales"];
const aliases: Record<ServiceSlug, string[]> = {
  "hotel-branding": ["branding", "brand identity", "logo"],
  "ai-generated-videos": ["ai content", "ai video", "ai videos", "ai generated", "photo to video"],
  "influencer-marketing": ["influencer", "influencers", "creator visit"],
  "google-ads-for-hotels": ["google ads", "google ad", "adwords", "search ads"],
  "meta-ads-for-hotels": ["meta ads", "meta ad", "facebook ads", "instagram ads", "meta campaign"],
  "ota-management": ["ota", "otas", "booking com", "makemytrip", "goibibo", "agoda", "expedia", "online travel agencies"],
  "digital-marketing-strategy": ["marketing strategy", "marketing plan", "digital strategy"],
  "resort-activity-videos": ["on site video", "filming", "resort activities", "resort activity", "video shoot", "resort videos"],
  "social-media-management": ["social media", "instagram management", "facebook management"],
  "graphic-design": ["graphic design", "brochures", "posters", "graphics"],
  "hotel-photography": ["photography", "photoshoot", "photo shoot", "hotel photos"],
  "performance-marketing": ["performance ads", "roas", "cost per booking", "return on ad spend"],
  "channel-management": ["channel manager", "channel management", "sync rates", "overbooking"],
  "revenue-management": ["revenue", "room pricing", "room rates", "rate strategy"],
  "hotel-website-seo": ["website", "direct bookings", "booking engine", "direct booking"],
  "local-seo": ["seo", "google maps", "google ranking", "google business profile"],
  "chatgpt-ads-for-hotels": ["chatgpt ads", "chat gpt ads", "chatgpt advertising"],
  "review-management": ["review management", "guest reviews", "ai reviews", "review replies", "respond to reviews"],
  "trade-show-visits": ["trade show", "trade shows", "trade fair", "travel expo", "trade exhibition", "satte", "ttf", "otm", "tradeshows", "tradeshow", "trade shows visit", "wedding planners", "corporate planners"],
  "guest-messaging": ["guest messages", "guest communication", "guest messaging", "guest replies", "whatsapp templates"],
  "reels-video-editing": ["editing", "reel", "reels", "shorts"]
};

const normal = (s: string) => s.toLowerCase().replace(/[’']/g,"").replace(/[^a-z0-9]+/g," ").trim();
const trade = "trade-show-visits";

function calendar(q: string): ChatAnswer {
  const city = q.replace("bangalore","bengaluru");
  const matches = events.filter(e => city.includes(normal(e.city).replace("new ","")));
  const named = events.filter(e => q.split(" ").includes(normal(e.name)));
  const shows = matches.length ? matches : named.length ? named : events;
  const buyer = buyers.find(b => q.includes(normal(b.name).slice(0,-1)));
  const schedule = shows.map(e => e.name + " · " + e.city + " · " + e.dates + " 2027").join("\n");
  const plan = buyer ? buyer.name + "\nBring " + buyer.prep[0].toLowerCase() + buyer.prep.slice(1) +
    "\nAsk: " + buyer.goal + "\n" + buyer.follow : "";
  return {
    service: trade,
    content: [buyer && shows === events ? "" : "Trade show options\n" + schedule, plan,
      "Confirm dates and registration with the organiser before travel. Attendance is by agreement."].filter(Boolean).join("\n\n"),
    choices: buyer ? undefined : buyers.map(b => b.name)
  };
}

export function serviceAnswer(raw: string, previous?: ServiceSlug): ChatAnswer | undefined {
  const q = normal(raw);
  if (/\b(careers?|jobs?|vacanc(?:y|ies)|hiring|internships?|cv|resume|recruiting|open positions|join your team)\b/.test(q))
    return {careers:true, content:"You can send a general career enquiry with your CV or portfolio. Include your location, area of interest and availability. Visit Careers for the email link."};
  const has = (phrase: string) => (" "+q+" ").includes(" "+normal(phrase)+" ");
  const names = (group: number) => services.filter(s => s.group === group).map(s => s.name);
  const category = categories.findIndex(has);
  if (category >= 0) return {content:"Which service would you like to explore?", choices:names(category+1)};
  if (["all services","all 21 services","services","service","what do you offer","what do you do","what services do you offer","show services","21 services"].includes(q))
    return {content:"Choose one service or combine several. Which area interests you?", choices:categories, browse:true};
  const exact = services.find(s => normal(s.name) === q);
  const matched = services.filter(s => [s.name,...aliases[s.slug]].some(has));
  const follow = /^(what s included|whats included|what is included|related services|tell me more|more details|how does it work|this service|details|what else|pricing|how much does it cost)$/.test(q);
  const context = services.find(s => s.slug === previous);
  const item = exact || (follow ? context : undefined) || matched[0];
  const quote = /\b(price|prices|pricing|quote|quotation|fees|charges|cost|packages|budget|how much|shortlist|cart)\b/.test(q) && !has("cost per booking") && !has("room pricing");
  if (matched.length > 1 && !exact)
    return {content:"You can combine these services. Choose one to see its scope.", choices:matched.map(s=>s.name), quote, browse:true};
  if (item?.slug === trade && q === "related services") return {service:trade, content:"These services can help you prepare materials and follow up with buyers."};
  if (buyers.some(person => has(person.name)) || item?.slug === trade && !quote || !item && previous === trade && /\b(city|cities|dates|where|when|planners?|operators?|agents?|bengaluru|bangalore|delhi|chennai|mumbai)\b/.test(q))
    return calendar(q);
  if (item) return {service:item.slug, content:item.summary+"\n\n"+item.scope+(quote ? "\n\nAdd this service to request an individual quote." : ""),quote};
  if (quote) return {content:"We quote each service separately. Select what you need, then review your list and request a quote on WhatsApp. Mention your location and room count.",quote:true,browse:true};
  if (/\b(videos?|videography|content creation)\b/.test(q))
    return {content:"Do you have photos, existing clips or an activity you want filmed?",choices:["AI content creation","On-site resort videos","Reels & video editing"]};
  if (/\b(ads|advertising|digital marketing)\b/.test(q))
    return {content:"Choose a campaign or explore a marketing plan.", choices:names(3)};
  if (has("services")) return {content:"Choose a category to browse our 21 services.",choices:categories,browse:true};
}
