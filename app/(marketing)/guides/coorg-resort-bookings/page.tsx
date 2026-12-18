import Link from "next/link";
import { metadataFor, StructuredData } from "@/lib/marketing";
const path = "/guides/coorg-resort-bookings";
export const metadata = metadataFor(path);
export default function Page() {
  return (
    <>
      <StructuredData path={path} />
      <nav className="wrap crumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link> / <Link href="/guides">Owner guides</Link>
      </nav>
      <section className="wrap intro">
        <h1>How to increase resort bookings in Coorg</h1>
        <p>
          A couple searching for a cottage and a group looking for an entire
          estate need different information. Give each a clear booking path.
        </p>
      </section>
      <div className="wrap detail">
        <article className="reading">
          <h2>Audit the last ten enquiries</h2>
          <p>
            Mark each conversation as a room enquiry, an estate buyout or an
            activity question. Write down the first question that a guest could
            not answer from the listing. If six guests asked about privacy,
            start with the entrance photo and floor plan.
          </p>
          <h2>Build two offers from the same inventory</h2>
          <p>
            For a couple, show a cottage, breakfast and the distance to shared
            spaces. For groups, list bedrooms, exclusive areas and the maximum
            overnight occupancy. Explain whether staff or other guests use the
            grounds.
          </p>
          <h2>Check for double counting</h2>
          <p>
            Hold a trial buyout on a future date in your test setup. Make sure
            every cottage closes across connected channels. Release it and
            confirm availability returns. Compare confirmed room nights per
            enquiry after four weeks.
          </p>
          <div className="related">
            <Link href="/services/hotel-branding">Explore hotel branding</Link>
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
