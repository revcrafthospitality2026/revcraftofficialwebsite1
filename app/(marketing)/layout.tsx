import { Mail } from "lucide-react";
import ScrollDiamond from "@/app/components/ScrollDiamond";
import ChatAgent from "@/app/components/ChatAgent";
import FooterCredits from "@/app/components/FooterCredits";
import LeadPopup from "@/app/components/LeadPopup";
import type { Viewport } from "next";
import Link from "next/link";
import { CONTACT, OFFICE } from "@/lib/constants";
import { Header } from "./Header";
import { Enquiries, WhatsApp } from "./Enquiries";
import "./marketing.css";
import "./owners.css";

export const viewport: Viewport = { themeColor: "#0f241c" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN">
      <body>
        <link
          rel="preload"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
          href="/fraunces-latin-400-normal.woff2"
        />
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="symbols"
          aria-hidden="true"
        >
          <symbol id="logo" viewBox="0 0 58 53">
            <g
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
              stroke="currentColor"
            >
              <path d="M6 32a23 23 0 1 1 46 0M1 34l16-12 17 12m-11-8 12-9 21 17M9 34l8-6 8 6m5-7 5-4 14 11M4 39c16-9 36 7 50-1M9 44c15-7 27 6 40-1M18 49c8-2 14 3 22 0" />
              <circle
                cx="24"
                cy="15"
                r="3.6"
                fill="currentColor"
                stroke="none"
              />
            </g>
          </symbol>
          <symbol id="whatsapp" viewBox="0 0 24 24">
            <path d="m3 21 1.45-5A9.1 9.1 0 1 1 8 19.6L3 21Z" />
            <path
              fill="currentColor"
              stroke="none"
              d="M8.6 7.1c-.4 0-1.7.9-1.7 2.7s2.3 4.8 4.4 6.1c2.6 1.5 4.4 1.6 5.5.5.6-.7.8-1.6.7-1.9-.1-.3-2.6-1.5-2.9-1.4-.3.1-.9 1.3-1.3 1.3-.4 0-3.2-1.5-3.7-3.1-.1-.3 1-1.1 1-1.5s-.9-2.4-1.1-2.6c-.2-.2-.6-.1-.9-.1Z"
            />
          </symbol>
          <symbol id="phone" viewBox="0 0 24 24">
            <path d="M5 3h3l2 5-2.5 2.4c1.2 2.8 3.3 4.9 6.1 6.1L16 14l5 2v3a2 2 0 0 1-2 2C11.3 21 3 12.7 3 5a2 2 0 0 1 2-2Z" />
          </symbol>
          <symbol id="pin" viewBox="0 0 24 24">
            <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
            <circle cx="12" cy="10" r="2.7" />
          </symbol>
          <symbol id="booking" viewBox="0 0 32 32">
            <rect x="3" y="6" width="26" height="23" rx="3" />
            <path d="M10 3v6m12-6v6M3 13h26M11 21l3.5 3.5L22 17" />
          </symbol>
          <symbol id="direct" viewBox="0 0 32 32">
            <rect x="3" y="4" width="26" height="20" rx="2" />
            <path d="M16 24v5m-6 0h12M9 19v-5m5 5v-9m5 9v-6m5 6V8" />
          </symbol>
          <symbol id="reviews" viewBox="0 0 32 32">
            <path d="M23 13v6a4 4 0 0 1-4 4h-8l-7 5V11a4 4 0 0 1 4-4h8M10 14h5m-5 4h8M24 2l2.1 5 4.9 2-4.9 2.1-2.1 5-2-5-5-2.1 5-2Z" />
          </symbol>
          <symbol id="search" viewBox="0 0 32 32">
            <circle cx="13.5" cy="13.5" r="10.5" />
            <path d="m21 21 8 8M8 15l4-4 3 3 4-5" />
          </symbol>
          <symbol id="film" viewBox="0 0 32 32">
            <rect x="3" y="4" width="26" height="24" rx="5" />
            <path d="M3 11h26M10 4l4 7m4-7 4 7m-9 4v9l8-4.5Z" />
          </symbol>
          <symbol id="chat" viewBox="0 0 32 32">
            <path d="M9 25H7a4 4 0 0 1-4-4V8a4 4 0 0 1 4-4h18a4 4 0 0 1 4 4v13a4 4 0 0 1-4 4H16l-7 5Z" />
            <path d="M9 11h14M9 17h9" />
          </symbol>
          <symbol id="channels" viewBox="0 0 32 32">
            <circle cx="16" cy="6.5" r="4.5" />
            <rect x="2" y="21" width="10" height="8" rx="2" />
            <rect x="20" y="21" width="10" height="8" rx="2" />
            <path d="M16 11v5m-9 5v-5h18v5" />
          </symbol>
          <symbol id="web" viewBox="0 0 32 32">
            <rect x="2.5" y="4" width="27" height="24" rx="3" />
            <path d="M3 11h26M7 7.5h1m3 0h1M8 22l6-6 4 4 3-3 4 5" />
          </symbol>
        </svg>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Header />
        <Enquiries>
          <main id="main">{children}</main>
          <footer>
            <div className="footer-landscape">
              <div className="wrap footer-inner">
                <div className="footer-brand">
                  <Link className="brand" href="/">
                    <svg aria-hidden="true">
                      <use href="#logo" />
                    </svg>
                    <span>
                      RevCraft<small>Hospitality</small>
                    </span>
                  </Link>
                  <LeadPopup />
                </div>
                <div className="footer-contact">
                  <h2>Get in touch</h2>
                  <a href={CONTACT.phoneTel}>
                    <svg aria-hidden="true">
                      <use href="#phone" />
                    </svg>
                    {CONTACT.phoneDisplay}
                  </a>
                  <WhatsApp>
                    <svg aria-hidden="true">
                      <use href="#whatsapp" />
                    </svg>
                    Chat on WhatsApp
                  </WhatsApp>
                  <a className="footer-email" href={CONTACT.emailHref}>
                    <Mail aria-hidden="true" />
                    <span>{CONTACT.email}</span>
                  </a>
                </div>
                <div className="footer-office">
                  <h2>Registered office</h2>
                  <address>
                    {OFFICE.streetAddress}
                    <br />
                    {OFFICE.addressLocality}
                    <br />
                    {OFFICE.addressRegion} {OFFICE.postalCode}, India
                  </address>
                  <a href={CONTACT.mapsUrl} target="_blank" rel="noopener">
                    <svg aria-hidden="true">
                      <use href="#pin" />
                    </svg>
                    Open in Google Maps
                  </a>
                </div>
              </div>
            </div>
            <nav aria-label="Footer" className="wrap foot-nav">
              <div>
                <h2>Hotel marketing</h2>
                <Link href="/services/google-ads-for-hotels">Google Ads</Link>
                <Link href="/services/meta-ads-for-hotels">Meta Ads</Link>
                <Link href="/services/chatgpt-ads-for-hotels">ChatGPT Ads</Link>
              </div>
              <div>
                <h2>Bookings &amp; distribution</h2>
                <Link href="/services/ota-management">OTA management</Link>
                <Link href="/services/channel-management">
                  Channel management
                </Link>
                <Link href="/services/hotel-website-seo">
                  Hotel websites &amp; SEO
                </Link>
              </div>
              <div>
                <h2>Destinations</h2>
                <Link href="/destinations/coorg">Coorg hotel marketing</Link>
                <Link href="/destinations/wayanad">
                  Wayanad hotel marketing
                </Link>
                <Link href="/destinations/ooty">Ooty hotel marketing</Link>
              </div>
              <div>
                <h2>RevCraft</h2>
                <Link href="/solutions">Solutions &amp; chat</Link>
                <Link href="/ai-review-management">AI review demo</Link>
                <Link href="/contact">Contact us</Link>
                <Link href="/guides/wayanad-resort-marketing">
                  Wayanad marketing guide
                </Link>
              </div>
            </nav>
            <div className="wrap">
              <FooterCredits />
            </div>
          </footer>
        </Enquiries>
        <ScrollDiamond />
        <ChatAgent />
      </body>
    </html>
  );
}
