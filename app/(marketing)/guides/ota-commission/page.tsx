import Link from "next/link";
import { metadataFor, StructuredData } from "@/lib/marketing";
const path = "/guides/ota-commission";
export const metadata = metadataFor(path);
export default function Page() {
  return (
    <>
      <StructuredData path={path} />
      <nav className="wrap crumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link> / <Link href="/guides">Owner guides</Link>
      </nav>
      <section className="wrap intro">
        <h1>How to manage OTA costs and grow direct sales</h1>
        <p>
          A direct sale still has a cost. Compare what the property keeps from
          each booking before moving a budget away from online travel agencies.
        </p>
      </section>
      <div className="wrap detail">
        <article className="reading">
          <h2>Compare like with like</h2>
          <p>
            Pick the same room, date, meal plan and cancellation terms. Record
            the actual commission, promotion funded by the property and any
            payment charges. Avoid subtracting a discount twice if it is already
            reflected in the booking total.
          </p>
          <h2>Run a simple example</h2>
          <p>
            On a hypothetical ₹6,000 room sale, a 15% commission leaves ₹5,100
            before operating costs. A direct sale at the same price with ₹500 in
            advertising and ₹120 in payment fees leaves ₹5,380. The difference
            is ₹280 before any other costs.
          </p>
          <h2>Protect useful demand</h2>
          <p>
            Keep a channel that fills otherwise empty dates under review
            separately from peak weekends. Check distribution agreements before
            changing public prices. Give direct guests clear room comparisons
            and an easy way to ask about dates.
          </p>
          <div className="related">
            <Link href="/services/ota-management">Explore ota management</Link>
            <Link href="/destinations/coorg">Coorg hotel marketing</Link>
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
