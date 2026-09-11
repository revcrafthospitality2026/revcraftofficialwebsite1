"use client";

import { useEffect, useState } from "react";
import {
  Sun,
  Cloud,
  CloudSun,
  CloudDrizzle,
  CloudRain,
  CloudLightning,
  CloudFog,
  Snowflake,
  type LucideIcon,
} from "lucide-react";
import {
  DEFAULT_LOCATION,
  fetchCurrentWeather,
  type WeatherReading,
  type IconKey,
} from "@/lib/weather";

const ICONS: Record<IconKey, LucideIcon> = {
  sun: Sun,
  "cloud-sun": CloudSun,
  cloud: Cloud,
  "cloud-drizzle": CloudDrizzle,
  "cloud-rain": CloudRain,
  "cloud-lightning": CloudLightning,
  "cloud-fog": CloudFog,
  snowflake: Snowflake,
};

type Status = "loading" | "ready" | "error";

export default function WeatherHero({
  onReading,
}: {
  onReading?: (reading: WeatherReading | null) => void;
}) {
  const [status, setStatus] = useState<Status>("loading");
  const [reading, setReading] = useState<WeatherReading | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    let cancelled = false;

    fetchCurrentWeather(
      DEFAULT_LOCATION.latitude,
      DEFAULT_LOCATION.longitude,
      controller.signal
    ).then((result) => {
      if (cancelled) return;
      setReading(result);
      setStatus(result ? "ready" : "error");
      onReading?.(result);
    });

    return () => {
      cancelled = true;
      controller.abort();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const Icon = reading ? ICONS[reading.icon] : Cloud;

  return (
    <div
      className="w-full rounded-2xl border border-gold-dim/30 bg-pine-2/70 backdrop-blur-md px-5 py-4 shadow-soft"
      role="status"
      aria-live="polite"
    >
      {status === "loading" && (
        <div className="flex items-center gap-3 animate-pulse">
          <div className="h-9 w-9 rounded-full bg-gold-dim/30" />
          <div className="flex-1 space-y-2">
            <div className="h-3 w-24 rounded bg-ivory/15" />
            <div className="h-2.5 w-32 rounded bg-ivory/10" />
          </div>
        </div>
      )}

      {status === "error" && (
        <div className="flex items-center gap-3 text-ivory/70">
          <Cloud size={22} className="shrink-0 text-gold-light/70" aria-hidden />
          <div className="text-sm">
            <p className="text-ivory/85">Weather unavailable</p>
            <p className="text-xs text-ivory/55">{DEFAULT_LOCATION.name}</p>
          </div>
        </div>
      )}

      {status === "ready" && reading && (
        <div className="flex items-center gap-3">
          <Icon size={26} className="shrink-0 text-gold-light" aria-hidden />
          <div>
            <p className="text-ivory text-[0.95rem] leading-tight">
              <span className="font-display text-xl align-middle mr-1">
                {reading.temperatureC}°C
              </span>
              <span className="text-ivory/70 text-sm">· {reading.condition}</span>
            </p>
            <p className="text-xs text-ivory/55 mt-0.5">{DEFAULT_LOCATION.name}</p>
          </div>
        </div>
      )}
    </div>
  );
}
