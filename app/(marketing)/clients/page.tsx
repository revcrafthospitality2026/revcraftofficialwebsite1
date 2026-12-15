import { metadataFor, StructuredData } from "@/lib/marketing";
import Link from "next/link";
import { WhatsApp } from "@/app/(marketing)/Enquiries";
const path = "/clients";
export const metadata = metadataFor(path);
export default function Page() {
  return (
    <>
      <StructuredData path={path} />
      <nav className="wrap crumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Clients</span>
      </nav>
      <section className="wrap intro">
        <h1>Our work with independent resorts</h1>
        <p>
          One property needs consistent prices across its booking sites. Another
          needs ongoing help with the system that connects them. Here’s what we
          manage for each team.
        </p>
      </section>
      <div className="wrap client-list">
        {" "}
        <div className="client-grid">
          <article className="property">
            <div className="picture clouds" aria-hidden="true"></div>
            <details open>
              <summary>
                <span>
                  <span className="client-name">Cloudsview Resort</span>
                  <span className="scope">
                    Online listings, rates and availability
                  </span>
                </span>
                <span className="plus"></span>
              </summary>
              <p>
                We manage Cloudsview’s listings on online travel agencies (OTAs)
                and keep room prices and availability in sync across connected
                booking sites.
              </p>
              <WhatsApp
                className="text-link"
                topic="keeping rates and availability in sync"
              >
                Discuss rate synchronization
              </WhatsApp>
            </details>
          </article>
          <article className="property">
            <div className="picture way" aria-hidden="true"></div>
            <details open>
              <summary>
                <span>
                  <span className="client-name">Wayanadway Resort</span>
                  <span className="scope">
                    Online listings and channel management
                  </span>
                </span>
                <span className="plus"></span>
              </summary>
              <p>
                We manage Wayanadway’s online listings and operate the channel
                manager that connects its booking platforms. We check how
                changes to rates and availability appear on those sites.
              </p>
              <WhatsApp
                className="text-link"
                topic="managing our booking channels"
              >
                Discuss channel management
              </WhatsApp>
            </details>
          </article>
        </div>
        <p className="image-note">Resort images are illustrative.</p>
        <div className="related">
          <h2>Related services</h2>
          <Link href="/services/ota-management">OTA management</Link>
          <Link href="/services/channel-management">Channel management</Link>
        </div>
      </div>
      <section className="banner">
        <div className="wrap">
          <h2>Tell us about your property</h2>
          <div className="actions">
            <WhatsApp
              className="button outline"
              topic="support for our online listings"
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
