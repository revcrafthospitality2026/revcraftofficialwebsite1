import type { Metadata } from "next";
import { Phone, Mail, MessageCircle, MapPin } from "lucide-react";
import PageIntro from "../components/PageIntro";
import { CONTACT } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Reach RevCraft Hospitality by phone, WhatsApp, email, or find our location on the map.",
};

const CHANNELS = [
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: CONTACT.whatsappDisplay,
    href: CONTACT.whatsapp,
    external: true,
    cta: "Message on WhatsApp",
  },
  {
    icon: Phone,
    label: "Call",
    value: CONTACT.phoneDisplay,
    href: CONTACT.phoneTel,
    external: false,
    cta: "Call RevCraft",
  },
  {
    icon: Mail,
    label: "Email",
    value: CONTACT.email,
    href: CONTACT.emailHref,
    external: false,
    cta: "Send an email",
  },
  {
    icon: MapPin,
    label: "Location",
    value: CONTACT.locationLabel,
    href: CONTACT.mapsUrl,
    external: true,
    cta: "Open in Google Maps",
  },
];

export default function ContactPage() {
  return (
    <>
      <PageIntro
        eyebrow="Contact"
        title="Talk to RevCraft directly."
        description="No forms to fill out and wait on — every channel below reaches RevCraft directly, or ask Arun in the chat for a quick answer first."
      />

      <section className="bg-ivory">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 py-20 sm:py-28">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {CHANNELS.map((c) => (
              <a
                key={c.label}
                href={c.href}
                target={c.external ? "_blank" : undefined}
                rel={c.external ? "noopener noreferrer" : undefined}
                className="group flex flex-col justify-between rounded-2xl border border-line bg-mist p-6 hover:border-gold transition-colors"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-gold-dim/40 text-gold-dim group-hover:border-gold group-hover:text-gold transition-colors">
                  <c.icon size={19} aria-hidden />
                </span>
                <div className="mt-8">
                  <p className="text-xs text-ink-soft/70">{c.label}</p>
                  <p className="mt-1 font-display text-lg text-ink break-words">{c.value}</p>
                  <p className="mt-3 text-sm text-gold-dim">{c.cta}</p>
                </div>
              </a>
            ))}
          </div>

          <p className="mt-12 max-w-lg text-sm text-ink-soft leading-relaxed">
            RevCraft typically responds fastest over WhatsApp and phone during
            business hours. For anything detailed — a full property audit or
            a proposal — email works well so nothing gets lost.
          </p>
        </div>
      </section>
    </>
  );
}
