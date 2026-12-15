import { metadataFor, StructuredData } from "@/lib/marketing";
import Link from "next/link";
import { Founder } from "@/app/(marketing)/Founder";
import { CONTACT } from "@/lib/constants";
import { AuditForm } from "@/app/(marketing)/contact/AuditForm";
const path = "/contact";
export const metadata = metadataFor(path);
export default function Page() {
  return (
    <>
      <StructuredData path={path} />
      <nav className="wrap crumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Contact</span>
      </nav>
      <section className="wrap intro">
        <h1>Request a hotel marketing audit</h1>
        <p>
          Tell us where your property is, where you want to attract guests from
          and which dates you need to fill. We’ll review the path from finding
          your hotel to confirming a stay.
        </p>
      </section>
      <div className="wrap audit">
        <AuditForm />
        <div className="contact-info">
          <div className="eyebrow">Contact RevCraft</div>
          <h2>Speak to the team</h2>
          <Founder />
          <p>
            Bring a recent example of a missed booking or a rate mismatch. It
            gives us a place to start.
          </p>
          <a className="text-link" href={CONTACT.phoneTel}>
            Call {CONTACT.phoneDisplay}
          </a>
          <a className="text-link" href={CONTACT.whatsapp}>
            Message us directly on WhatsApp
          </a>
          <a className="text-link" href={CONTACT.emailHref}>
            Email the team
          </a>
          <h3>Registered office</h3>
          <address className="office-address">{CONTACT.locationLabel}</address>
          <a className="text-link" href={CONTACT.mapsUrl} target="_blank" rel="noopener">
            Search on Google Maps
          </a>
          <h3>What the audit covers</h3>
          <ul>
            <li>What travellers see on your website and booking sites</li>
            <li>How rates and room availability compare across channels</li>
            <li>Where an ad click or WhatsApp enquiry could get stuck</li>
          </ul>
        </div>
      </div>
    </>
  );
}
