"use client";

import { AreaChart, Area, ResponsiveContainer, YAxis } from "recharts";
import { Bell, CalendarDays, CheckSquare, Home, MessageSquare } from "lucide-react";

const OCCUPANCY_TREND = [
  { day: "Mon", value: 64 },
  { day: "Tue", value: 69 },
  { day: "Wed", value: 71 },
  { day: "Thu", value: 78 },
  { day: "Fri", value: 88 },
  { day: "Sat", value: 94 },
  { day: "Sun", value: 82 },
];

const OTA_STATUS: { name: string; status: "Synced" | "Pending" }[] = [
  { name: "Booking.com", status: "Synced" },
  { name: "Expedia", status: "Synced" },
  { name: "Agoda", status: "Pending" },
  { name: "Airbnb", status: "Synced" },
];

const REVIEWS: { guest: string; topic: string; sentiment: "Positive" | "Negative" | "Neutral" }[] = [
  { guest: "S. Nair", topic: "Staff", sentiment: "Positive" },
  { guest: "R. Menon", topic: "Rooms", sentiment: "Negative" },
  { guest: "A. Krishnan", topic: "Food", sentiment: "Neutral" },
];

const SENTIMENT_COLOR: Record<string, string> = {
  Positive: "text-emerald-700 bg-emerald-50 border-emerald-200",
  Negative: "text-rose-700 bg-rose-50 border-rose-200",
  Neutral: "text-ink-soft bg-ivory border-line",
};

const TASKS = [
  "Respond to 2 new guest reviews",
  "Confirm weekend rate parity across channels",
  "Review negative-feedback alert — Rooms",
];

export default function DashboardPreview() {
  return (
    <div className="rounded-2xl border border-line bg-mist shadow-soft overflow-hidden">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5 bg-ivory/60">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-line" />
          <span className="h-2.5 w-2.5 rounded-full bg-line" />
          <span className="h-2.5 w-2.5 rounded-full bg-line" />
          <span className="ml-3 text-sm text-ink-soft">RevCraft operations dashboard</span>
        </div>
        <span className="rounded-full border border-gold-dim/40 px-2.5 py-1 text-[0.7rem] text-gold-dim">
          Demo dashboard · sample data
        </span>
      </div>

      <div className="flex">
        <div className="hidden sm:flex w-14 flex-col items-center gap-5 border-r border-line py-6 text-ink-soft/50">
          <Home size={17} aria-hidden />
          <CalendarDays size={17} aria-hidden />
          <MessageSquare size={17} aria-hidden />
          <Bell size={17} aria-hidden />
          <CheckSquare size={17} aria-hidden />
        </div>

        <div className="flex-1 p-5 sm:p-6 space-y-6">
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: "Occupancy", value: "82%" },
              { label: "ADR", value: "₹6,450" },
              { label: "Availability", value: "14 rooms" },
            ].map((tile) => (
              <div key={tile.label} className="rounded-xl border border-line bg-ivory/50 px-3.5 py-3">
                <p className="text-[0.68rem] uppercase tracking-wide text-ink-soft/70">
                  {tile.label}
                </p>
                <p className="font-display text-xl text-ink mt-1">{tile.value}</p>
              </div>
            ))}
          </div>

          <div>
            <p className="text-xs text-ink-soft/70 mb-1.5">7-day occupancy trend</p>
            <div className="h-20">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={OCCUPANCY_TREND} margin={{ top: 4, right: 0, bottom: 0, left: 0 }}>
                  <defs>
                    <linearGradient id="occGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#c6a15b" stopOpacity={0.45} />
                      <stop offset="100%" stopColor="#c6a15b" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <YAxis hide domain={[50, 100]} />
                  <Area
                    type="monotone"
                    dataKey="value"
                    stroke="#8a7042"
                    strokeWidth={2}
                    fill="url(#occGradient)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            <div>
              <p className="text-xs text-ink-soft/70 mb-2">OTA status</p>
              <ul className="space-y-1.5">
                {OTA_STATUS.map((o) => (
                  <li key={o.name} className="flex items-center justify-between text-sm">
                    <span className="text-ink">{o.name}</span>
                    <span
                      className={`flex items-center gap-1.5 text-xs ${
                        o.status === "Synced" ? "text-emerald-700" : "text-amber-700"
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          o.status === "Synced" ? "bg-emerald-600" : "bg-amber-600"
                        }`}
                      />
                      {o.status}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-xs text-ink-soft/70 mb-2">Guest reviews</p>
              <ul className="space-y-1.5">
                {REVIEWS.map((r) => (
                  <li key={r.guest} className="flex items-center justify-between text-sm">
                    <span className="text-ink">
                      {r.guest} <span className="text-ink-soft/60">· {r.topic}</span>
                    </span>
                    <span
                      className={`rounded-full border px-2 py-0.5 text-[0.68rem] ${SENTIMENT_COLOR[r.sentiment]}`}
                    >
                      {r.sentiment}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div>
            <p className="text-xs text-ink-soft/70 mb-2">Tasks</p>
            <ul className="space-y-1.5">
              {TASKS.map((t) => (
                <li key={t} className="flex items-center gap-2.5 text-sm text-ink">
                  <span className="h-3.5 w-3.5 rounded-[4px] border border-gold-dim/50 shrink-0" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
