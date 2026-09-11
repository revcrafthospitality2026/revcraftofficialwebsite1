"use client";

import { useState } from "react";
import { ArrowDown } from "lucide-react";
import WeatherHero from "./WeatherHero";
import { BRAND } from "@/lib/constants";
import { openArunChat } from "@/lib/chatBus";
import type { Atmosphere, WeatherReading } from "@/lib/weather";

const ATMOSPHERE_OVERLAY: Record<Atmosphere, string> = {
  sunny: "from-gold/25 via-transparent to-transparent",
  cloudy: "from-pine-2/40 via-transparent to-transparent",
  drizzle: "from-pine-2/50 via-transparent to-transparent",
  rain: "from-pine-2/60 via-transparent to-transparent",
  thunderstorm: "from-charcoal/70 via-pine/30 to-transparent",
  fog: "from-ivory/10 via-transparent to-transparent",
};

export default function Hero() {
  const [atmosphere, setAtmosphere] = useState<Atmosphere>("cloudy");

  const handleReading = (reading: WeatherReading | null) => {
    if (reading) setAtmosphere(reading.atmosphere);
  };

  return (
    <section className="relative overflow-hidden bg-pine text-ivory">
      {/* Base texture: quiet topographic linework, not a stock photo */}
      <svg
        className="absolute inset-0 h-full w-full opacity-[0.14]"
        preserveAspectRatio="xMidYMid slice"
        viewBox="0 0 1200 900"
        aria-hidden
      >
        {Array.from({ length: 14 }).map((_, i) => (
          <path
            key={i}
            d={`M ${-100 + i * 6} 900 C ${250 + i * 30} ${650 - i * 14}, ${650 - i * 10} ${520 - i * 10}, ${1300 - i * 4} ${140 + i * 20}`}
            stroke="var(--color-gold-light)"
            strokeWidth="1"
            fill="none"
          />
        ))}
      </svg>

      {/* Weather-responsive atmosphere layer */}
      <div
        className={`absolute inset-0 bg-gradient-to-br ${ATMOSPHERE_OVERLAY[atmosphere]} transition-colors duration-1000`}
        aria-hidden
      />

      {atmosphere === "fog" && (
        <div
          className="absolute inset-0 bg-gradient-to-t from-ivory/0 via-ivory/[0.06] to-ivory/0 motion-safe:animate-[mist-drift_14s_ease-in-out_infinite]"
          aria-hidden
        />
      )}

      {(atmosphere === "rain" || atmosphere === "drizzle") && (
        <div
          className="pointer-events-none absolute inset-0 overflow-hidden opacity-[0.12]"
          aria-hidden
        >
          <div
            className="absolute -inset-y-1/2 inset-x-0 motion-safe:animate-[drizzle-fall_1.6s_linear_infinite]"
            style={{
              backgroundImage:
                "repeating-linear-gradient(115deg, var(--color-ivory) 0px, var(--color-ivory) 1px, transparent 1px, transparent 46px)",
            }}
          />
        </div>
      )}

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 pt-36 pb-24 sm:pt-44 sm:pb-32">
        <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-14 lg:gap-10 items-end">
          <div className="animate-rise">
            <p className="text-sm text-gold-light/90 mb-5">{BRAND.supportingMessage}</p>
            <h1 className="font-display text-[2.6rem] leading-[1.08] sm:text-6xl sm:leading-[1.06] max-w-2xl text-mist">
              Technology built for modern hospitality.
            </h1>
            <p className="mt-7 max-w-md text-[1.05rem] leading-relaxed text-ivory/75">
              From OTA distribution and channel management to AI-powered guest
              engagement and hospitality automation, RevCraft helps hotels and
              resorts operate smarter.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href="#services"
                className="rounded-full bg-gold px-7 py-3.5 text-[0.95rem] font-medium text-pine hover:bg-gold-light transition-colors"
              >
                Explore Services
              </a>
              <button
                type="button"
                onClick={openArunChat}
                className="rounded-full border border-ivory/25 px-7 py-3.5 text-[0.95rem] font-medium text-ivory hover:border-gold-light hover:text-gold-light transition-colors"
              >
                Talk to RevCraft
              </button>
            </div>
          </div>

          <div className="animate-rise [animation-delay:150ms]">
            <div className="relative rounded-[1.75rem] border border-gold-dim/25 bg-gradient-to-br from-pine-2 via-pine to-charcoal p-6 sm:p-7 overflow-hidden">
              <svg
                className="absolute -right-10 -top-10 h-40 w-40 opacity-30"
                viewBox="0 0 100 100"
                aria-hidden
              >
                <circle cx="50" cy="50" r="49" fill="none" stroke="var(--color-gold)" strokeWidth="0.6" />
                <circle cx="50" cy="50" r="36" fill="none" stroke="var(--color-gold)" strokeWidth="0.6" />
              </svg>
              <p className="relative text-xs uppercase tracking-[0.14em] text-gold-light/70">
                Live conditions
              </p>
              <p className="relative font-display text-lg text-mist mt-1 mb-5">
                Where RevCraft operates
              </p>
              <div className="relative">
                <WeatherHero onReading={handleReading} />
              </div>
              <p className="relative mt-5 text-xs text-ivory/45 leading-relaxed">
                Live weather, sourced from Open-Meteo — a small sign that the
                data behind this site is real, the same way OTA rates and
                availability stay live across your channels.
              </p>
            </div>
          </div>
        </div>

        <a
          href="#services"
          className="mt-20 hidden sm:inline-flex items-center gap-2 text-xs text-ivory/50 hover:text-gold-light transition-colors"
        >
          <ArrowDown size={14} aria-hidden />
          Scroll to explore
        </a>
      </div>
    </section>
  );
}
