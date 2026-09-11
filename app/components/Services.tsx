import {
  Globe2,
  Waypoints,
  RefreshCw,
  CalendarCheck,
  MonitorSmartphone,
  MessageSquare,
  Sparkles,
  Reply,
  Workflow,
  BrainCircuit,
  LayoutDashboard,
  Compass,
  type LucideIcon,
} from "lucide-react";
import { SERVICES } from "@/lib/constants";

const ICONS: Record<string, LucideIcon> = {
  "ota-management": Globe2,
  "channel-manager": Waypoints,
  "rate-inventory-sync": RefreshCw,
  "booking-engine": CalendarCheck,
  "website-development": MonitorSmartphone,
  "guest-communication": MessageSquare,
  "ai-review-management": Sparkles,
  "automated-review-response": Reply,
  "workflow-automation": Workflow,
  "ai-hospitality-solutions": BrainCircuit,
  "digital-operations": LayoutDashboard,
  "technology-consulting": Compass,
};

export default function Services() {
  const [left, right] = [
    SERVICES.filter((_, i) => i % 2 === 0),
    SERVICES.filter((_, i) => i % 2 === 1),
  ];

  return (
    <section id="services" className="bg-ivory scroll-mt-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-24 sm:py-32">
        <div className="max-w-xl">
          <h2 className="font-display text-4xl sm:text-[2.75rem] leading-[1.12] text-ink">
            Every operational thread, brought into one craft.
          </h2>
          <p className="mt-5 text-ink-soft leading-relaxed">
            RevCraft covers the full span between a guest finding your
            property and leaving a review of it — distribution, direct
            booking, communication, and the AI layer that reads what guests
            actually say afterward.
          </p>
        </div>

        <div className="mt-16 grid md:grid-cols-2 md:gap-x-14">
          {[left, right].map((column, colIdx) => (
            <div key={colIdx}>
              {column.map((service) => {
                const Icon = ICONS[service.id] ?? Compass;
                return (
                  <div
                    key={service.id}
                    className="group py-6 border-t border-line first:border-t-0"
                  >
                    <div className="flex items-start gap-4">
                      <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold-dim/40 text-gold-dim group-hover:border-gold group-hover:text-gold transition-colors">
                        <Icon size={17} aria-hidden />
                      </span>
                      <div>
                        <h3 className="font-display text-lg text-ink">{service.title}</h3>
                        <p className="mt-1.5 text-[0.93rem] leading-relaxed text-ink-soft">
                          {service.description}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
