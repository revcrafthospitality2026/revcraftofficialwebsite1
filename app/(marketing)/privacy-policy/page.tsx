import { metadataFor } from "@/lib/marketing";
import LegalPage from "../LegalPage";
const path = "/privacy-policy";
export const metadata = metadataFor(path);
export default function Page() {
  return (
    <LegalPage
      path={path}
      intro="This notice explains what happens to your information when you use RevCraft Hospitality’s website or contact us about your property."
    >
      <h2>Enquiries and callbacks</h2>
      <p>
        The callback form asks for your name and phone number. Your email and
        property name are optional. For a hotel audit, we ask for the property
        name and destination. You may also share target cities, marketing goals
        or a public listing link. We use details you send to respond to your
        request, discuss services and prepare proposals.
      </p>
      <h2>What happens when you open WhatsApp</h2>
      <p>
        The website prepares your draft in your browser. Continuing to WhatsApp
        passes the draft to WhatsApp in a link, which may also appear in browser
        history. RevCraft receives the message when you send it. Calls, emails
        and WhatsApp conversations use their respective providers. Avoid sending
        passwords, payment details or guest records.
      </p>
      <h2>Chat with Arun</h2>
      <p>
        Arun matches questions to prepared answers in your browser. On the
        Solutions page, an unmatched question may send up to eight recent
        messages to our server. If the AI integration is enabled, our server
        forwards them to Anthropic to generate a reply. The chat interface keeps
        the conversation in memory until you reload or leave the site. This does
        not control how long providers retain technical records.
      </p>
      <h2>Browser storage and website operations</h2>
      <p>
        Closing the callback prompt saves a preference for the browser session.
        Choosing to hide it permanently saves a preference in local storage
        until you clear site data. The preference contains no form details. Our
        hosting provider, Vercel, may process technical information such as IP
        address, requested path, device details and request time to deliver and
        protect the site.
      </p>
      <h2>Weather and external services</h2>
      <p>
        Weather estimates use preset destination coordinates. The widget does
        not request your device location. Our server requests forecasts from MET
        Norway. Opening external services such as Google Maps or WhatsApp is
        subject to their own privacy practices.
      </p>
      <h2>Retention and your choices</h2>
      <p>
        Messages you send may remain in our business inboxes and service
        records. Retention depends on the enquiry, any ongoing work and
        applicable recordkeeping obligations. To ask about access, correction or
        deletion, withdraw consent, or raise a privacy concern, contact us
        below. Include enough information to identify the enquiry. We may need
        to verify your identity before responding.
      </p>
    </LegalPage>
  );
}
