import { ServicePicker } from "./ServicePicker";
import { metadataFor, StructuredData } from "@/lib/marketing";
import Link from "next/link";
import { MarketingOffers, VideoOffers } from "@/app/(marketing)/services/MarketingOffers";
import { CONTACT } from "@/lib/constants";
import { CampaignPlanner } from "@/app/(marketing)/CampaignPlanner";
import { LiveWeather } from "@/app/(marketing)/LiveWeather";
const bookingEnquiry =
  CONTACT.whatsapp +
  "?text=" +
  encodeURIComponent(
    "Hi RevCraft, I’d like help getting more bookings for my property. Can we talk?",
  );
const path = "/";
export const metadata = metadataFor(path);
export default function Page() {
  return (
    <>
      <link
        rel="preload"
        as="image"
        media="(max-width:660px)"
        href="/wayanad-small.webp"
      />
      <link
        rel="preload"
        as="image"
        media="(min-width:661px)"
        href="/wayanad.webp"
      />
      <StructuredData path={path} />

      <section className="hero" id="home">
        <div className="wrap hero-inner">
          <LiveWeather />
          <div className="hero-content">
            <div className="eyebrow">Coorg · Wayanad · Ooty</div>
            <h1>
              More bookings for
              <br /> <em>your hotel or resort.</em>
            </h1>
            <p>
              We run your ads, manage your listings across all major hotel
              booking sites, and help guests book directly with you.
            </p>
            <div className="actions">
              <a
                className="button gold"
                href={bookingEnquiry}
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg aria-hidden="true">
                  <use href="#whatsapp" />
                </svg>
                Chat on WhatsApp
              </a>
              <a className="button outline" href="#how-it-works">
                See how it works
              </a>
            </div>
          </div>
        </div>
      </section>
      <section
        className="owner-services"
        id="services"
        aria-label="How RevCraft helps hotel owners"
      >
        <div className="wrap owner-columns">
          <article>
            <svg aria-hidden="true" viewBox="0 0 40 40">
              <path d="M4 17h9l18-9v23l-18-8H4zM13 17v6m-6 0 3 10h6l-3-10M35 16q3 4 0 8" />
            </svg>
            <div>
              <h2>Reach more guests</h2>
              <p>
                Reach travellers across Karnataka, Tamil Nadu, Andhra Pradesh
                and North India, as well as Hyderabad.
              </p>
            </div>
          </article>
          <article>
            <svg aria-hidden="true">
              <use href="#booking" />
            </svg>
            <div>
              <h2>Take direct bookings</h2>
              <p>
                Guests can book on your website or contact your team on
                WhatsApp.
              </p>
            </div>
          </article>
          <article>
            <svg aria-hidden="true">
              <use href="#channels" />
            </svg>
            <div>
              <h2>Keep rates up to date</h2>
              <p>
                We update prices and available rooms across your booking sites.
              </p>
            </div>
          </article>
        </div>
      </section>
      <ServicePicker />
      <section className="section owner-process" id="how-it-works">
        <div className="wrap process-layout">
          <div className="veranda" aria-hidden="true"></div>
          <div>
            <div className="eyebrow">How it works</div>
            <h2>Which nights are hard to fill?</h2>
            <ol>
              <li>
                <h3>Tell us about your hotel</h3>
                <p>
                  Share your property name and the dates you have rooms to
                  spare. A WhatsApp message is enough to start.
                </p>
              </li>
              <li>
                <h3>Choose an offer and a budget</h3>
                <p>
                  We check your listings and suggest an offer for those dates.
                  You approve the price and ad budget before we start.
                </p>
              </li>
              <li>
                <h3>See what turned into bookings</h3>
                <p>
                  We run the ads and check with your team which enquiries became
                  confirmed stays.
                </p>
              </li>
            </ol>
            <Link className="text-link" href="/services">
              See all hotel marketing services
            </Link>
          </div>
        </div>
      </section>
      <section className="section services catalogue">
        <div className="wrap">
          <div className="section-heading">
            <h2>More ways to reach guests</h2>
            <Link className="text-link" href="/services">
              All services
            </Link>
          </div>
          <div className="offer-grid">
            <MarketingOffers />
          </div>
          <VideoOffers />
        </div>
      </section>
      <CampaignPlanner />
      <section className="clients section" id="clients">
        <div className="wrap">
          <div className="section-heading">
            <h2>Resorts we work with</h2>
            <Link className="text-link" href="/clients">
              View our work
            </Link>
          </div>
          <div className="client-grid">
            <article className="property">
              <div className="picture clouds" aria-hidden="true"></div>
              <h3>Cloudsview Resort</h3>
              <p>
                We manage the resort’s listings and keep room prices and
                availability consistent across booking sites.
              </p>
            </article>
            <article className="property">
              <div className="picture way" aria-hidden="true"></div>
              <h3>Wayanadway Resort</h3>
              <p>
                We look after the resort’s online listings and the software that
                shares room updates across booking sites.
              </p>
            </article>
          </div>
          <p className="image-note">Resort images are illustrative.</p>
        </div>
      </section>
      <section className="section owner-questions" id="questions">
        <div className="wrap split">
          <div>
            <h2>Questions from hotel owners</h2>
            <p>Have a question about your own property?</p>
            <a
              className="button gold"
              href={bookingEnquiry}
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg aria-hidden="true">
                <use href="#whatsapp" />
              </svg>
              Chat on WhatsApp
            </a>
          </div>
          <div className="questions">
            <details>
              <summary>
                Where will guests see my ads?<span className="plus"></span>
              </summary>
              <p>
                We can advertise on Google, Facebook and Instagram. We can also
                test sponsored placements in ChatGPT where available. We’ll
                suggest where to start based on your location, budget and
                available rooms.
              </p>
            </details>
            <details>
              <summary>
                How much does it cost?<span className="plus"></span>
              </summary>
              <p>
                The fee depends on your room count, the booking sites you use
                and the work you want us to handle. We’ll show our fee and the
                money you spend on ads separately in your quote.
              </p>
            </details>
            <details>
              <summary>
                Can you manage all the booking sites I use?
                <span className="plus"></span>
              </summary>
              <p>
                Yes. We manage listings on MakeMyTrip, Booking.com, Goibibo,
                Agoda, Expedia and other online travel agencies (OTAs). We also
                keep room rates and availability up to date across your booking
                sites.
              </p>
            </details>
            <details>
              <summary>
                What if I only need help on weekdays?
                <span className="plus"></span>
              </summary>
              <p>
                Tell us which dates are usually quiet. We can promote a weekday
                stay and leave your weekend rates alone.
              </p>
            </details>
            <details>
              <summary>
                How will I know if the ads are working?
                <span className="plus"></span>
              </summary>
              <p>
                We compare what you spent with the enquiries your team received
                and the stays you confirmed. Where possible, we match each
                booking to the ad that brought the guest to you.
              </p>
            </details>
          </div>
        </div>
      </section>
    </>
  );
}
