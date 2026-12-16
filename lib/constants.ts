export const BRAND = {
  name: "RevCraft Hospitality",
  shortName: "RevCraft",
  founder: { name: "Arun Kumar V. S.", jobTitle: "Founder & CEO" },
  tagline: "Your Hospitality Growth Partner.",
  supportingMessage: "Transform your hospitality business into a stronger, more profitable brand.",
};
export const OFFICE = { streetAddress: "", addressLocality: "", addressRegion: "", postalCode: "" };
export const CONTACT = {
  phoneDisplay: "+91 9591507528", phoneRaw: "9591507528",
  phoneTel: "tel:+919591507528", whatsapp: "https://wa.me/919591507528",
  whatsappDisplay: "+91 9591507528",
  email: "revcrafthospitality2026@gmail.com",
  emailHref: "mailto:revcrafthospitality2026@gmail.com",
  mapsUrl: "", locationLabel: "Coorg, Wayanad and Ooty",
};
export const NAV_LINKS = [
  {href:"/services",label:"Services"},{href:"/property-operations-partnership",label:"Property partnership"},
  {href:"/pricing",label:"Pricing"},{href:"/destinations",label:"Locations"},
  {href:"/about",label:"About"},{href:"/portfolio",label:"Portfolio"},{href:"/contact",label:"Contact"}
];
export const FOOTER_LINKS = NAV_LINKS;
export type Service={id:string;title:string;description:string};
export const HOTEL_MARKETING = [
 {id:"ota-management",title:"OTA Management",description:"Listing creation and optimisation, room and rate management, promotions and performance monitoring across major online travel agencies."},
 {id:"revenue-management",title:"Revenue Management",description:"Pricing strategy, competitor analysis, demand review, occupancy monitoring and revenue reporting."},
 {id:"digital-marketing",title:"Digital Marketing",description:"Hospitality marketing strategy, Google Ads, local SEO and Google Business Profile optimisation."},
 {id:"meta-ads",title:"Meta Advertising",description:"Facebook and Instagram campaigns, lead generation, audience targeting and reporting."},
 {id:"social-media-management",title:"Social Media Management",description:"Monthly content calendars, posts, stories, reels, captions and performance reporting."},
 {id:"ai-generated-videos",title:"AI Video & Creative Production",description:"AI-assisted property showcases, room videos, destination films and short-form creative."},
 {id:"hotel-website-seo",title:"Hotel Website Development",description:"Mobile-responsive hotel websites with SEO foundations, galleries and WhatsApp enquiry journeys."},
 {id:"online-reputation-management",title:"Online Reputation Management",description:"Review monitoring, feedback analysis, professional response support and reputation reporting."},
 {id:"hospitality-consulting",title:"Hospitality Consulting",description:"Digital presence audits, competitor analysis, distribution strategy and business growth planning."}
] as const;
export const SERVICES:Service[]=HOTEL_MARKETING;
export type OTA={name:string};
export const OTA_PLATFORMS:OTA[]=["Booking.com","Agoda","MakeMyTrip","Airbnb","Cleartrip"].map(name=>({name}));
export type Client={id:string;name:string;description:string;services:string[]};
export const CLIENTS:Client[]=[];
export const PROCESS_STEPS=[
 {number:"01",title:"Discover",description:"Understand your property, goals, current systems and commercial challenges."},
 {number:"02",title:"Assess",description:"Review the online presence, distribution, guest journey and operating requirements."},
 {number:"03",title:"Plan",description:"Agree a practical scope, priorities, responsibilities and measures."},
 {number:"04",title:"Execute",description:"Deliver the agreed marketing, distribution and consulting work."},
 {number:"05",title:"Review",description:"Share progress and performance reporting against the agreed scope."}
] as const;
