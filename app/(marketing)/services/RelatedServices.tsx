"use client";

import Link from "next/link";
import { ArrowUpRight, Plus, Check } from "lucide-react";
import { services, type ServiceSlug } from "../catalogue";
import { useSelection } from "../useSelection";
import styles from "../ServicePicker.module.css";

const examples = {
  "hotel-branding": [
    "Coorg",
    "For an estate stay, carry the same cottage names from the welcome sign to the booking page so guests recognise the room they saw in a reel.",
    "coorg-resort-bookings",
    "How to increase resort bookings in Coorg",
  ],
  "ai-generated-videos": [
    "Wayanad",
    "Use an animated road trip to introduce a forest retreat, then show verified photos of the actual room on the booking page.",
    "ai-resort-reels",
    "How to turn an AI resort reel into enquiries",
  ],
  "influencer-marketing": [
    "Ooty",
    "Brief a family travel creator to show the walk from parking to the room. Track enquiries through a dedicated link for that visit.",
    "ooty-hotel-marketing",
    "A digital marketing plan for Ooty hotels",
  ],
  "google-ads-for-hotels": [
    "Coorg",
    "Separate full bungalow searches from single-room enquiries. Send each group to its own availability page and count confirmed stays.",
    "google-vs-meta",
    "Google Ads or Meta ads for your resort?",
  ],
  "meta-ads-for-hotels": [
    "Wayanad",
    "Compare a pool entrance video with a villa walk-through for the same dates. Ask the desk to record which ad led to each deposit.",
    "google-vs-meta",
    "Google Ads or Meta ads for your resort?",
  ],
  "ota-management": [
    "Ooty",
    "Check the total for two adults and a child across each booking site before a school holiday. Record any extra-bed mismatch.",
    "ota-listings",
    "Improving MakeMyTrip and Booking.com listings",
  ],
  "digital-marketing-strategy": [
    "Wayanad",
    "If villas fill first, reserve the next campaign for standard rooms. Set a target for occupied room nights in that category.",
    "wayanad-direct-bookings",
    "How Wayanad resorts can win direct bookings",
  ],
  "resort-activity-videos": [
    "Coorg",
    "Film a hosted estate walk from meeting point to tasting table. Include the duration and any extra fee in the closing frame.",
    "ai-resort-reels",
    "How to turn an AI resort reel into enquiries",
  ],
  "social-media-management": [
    "Ooty",
    "Turn questions about heating, parking and family rooms into three short posts. Track how often guests still need clarification.",
    "ooty-hotel-marketing",
    "A digital marketing plan for Ooty hotels",
  ],
  "graphic-design": [
    "Wayanad",
    "Use separate offer cards for private and shared pools. Keep the room category and valid dates readable on a phone.",
    "wayanad-direct-bookings",
    "How Wayanad resorts can win direct bookings",
  ],
  "hotel-photography": [
    "Coorg",
    "Photograph the entrance, sleeping area and bathroom of each cottage in the same order so guests can compare them easily.",
    "coorg-resort-bookings",
    "How to increase resort bookings in Coorg",
  ],
  "performance-marketing": [
    "Ooty",
    "Compare campaigns using completed stays after cancellations. A cheap enquiry can still cost more per occupied room night.",
    "google-vs-meta",
    "Google Ads or Meta ads for your resort?",
  ],
  "channel-management": [
    "Coorg",
    "Test whether a whole-estate booking closes every linked cottage. Cancel the test and check that each room becomes available again.",
    "ota-listings",
    "Improving MakeMyTrip and Booking.com listings",
  ],
  "revenue-management": [
    "Ooty",
    "Separate school breaks from ordinary weekdays in the rate calendar. Review pickup for each group before opening a discount.",
    "weekday-occupancy",
    "How to fill weekday rooms without discounting weekends",
  ],
  "hotel-website-seo": [
    "Wayanad",
    "Link each villa page to its own booking calendar. Test that dates and guest counts survive the handoff on mobile.",
    "wayanad-direct-bookings",
    "How Wayanad resorts can win direct bookings",
  ],
  "local-seo": [
    "Coorg",
    "Check the entrance pin and local address against the directions sent to arriving guests. Correct discrepancies on your site and listings.",
    "coorg-resort-bookings",
    "How to increase resort bookings in Coorg",
  ],
  "chatgpt-ads-for-hotels": [
    "Ooty",
    "If the account is eligible, test one family-stay offer with a dedicated landing page. Keep experimental spend separate from search campaigns.",
    "google-vs-meta",
    "Google Ads or Meta ads for your resort?",
  ],
  "review-management": [
    "Wayanad",
    "Group recent reviews by room category. If pool access keeps coming up, update both the description and the pre-arrival message.",
    "ota-listings",
    "Improving MakeMyTrip and Booking.com listings",
  ],
  "trade-show-visits": [
    "Coorg",
    "Prepare separate sheets for buyouts and individual rooms. Give planners a reference code and record requested dates after the event.",
    "weekday-occupancy",
    "How to fill weekday rooms without discounting weekends",
  ],
  "guest-messaging": [
    "Wayanad",
    "Ask for arrival date, party size and preferred pool access in the first reply. Quote one available category with the full stay total.",
    "wayanad-direct-bookings",
    "How Wayanad resorts can win direct bookings",
  ],
  "reels-video-editing": [
    "Ooty",
    "Open with the view from the room, then show the bed layout and balcony access. Finish with the category guests should request.",
    "ai-resort-reels",
    "How to turn an AI resort reel into enquiries",
  ],
} as const;
export function RelatedServices({
  path,
}: {
  path: `/services/${ServiceSlug}`;
}) {
  const current = services.find((item) => "/services/" + item.slug === path)!;
  const { selected, toggle } = useSelection();
  const [city, example, guide, label] = examples[current.slug];
  const added = selected.includes(current.name);
  return (
    <section className={styles.picker} aria-labelledby="related-heading">
      <div className={styles.inner}>
        <div className={styles.top}>
          <button
            className={styles.detailAdd}
            aria-pressed={added}
            onClick={() => toggle(current.name)}
          >
            {added ? <Check aria-hidden /> : <Plus aria-hidden />}
            {added ? "Added" : "Add"} · {current.name}
          </button>
          <Link className="text-link" href="/#choose-services">
            {selected.length
              ? `Review selection (${selected.length})`
              : "Browse all services"}{" "}
            →
          </Link>
        </div>
        <div className="local-example">
          <h2>For a property in {city}</h2>
          <p>{example}</p>
          <Link href={"/guides/" + guide}>{label}</Link>
          <Link href={"/destinations/" + city.toLowerCase()}>
            {city} hotel marketing
          </Link>
        </div>
        <div className={styles.suggestions}>
          <div className="eyebrow">Explore more</div>
          <h2 id="related-heading">Related services</h2>
          <div className={styles.grid}>
            {current.related.map((slug) => {
              const { name, Icon, summary } = services.find(
                (item) => item.slug === slug,
              )!;
              return (
                <article key={slug} className={styles.card}>
                  <Icon aria-hidden />
                  <h3>
                    <Link href={`/services/${slug}`}>
                      {name} <ArrowUpRight aria-hidden />
                    </Link>
                  </h3>
                  <p>{summary}</p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
