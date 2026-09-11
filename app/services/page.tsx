import type { Metadata } from "next";
import PageIntro from "../components/PageIntro";
import Services from "../components/Services";
import { ContactActions } from "../components/ContactButtons";

export const metadata: Metadata = {
  title: "Services",
  description:
    "OTA management, channel manager operations, booking engines, hospitality websites, guest communication automation and AI review management from RevCraft Hospitality.",
};

export default function ServicesPage() {
  return (
    <>
      <PageIntro
        eyebrow="Services"
        title="Twelve services, one coordinated operation."
        description="Each service below works on its own, but the real value shows up when they're run together — distribution, communication and AI review management pointed at the same picture of your property."
      />
      <Services />
      <section className="bg-ivory border-t border-line">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 py-20 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <div className="max-w-lg">
            <h2 className="font-display text-3xl text-ink leading-[1.15]">
              Not sure which services your property needs first?
            </h2>
            <p className="mt-4 text-ink-soft leading-relaxed">
              That&rsquo;s the audit step — RevCraft reviews your current setup
              before recommending anything.
            </p>
          </div>
          <ContactActions />
        </div>
      </section>
    </>
  );
}
