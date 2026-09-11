import type { Metadata } from "next";
import PageIntro from "../components/PageIntro";
import AIReviewSection from "../components/AIReviewSection";
import { ContactActions } from "../components/ContactButtons";

export const metadata: Metadata = {
  title: "AI Review Management",
  description:
    "How RevCraft's AI reads guest review sentiment and topics, drafts responses, and turns feedback into operational insight.",
};

export default function AIReviewManagementPage() {
  return (
    <>
      <PageIntro
        eyebrow="AI Review Management"
        title="What guests say, organized into what to do next."
        description="Every review carries information your team can act on — if someone has time to read all of them closely. RevCraft's AI does that reading, consistently, across every channel."
      />
      <AIReviewSection />
      <section className="bg-ivory border-t border-line">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 py-20 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <div className="max-w-lg">
            <h2 className="font-display text-3xl text-ink leading-[1.15]">
              Curious what this would surface for your property?
            </h2>
          </div>
          <ContactActions />
        </div>
      </section>
    </>
  );
}
