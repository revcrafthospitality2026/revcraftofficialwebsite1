import { metadataFor } from "@/lib/marketing";
import { HotelService } from "../HotelService";
const path = "/services/influencer-marketing";
export const metadata = metadataFor(path);

export default function Page() {
  return (
    <HotelService
      path={path}
      intro="If your Coorg homestay welcomes families from Bengaluru, a useful creator video could show the drive, the sleeping arrangements and what children can do on the property."
      prompt="Which guests would you like to reach? Share your property location, preferred stay dates and the experience you want to feature."
    >
      <h3>Choose the right audience</h3>
      <p>
        We compare where a creator’s viewers live, which trips they ask about
        and whether past videos answer real booking questions. You review the
        shortlist before inviting anyone.
      </p>
      <h3>Agree on the visit</h3>
      <p>
        We plan the stay dates, room, meals, fees and content with you. Before
        the visit, we agree on disclosure, publishing dates and which photos or
        videos you can reuse in your own ads.
      </p>
      <h3>Connect the story to a stay</h3>
      <p>
        We give each creator a separate booking link or WhatsApp message. Your
        team can use it to match guest enquiries with reservations and compare
        the cost of hosting the visit with the stays it generated.
      </p>
    </HotelService>
  );
}
