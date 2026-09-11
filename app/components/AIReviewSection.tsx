import { MessageSquare, Sparkles, Tag, Reply, Lightbulb, TrendingUp } from "lucide-react";
import DashboardPreview from "./DashboardPreview";

const PIPELINE = [
  { icon: MessageSquare, title: "Review received", copy: "A new review arrives from any connected channel." },
  { icon: Sparkles, title: "AI sentiment analysis", copy: "Read as positive, negative, or neutral." },
  { icon: Tag, title: "Topic detection", copy: "Matched to what the review is actually about." },
  { icon: Reply, title: "Response generation", copy: "A draft reply prepared from the review's substance." },
  { icon: Lightbulb, title: "Management insight", copy: "Patterns surfaced across reviews, not just one at a time." },
  { icon: TrendingUp, title: "Operational improvement", copy: "Recurring issues become action items for the team." },
];

const TOPICS = ["Cleanliness", "Staff", "Food", "Location", "Rooms", "Service", "Value", "Facilities"];

export default function AIReviewSection() {
  return (
    <section id="ai-reviews" className="bg-ivory scroll-mt-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-24 sm:py-32">
        <div className="max-w-xl">
          <h2 className="font-display text-4xl sm:text-[2.75rem] leading-[1.12] text-ink">
            Turn every guest review into insight.
          </h2>
          <p className="mt-5 text-ink-soft leading-relaxed">
            Reviews arrive faster than any team can read closely. RevCraft&rsquo;s
            AI reads each one for sentiment and topic, then turns that into
            something a general manager can act on.
          </p>
        </div>

        <div className="mt-16 grid lg:grid-cols-[1fr_1.1fr] gap-16">
          <div>
            <ol className="relative">
              {PIPELINE.map((step, i) => (
                <li key={step.title} className="relative pl-14 pb-9 last:pb-0">
                  {i < PIPELINE.length - 1 && (
                    <span className="absolute left-[19px] top-10 bottom-0 w-px bg-line" aria-hidden />
                  )}
                  <span className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-full border border-gold-dim/40 bg-mist text-gold-dim">
                    <step.icon size={17} aria-hidden />
                  </span>
                  <h3 className="font-display text-lg text-ink">{step.title}</h3>
                  <p className="mt-1 text-[0.93rem] text-ink-soft leading-relaxed">{step.copy}</p>
                </li>
              ))}
            </ol>

            <div className="mt-4">
              <p className="text-xs text-ink-soft/70 mb-2.5">Topics the AI recognizes</p>
              <div className="flex flex-wrap gap-2">
                {TOPICS.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-line px-3 py-1.5 text-xs text-ink-soft bg-mist"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:pt-2">
            <DashboardPreview />
          </div>
        </div>
      </div>
    </section>
  );
}
