import Link from "next/link";
import { metadataFor, StructuredData } from "@/lib/marketing";
import OwnerForm from "./OwnerForm";
import "./property.css";
const path = "/for-owners";
export const metadata = metadataFor(path);
export default function Owners() {
  return (
    <div className="propertyOwners">
      <StructuredData path={path} />
      <div className="estate">
        <b>Resort management &nbsp; / &nbsp; For property owners</b>
        <h1>
          Your resort.
          <br />
          <i>Our daily care.</i>
        </h1>
        <p>
          From the first booking enquiry to the last room check, RevCraft brings
          marketing, reservations and on-site operations together under one
          team.
        </p>
        <a className="cta" href="#discuss">
          Discuss your property　↗
        </a>{" "}
        <a href="#models">Compare models　↓</a>
      </div>
      <section id="models">
        <b>Owner partnerships</b>
        <h2>How would you like to earn?</h2>
        <article>
          <div>
            <b>01 &nbsp; / &nbsp; Predictable rent</b>
            <h3>Lease your resort</h3>
            <p>
              Prefer to step away from daily decisions? Under a fixed lease,
              RevCraft runs the resort and pays the agreed rent. A quieter
              monsoon or a full festive weekend leaves the scheduled rent
              unchanged.
            </p>
            <strong>What we agree up front</strong>
            <p>
              Rent, deposit, escalation, lease term, major repairs and the
              condition in which we return your property.
            </p>
          </div>
          <div>
            <b>02 &nbsp; / &nbsp; Variable income</b>
            <h3>Share the revenue</h3>
            <p>
              Keep a direct stake in each season. RevCraft manages the resort
              and you receive an agreed percentage of eligible revenue. Your
              share rises with stronger sales and falls in quieter months.
            </p>
            <strong>What we agree up front</strong>
            <p>
              Which room, dining and activity sales count, how we treat taxes,
              refunds and commissions, who pays operating costs and when you
              receive statements and payments.
            </p>
          </div>
        </article>
      </section>
      <section>
        <b>Full-service resort operations</b>
        <h2>From discovery to check-out</h2>
        <div className="grid">
          <div>
            <h3>Marketing & direct bookings</h3>We build campaigns around what
            makes your stay distinctive, from coffee estate walks in{" "}
            <Link href="/destinations/coorg">Coorg</Link> to quiet weekends in{" "}
            <Link href="/destinations/wayanad">Wayanad</Link> or{" "}
            <Link href="/destinations/ooty">Ooty</Link>. Search, social ads and
            booking pages lead guests to a direct enquiry.
          </div>
          <div>
            <h3>Rates & reservations</h3>We compare booking pace with available
            rooms, adjust weekday and holiday rates, update online travel agency
            listings and follow up on enquiries.
          </div>
          <div>
            <h3>People & guest experience</h3>We plan shifts, train the front
            desk, check rooms with housekeeping and coordinate dining,
            maintenance and guest requests throughout each stay.
          </div>
          <div>
            <h3>Owner reporting</h3>Review occupancy, average room rate, booking
            commissions and expenses together. We flag maintenance priorities
            and explain the decisions behind next month’s plan.
          </div>
        </div>
      </section>
      <section>
        <b>Before we partner</b>
        <h2>Questions owners ask</h2>
        <details open>
          <summary>How do you assess my property?</summary>
          <p>
            We start with your location, room count, operating history and
            goals. A site visit helps us assess staffing, facilities and repairs
            before we propose a model and commercial terms.
          </p>
        </details>
        <details>
          <summary>Can my existing team stay?</summary>
          <p>
            We review roles and staffing needs with you before handover. The
            proposal identifies which positions continue, who employs the team
            and where training is needed.
          </p>
        </details>
        <details>
          <summary>Who pays for renovations and operating costs?</summary>
          <p>
            We agree responsibility for payroll, utilities, marketing, routine
            maintenance and major upgrades separately. The written proposal sets
            spending limits and identifies decisions that need your approval.
          </p>
        </details>
        <details>
          <summary>Is there a standard revenue share?</summary>
          <p>
            No fixed percentage is assumed. We consider seasonality, current
            rates and the costs each party covers. Before signing, compare
            expected payouts for both a quiet month and a peak month.
          </p>
        </details>
      </section>
      <section id="discuss">
        <b>Private owner enquiry</b>
        <h2>Tell us about your resort.</h2>
        <p>Share a few details to start a conversation about your property.</p>
        <OwnerForm />
      </section>
    </div>
  );
}
