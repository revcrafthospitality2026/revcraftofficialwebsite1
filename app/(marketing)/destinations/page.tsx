import { metadataFor, StructuredData } from "@/lib/marketing";
import Link from "next/link";
import { WhatsApp } from "@/app/(marketing)/Enquiries";
const path = "/destinations";
export const metadata = metadataFor(path);
export default function Page() {
  return (
    <>
      <StructuredData path={path} />
      <nav className="wrap crumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Destinations</span>
      </nav>
      <section className="wrap intro">
        <h1>Where is your property?</h1>
        <p>
          Choose Coorg, Wayanad or Ooty to see how we would present your rooms,
          manage online listings and reach guests in each city.
        </p>
      </section>
      <div className="wrap region-list">
        <Link href="/destinations/coorg">
          <span className="eyebrow">Karnataka</span>
          <h2>Coorg</h2>
          <p>
            Market a coffee estate stay, a family cottage or a private villa.
          </p>
          <span className="text-link">See Coorg campaigns</span>
        </Link>
        <Link href="/destinations/wayanad">
          <span className="eyebrow">Kerala</span>
          <h2>Wayanad</h2>
          <p>
            Match pool villas, hill cottages and longer stays with the right
            guests.
          </p>
          <span className="text-link">See Wayanad campaigns</span>
        </Link>
        <Link href="/destinations/ooty">
          <span className="eyebrow">Tamil Nadu</span>
          <h2>Ooty</h2>
          <p>Promote family rooms, town stays and quieter Nilgiri getaways.</p>
          <span className="text-link">See Ooty campaigns</span>
        </Link>
      </div>
      <section className="section services">
        <div className="wrap">
          <h2>How we choose a guest market</h2>
          <div className="reading">
            <h3>Start with Bengaluru</h3>
            <p>
              We start with Bengaluru (Bangalore) across all three destinations.
              Look at your last few months of reservations by guest city, stay
              dates and room category. Use those records to pick a first offer
              for dates you still need to sell.
            </p>
            <h3>Test Hyderabad and Chennai separately</h3>
            <p>
              For Hyderabad, we might test a three-night package with clear
              transfer options. For Chennai, we might compare two family room
              types on the same dates. These are ideas to test against the
              enquiries your property receives.
            </p>
            <h3>Decide where the next rupee goes</h3>
            <p>
              Record spend, enquiries, confirmed room nights and cancellations
              for each city. Compare the amount left after campaign and stay
              costs before moving budget. If a weekend is already full, direct
              the next campaign to dates with rooms available.
            </p>
            <Link className="text-link" href="/guides/wayanad-resort-marketing">
              Plan a midweek offer in Wayanad
            </Link>
          </div>
        </div>
      </section>
      <section className="banner">
        <div className="wrap">
          <h2>Tell us about your property</h2>
          <div className="actions">
            <WhatsApp
              className="button outline"
              topic="marketing our hotel to travellers from Bengaluru, Hyderabad and Chennai"
            >
              <svg aria-hidden="true">
                <use href="#whatsapp" />
              </svg>
              Talk on WhatsApp
            </WhatsApp>
            <Link className="button pine" href="/contact">
              Request a hotel audit
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
