import type { ServiceSlug } from "../../catalogue";

type Guide = {
  intro: string;
  steps: [string, string][];
  example: string;
  prompt: string;
};

export const guides = {
  "hotel-branding": {
    intro: "What should guests remember about your property when they compare five resorts on a phone? We find that answer in your guest reviews, setting and hospitality, then carry it through every place you appear.",
    steps: [
      ["Find the reason guests choose you", "We review guest comments, booking enquiries and nearby alternatives with your team. Together we pick a guest audience and a promise your staff can deliver every day."],
      ["Design the identity", "We develop logo directions, a colour palette, type choices and a photo brief. We test the design on a small booking thumbnail and a printed welcome card."],
      ["Give staff a working guide", "Your team receives approved artwork, wording examples and a short guide for signs, social posts and booking listings. We agree which existing materials to replace first."]
    ],
    example: "For a family-run Coorg estate, a host-led coffee walk might be the detail guests mention most. We can feature the hosts in the first photograph and describe the walk in the welcome note.",
    prompt: "Send your logo, a link to your listings and three things guests mention after a stay."
  },
  "digital-marketing-strategy": {
    intro: "See where your marketing budget should go next. We start with the nights you need to sell, the guests who can travel then and the channels that have already delivered bookings.",
    steps: [
      ["Map demand by city", "We compare enquiry sources, booked dates, room categories and cancellations. We separate Bengaluru weekend demand from longer trips out of Hyderabad, Chennai and other cities."],
      ["Build a campaign calendar", "Each campaign gets a guest segment, a stay offer, a launch date, a spending limit and a person responsible for replies. We flag holidays and dates when no promotion is needed."],
      ["Review what sold", "A reporting sheet connects channel spend and qualified enquiries to confirmed room nights. Use it to decide which campaign to extend, adjust or pause."]
    ],
    example: "A Wayanad resort that fills Saturdays could test a two-night Sunday arrival with a flexible checkout. We would compare extra weekday room nights with the cost of the offer.",
    prompt: "Tell us your quiet dates, best-selling stay and approximate monthly marketing budget."
  },
  "social-media-management": {
    intro: "Give prospective guests a useful preview of the stay on Instagram and Facebook. Our plan brings together room tours, seasonal offers, local experiences and answers to common questions.",
    steps: [
      ["Plan posts around real guest questions", "We collect frequently asked questions and upcoming events, then propose a calendar of reels, stories and posts. Your team confirms dates, room names and prices."],
      ["Publish and route enquiries", "We prepare captions, schedule approved posts and agree who handles comments. Enquiries about availability go to the reservations team with the relevant offer attached."],
      ["Learn from responses", "We review saves, profile visits, qualified messages and bookings you can trace to posts. Recurring questions become the next round of content."]
    ],
    example: "An Ooty hotel can show the walk from the car park to an upstairs room. A short caption about steps and luggage assistance helps families choose the right floor.",
    prompt: "Share your social profiles and a few questions guests ask before they book."
  },
  "graphic-design": {
    intro: "Make the price, stay dates and inclusions easy to understand at a glance. We design digital and print materials that look consistent from a WhatsApp offer to a travel agent brochure.",
    steps: [
      ["Agree the message", "We check room type, occupancy, tax wording, inclusions and exclusions with your team. We decide what a guest or travel partner needs to do next."],
      ["Design for the actual format", "We adapt approved photos and brand colours to the agreed formats, such as a vertical story, website banner, sales sheet or menu. We test the type at phone size."],
      ["Hand over usable artwork", "After approval, we supply the agreed digital exports or print files and identify which date, price and contact fields need updating for the next offer."]
    ],
    example: "A trade show rate sheet can put weekday group rates on one side and room capacities, meal options and sales contact details on the other.",
    prompt: "Send your brand files, final offer details, preferred formats and deadline."
  },
  "hotel-photography": {
    intro: "Help guests see the room they are actually booking. We organise a property shoot around room categories, dining, shared spaces and experiences that distinguish your stay.",
    steps: [
      ["Prepare a shot list", "We match each room type to its beds, bathroom, view and access. Your team blocks time for housekeeping, coordinates staff and confirms permissions for anyone appearing in photographs."],
      ["Photograph a stay in sequence", "We plan around natural light and guest privacy. Wide room views show layout, while closer frames cover practical details such as work desks and extra beds."],
      ["Organise the gallery", "We group edited images by room type and channel, mark suggested cover images and agree the formats and usage rights before delivery."]
    ],
    example: "For two cottage categories with different views, separate galleries prevent a garden-room guest from expecting the valley view shown in a premium listing.",
    prompt: "Share your location, number of room types and areas you want photographed."
  },
  "revenue-management": {
    intro: "Decide when to change a room rate, keep it steady or close an offer. We compare bookings already on the books with remaining inventory, lead time and the cost of each sales channel.",
    steps: [
      ["Map dates and room types", "We review occupancy, average room rate, booking pace and cancellations by arrival date. Local events, holidays and maintenance blocks go on the same calendar."],
      ["Set pricing rules", "You approve rate floors, weekend premiums, length-of-stay rules and offer limits. We check how commissions and discounts affect what the property receives."],
      ["Review exceptions", "We flag dates selling faster or slower than expected. The team gets proposed changes and an explanation of which room categories and channels they affect."]
    ],
    example: "If Saturday cottages are nearly full but Sunday is open, keep the Saturday rate and test a Sunday extension for guests already staying. Review the extra revenue after offer costs.",
    prompt: "Tell us your room mix, average weekday occupancy and upcoming high-demand dates."
  },
  "local-seo": {
    intro: "Help travellers find the right property on Google Search and Maps, understand the location and reach your reservations team without confusion.",
    steps: [
      ["Check the map listing", "We review your Google Business Profile, map pin, contact details, website link, categories and photos. You confirm the correct entrance and the route guests should take."],
      ["Answer location questions", "We plan useful website copy for nearby landmarks, access roads and attractions. We verify distances and seasonal access with the property before publishing."],
      ["Measure local enquiries", "We review directions, calls, website clicks and relevant searches where data is available. Your booking team can record which enquiries became stays."]
    ],
    example: "For a hillside resort outside Madikeri, a clear arrival guide with a verified entrance and parking directions can answer questions that a town name alone cannot.",
    prompt: "Share your Google Maps listing and the directions you usually send to guests."
  },
  "review-management": {
    intro: "Turn guest feedback into replies that sound like your team and a list of issues the property can act on. We organise reviews across the platforms you use.",
    steps: [
      ["Sort incoming feedback", "We group comments by topics such as cleanliness, food, check-in and room accuracy. Sensitive complaints go to the manager for a private response."],
      ["Prepare replies for approval", "We draft individual responses, check the facts with the relevant department and keep booking references and personal details out of public replies."],
      ["Close the loop", "A short report lists recurring problems, assigned owners and follow-up dates. Changes to room descriptions or arrival messages can prevent the same confusion next time."]
    ],
    example: "If guests repeatedly mention the steep approach road, the reservations team can add a verified access note to the pre-arrival message and monitor future feedback.",
    prompt: "Send links to your review profiles and tell us who approves guest responses."
  },
  "guest-messaging": {
    intro: "Give your reservations team ready-to-use replies for enquiries, confirmations, arrivals and feedback. Each message states what the guest needs to know and what happens next.",
    steps: [
      ["Collect the right details", "An enquiry template asks for dates, adults, children and room preferences. A separate group template captures room blocks, meals, transport and meeting space."],
      ["Prepare the stay", "We create approved messages for quotes, confirmation, directions and check-in. We mark which details staff must verify, including availability and payment status."],
      ["Set follow-up rules", "We agree who replies, when a manager should step in and when to stop following up. Guests can ask for assistance or decline further promotional messages."]
    ],
    example: "After a trade show, a travel agent requesting 12 rooms receives a short checklist for dates, occupancy and meals. Your team can then send a quote with a clear expiry date.",
    prompt: "Tell us how you receive enquiries and which questions take the most staff time."
  },
  "reels-video-editing": {
    intro: "Turn footage already on your team’s phones into short videos for Instagram Reels, YouTube Shorts and ads. We agree the story, duration and delivery formats before editing.",
    steps: [
      ["Choose a single story", "We review your clips and identify missing shots. Each edit answers one question, such as what a family cottage looks like or what happens on a plantation walk."],
      ["Build the edit", "We trim clips, balance sound and colour, and add readable captions and approved music. We check guest permissions, activity availability and any stated price."],
      ["Deliver channel versions", "We supply agreed vertical cuts, cover frames and captions. A different ending can direct a guest to check dates or invite an agent to request group rates."]
    ],
    example: "For a trade show, a silent loop with room layouts, group dining and coach access can run on a tablet. A shorter vertical cut can accompany a follow-up message.",
    prompt: "Share a sample of your footage, your preferred language and where the video will appear."
  }
} satisfies Partial<Record<ServiceSlug, Guide>>;
