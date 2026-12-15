import { metadataFor } from "@/lib/marketing";
import LegalPage from "../LegalPage";
const path = "/terms-and-conditions";
export const metadata = metadataFor(path);
export default function Page() {
  return (
    <LegalPage
      path={path}
      intro="These terms cover use of the RevCraft Hospitality website. Our services are intended for hotel, resort and homestay owners and their teams."
    >
      <h2>Website information and enquiries</h2>
      <p>
        The site describes our marketing and booking support services.
        Submitting an enquiry, requesting a callback or speaking with Arun does
        not reserve a room, appoint RevCraft to represent your property or
        authorise advertising spend.
      </p>
      <h2>Proposals and paid work</h2>
      <p>
        Before starting paid work, confirm the scope, fees, advertising budget,
        timing and deliverables with our team in writing. Any payment,
        cancellation or refund terms for that work are set out in the agreement
        for your property.
      </p>
      <h2>Examples and results</h2>
      <p>
        Sample advertisements, itineraries, calculations and review replies are
        illustrations. Verify room features, availability, rates and offers
        before publishing them. Bookings, revenue and search rankings vary with
        demand, pricing, competition and other factors. We do not guarantee a
        particular result.
      </p>
      <h2>Chat and weather estimates</h2>
      <p>
        Arun is an automated assistant. Its replies may be incomplete or
        inaccurate and do not constitute a binding quotation. Confirm important
        details with our team. Weather estimates are provided for general
        information and conditions may change.
      </p>
      <h2>Responsible use and ownership</h2>
      <p>
        Only share information you are authorised to provide. Do not misuse the
        forms, interfere with the website or upload confidential guest data.
        Website content and branding belong to RevCraft or their respective
        owners. Obtain permission before reusing protected materials unless the
        law allows your use.
      </p>
      <h2>External platforms and your rights</h2>
      <p>
        Booking platforms, social networks, mapping tools and messaging services
        have their own terms. References to these services do not imply
        endorsement or an official partnership. These website terms do not limit
        rights that cannot be excluded under applicable law.
      </p>
    </LegalPage>
  );
}
