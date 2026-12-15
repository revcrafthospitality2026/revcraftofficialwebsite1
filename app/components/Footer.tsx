import LeadPopup from "@/app/components/LeadPopup";
import Link from "next/link";
import { Phone, Mail, MessageCircle, MapPin } from "lucide-react";
import { BRAND, CONTACT, FOOTER_LINKS } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="bg-pine text-ivory">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 pt-20 pb-28 lg:pb-16">
        <div className="grid sm:grid-cols-[1.3fr_1fr_1fr] gap-12">
          <div>
            <p className="font-display text-xl text-mist">{BRAND.name}</p>
            <p className="mt-3 text-sm text-ivory/60 leading-relaxed max-w-xs">
              Hospitality technology, automation and AI — built for hotels and
              resorts that want fewer manual channels and clearer guest
              insight.
            </p>
          </div>

          <div>
            <p className="text-xs uppercase tracking-wide text-ivory/40 mb-4">Site</p>
            <ul className="space-y-2.5">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-ivory/75 hover:text-gold-light transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
              <li><LeadPopup /></li>
            </ul>
          </div>

          <div>
            <p className="text-xs uppercase tracking-wide text-ivory/40 mb-4">Contact</p>
            <ul className="space-y-2.5 text-sm text-ivory/75">
              <li>
                <a href={CONTACT.phoneTel} className="hover:text-gold-light transition-colors inline-flex items-center gap-2">
                  <Phone size={14} aria-hidden /> {CONTACT.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer" className="hover:text-gold-light transition-colors inline-flex items-center gap-2">
                  <MessageCircle size={14} aria-hidden /> WhatsApp
                </a>
              </li>
              <li>
                <a href={CONTACT.emailHref} className="hover:text-gold-light transition-colors inline-flex items-center gap-2">
                  <Mail size={14} aria-hidden /> {CONTACT.email}
                </a>
              </li>
              <li>
                <a href={CONTACT.mapsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-gold-light transition-colors inline-flex items-center gap-2">
                  <MapPin size={14} aria-hidden /> {CONTACT.locationLabel}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-6 border-t border-line-dark flex flex-col sm:flex-row justify-between gap-3 text-xs text-ivory/40">
          <p>© {new Date().getFullYear()} {BRAND.name}. All rights reserved.</p>
          <p>{BRAND.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
