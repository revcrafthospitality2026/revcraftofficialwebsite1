import Link from "next/link";
import { metadataFor, StructuredData } from "@/lib/marketing";
const path = "/guides/ai-resort-reels";
export const metadata = metadataFor(path);
export default function Page() {
  return (
    <>
      <StructuredData path={path} />
      <nav className="wrap crumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link> / <Link href="/guides">Owner guides</Link>
      </nav>
      <section className="wrap intro">
        <h1>How to turn an AI resort reel into enquiries</h1>
        <p>
          Plan a 15-second reel backwards from the action you want a guest to
          take. Give the viewer one reason to ask about a stay.
        </p>
      </section>
      <div className="wrap detail">
        <article className="reading">
          <h2>Write a four-shot brief</h2>
          <p>
            Use the first two seconds for a question about the trip. Spend three
            seconds showing the route, six on the room or experience and four on
            the property name and next step. Keep essential text away from the
            screen edges.
          </p>
          <h2>Separate illustration from evidence</h2>
          <p>
            An animated forest can set the mood. Label it clearly and use
            verified footage for the room, pool and view. Avoid implying that
            guests will encounter wildlife or have private access to a shared
            amenity.
          </p>
          <h2>Connect the reel to a booking</h2>
          <p>
            Send the viewer to the advertised room or a WhatsApp enquiry with a
            campaign reference. Record enquiries with dates, deposits and
            completed stays. Compare two different openings using the same offer
            before deciding which to reuse.
          </p>
          <div className="related">
            <Link href="/services/ai-generated-videos">
              Explore ai generated videos
            </Link>
            <Link href="/destinations/wayanad">Wayanad hotel marketing</Link>
          </div>
        </article>
        <aside>
          <h2>Discuss your property</h2>
          <p>
            Tell us which rooms you want to fill and the dates you have in mind.
          </p>
          <Link className="button outline" href="/contact">
            Contact RevCraft
          </Link>
        </aside>
      </div>
    </>
  );
}
