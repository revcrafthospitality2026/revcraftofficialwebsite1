import { metadataFor, StructuredData } from "@/lib/marketing";
import Link from "next/link";
import { WhatsApp } from "@/app/(marketing)/Enquiries";
const path = "/destinations/wayanad";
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
        <span aria-current="page">Wayanad</span>
      </nav>
      <section className="wrap intro">
        <h1>Digital marketing for hotels and resorts in Wayanad</h1>
        <p>
          A private pool, a quiet view and a convenient base near Kalpetta are
          different reasons to book Wayanad. We match the offer in each campaign
          to the room guests can reserve.
        </p>
      </section>
      <div className="wrap detail">
        <article className="reading">
          <h2>Show exactly what comes with the villa</h2>
          <p>
            Use a short walk-through from the bedroom to the pool. Make private
            and shared facilities easy to distinguish. List meal inclusions,
            extra-bed charges and any steps between parking and the room so the
            front desk can answer more specific enquiries.
          </p>
          <h3>OTA and channel management</h3>
          <p>
            A pool villa can sell out while standard rooms remain open. We check
            availability by category, direct each ad to the matching room and
            flag when the promoted category needs to be paused.
          </p>
          <Link href="/guides/wayanad-resort-marketing">
            Read the Wayanad weekday booking guide
          </Link>
          <h2>How we promote pool villas, hotels and forest retreats</h2><p>Give Kalpetta and Sultan Bathery guests a clear arrival plan. For villas around Vythiri or Meppadi, show the pool entrance from the room. In Mananthavady, explain the drive to your property using a verified map pin.</p>
          <h2>Questions from Wayanad property owners</h2>
          <h3>How can we attract direct villa bookings?</h3><p>Show the exact villa category in the ad and open its availability page on tap. Give the same occupancy, pool access and meal details in the WhatsApp reply.</p><h3>What should we promote during rainy weeks?</h3><p>Lead with amenities guests can use in wet weather. Confirm access with the property team before featuring an excursion and offer an indoor alternative.</p>
          <p><Link className="text-link" href="/guides/wayanad-direct-bookings">Read the Wayanad marketing guide →</Link></p>
          <div className="related">
            <h2>Related services</h2>
            <Link href="/services/google-ads-for-hotels">Google Ads</Link>
            <Link href="/services/ota-management">OTA management</Link>
          </div>
        </article>
        <aside>
          <div className="eyebrow">Kerala</div>
          <h2>Marketing for your Wayanad property</h2>
          <p>
            Start with Bengaluru, then compare enquiries and confirmed stays
            from Hyderabad and Chennai.
          </p>
          <WhatsApp
            className="button outline"
            topic="marketing our property in Wayanad"
          >
            <svg aria-hidden="true">
              <use href="#whatsapp" />
            </svg>
            Talk on WhatsApp
          </WhatsApp>
          <Link href="/contact?destination=Wayanad" className="text-link">
            Request a hotel audit
          </Link>
        </aside>
      </div>
      <section className="section services">
        <div className="wrap">
          <h2>Sample campaigns for Wayanad</h2>
          <p className="campaign-note">
            Use these examples as starting points. We check dates, amenities and
            inclusions with your team before advertising an offer.
          </p>
          <div className="campaign-list">
            <article className="campaign">
              <div className="eyebrow">Bengaluru · Primary market</div>
              <h3>A private pool villa for the weekend</h3>
              <blockquote>
                “See your own pool and villa before you book. Check available
                weekends in Wayanad.”
              </blockquote>
              <p>
                Test searches for private pool villas from Bengaluru. Show the
                exact villa, pool access and arrival instructions, then open the
                date selector for that room.
              </p>
              <p>
                <strong>What to measure</strong> — Track confirmed villa
                bookings separately from enquiries for standard rooms.
              </p>
              <Link
                href="/contact?destination=Wayanad&amp;market=Bengaluru"
                className="text-link"
              >
                Discuss a Bengaluru campaign
              </Link>
            </article>
            <article className="campaign">
              <div className="eyebrow">Hyderabad</div>
              <h3>A longer stay with a quieter middle day</h3>
              <blockquote>
                “Three nights in Wayanad, with time for a morning trail and a
                slow day at the resort.”
              </blockquote>
              <p>
                Test a three-night itinerary in Hyderabad using a sequence of
                short videos. Include confirmed activity options, transfer
                guidance and one price for the whole stay.
              </p>
              <p>
                <strong>What to measure</strong> — Compare cost per booked room
                night with the shorter stay campaign.
              </p>
              <Link
                href="/contact?destination=Wayanad&amp;market=Hyderabad"
                className="text-link"
              >
                Discuss a Hyderabad campaign
              </Link>
            </article>
            <article className="campaign">
              <div className="eyebrow">Chennai</div>
              <h3>A flexible family stay in the hills</h3>
              <blockquote>
                “Explore Wayanad at your own pace. See family cottages, dining
                and rainy-day options.”
              </blockquote>
              <p>
                Show Chennai families a Facebook carousel of the cottage and
                available indoor activities. Put flexible date options and
                cancellation terms beside the rate.
              </p>
              <p>
                <strong>What to measure</strong> — Review confirmed family stays
                after cancellations and requests to change dates.
              </p>
              <Link
                href="/contact?destination=Wayanad&amp;market=Chennai"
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
            <Link href="/destinations/coorg">Coorg hotel marketing</Link>
            <Link href="/destinations/ooty">Ooty hotel marketing</Link>
          </div>
        </div>
      </section>
    </>
  );
}
