import { metadataFor, StructuredData } from "@/lib/marketing";
import Link from "next/link";
import { WhatsApp } from "@/app/(marketing)/Enquiries";
const path = "/services/channel-management";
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
        <span aria-current="page">Channel management</span>
      </nav>
      <section className="wrap intro">
        <h1>Hotel channel manager setup and support</h1>
        <p>
          When a room sells on one booking site, your other channels need the
          updated availability. We configure and check the connections between
          your inventory and the platforms you use.
        </p>
      </section>
      <div className="wrap detail">
        <article className="reading">
          <h2>What we check in your channel manager</h2>
          <h3>Map rooms and rate plans</h3>
          <p>
            We match each physical room category to its listing on every
            connected site. Breakfast and room-only plans should point to the
            same inventory when they sell the same room.
          </p>
          <h3>Check changes across channels</h3>
          <p>
            We review how bookings, cancellations, stop-sell instructions and
            minimum stays travel between systems. Your existing software and
            supported integrations determine what can update automatically.
          </p>
          <h3>Agree on an exception process</h3>
          <p>
            We identify who checks a failed update, who can close inventory and
            how the front desk confirms the correction. This is especially
            important when only one room remains.
          </p>
          <div className="example">
            <div className="eyebrow">Hotel example</div>
            <h3>One villa, two meal plans</h3>
            <p>
              Suppose your last villa is sold with breakfast. The room-only
              offer draws from that same villa. We check whether both offers
              close on connected sites and whether a cancellation restores the
              correct availability.
            </p>
          </div>
          <h2>Can we keep our current channel manager?</h2>
          <p>
            Share its name, your property management system and the OTAs you
            use. We’ll check the available connections and identify any manual
            steps before recommending a change.
          </p>
          <div className="related">
            <h2>Related services</h2>
            <Link href="/services/ota-management">OTA management</Link>
            <Link href="/services/google-ads-for-hotels">Google Ads</Link>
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
          <h2>Channel management for your property</h2>
          <p>
            Share your location, room count and booking priorities with our team
            in Wayanad.
          </p>
          <WhatsApp className="button outline" topic="Channel management">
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
