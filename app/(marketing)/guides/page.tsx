import Link from "next/link";
import { metadataFor, StructuredData } from "@/lib/marketing";
const path = "/guides";
export const metadata = metadataFor(path);
export default function Page() {
  return (
    <>
      <StructuredData path={path} />
      <nav className="wrap crumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link> / <span>Owner guides</span>
      </nav>
      <section className="wrap intro">
        <h1>Hotel marketing guides for owners</h1>
        <p>
          Practical booking and advertising decisions for properties in Coorg,
          Wayanad and Ooty.
        </p>
      </section>
      <div className="wrap owner-links">
        <article>
          <h2>
            <Link href="/guides/coorg-resort-bookings">
              How to increase resort bookings in Coorg
            </Link>
          </h2>
          <p>
            A couple searching for a cottage and a group looking for an entire
            estate need different information. Give each a clear booking path.
          </p>
        </article>
        <article>
          <h2>
            <Link href="/guides/wayanad-direct-bookings">
              How Wayanad resorts can win direct bookings
            </Link>
          </h2>
          <p>
            Follow a traveller from a pool villa ad to a confirmed reservation.
            Look for the point where they have to ask the same question twice.
          </p>
        </article>
        <article>
          <h2>
            <Link href="/guides/ooty-hotel-marketing">
              A digital marketing plan for Ooty hotels
            </Link>
          </h2>
          <p>
            Plan separate campaigns for families comparing school holiday stays
            and couples considering quieter weekdays in the Nilgiris.
          </p>
        </article>
        <article>
          <h2>
            <Link href="/guides/ota-commission">
              How to manage OTA costs and grow direct sales
            </Link>
          </h2>
          <p>
            A direct sale still has a cost. Compare what the property keeps from
            each booking before moving a budget away from online travel
            agencies.
          </p>
        </article>
        <article>
          <h2>
            <Link href="/guides/google-vs-meta">
              Google Ads or Meta ads for your resort?
            </Link>
          </h2>
          <p>
            Choose a channel by the question your guest is asking. A villa
            search and a weekend idea on Instagram are different starting
            points.
          </p>
        </article>
        <article>
          <h2>
            <Link href="/guides/ota-listings">
              Improving MakeMyTrip and Booking.com listings
            </Link>
          </h2>
          <p>
            When a room gets views but few reservations, work through the
            guest’s decision before offering another discount.
          </p>
        </article>
        <article>
          <h2>
            <Link href="/guides/weekday-occupancy">
              How to fill weekday rooms without discounting weekends
            </Link>
          </h2>
          <p>
            Use your reservation calendar to find a repeatable gap. Start with
            one room type and two comparable weeks.
          </p>
        </article>
        <article>
          <h2>
            <Link href="/guides/ai-resort-reels">
              How to turn an AI resort reel into enquiries
            </Link>
          </h2>
          <p>
            Plan a 15-second reel backwards from the action you want a guest to
            take. Give the viewer one reason to ask about a stay.
          </p>
        </article>
        <article>
          <h2>
            <Link href="/guides/wayanad-resort-marketing">
              How to market weekday stays in Wayanad
            </Link>
          </h2>
        </article>
      </div>
    </>
  );
}
