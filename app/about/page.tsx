import type { Metadata } from "next";
import PageIntro from "../components/PageIntro";
import Process from "../components/Process";
import { ContactActions } from "../components/ContactButtons";

export const metadata: Metadata = {
  title: "About",
  description:
    "RevCraft Hospitality combines hospitality knowledge with practical technology — OTA operations, automation, AI and digital presence — for hotels and resorts.",
};

const FOCUS_AREAS = [
  "Practical implementation, not shelfware",
  "OTA and channel manager operations",
  "Guest experience and communication",
  "Applied AI for reviews and messaging",
  "Digital presence, built to convert",
  "Operational efficiency across the stack",
];

const WHY_REVCRAFT = [
  "Hospitality-first",
  "Technology-driven",
  "Automation-focused",
  "OTA-aware",
  "Guest-centric",
  "AI-enabled",
];

export default function AboutPage() {
  return (
    <>
      <PageIntro
        eyebrow="About RevCraft"
        title="Hospitality knowledge, applied through technology."
        description="RevCraft Hospitality is a hospitality technology and operations company — built around what actually moves the needle for a property's day-to-day running."
      />

      <section className="bg-ivory">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 py-20 sm:py-28 grid lg:grid-cols-2 gap-16">
          <div>
            <h2 className="font-display text-2xl text-ink mb-6">What RevCraft focuses on</h2>
            <ul className="space-y-3.5">
              {FOCUS_AREAS.map((item) => (
                <li key={item} className="flex items-start gap-3 text-ink-soft leading-relaxed">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-gold shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-display text-2xl text-ink mb-6">Why properties choose RevCraft</h2>
            <div className="flex flex-wrap gap-2.5">
              {WHY_REVCRAFT.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-gold-dim/40 bg-mist px-4 py-2 text-sm text-ink"
                >
                  {item}
                </span>
              ))}
            </div>
            <p className="mt-8 text-ink-soft leading-relaxed">
              RevCraft doesn&rsquo;t sell a fixed package. Every engagement starts
              from how a specific property actually operates, and builds
              outward from there.
            </p>
          </div>
        </div>
      </section>

      <Process />

      <section className="bg-ivory border-t border-line">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 py-20 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <div className="max-w-lg">
            <h2 className="font-display text-3xl text-ink leading-[1.15]">
              Talk through your property with RevCraft.
            </h2>
          </div>
          <ContactActions />
        </div>
      </section>
    </>
  );
}
