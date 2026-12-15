import { metadataFor, StructuredData } from "@/lib/marketing";
import Link from "next/link";
import { Founder } from "@/app/(marketing)/Founder";
import { WhatsApp } from "@/app/(marketing)/Enquiries";
const path = "/about";
export const metadata = metadataFor(path);
export default function Page() {
  return (
    <>
      <StructuredData path={path} />
      <nav className="wrap crumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">About</span>
      </nav>
      <section className="wrap intro">
        <h1>Hotel marketing for Coorg, Wayanad and Ooty</h1>
        <p>
          We work with independent hotels, homestays and resorts in Coorg,
          Wayanad and Ooty. Our first guest market is Bengaluru (Bangalore). We
          also plan separate campaigns for Hyderabad and Chennai.
        </p>
        <Founder />
      </section>
      <section className="section services">
        <div className="wrap">
          <h2>How we work together</h2>
          <div className="reading">
            <h3>Start with your reservations team</h3>
            <p>
              We ask which dates sit empty, which channels bring confirmed
              guests and which questions repeat on WhatsApp. That helps us
              identify whether to start with advertising, a clearer room page or
              an inventory issue.
            </p>
            <h3>Agree on responsibilities</h3>
            <p>
              Before a promotion starts, we agree on who approves rates, checks
              availability and follows up with guests. We discuss advertising
              budgets separately from our management fees.
            </p>
            <h3>Review the booking record</h3>
            <p>
              We compare marketing activity with the reservations your team can
              confirm. The next decision might be to adjust a campaign, correct
              a rate plan or pause an offer on dates that have sold out.
            </p>
            <Link href="/clients" className="text-link">
              Explore the resorts we support
            </Link>
          </div>
        </div>
      </section>
      <section className="banner">
        <div className="wrap">
          <h2>Tell us about your property</h2>
          <div className="actions">
            <WhatsApp className="button outline" topic="working with RevCraft">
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
