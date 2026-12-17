import { metadataFor, StructuredData } from "@/lib/marketing";
import Link from "next/link";
import { ServicePicker } from "../ServicePicker";
import { WhatsApp } from "@/app/(marketing)/Enquiries";
const path = "/services";
export const metadata = metadataFor(path);
export default function Page() {
  return (
    <>
      <StructuredData path={path} />
      <nav className="wrap crumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Services</span>
      </nav>
      <section className="wrap intro">
        <h1>Hotel marketing and booking services</h1>
        <p>
          Choose a service based on where you lose bookings. A quiet enquiry
          inbox calls for a different approach from a busy one full of requests
          for sold-out dates.
        </p>
      </section>
      <ServicePicker />
      <section className="section">
        <div className="wrap">
          <h2>Where to start</h2>
          <div className="reading">
            <h3>People find the hotel but leave before booking</h3>
            <p>
              Compare the room description, availability and price shown on your
              website with the details guests see on booking sites. Check each
              step on a phone before increasing ad spend.
            </p>
            <h3>Too much time goes into manual updates</h3>
            <p>
              Review the connections in your channel manager. If reading and
              replying to feedback takes longer than updating inventory, try our{" "}
              <Link href="/ai-review-management">
                interactive guest review example
              </Link>
              .
            </p>
            <h3>Only certain nights are hard to fill</h3>
            <p>
              Set dates and a room limit for an offer. The{" "}
              <Link href="/guides/wayanad-resort-marketing">
                Wayanad weekday booking guide
              </Link>{" "}
              walks through a sample campaign.
            </p>
          </div>
        </div>
      </section>
      <section className="regions">
        <div className="wrap">
          <h2>Explore marketing by destination</h2>
          <div className="region-links">
            <Link href="/destinations/coorg">Coorg hotel marketing</Link>
            <Link href="/destinations/wayanad">Wayanad hotel marketing</Link>
            <Link href="/destinations/ooty">Ooty hotel marketing</Link>
          </div>
        </div>
      </section>
      <section className="banner">
        <div className="wrap">
          <h2>Tell us about your property</h2>
          <div className="actions">
            <WhatsApp
              className="button outline"
              topic="choosing a service for our hotel"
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
