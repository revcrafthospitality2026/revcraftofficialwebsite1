import Link from "next/link";
import { metadataFor, StructuredData } from "@/lib/marketing";
const path = "/guides/google-vs-meta";
export const metadata = metadataFor(path);
export default function Page() {
  return (
    <>
      <StructuredData path={path} />
      <nav className="wrap crumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link> / <Link href="/guides">Owner guides</Link>
      </nav>
      <section className="wrap intro">
        <h1>Google Ads or Meta ads for your resort?</h1>
        <p>
          Choose a channel by the question your guest is asking. A villa search
          and a weekend idea on Instagram are different starting points.
        </p>
      </section>
      <div className="wrap detail">
        <article className="reading">
          <h2>Use Google for a specific request</h2>
          <p>
            A search for a private pool villa in Wayanad gives you a room type
            and a destination. Match both in the advert and on the landing page.
            Review actual search terms for unrelated requests such as jobs or
            day visits.
          </p>
          <h2>Use Meta to show an experience</h2>
          <p>
            Test two short edits of the same villa, one opening with the pool
            and one with breakfast on the deck. Keep the audience, dates and
            offer constant. Give each edit its own enquiry link.
          </p>
          <h2>Count reservations once</h2>
          <p>
            A traveller can see a reel and later search the property name.
            Reconcile both reports against one reservation ID. With ₹8,000 spent
            and four completed stays, the acquisition cost is ₹2,000 per stay.
            Compare that with the margin on those stays.
          </p>
          <div className="related">
            <Link href="/services/performance-marketing">
              Explore performance marketing
            </Link>
            <Link href="/destinations/wayanad">Wayanad hotel marketing</Link>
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
