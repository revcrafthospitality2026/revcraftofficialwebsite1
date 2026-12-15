import Link from "next/link";
import {
  Camera,
  Clapperboard,
  WandSparkles,
  Handshake,
  ChartNoAxesCombined,
} from "lucide-react";
import { HOTEL_MARKETING } from "@/lib/constants";

const icons = {
  "ai-generated-videos": WandSparkles,
  "resort-activity-videos": Clapperboard,
  "influencer-marketing": Camera,
  "trade-show-visits": Handshake,
  "performance-marketing": ChartNoAxesCombined,
};

export function MarketingOffers({ video = false }: { video?: boolean }) {
  return HOTEL_MARKETING.filter(
    ({ id }) => id.endsWith("-videos") === video,
  ).map(({ id, title, description }) => {
    const Icon = icons[id];
    return (
      <Link key={id} className="offer" href={`/services/${id}`}>
        <Icon aria-hidden="true" />
        <h3>{title}</h3>
        <p>{description}</p>
      </Link>
    );
  });
}

export function VideoOffers() {
  return (
    <section className="video-offers" aria-labelledby="video-heading">
      <h2 id="video-heading">Video production for hotels and resorts</h2>
      <div className="offer-grid">
        <MarketingOffers video />
      </div>
    </section>
  );
}
