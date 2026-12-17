import { PenTool, WandSparkles, Users, Search, Megaphone, CalendarDays, Compass, Clapperboard, MessagesSquare, Palette, Camera, ChartNoAxesCombined, Network, TrendingUp, Laptop, MapPin, Sparkles, Star, Handshake, MessageCircle, Film } from "lucide-react";

export const services = [
  {
    slug: "hotel-branding", group: 1, name: "Hotel branding", Icon: PenTool,
    summary: "Give guests a clear reason to remember your property.",
    scope: "Brand positioning, logo direction, colours, typography and a guide for using them consistently.",
    related: ["graphic-design", "hotel-photography", "hotel-website-seo"],
  },
  {
    slug: "ai-generated-videos", group: 2, name: "AI content creation", Icon: WandSparkles,
    summary: "Turn your photos and offers into social posts, captions and short videos.",
    scope: "A content plan, AI-assisted visuals and copy, and a review of room details and amenities before publication.",
    related: ["reels-video-editing", "resort-activity-videos", "meta-ads-for-hotels"],
  },
  {
    slug: "influencer-marketing", group: 2, name: "Influencer marketing", Icon: Users,
    summary: "Invite travel creators who reach the guests you want.",
    scope: "Creator shortlist, visit brief, content approvals and enquiry tracking using dedicated links.",
    related: ["resort-activity-videos", "social-media-management", "performance-marketing"],
  },
  {
    slug: "google-ads-for-hotels", group: 3, name: "Google Ads", Icon: Search,
    summary: "Reach travellers looking for a stay in your destination.",
    scope: "Search campaigns by guest city, keyword selection, ad copy and tracking of calls and booking enquiries.",
    related: ["hotel-website-seo", "local-seo", "performance-marketing"],
  },
  {
    slug: "meta-ads-for-hotels", group: 3, name: "Meta campaigns", Icon: Megaphone,
    summary: "Promote room offers on Facebook and Instagram.",
    scope: "Audience selection, ad creatives, WhatsApp enquiry campaigns and reporting on lead quality.",
    related: ["influencer-marketing", "reels-video-editing", "performance-marketing"],
  },
  {
    slug: "ota-management", group: 4, name: "OTA management", Icon: CalendarDays,
    summary: "Keep listings, offers and room details accurate across booking sites.",
    scope: "Listing updates and offer checks on MakeMyTrip, Booking.com, Agoda, Expedia and other OTAs you use.",
    related: ["channel-management", "revenue-management", "review-management"],
  },
  {
    slug: "digital-marketing-strategy", group: 3, name: "Digital marketing strategy", Icon: Compass,
    summary: "Decide where to reach guests and how to spend your budget.",
    scope: "A review of current channels, target guest cities, seasonal priorities and a campaign calendar.",
    related: ["hotel-branding", "google-ads-for-hotels", "performance-marketing"],
  },
  {
    slug: "resort-activity-videos", group: 2, name: "On-site resort videos", Icon: Clapperboard,
    summary: "Show guests your real activities, from coffee walks to campfires.",
    scope: "A filming plan and edits for Reels and Shorts, using on-site footage or clips from your team.",
    related: ["reels-video-editing", "influencer-marketing", "hotel-photography"],
  },
  {
    slug: "social-media-management", group: 3, name: "Social media management", Icon: MessagesSquare,
    summary: "Keep your Instagram and Facebook pages active throughout the season.",
    scope: "A publishing calendar, post scheduling, community replies and monthly performance updates.",
    related: ["reels-video-editing", "graphic-design", "influencer-marketing"],
  },
  {
    slug: "graphic-design", group: 1, name: "Graphic design", Icon: Palette,
    summary: "Create a consistent look for your offers and guest materials.",
    scope: "Offer creatives, brochures, story templates and digital banners in your brand colours.",
    related: ["hotel-branding", "social-media-management", "ai-generated-videos"],
  },
  {
    slug: "hotel-photography", group: 2, name: "Hotel photography", Icon: Camera,
    summary: "Show rooms, dining and views as guests will experience them.",
    scope: "Shot planning and edited property images for booking sites, social media and your website.",
    related: ["ota-management", "hotel-website-seo", "resort-activity-videos"],
  },
  {
    slug: "performance-marketing", group: 3, name: "Performance marketing", Icon: ChartNoAxesCombined,
    summary: "Find out which ads lead to confirmed stays.",
    scope: "Campaign tracking, cost per enquiry and booking analysis using your reservation records.",
    related: ["google-ads-for-hotels", "meta-ads-for-hotels", "revenue-management"],
  },
  {
    slug: "channel-management", group: 4, name: "Channel management", Icon: Network,
    summary: "Keep rates and available rooms in sync on connected platforms.",
    scope: "Room mapping, channel manager setup, rate plan checks and connection monitoring.",
    related: ["ota-management", "revenue-management", "hotel-website-seo"],
  },
  {
    slug: "revenue-management", group: 4, name: "Revenue management", Icon: TrendingUp,
    summary: "Plan room prices around occupancy, weekends and local demand.",
    scope: "A rate calendar, review of upcoming availability and recommendations for low-demand dates.",
    related: ["channel-management", "ota-management", "performance-marketing"],
  },
  {
    slug: "hotel-website-seo", group: 4, name: "Direct booking website", Icon: Laptop,
    summary: "Help guests compare rooms and book directly on mobile.",
    scope: "Room pages, booking engine integration, WhatsApp links and enquiry tracking.",
    related: ["local-seo", "google-ads-for-hotels", "guest-messaging"],
  },
  {
    slug: "local-seo", group: 3, name: "Local SEO", Icon: MapPin,
    summary: "Help travellers find your property on Google Search and Maps.",
    scope: "Google Business Profile updates, destination keywords and search-friendly page improvements.",
    related: ["review-management", "hotel-website-seo", "hotel-photography"],
  },
  {
    slug: "chatgpt-ads-for-hotels", group: 3, name: "ChatGPT Ads pilot", Icon: Sparkles,
    summary: "Explore sponsored placements where your account is eligible.",
    scope: "Eligibility review, offer selection and a test plan. Campaign availability depends on the platform.",
    related: ["digital-marketing-strategy", "hotel-website-seo", "performance-marketing"],
  },
  {
    slug: "review-management", group: 4, name: "Review management", Icon: Star,
    summary: "Respond to guest feedback and spot recurring issues.",
    scope: "Review monitoring, AI-assisted response drafts and approval by your team.",
    related: ["guest-messaging", "local-seo", "ota-management"],
  },
  {
    slug: "trade-show-visits", group: 4, name: "Trade show visits", Icon: Handshake,
    summary: "Meet travel agents and follow up on group opportunities.",
    scope: "Event selection, property presentation, meeting plans and follow-up. Travel costs require separate approval.",
    related: ["guest-messaging", "reels-video-editing", "graphic-design"],
  },
  {
    slug: "guest-messaging", group: 4, name: "Guest messaging", Icon: MessageCircle,
    summary: "Keep guests informed from the first enquiry to checkout.",
    scope: "Enquiry templates, pre-arrival reminders and post-stay feedback requests.",
    related: ["review-management", "channel-management", "social-media-management"],
  },
  {
    slug: "reels-video-editing", group: 2, name: "Reels & video editing", Icon: Film,
    summary: "Turn your existing footage into short, shareable stories.",
    scope: "Clip selection, editing, subtitles, music and vertical exports for social platforms.",
    related: ["resort-activity-videos", "ai-generated-videos", "meta-ads-for-hotels"],
  },
] as const;

export type ServiceSlug = (typeof services)[number]["slug"];
