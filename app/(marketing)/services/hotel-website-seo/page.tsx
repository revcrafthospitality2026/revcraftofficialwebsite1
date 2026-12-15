import { metadataFor, StructuredData } from "@/lib/marketing";
import Link from "next/link";
import { WhatsApp } from "@/app/(marketing)/Enquiries";
const path = "/services/hotel-website-seo";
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
        <span aria-current="page">Hotel websites &amp; SEO</span>
      </nav>
      <section className="wrap intro">
        <h1>Hotel websites and local SEO</h1>
        <p>
          A visitor who finds a room through search should be able to check the
          property’s location, compare options and book without losing the room
          they chose.
        </p>
      </section>
      <div className="wrap detail">
        <article className="reading">
          <h2>A clear path to a direct booking</h2>
          <h3>Build useful room pages</h3>
          <p>
            Give each distinct room category its own description, occupancy
            limits, current photographs and amenities. Answer the questions that
            guests ask your reservations team most often.
          </p>
          <h3>Make the property easy to find</h3>
          <p>
            We review the property name, address, phone number, map pin and
            website links. Useful directions, local landmarks and accurate
            travel information help travellers plan their arrival.
          </p>
          <h3>Test the booking handoff</h3>
          <p>
            We check the booking engine on mobile, including how room choice and
            dates carry through. If your team confirms by WhatsApp, we can
            include the room name in the enquiry.
          </p>
          <div className="example">
            <div className="eyebrow">Hotel example</div>
            <h3>An Ooty family room page</h3>
            <p>
              Show the bed layout, lift access, parking and meal options. Link
              the page to the matching family room in the booking engine so a
              guest can check the price for their party size.
            </p>
          </div>
          <h2>Do we need to replace our current website?</h2>
          <p>
            A review may uncover a smaller fix, such as an outdated map link or
            a booking button that loses dates. We recommend starting with the
            parts that prevent guests from finding or reserving a room.
          </p>
          <div className="related">
            <h2>Related services</h2>
            <Link href="/services/meta-ads-for-hotels">Meta Ads</Link>
            <Link href="/services/channel-management">Channel management</Link>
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
          <h2>Hotel websites &amp; SEO for your property</h2>
          <p>
            Share your location, room count and booking priorities with our team
            in Wayanad.
          </p>
          <WhatsApp className="button outline" topic="Hotel websites &amp; SEO">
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
