import { metadataFor } from "@/lib/marketing";
import { HotelService } from "../HotelService";
const path = "/services/ai-generated-videos";
export const metadata = metadataFor(path);
export default function Page() {
  return (
    <HotelService
      path={path}
      intro="Turn approved room photos and offers into AI-assisted social posts, captions and short videos for Instagram Reels, YouTube Shorts and paid ads."
      prompt="Share the offer you want to promote, the dates it applies to and the photos you have available."
    >
      <h3>Choose one reason to book</h3>
      <p>
        For a midweek offer in Coorg, we might open with your cottage view, show
        the breakfast included in the stay and finish with the available dates.
        You confirm the offer before we edit.
      </p>
      <h3>Bring your photos to life</h3>
      <p>
        We use AI to add motion, narration and transitions to your approved
        material. We keep room layouts, amenities and views accurate and flag
        generated scenes for review.
      </p>
      <h3>Prepare captions and posts</h3>
      <p>We adapt the same offer for a still post and a short caption. Your team checks dates, rates and booking instructions against the live listing.</p>
      <h3>Review the final ad</h3>
      <p>
        Check the captions, voiceover and offer details with your team. We
        include a clear next step, such as checking dates or asking for a quote
        on WhatsApp.
      </p>
    </HotelService>
  );
}
