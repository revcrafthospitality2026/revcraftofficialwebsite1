import { metadataFor, StructuredData } from "@/lib/marketing";
import Link from "next/link";
import { ReviewDemo } from "@/app/(marketing)/ai-review-management/ReviewDemo";
const path = "/ai-review-management";
export const metadata = metadataFor(path);
export default function Page() {
  return (
    <>
      <StructuredData path={path} />
      <nav className="wrap crumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span aria-hidden="true">/</span>
        <Link href="/services">Services</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">AI review management</span>
      </nav>
      <section className="wrap intro">
        <h1>AI review management for hotels</h1>
        <p>
          RevCraft helps teams organise feedback by topic and draft replies for
          staff approval. Try these prepared examples, edit the suggested
          wording and copy a draft for your team.
        </p>
      </section>{" "}
      <ReviewDemo />
      <section className="section">
        <div className="wrap">
          <h2>What your team checks before replying</h2>
          <div className="reading">
            <p>
              Check the facts of the stay with the relevant department. Remove
              private guest details, confirm any promise with the person
              responsible and have a team member approve the final message. The
              examples above stay in this browser.
            </p>
            <Link href="/services/ota-management" className="text-link">
              Explore OTA listing management
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
