import { metadataFor, StructuredData } from "@/lib/marketing";
import Link from "next/link";
import { WhatsApp } from "@/app/(marketing)/Enquiries";
const path = "/services/chatgpt-ads-for-hotels";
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
        <span aria-current="page">ChatGPT Ads</span>
      </nav>
      <section className="wrap intro">
        <h1>ChatGPT Ads for hotels and resorts</h1>
        <p>
          We help you decide whether a paid placement in ChatGPT fits a
          particular travel offer. A pilot starts with a defined budget, an
          eligible market and a booking page you can measure.
        </p>
      </section>
      <div className="wrap detail">
        <article className="reading">
          <h2>Planning a paid pilot</h2>
          <h3>Check market eligibility</h3>
          <p>
            We check the advertiser’s account, the available campaign locations
            and whether the intended travel market is supported. Eligibility can
            differ by account.
          </p>
          <h3>Answer a trip-planning question</h3>
          <p>
            Choose a real stay that solves a planning problem. A family
            comparing two-night stays needs room capacity, meals, children’s
            policies and a clear total price on the landing page.
          </p>
          <h3>Set a decision point</h3>
          <p>
            Agree on a spending limit and a review date. Track visits, qualified
            enquiries and confirmed reservations from the campaign link, then
            decide whether to extend the test.
          </p>
          <div className="example">
            <div className="eyebrow">Hotel example</div>
            <h3>A family trip to Wayanad</h3>
            <p>
              A resort could test a two-night family package with a page that
              shows sleeping arrangements, travel directions and rainy-day
              activities. Use a dedicated enquiry link and compare the cost per
              confirmed stay with the property’s other campaigns.
            </p>
          </div>
          <h2>Does buying an ad influence ChatGPT’s recommendations?</h2>
          <p>
            No. Ads are labelled paid placements. ChatGPT generates its answers
            independently, and an advertiser cannot buy a place in those
            answers.
          </p>
          <div className="related">
            <h2>Related services</h2>
            <Link href="/services/google-ads-for-hotels">Google Ads</Link>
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
          <h2>ChatGPT Ads for your property</h2>
          <p>
            Share your location, room count and booking priorities with our team
            in Wayanad.
          </p>
          <WhatsApp className="button outline" topic="ChatGPT Ads">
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
