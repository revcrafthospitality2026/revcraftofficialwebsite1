import Link from "next/link";
import { metadataFor, StructuredData } from "@/lib/marketing";
const path = "/guides/ooty-hotel-marketing";
export const metadata = metadataFor(path);
export default function Page() {
  return (
    <>
      <StructuredData path={path} />
      <nav className="wrap crumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link> / <Link href="/guides">Owner guides</Link>
      </nav>
      <section className="wrap intro">
        <h1>A digital marketing plan for Ooty hotels</h1>
        <p>
          Plan separate campaigns for families comparing school holiday stays
          and couples considering quieter weekdays in the Nilgiris.
        </p>
      </section>
      <div className="wrap detail">
        <article className="reading">
          <h2>Start with rooms you can sell</h2>
          <p>
            Mark family rooms, doubles and cottages on a calendar for the next
            four weeks. Remove sold-out dates from each offer. If family rooms
            are full, shift the message to available doubles instead of
            advertising a general holiday package.
          </p>
          <h2>Answer arrival questions before the call</h2>
          <p>
            Show the approach to the hotel, parking and the walk to reception.
            Label steps, lift access and heating accurately. A Coonoor property
            should give its real location and directions from Ooty so guests can
            judge the journey.
          </p>
          <h2>Match the channel to the question</h2>
          <p>
            Use search ads for guests asking for a specific room type. Use a
            short social video for a view or breakfast experience. Compare cost
            per completed stay separately for weekday and holiday arrivals.
          </p>
          <div className="related">
            <Link href="/services/google-ads-for-hotels">
              Explore google ads for hotels
            </Link>
            <Link href="/destinations/ooty">Ooty hotel marketing</Link>
          </div>
        </article>
        <aside>
          <h2>Discuss your property</h2>
          <p>
            Tell us which rooms you want to fill and the dates you have in mind.
          </p>
          <Link className="button outline" href="/contact">
            Contact RevCraft
          </Link>
        </aside>
      </div>
    </>
  );
}
