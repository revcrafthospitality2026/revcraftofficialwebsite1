import { metadataFor, StructuredData } from "@/lib/marketing";
import Link from "next/link";
import { WhatsApp } from "@/app/(marketing)/Enquiries";
const path = "/services/ota-management";
export const metadata = metadataFor(path);
export default function Page() {
  return (
    <>
      <StructuredData path={path} />
      <nav className="wrap crumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span aria-hidden="true">/</span>
        <Link href="/services">Services</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">OTA management</span>
      </nav>
      <section className="wrap intro">
        <h1>OTA management for hotels and resorts</h1>
        <p>
          Guests compare your photos, room types, prices and cancellation terms
          across online travel agencies (OTAs). We manage those details with
          your team so guests can choose the right room.
        </p>
      </section>
      <div className="wrap detail">
        <article className="reading">
          <h2>What we review on each listing</h2>
          <h3>The room a guest sees</h3>
          <p>
            We check the gallery, bed types, maximum occupancy, meal inclusions
            and amenities for each category. We flag mismatches such as a
            private-pool photo attached to a garden room.
          </p>
          <h3>The price a guest pays</h3>
          <p>
            We compare the same dates, guest count, meals and cancellation rules
            across platforms such as MakeMyTrip, Booking.com and Agoda. Member
            discounts and mobile promotions can explain differences in the final
            price.
          </p>
          <h3>The booking you receive</h3>
          <p>
            We check which promotions are active, when they end and how
            commission affects the amount retained. We also review cancellations
            and repeated questions that suggest a listing is unclear.
          </p>
          <div className="example">
            <div className="eyebrow">Hotel example</div>
            <h3>When two prices appear for the same room</h3>
            <p>
              For a Friday arrival, one site shows breakfast and flexible
              cancellation while another shows a room-only deal. Compare
              like-for-like rate plans before changing the base rate. A clearer
              plan name may resolve the confusion.
            </p>
          </div>
          <h2>How does OTA management differ from channel management?</h2>
          <p>
            OTA work covers the listing, offers and policies on each booking
            platform. Channel management connects room categories, rates and
            availability across those platforms.
          </p>
          <div className="related">
            <h2>Related services</h2>
            <Link href="/services/channel-management">Channel management</Link>
            <Link href="/services/hotel-website-seo">
              Hotel websites &amp; SEO
            </Link>
          </div>
          <section className="regions">
            <div className="wrap">
              <h2>Explore marketing by destination</h2>
              <div className="region-links">
                <Link href="/destinations/coorg">Coorg hotel marketing</Link>
                <Link href="/destinations/wayanad">
                  Wayanad hotel marketing
                </Link>
                <Link href="/destinations/ooty">Ooty hotel marketing</Link>
              </div>
            </div>
          </section>
        </article>
        <aside>
          <div className="eyebrow">Talk to RevCraft</div>
          <h2>OTA management for your property</h2>
          <p>
            Share your location, room count and booking priorities with our team
            in Wayanad.
          </p>
          <WhatsApp className="button outline" topic="OTA management">
            <svg aria-hidden="true">
              <use href="#whatsapp" />
            </svg>
            Talk on WhatsApp
          </WhatsApp>
          <Link className="text-link" href="/contact">
            Request a hotel audit
          </Link>
        </aside>
      </div>
    </>
  );
}
