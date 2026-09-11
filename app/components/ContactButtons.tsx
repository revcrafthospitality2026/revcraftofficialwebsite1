"use client";

import { Phone, MessageCircle, Mail, MapPin, type LucideIcon } from "lucide-react";
import { CONTACT } from "@/lib/constants";

type Action = {
  key: string;
  label: string;
  href: string;
  icon: LucideIcon;
  external?: boolean;
};

const ACTIONS: Action[] = [
  { key: "whatsapp", label: "WhatsApp", href: CONTACT.whatsapp, icon: MessageCircle, external: true },
  { key: "call", label: "Call", href: CONTACT.phoneTel, icon: Phone },
  { key: "email", label: "Email", href: CONTACT.emailHref, icon: Mail },
  { key: "location", label: "Location", href: CONTACT.mapsUrl, icon: MapPin, external: true },
];

/** Inline row of labeled contact buttons — used on the Contact page, Footer, etc. */
export function ContactActions({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      {ACTIONS.map(({ key, label, href, icon: Icon, external }) => (
        <a
          key={key}
          href={href}
          target={external ? "_blank" : undefined}
          rel={external ? "noopener noreferrer" : undefined}
          className="inline-flex items-center gap-2.5 rounded-full border border-gold-dim/40 bg-mist px-5 py-3 text-sm font-medium text-ink hover:border-gold hover:bg-gold/10 transition-colors"
        >
          <Icon size={17} className="text-gold-dim" aria-hidden />
          {label}
        </a>
      ))}
    </div>
  );
}

/**
 * Global floating contact dock, present on every page.
 * Desktop: compact vertical rail, mid-right edge, icon-only with tooltips.
 * Mobile: slim bottom bar sized for thumbs, safe-area aware, never covers
 * more than a small strip so it doesn't obscure page content.
 */
export default function ContactDock() {
  return (
    <>
      <div
        className="hidden lg:flex fixed right-5 top-1/2 -translate-y-1/2 z-40 flex-col gap-2.5"
        aria-label="Contact RevCraft"
      >
        {ACTIONS.map(({ key, label, href, icon: Icon, external }) => (
          <a
            key={key}
            href={href}
            target={external ? "_blank" : undefined}
            rel={external ? "noopener noreferrer" : undefined}
            aria-label={label}
            title={label}
            className="group relative flex h-11 w-11 items-center justify-center rounded-full border border-gold-dim/35 bg-pine/90 text-ivory shadow-soft backdrop-blur-sm hover:bg-gold hover:text-pine hover:border-gold transition-colors"
          >
            <Icon size={18} aria-hidden />
            <span className="pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded-md bg-pine px-2.5 py-1.5 text-xs text-ivory opacity-0 shadow-soft group-hover:opacity-100 transition-opacity">
              {label}
            </span>
          </a>
        ))}
      </div>

      <div
        className="lg:hidden fixed bottom-0 inset-x-0 z-40 border-t border-gold-dim/25 bg-pine/97 backdrop-blur-sm"
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
        aria-label="Contact RevCraft"
      >
        <div className="grid grid-cols-4">
          {ACTIONS.map(({ key, label, href, icon: Icon, external }) => (
            <a
              key={key}
              href={href}
              target={external ? "_blank" : undefined}
              rel={external ? "noopener noreferrer" : undefined}
              className="flex flex-col items-center gap-1 py-2.5 text-ivory/85 active:bg-ivory/5"
            >
              <Icon size={19} aria-hidden />
              <span className="text-[0.68rem]">{label}</span>
            </a>
          ))}
        </div>
      </div>
    </>
  );
}
