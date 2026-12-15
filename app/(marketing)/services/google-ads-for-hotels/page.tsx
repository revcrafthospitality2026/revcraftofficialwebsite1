import { metadataFor, StructuredData } from "@/lib/marketing";
import Link from "next/link";
import { WhatsApp } from "@/app/(marketing)/Enquiries";
const path = "/services/google-ads-for-hotels";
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
        <span aria-current="page">Google Ads</span>
      </nav>
      <section className="wrap intro">
        <h1>Google Ads for hotels and resorts</h1>
        <p>
          When a traveller in Bengaluru searches for a family resort in Wayanad,
          send them straight to family rooms, rates and available dates. We
          track Hyderabad and Chennai campaigns separately so you can compare
          booking costs by city.
        </p>
      </section>
      <div className="wrap detail">
        <article className="reading">
          <h2>What happens after a search?</h2>
          <h3>Separate the searches</h3>
          <p>
            A guest typing your hotel name already knows you. Someone looking
            for a pool villa in Wayanad is comparing options. We group those
            searches separately so you can see what you spend reaching each
            audience.
          </p>
          <h3>Match the page to the room</h3>
          <p>
            A family room ad should lead to a page with sleeping arrangements,
            child policies, photos and an availability check. We look for
            missing details and broken links on a phone before a campaign goes
            live.
          </p>
          <h3>Follow the booking</h3>
          <p>
            We compare spend with qualified calls, WhatsApp enquiries and
            confirmed stays. Where the booking engine supports it, a reservation
            reference helps us avoid counting a repeat visit as a second
            booking.
          </p>
          <div className="example">
            <div className="eyebrow">Hotel example</div>
            <h3>When enquiries come in for the wrong stay</h3>
            <p>
              Imagine a resort getting calls about day passes after advertising
              overnight packages. Review the search terms, exclude day-visit
              queries and state the minimum stay in the ad. Then compare the
              cost of a genuine overnight enquiry before and after the change.
            </p>
          </div>
          <h2>Can we run Google Ads if guests book by phone?</h2>
          <p>
            Yes. Start by recording the campaign source, requested stay dates
            and final booking status for each enquiry. Your reservations team
            can then reconcile calls with confirmed stays.
          </p>
          <div className="related">
            <h2>Related services</h2>
            <Link href="/services/hotel-website-seo">
              Hotel websites &amp; SEO
            </Link>
            <Link href="/services/meta-ads-for-hotels">Meta Ads</Link>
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
          <h2>Google Ads for your property</h2>
          <p>
            Share your location, room count and booking priorities with our team
            in Wayanad.
          </p>
          <WhatsApp className="button outline" topic="Google Ads">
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
