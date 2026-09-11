import { ArrowRight, DoorClosed, Send, MessageCircleHeart, Star, Sparkles, Reply, LayoutDashboard } from "lucide-react";

const WORKFLOW = [
  { icon: DoorClosed, label: "Checkout" },
  { icon: Send, label: "Automated message" },
  { icon: MessageCircleHeart, label: "Feedback" },
  { icon: Star, label: "Review" },
  { icon: Sparkles, label: "AI analysis" },
  { icon: Reply, label: "Response" },
  { icon: LayoutDashboard, label: "Management dashboard" },
];

const AUTOMATIONS = [
  { trigger: "Guest inquiry", action: "AI response" },
  { trigger: "Checkout", action: "Review request" },
  { trigger: "New booking", action: "Notification" },
  { trigger: "OTA reservation", action: "Centralized system" },
  { trigger: "Negative review", action: "Management alert" },
];

export default function ReviewWorkflow() {
  return (
    <section className="bg-charcoal text-ivory">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-24 sm:py-32">
        <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2">
          <h2 className="font-display text-4xl sm:text-[2.75rem] leading-[1.12] text-mist">
            From checkout to insight, automatically.
          </h2>
          <span className="rounded-full border border-gold-dim/40 px-3 py-1 text-xs text-gold-light/80">
            Workflow concept
          </span>
        </div>
        <p className="mt-5 max-w-md text-ivory/70 leading-relaxed">
          A guest checking out can, on its own, become a feedback request,
          a review, and a management-ready insight — without anyone
          chasing it manually.
        </p>

        <div className="mt-16 overflow-x-auto">
          <div className="flex items-center gap-2 min-w-[820px] lg:min-w-0">
            {WORKFLOW.map((step, i) => (
              <div key={step.label} className="flex items-center gap-2 flex-1">
                <div className="flex flex-col items-center gap-2.5 text-center flex-1">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full border border-gold-dim/40 bg-charcoal-2 text-gold-light">
                    <step.icon size={19} aria-hidden />
                  </span>
                  <span className="text-xs text-ivory/75 max-w-[6.5rem] leading-tight">{step.label}</span>
                </div>
                {i < WORKFLOW.length - 1 && (
                  <ArrowRight size={16} className="text-gold-dim/60 shrink-0 -mt-6" aria-hidden />
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-24 rule-dark" />

        <div className="mt-16">
          <h3 className="font-display text-2xl text-mist mb-8">
            Hospitality automation, in practice
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {AUTOMATIONS.map((a) => (
              <div
                key={a.trigger}
                className="rounded-xl border border-line-dark bg-charcoal-2 px-4 py-5"
              >
                <p className="text-sm text-ivory/60">{a.trigger}</p>
                <div className="mt-2 flex items-center gap-2 text-gold-light">
                  <ArrowRight size={14} aria-hidden />
                  <p className="text-[0.95rem] font-medium">{a.action}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
