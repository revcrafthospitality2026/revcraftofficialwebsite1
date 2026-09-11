import Hero from "./components/Hero";
import Services from "./components/Services";
import OTASection from "./components/OTASection";
import AIReviewSection from "./components/AIReviewSection";
import ReviewWorkflow from "./components/ReviewWorkflow";
import Clients from "./components/Clients";
import Process from "./components/Process";
import { ContactActions } from "./components/ContactButtons";

const WHY_REVCRAFT = [
  "Hospitality-first",
  "Technology-driven",
  "Automation-focused",
  "OTA-aware",
  "Guest-centric",
  "AI-enabled",
];

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <OTASection />
      <AIReviewSection />
      <ReviewWorkflow />
      <Clients />
      <Process />

      <section id="about" className="bg-mist scroll-mt-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 py-24 sm:py-32 grid lg:grid-cols-[1fr_0.8fr] gap-14">
          <div>
            <h2 className="font-display text-4xl sm:text-[2.75rem] leading-[1.12] text-ink max-w-lg">
              Hospitality knowledge, applied through technology.
            </h2>
            <p className="mt-6 text-ink-soft leading-relaxed max-w-lg">
              RevCraft combines practical hospitality experience with focused
              technology implementation — OTA operations, automation, AI and
              digital presence — rather than selling software a property
              never fully adopts. The work is judged by fewer manual channel
              updates, faster guest responses, and reviews that actually get
              acted on.
            </p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-wide text-ink-soft/50 mb-4">
              Why properties choose RevCraft
            </p>
            <div className="flex flex-wrap gap-2.5">
              {WHY_REVCRAFT.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-gold-dim/40 bg-ivory px-4 py-2 text-sm text-ink"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-ivory border-t border-line">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 py-20 sm:py-24 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <div className="max-w-lg">
            <h2 className="font-display text-3xl sm:text-4xl leading-[1.15] text-ink">
              Ready to run one system instead of ten logins?
            </h2>
            <p className="mt-4 text-ink-soft leading-relaxed">
              Tell RevCraft about your property, and we&rsquo;ll walk through where
              automation and AI review management would help first.
            </p>
          </div>
          <ContactActions />
        </div>
      </section>
    </>
  );
}
