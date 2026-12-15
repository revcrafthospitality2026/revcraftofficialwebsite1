import { metadataFor, StructuredData } from "@/lib/marketing";
import Link from "next/link";
import { WhatsApp } from "@/app/(marketing)/Enquiries";
const path = "/services/meta-ads-for-hotels";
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
        <span aria-current="page">Meta Ads</span>
      </nav>
      <section className="wrap intro">
        <h1>Facebook and Instagram ads for resorts</h1>
        <p>
          Show travellers what a stay feels like, then give them a quick way to
          check dates. We plan Facebook and Instagram campaigns around rooms you
          actually have available.
        </p>
      </section>
      <div className="wrap detail">
        <article className="reading">
          <h2>From a short video to a stay</h2>
          <h3>Choose the offer</h3>
          <p>
            We look at the nights you want to fill, the rooms available and the
            package terms. A midweek offer needs clear arrival days, inclusions
            and exclusions before anyone clicks.
          </p>
          <h3>Test a creative idea</h3>
          <p>
            Use approved property photography or video to compare two reasons to
            visit. For example, try a quiet balcony breakfast and a guided
            estate walk with the same rate, dates and audience.
          </p>
          <h3>Give the front desk context</h3>
          <p>
            A WhatsApp starter message can name the package and ask for dates
            and party size. We recommend a campaign reference so reservations
            staff can match confirmed stays to the original ad.
          </p>
          <div className="example">
            <div className="eyebrow">Hotel example</div>
            <h3>A useful test for a weekday package</h3>
            <p>
              Compare a villa walkthrough with a reel about breakfast on the
              terrace. Track how many conversations include eligible dates and
              lead to a paid booking. A video with fewer views can still be the
              better choice for the next campaign.
            </p>
          </div>
          <h2>Which photos should we prepare?</h2>
          <p>
            Start with recent vertical footage of the room, its view, the
            bathroom and a signature experience. Use images from the category
            guests can actually reserve at the advertised rate.
          </p>
          <div className="related">
            <h2>Related services</h2>
            <Link href="/services/google-ads-for-hotels">Google Ads</Link>
            <Link href="/services/ota-management">OTA management</Link>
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
          <h2>Meta Ads for your property</h2>
          <p>
            Share your location, room count and booking priorities with our team
            in Wayanad.
          </p>
          <WhatsApp className="button outline" topic="Meta Ads">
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
