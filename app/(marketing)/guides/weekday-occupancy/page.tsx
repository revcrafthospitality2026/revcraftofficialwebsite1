import Link from "next/link";
import { metadataFor, StructuredData } from "@/lib/marketing";
const path = "/guides/weekday-occupancy";
export const metadata = metadataFor(path);
export default function Page() {
  return (
    <>
      <StructuredData path={path} />
      <nav className="wrap crumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link> / <Link href="/guides">Owner guides</Link>
      </nav>
      <section className="wrap intro">
        <h1>How to fill weekday rooms without discounting weekends</h1>
        <p>
          Use your reservation calendar to find a repeatable gap. Start with one
          room type and two comparable weeks.
        </p>
      </section>
      <div className="wrap detail">
        <article className="reading">
          <h2>Identify the missing nights</h2>
          <p>
            Ten rooms over four weekday nights give you 40 available room
            nights. If 22 are sold, occupancy is 55%. To reach 70% you need six
            additional nights, which could mean three two-night stays.
          </p>
          <h2>Test a limited offer</h2>
          <p>
            Pick Monday and Tuesday arrivals for a two-night stay. Include a
            coffee tasting only when a host is available. Write the end date,
            minimum stay and exclusions on the booking page and in the desk
            reply.
          </p>
          <h2>Check the trade-off</h2>
          <p>
            Compare revenue after campaign spend and the added cost of hosting.
            Look for bookings that moved from a higher rate or another date.
            Repeat the offer only when it produces enough additional business to
            justify the work.
          </p>
          <div className="related">
            <Link href="/services/revenue-management">
              Explore revenue management
            </Link>
            <Link href="/destinations/coorg">Coorg hotel marketing</Link>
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
