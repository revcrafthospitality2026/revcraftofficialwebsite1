import Link from "next/link";
import { Camera, ChartNoAxesCombined, CalendarDays } from "lucide-react";
import { CONTACT } from "@/lib/constants";
import { metadataFor, StructuredData } from "@/lib/marketing";

const path = "/careers";
export const metadata = metadataFor(path);

const areas = [
  { Icon: Camera, name: "Branding & content", href: "/services/reels-video-editing",
    detail: "Show us how you tell a property’s story through photography, design, writing or short films." },
  { Icon: ChartNoAxesCombined, name: "Digital marketing", href: "/services/performance-marketing",
    detail: "Share a campaign you worked on, the guests you wanted to reach and how you measured bookings." },
  { Icon: CalendarDays, name: "Hotel distribution", href: "/services/ota-management",
    detail: "Tell us about your experience managing hotel listings, room rates, inventory or guest enquiries." },
];

export default function Careers() {
  return (
    <>
      <StructuredData path={path} />
      <nav className="wrap crumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link><span aria-hidden="true">/</span>
        <span aria-current="page">Careers</span>
      </nav>
      <section className="wrap intro">
        <div className="eyebrow">Careers at RevCraft</div>
        <h1>Help guests discover their next stay.</h1>
        <p>We work with hotels, homestays and resorts across Coorg, Wayanad and Ooty.
          If you enjoy bringing local experiences to life or helping a reservations team fill quiet nights, tell us about your work.</p>
      </section>
      <section className="section services">
        <div className="wrap">
          <h2>Explore our work</h2>
          <div className="offer-grid">
            {areas.map(({Icon, name, href, detail}) => (
              <Link className="offer" key={href} href={href}>
                <Icon aria-hidden /><h3>{name}</h3><p>{detail}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <div className="wrap detail">
        <article className="reading">
          <h2>Introduce yourself</h2>
          <p>There are no specific openings listed here. For a general enquiry, tell us which area interests you, where you’re based and when you could start.</p>
          <h3>Share an example</h3>
          <p>Attach your CV or link to a portfolio. Pick one project and explain what you did and what changed. Please leave out confidential client information and guest details.</p>
          <p><Link href="/privacy-policy">Privacy policy</Link></p>
        </article>
        <aside>
          <div className="eyebrow">Career enquiries</div>
          <h2>Get in touch</h2>
          <p style={{overflowWrap:"anywhere"}}>{CONTACT.email}</p>
          <a className="button outline" href={CONTACT.emailHref + "?subject=" + encodeURIComponent("Career enquiry at RevCraft Hospitality")}>Email your CV</a>
        </aside>
      </div>
    </>
  );
}
