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
      <h3 id="reel">One Wayanad weekend in 15, 30 and 60 seconds</h3>
      <p>See how the same illustrated campaign for Mystery Maze Resort &amp; Spa changes with the time you have to tell the story.</p>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,210px),1fr))",gap:"1rem",marginBlock:"1.5rem"}}>
        {[
          ["forest-ride", "15s · Spot the tiger", "A quick reveal for a social feed."],
          ["ride-30", "30s · A night away", "A short ad from the forest road to sunset by the pool."],
          ["ride-60", "60s · The wild ride", "The full journey via Kabini and back through Sultan Bathery."],
        ].map(([file, title, caption]) => (
          <figure key={file} style={{margin:0}}>
            <video aria-label={title} controls playsInline preload="none" width="432" height="768" poster={`/${file}.webp`} style={{width:"100%",maxWidth:320,height:"auto",borderRadius:16}} src={`/${file}.mp4`}>
              <track kind="captions" srcLang="en" label="English" src={`/${file}.vtt`}/>
            </video>
            <figcaption><strong>{title}</strong><br/>{caption}</figcaption>
          </figure>
        ))}
      </div>
      <p>Independent portfolio concept. The property and animals are illustrations. Wildlife sightings are never guaranteed.</p>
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
