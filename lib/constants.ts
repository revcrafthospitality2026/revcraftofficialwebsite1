// Central, single source of truth for brand + contact details.
// Keeping these in one place means every button/link/footer/chat reply stays consistent.

export const BRAND = {
  name: "RevCraft Hospitality",
  shortName: "RevCraft",
  founder: { name: "Arunkumar V S", jobTitle: "Founder & CEO" },
  tagline: "Technology that moves hospitality forward.",
  supportingMessage:
    "Smarter operations. Better guest experiences. Stronger hospitality.",
};

export const OFFICE = {
  streetAddress: "No. 03, RevCraft Hospitality, Thithimathi",
  addressLocality: "Gonikoppa, Virajpete Block, Kodagu",
  addressRegion: "Karnataka",
  postalCode: "571254",
};
const officeAddress = `${OFFICE.streetAddress}, ${OFFICE.addressLocality}, ${OFFICE.addressRegion} ${OFFICE.postalCode}, India`;

export const CONTACT = {
  phoneDisplay: "+91 95915 07528",
  phoneRaw: "9591507528",
  phoneTel: "tel:+919591507528",
  whatsapp: "https://wa.me/919591507528",
  whatsappDisplay: "+91 95915 07528",
  email: "revcrafthospitality2026@gmail.com",
  emailHref: "mailto:revcrafthospitality2026@gmail.com",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(officeAddress),
  locationLabel: officeAddress,
};

export const NAV_LINKS = [
  { href: "/services", label: "Services" },
  { href: "/solutions", label: "Solutions" },
  { href: "/clients", label: "Clients" },
  { href: "/ai-review-management", label: "AI Reviews" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export const FOOTER_LINKS = NAV_LINKS;

export type Service = {
  id: string;
  title: string;
  description: string;
};

export const HOTEL_MARKETING = [
  {
    "id": "influencer-marketing",
    "title": "Influencer Marketing",
    "description": "Work with travel creators who reach your ideal guests. Track enquiries from each visit."
  },
  {
    "id": "trade-show-visits",
    "title": "Trade Show Visits",
    "description": "Meet travel agents and tour operators, present your property and follow up on group enquiries."
  },
  {
    "id": "performance-marketing",
    "title": "Performance Marketing",
    "description": "See which ads bring confirmed bookings and where to spend your next rupee."
  },
  {
    id: "ai-generated-videos",
    title: "AI-Generated Videos",
    description: "Turn your property photos and seasonal offers into short videos with AI-generated motion, narration and captions.",
  },
  {
    id: "resort-activity-videos",
    title: "On-Site Resort Videos",
    description: "We film your in-house activities, from guided walks to cooking sessions, and edit the footage into reels and ads.",
  },
] as const;

export const SERVICES: Service[] = [
  ...HOTEL_MARKETING,
  {
    id: "ota-management",
    title: "OTA management",
    description:
      "Day-to-day management of your listings across booking platforms — content, pricing logic, promotions and performance, kept consistent everywhere guests find you.",
  },
  {
    id: "channel-manager",
    title: "Channel manager management",
    description:
      "Configuration and hands-on operation of your channel manager, so every connected OTA reflects the same rates and availability without manual re-entry.",
  },
  {
    id: "rate-inventory-sync",
    title: "Rate & inventory synchronization",
    description:
      "Rates and room availability held in sync across every channel in near real time, closing the gap where overbookings and pricing mismatches start.",
  },
  {
    id: "booking-engine",
    title: "Booking engine solutions",
    description:
      "Direct booking setup that lets guests reserve straight from your website, reducing dependence on third-party commissions over time.",
  },
  {
    id: "website-development",
    title: "Hospitality website development",
    description:
      "Fast, mobile-first websites built for hotels and resorts — designed to convert browsing into direct bookings and reflect your property's character.",
  },
  {
    id: "guest-communication",
    title: "Guest communication automation",
    description:
      "Pre-arrival, in-stay and post-stay messages that reach guests automatically, keeping communication timely without adding to front-desk workload.",
  },
  {
    id: "ai-review-management",
    title: "AI review management",
    description:
      "Reviews read, analyzed and organized by topic and sentiment, turning scattered guest feedback into a clear operational picture.",
  },
  {
    id: "automated-review-response",
    title: "Automated review response",
    description:
      "Draft responses generated from the substance of each review, so your team can reply thoughtfully and quickly instead of starting from a blank page.",
  },
  {
    id: "workflow-automation",
    title: "Hospitality workflow automation",
    description:
      "Repetitive front-office and back-office sequences — notifications, alerts, handoffs — connected so they run on their own.",
  },
  {
    id: "ai-hospitality-solutions",
    title: "AI hospitality solutions",
    description:
      "Applied AI for the problems hotels actually have: review triage, guest messaging support and operational insight, not generic chatbots.",
  },
  {
    id: "digital-operations",
    title: "Digital hospitality operations",
    description:
      "A single operating layer across distribution, guest experience and reporting, so nothing important lives in a spreadsheet alone.",
  },
  {
    id: "technology-consulting",
    title: "Technology consulting",
    description:
      "Independent guidance on which systems, integrations and automations are actually worth adopting for a property your size.",
  },
];

export type OTA = { name: string };
export const OTA_PLATFORMS: OTA[] = [
  { name: "Booking.com" },
  { name: "Expedia" },
  { name: "Agoda" },
  { name: "MakeMyTrip" },
  { name: "Goibibo" },
  { name: "Cleartrip" },
  { name: "Airbnb" },
];

export type Client = {
  id: string;
  name: string;
  description: string;
  services: string[];
};

export const CLIENTS: Client[] = [
  {
    id: "cloudsview-resort",
    name: "Cloudsview Resort",
    description: "Hospitality client",
    services: ["OTA management", "Rate & inventory synchronization"],
  },
  {
    id: "wayanadway-resort",
    name: "Wayanadway Resort",
    description: "Hospitality client",
    services: ["OTA management", "Channel manager management"],
  },
];

export const PROCESS_STEPS = [
  {
    number: "01",
    title: "Discover",
    description:
      "We learn how your property actually operates today — systems in place, channels used, where staff time disappears.",
  },
  {
    number: "02",
    title: "Audit",
    description:
      "A clear-eyed review of your OTA setup, rate parity, review presence and guest communication gaps.",
  },
  {
    number: "03",
    title: "Design",
    description:
      "A plan for the specific mix of distribution, automation and AI tooling that fits your property and team.",
  },
  {
    number: "04",
    title: "Integrate",
    description:
      "Channel manager, booking engine and messaging systems connected and configured against that plan.",
  },
  {
    number: "05",
    title: "Automate",
    description:
      "Review responses, guest messages and operational alerts start running on their own, with your team overseeing rather than typing.",
  },
  {
    number: "06",
    title: "Optimize",
    description:
      "Ongoing tuning as booking patterns, review trends and channel performance shift through the year.",
  },
];
