import { metadataFor, StructuredData } from "@/lib/marketing";
import Link from "next/link";
import { Founder } from "@/app/(marketing)/Founder";
import { CONTACT } from "@/lib/constants";
import { AuditForm } from "@/app/(marketing)/contact/AuditForm";
const path = "/contact";
export const metadata = metadataFor(path);
export default function Page() {
  return <>
    <StructuredData path={path}/>
    <nav className="wrap crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">Contact</span></nav>
    <section className="wrap intro"><h1>Talk to a hospitality growth partner</h1><p>Tell us about your property, the services you need and the challenges you want to solve. RevCraft supports hospitality businesses in Coorg, Wayanad and Ooty.</p></section>
    <div className="wrap audit"><AuditForm/><div className="contact-info"><div className="eyebrow">Contact RevCraft</div><h2>Speak to the team</h2><Founder/><p>Bring a recent example of a missed booking, listing issue or marketing challenge. It gives us a practical place to start.</p><a className="text-link" href={CONTACT.phoneTel}>Call {CONTACT.phoneDisplay}</a><a className="text-link" href={CONTACT.whatsapp}>Message us on WhatsApp</a><a className="text-link" href={CONTACT.emailHref}>{CONTACT.email}</a><h3>Service locations</h3><p>Coorg, Karnataka · Wayanad, Kerala · Ooty, Tamil Nadu</p><h3>What the consultation can cover</h3><ul><li>Brand positioning and digital presence</li><li>OTA listings, distribution and pricing</li><li>Marketing priorities and enquiry journeys</li><li>Property operations and partnership assessment</li></ul></div></div>
  </>;
}