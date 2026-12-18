import { RelatedServices } from "./RelatedServices";
import Link from "next/link";
import { StructuredData } from "@/lib/marketing";
import { pages } from "@/lib/pages";
import type { ServiceSlug } from "../catalogue";
import { WhatsApp } from "../Enquiries";

type ServicePath = `/services/${ServiceSlug}`;
export function HotelService({
  path,
  intro,
  prompt,
  children,
  planner,
}: {
  path: ServicePath;
  intro: string;
  prompt: string;
  children: React.ReactNode;
  planner?: React.ReactNode;
}) {
  const title = pages[path].service;
  return (
    <>
      <StructuredData path={path} />
      <nav className="wrap crumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span aria-hidden="true">/</span>
        <Link href="/services">Services</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{title}</span>
      </nav>
      <section className="wrap intro">
        <h1>
          {path === "/services/resort-activity-videos"
            ? "On-site filming for resort activities"
            : path === "/services/hotel-branding" ? "Hotel branding" : title + " for hotels and resorts"}
        </h1>
        <p>{intro}</p>
      </section>
      {planner}
      <div className="wrap detail">
        <article className="reading">
          <h2>How we work with your team</h2>
          {children}
        </article>
        <aside>
          <div className="eyebrow">Talk to RevCraft</div>
          <h2>Plan your next step</h2>
          <p>{prompt}</p>
          <WhatsApp className="button outline" topic={title.toLowerCase()}>
            <svg aria-hidden="true">
              <use href="#whatsapp" />
            </svg>
            Talk on WhatsApp
          </WhatsApp>
          <Link className="text-link" href={`/contact?service=${path.split("/")[2]}`}>
            Request a hotel audit
          </Link>
        </aside>
      </div>
      <RelatedServices path={path} />
    </>
  );
}
