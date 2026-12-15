import Link from "next/link";
import { Founder } from "@/app/(marketing)/Founder";
import { StructuredData } from "@/lib/marketing";
import { CONTACT } from "@/lib/constants";

export default function LegalPage({
  path,
  intro,
  children,
}: {
  path: "/privacy-policy" | "/terms-and-conditions";
  intro: string;
  children: React.ReactNode;
}) {
  const privacy = path === "/privacy-policy";
  const title = privacy ? "Privacy Policy" : "Terms and Conditions";
  return (
    <>
      <StructuredData path={path} />
      <nav className="wrap crumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{title}</span>
      </nav>
      <section className="wrap intro">
        <div className="eyebrow">Updated 15 December 2026</div>
        <h1>{title}</h1>
        <p>{intro}</p>
      </section>
      <div className="wrap detail">
        <article className="reading legal-copy">
          {children}
          <h2>Contact RevCraft Hospitality</h2>
          <Founder />
          <p>{CONTACT.locationLabel}</p>
          <p>
            <a href={CONTACT.emailHref} style={{ overflowWrap: "anywhere" }}>
              {CONTACT.email}
            </a>
            <br />
            <a href={CONTACT.phoneTel}>{CONTACT.phoneDisplay}</a>
          </p>
        </article>
        <aside>
          <div className="eyebrow">RevCraft Hospitality</div>
          <h2>
            {privacy
              ? "Questions about your data?"
              : "Questions about our terms?"}
          </h2>
          <p>Contact our team for help with a specific enquiry.</p>
          <a className="button outline" href={CONTACT.emailHref}>
            Email RevCraft
          </a>
          <Link
            className="text-link"
            href={privacy ? "/terms-and-conditions" : "/privacy-policy"}
          >
            {privacy ? "Terms and Conditions" : "Privacy Policy"}
          </Link>
        </aside>
      </div>
    </>
  );
}
