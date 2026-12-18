import Link from "next/link";
import { metadataFor, StructuredData } from "@/lib/marketing";
const path = "/guides/ota-listings";
export const metadata = metadataFor(path);
export default function Page() {
  return (
    <>
      <StructuredData path={path} />
      <nav className="wrap crumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link> / <Link href="/guides">Owner guides</Link>
      </nav>
      <section className="wrap intro">
        <h1>Improving MakeMyTrip and Booking.com listings</h1>
        <p>
          When a room gets views but few reservations, work through the guest’s
          decision before offering another discount.
        </p>
      </section>
      <div className="wrap detail">
        <article className="reading">
          <h2>Search as a family</h2>
          <p>
            Check the same dates for two adults, then add a child. If the room
            disappears, review occupancy limits, child ages, extra-bed settings
            and restrictions. Keep genuine capacity limits in place.
          </p>
          <h2>Match photos to bookable rooms</h2>
          <p>
            Start each gallery with that room’s actual bed setup. Follow with
            the bathroom, view and access route. If only some rooms have a
            balcony, separate the categories or make the limitation clear before
            payment.
          </p>
          <h2>Measure the result</h2>
          <p>
            Change one item at a time. Compare listing impressions, room views,
            reservations and cancellations over similar dates. An improvement in
            conversion is useful even if search position varies. No listing
            change guarantees a particular position.
          </p>
          <div className="related">
            <Link href="/services/ota-management">Explore ota management</Link>
            <Link href="/destinations/ooty">Ooty hotel marketing</Link>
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
