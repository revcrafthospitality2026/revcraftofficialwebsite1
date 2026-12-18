import { metadataFor, StructuredData } from "@/lib/marketing";
import Link from "next/link";
import { WhatsApp } from "@/app/(marketing)/Enquiries";
const path = "/destinations/coorg";
export const metadata = metadataFor(path);
export default function Page() {
  return (
    <>
      <StructuredData path={path} />
      <nav className="wrap crumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span aria-hidden="true">/</span>
        <Link href="/destinations">Destinations</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Coorg</span>
      </nav>
      <section className="wrap intro">
        <h1>Digital marketing for hotels and resorts in Coorg</h1>
        <p>
          A guest looking for a Coorg stay might want a working coffee estate
          near Virajpet or a family room in Madikeri. We make the location,
          setting and room type clear from the first ad.
        </p>
      </section>
      <div className="wrap detail">
        <article className="reading">
          <h2>Make the estate experience easy to compare</h2>
          <p>
            A listing that says “cottage” can mean a private building or a room
            in a shared bungalow. Show the entrance, sleeping arrangements and
            shared areas in order. If you offer an estate walk, name the host,
            confirm the days it runs and explain whether it costs extra.
          </p>
          <h3>OTA and channel management</h3>
          <p>
            If guests can book individual rooms or the entire bungalow, check
            how a full-property reservation closes the individual rooms. We
            review the room mapping and the booking rules across your website
            and each connected OTA.
          </p>

          <h2>How we promote Kodagu estate stays, homestays and resorts</h2><p>For a coffee estate near Virajpet or Gonikoppal, show how guests reach the final turn and what the estate walk includes. For a Madikeri or Kushalnagar property, lead with the room layout and travel time to the places guests ask about.</p>
          <h2>Questions from Coorg property owners</h2>
          <h3>How can we fill monsoon weekdays without cutting weekend rates?</h3><p>Offer a two-night weekday stay with an indoor coffee tasting if your team can host it. Limit the offer to open dates and track the room revenue left after hosting costs.</p><h3>Can we sell the whole bungalow as well as single rooms?</h3><p>Yes, if your booking setup supports linked inventory. Test a whole-house reservation and a cancellation before advertising both options.</p>
          <p><Link className="text-link" href="/guides/coorg-resort-bookings">Read the Coorg marketing guide →</Link></p>
          <div className="related">
            <h2>Related services</h2>
            <Link href="/services/meta-ads-for-hotels">Meta Ads</Link>
            <Link href="/services/channel-management">Channel management</Link>
          </div>
        </article>
        <aside>
          <div className="eyebrow">Karnataka</div>
          <h2>Marketing for your Coorg property</h2>
          <p>
            Start with Bengaluru, then compare enquiries and confirmed stays
            from Hyderabad and Chennai.
          </p>
          <WhatsApp
            className="button outline"
            topic="marketing our property in Coorg"
          >
            <svg aria-hidden="true">
              <use href="#whatsapp" />
            </svg>
            Talk on WhatsApp
          </WhatsApp>
          <Link href="/contact?destination=Coorg" className="text-link">
            Request a hotel audit
          </Link>
        </aside>
      </div>
      <section className="section services">
        <div className="wrap">
          <h2>Sample campaigns for Coorg</h2>
          <p className="campaign-note">
            Use these examples as starting points. We check dates, amenities and
            inclusions with your team before advertising an offer.
          </p>
          <div className="campaign-list">
            <article className="campaign">
              <div className="eyebrow">Bengaluru · Primary market</div>
              <h3>A two-night coffee estate escape</h3>
              <blockquote>
                “Spend Saturday morning among the coffee plants. Check two-night
                cottage stays in Coorg.”
              </blockquote>
              <p>
                Test an Instagram reel for Bengaluru weekend travellers. Show
                the cottage, the estate walk and Friday arrival arrangements.
                Link directly to available weekends.
              </p>
              <p>
                <strong>What to measure</strong> — Compare confirmed Friday
                arrivals with the number of weekend enquiries.
              </p>
              <Link
                href="/contact?destination=Coorg&amp;market=Bengaluru"
                className="text-link"
              >
                Discuss a Bengaluru campaign
              </Link>
            </article>
            <article className="campaign">
              <div className="eyebrow">Hyderabad</div>
              <h3>Three nights in one private bungalow</h3>
              <blockquote>
                “Planning a Coorg break together? See the bedrooms, shared
                spaces and full-stay price.”
              </blockquote>
              <p>
                Run a Google Search test in Hyderabad for whole-bungalow stays.
                Show the exact location, group capacity, meal options and how
                guests can arrange the final leg of their journey.
              </p>
              <p>
                <strong>What to measure</strong> — Track group enquiries with
                confirmed dates and the cost per bungalow reservation.
              </p>
              <Link
                href="/contact?destination=Coorg&amp;market=Hyderabad"
                className="text-link"
              >
                Discuss a Hyderabad campaign
              </Link>
            </article>
            <article className="campaign">
              <div className="eyebrow">Chennai</div>
              <h3>A family break with breakfast included</h3>
              <blockquote>
                “Find a Coorg cottage that fits the whole family. Compare beds,
                meals and dates.”
              </blockquote>
              <p>
                Test a Facebook carousel in Chennai with a room tour, breakfast
                and family activities. Ask for adults, children and dates in the
                WhatsApp draft so staff can quote the right room.
              </p>
              <p>
                <strong>What to measure</strong> — Check how many family quotes
                become bookings after guests see the full price.
              </p>
              <Link
                href="/contact?destination=Coorg&amp;market=Chennai"
                className="text-link"
              >
                Discuss a Chennai campaign
              </Link>
            </article>
          </div>
        </div>
      </section>
      <section className="regions">
        <div className="wrap">
          <h2>Other destinations</h2>
          <div className="region-links">
            <Link href="/destinations/wayanad">Wayanad hotel marketing</Link>
            <Link href="/destinations/ooty">Ooty hotel marketing</Link>
          </div>
        </div>
      </section>
    </>
  );
}
