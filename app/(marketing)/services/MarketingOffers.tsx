import Link from "next/link";
import { Camera, Handshake, ChartNoAxesCombined } from "lucide-react";
import { HOTEL_MARKETING } from "@/lib/constants";

const icons = {
  "influencer-marketing": Camera,
  "trade-show-visits": Handshake,
  "performance-marketing": ChartNoAxesCombined,
};

export function MarketingOffers() {
  return HOTEL_MARKETING.map(({ id, title, description }) => {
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
