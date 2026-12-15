import { metadataFor } from "@/lib/marketing";
import { HotelService } from "../HotelService";
const path = "/services/resort-activity-videos";
export const metadata = metadataFor(path);
export default function Page() {
  return (
    <HotelService
      path={path}
      intro="Show guests what they can do during a stay. We film real activities at your resort or edit existing clips recorded by your in-house team."
      prompt="Which activities do you run? Tell us your location, activity schedule and whether you need filming or editing."
    >
      <h3>Plan around your activity schedule</h3>
      <p>
        Pick experiences your property actually offers. A Wayanad resort might
        feature a guided walk, a cooking session and an evening campfire. We
        agree on the filming schedule and who is comfortable appearing on
        camera.
      </p>
      <h3>Capture the experience</h3>
      <p>
        For a plantation tour, we can film the guide welcoming guests, the walk
        through the estate and the coffee tasting. We use footage of
        identifiable guests only with permission.
      </p>
      <h3>Edit for guests planning a stay</h3>
      <p>
        We turn the footage into short vertical videos with captions and a
        booking enquiry link. Your team checks activity times, seasonal
        availability and any extra charges before publication.
      </p>
    </HotelService>
  );
}
