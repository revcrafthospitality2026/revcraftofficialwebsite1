import { OTA_PLATFORMS } from "@/lib/constants";

const CAPABILITIES = [
  "Rate synchronization across every connected channel",
  "Availability synchronization, updated in near real time",
  "Centralized inventory management from one control point",
  "Channel manager configuration and day-to-day operation",
  "Booking flow oversight from inquiry to confirmation",
  "Reduced manual re-entry across OTA extranets",
  "Fewer distribution errors and rate mismatches",
  "One centralized view instead of many logins",
];

export default function OTASection() {
  const radius = 128;
  const center = 150;
  const nodes = OTA_PLATFORMS.map((ota, i) => {
    const angle = (i / OTA_PLATFORMS.length) * Math.PI * 2 - Math.PI / 2;
    return {
      name: ota.name,
      x: center + radius * Math.cos(angle),
      y: center + radius * Math.sin(angle),
    };
  });

  return (
    <section className="bg-pine text-ivory">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-24 sm:py-32 grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="font-display text-4xl sm:text-[2.75rem] leading-[1.12] text-mist">
            One system. Every channel.
          </h2>
          <p className="mt-5 text-ivory/70 leading-relaxed max-w-md">
            Distribution breaks down when rates and availability live in too
            many places at once. RevCraft centralizes that operation, so one
            update reaches every channel the same way.
          </p>

          <ul className="mt-9 space-y-3">
            {CAPABILITIES.map((c) => (
              <li key={c} className="flex items-start gap-3 text-[0.93rem] text-ivory/80">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-gold shrink-0" />
                {c}
              </li>
            ))}
          </ul>

          <p className="mt-8 text-xs text-ivory/45 leading-relaxed max-w-md">
            OTA platforms commonly managed by hospitality businesses include
            those referenced in the diagram. RevCraft does not claim official
            partnerships with these platforms unless specific integrations
            are configured for a given property.
          </p>
        </div>

        <div className="flex justify-center">
          <svg viewBox="0 0 300 300" className="w-full max-w-sm" role="img" aria-label="RevCraft at the center of connected OTA channels">
            {nodes.map((n, i) => (
              <line
                key={i}
                x1={center}
                y1={center}
                x2={n.x}
                y2={n.y}
                stroke="var(--color-gold-dim)"
                strokeWidth="1"
                opacity="0.5"
              />
            ))}

            <circle cx={center} cy={center} r="46" fill="var(--color-pine-2)" stroke="var(--color-gold)" strokeWidth="1.5" />
            <text
              x={center}
              y={center + 5}
              textAnchor="middle"
              fill="var(--color-gold-light)"
              fontSize="13"
              fontFamily="var(--font-display)"
            >
              RevCraft
            </text>

            {nodes.map((n, i) => (
              <g key={i}>
                <circle cx={n.x} cy={n.y} r="4" fill="var(--color-gold)" />
                <text
                  x={n.x}
                  y={n.y + (n.y > center ? 18 : -12)}
                  textAnchor="middle"
                  fill="var(--color-ivory)"
                  fillOpacity="0.85"
                  fontSize="11"
                >
                  {n.name}
                </text>
              </g>
            ))}
          </svg>
        </div>
      </div>
    </section>
  );
}
