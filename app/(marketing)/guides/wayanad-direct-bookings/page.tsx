import Link from "next/link";
import { metadataFor, StructuredData } from "@/lib/marketing";
const path = "/guides/wayanad-direct-bookings";
export const metadata = metadataFor(path);
export default function Page() {
  return (
    <>
      <StructuredData path={path} />
      <nav className="wrap crumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link> / <Link href="/guides">Owner guides</Link>
      </nav>
      <section className="wrap intro">
        <h1>How Wayanad resorts can win direct bookings</h1>
        <p>
          Follow a traveller from a pool villa ad to a confirmed reservation.
          Look for the point where they have to ask the same question twice.
        </p>
      </section>
      <div className="wrap detail">
        <article className="reading">
          <h2>Keep the promise on the landing page</h2>
          <p>
            If the reel shows a private pool, open the exact villa page. Use a
            photo taken from the bedroom door, list who has access and show
            whether breakfast is included. Give guests an alternative if that
            category is sold out.
          </p>
          <h2>Try the journey on a phone</h2>
          <p>
            Choose a date, add two adults and one child and tap through to
            payment. Check that the room, dates and total stay price remain
            visible. A WhatsApp handoff should carry the selected room name and
            dates with the guest’s consent.
          </p>
          <h2>Find where enquiries stall</h2>
          <p>
            Record page visits, availability checks, deposits and completed
            stays separately. If 40 checks produce eight deposits and six stays,
            the completed-stay rate per check is 15%. Review the two
            cancellations before changing the campaign.
          </p>
          <div className="related">
            <Link href="/services/hotel-website-seo">
              Explore hotel website seo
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
