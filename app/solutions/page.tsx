import type { Metadata } from "next";
import PageIntro from "../components/PageIntro";
import OTASection from "../components/OTASection";
import ReviewWorkflow from "../components/ReviewWorkflow";
import DashboardPreview from "../components/DashboardPreview";
import { ContactActions } from "../components/ContactButtons";

export const metadata: Metadata = {
  title: "Hotel Distribution & Automation",
  description:
    "RevCraft's distribution and automation solutions — OTA management, channel manager operations, rate synchronization, and hospitality workflow automation.",
};

export default function SolutionsPage() {
  return (
    <>
      <PageIntro
        eyebrow="Solutions"
        title="Distribution and automation, working from one control point."
        description="The two solutions most properties start with: getting every OTA channel to agree with each other, and letting the repetitive parts of guest communication run themselves."
      />
      <OTASection />
      <ReviewWorkflow />

      <section className="bg-ivory">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 py-24 sm:py-32 grid lg:grid-cols-[0.9fr_1.1fr] gap-14 items-center">
          <div>
            <h2 className="font-display text-4xl sm:text-[2.75rem] leading-[1.12] text-ink">
              What your team sees.
            </h2>
            <p className="mt-5 text-ink-soft leading-relaxed max-w-md">
              A single operating view across occupancy, rate, OTA sync
              status, guest reviews and open tasks — this is a demo dashboard
              built to show the shape of it, using sample data rather than a
              live property&rsquo;s figures.
            </p>
          </div>
          <DashboardPreview />
        </div>
      </section>

      <section className="bg-ivory border-t border-line">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 py-20 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <div className="max-w-lg">
            <h2 className="font-display text-3xl text-ink leading-[1.15]">
              See how this would look for your property.
            </h2>
          </div>
          <ContactActions />
        </div>
      </section>
    </>
  );
}
