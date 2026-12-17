"use client";
import { heroScene, places } from "@/lib/heroWeather";
import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import {
  ChevronDown,
  Cloud,
  CloudFog,
  CloudLightning,
  CloudMoon,
  CloudRain,
  CloudSun,
  Info,
  Moon,
  Snowflake,
  Sun,
  Thermometer,
} from "lucide-react";

type Conditions = {
  temperature: number;
  code: number;
  label: string;
  location: string;
  time: string;
  town: string;
  night: boolean;
};
const refresh = 10 * 60 * 1000;

function WeatherIcon({ code, night }: Conditions) {
  if (code === 0) return night ? <Moon /> : <Sun />;
  if (code === 1 || code === 2) return night ? <CloudMoon /> : <CloudSun />;
  if (code === 3) return <Cloud />;
  if (code === 45) return <CloudFog />;
  if (code === 95) return <CloudLightning />;
  if (code === 73) return <Snowflake />;
  return code < 0 ? <Thermometer /> : <CloudRain />;
}
function useWeather(place: string) {
  const [reading, setReading] = useState<{
    place: string;
    data: Conditions | null;
  }>();
  useEffect(() => {
    let stopped = false;
    let controller: AbortController | undefined;
    let lastRequest = 0;
    async function load() {
      if (document.hidden || Date.now() - lastRequest < 60000) return;
      lastRequest = Date.now();
      controller = new AbortController();
      try {
        const response = await fetch(
          "/api/weather?place=" + place.toLowerCase(),
          { signal: controller.signal },
        );
        if (!response.ok) throw new Error("Weather unavailable");
        const result: Conditions = await response.json();
        if (
          result.location !== place ||
          !Number.isFinite(result.temperature) ||
          !Number.isFinite(Date.parse(result.time))
        )
          throw new Error("Incomplete reading");
        if (!stopped) setReading({ place, data: result });
      } catch {
        if (!stopped) setReading({ place, data: null });
      }
    }
    void load();
    const interval = window.setInterval(load, refresh);
    document.addEventListener("visibilitychange", load);
    return () => {
      stopped = true;
      controller?.abort();
      window.clearInterval(interval);
      document.removeEventListener("visibilitychange", load);
    };
  }, [place]);

  return reading?.place === place ? reading.data : undefined;
}
function Reading({
  data,
  night,
}: {
  data: Conditions | null | undefined;
  night: boolean;
}) {
  if (!data)
    return (
      <span className="weather-status">
        {data === null ? "Unavailable" : "Loading…"}
      </span>
    );

  const time = new Date(data.time).toLocaleTimeString("en-IN", {
    timeZone: "Asia/Kolkata",
    hour: "numeric",
    minute: "2-digit",
  });
  const description =
    data.town +
    " · " +
    data.temperature +
    "°C · " +
    data.label +
    " · Estimate for " +
    time +
    " IST";
  return (
    <span
      className="weather-status"
      title={description}
      aria-label={description}
    >
      <WeatherIcon {...data} night={night} />
      <strong>{data.temperature}°C</strong>
      <span className="weather-detail">{data.label}</span>
    </span>
  );
}
export function LiveWeather({ children }: { children: ReactNode }) {
  const [showSource, setShowSource] = useState(false);
  const [place, setPlace] = useState("Wayanad");
  const data = useWeather(place);
  const [now, setNow] = useState<Date>();
  useEffect(() => {
    const tick = () => setNow(new Date());
    const start = window.setTimeout(tick, 0);
    const timer = window.setInterval(tick, 60000);
    document.addEventListener("visibilitychange", tick);
    return () => {
      window.clearTimeout(start);
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", tick);
    };
  }, []);
  const key = place.toLowerCase() as keyof typeof places;
  const scene = heroScene(places[key], data?.code ?? -1, now);
  const file = "/" + key + scene.suffix;
  const style = {
    "--scene": "url(" + file + ".webp)",
    "--compact": "url(" + file + (scene.suffix ? "" : "-small") + ".webp)",
  } as CSSProperties;
  return (
    <section
      className="hero"
      id="home"
      style={style}
      data-phase={scene.phase}
      data-sky={scene.sky}
      data-rain={scene.rain}
    >
      <div className="wrap hero-inner">
        <aside
          className="live-weather"
          aria-label="Local weather"
          data-place={place}
        >
          <label className="weather-place">
            <select
              aria-label="Weather location"
              value={place}
              onChange={(e) => setPlace(e.target.value)}
            >
              <option>Coorg</option>
              <option>Wayanad</option>
              <option>Ooty</option>
            </select>
            <ChevronDown aria-hidden="true" />
          </label>
          <span role="status">
            <Reading data={data} night={now ? scene.night : !!data?.night} />
          </span>
          <div
            className="weather-info"
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget))
                setShowSource(false);
            }}
            onKeyDown={(e) => {
              if (e.key === "Escape" && showSource) {
                setShowSource(false);
                e.currentTarget.querySelector("button")?.focus();
              }
            }}
          >
            <button
              type="button"
              aria-label="Weather data source"
              aria-expanded={showSource}
              onClick={(e) => {
                e.currentTarget.focus();
                setShowSource((open) => !open);
              }}
            >
              <Info aria-hidden="true" />
            </button>
            {showSource && (
              <div className="weather-source">
                Weather estimates from{" "}
                <a href="https://api.met.no/weatherapi/locationforecast/2.0/documentation">
                  MET Norway
                </a>{" "}
                ·{" "}
                <a href="https://creativecommons.org/licenses/by/4.0/">
                  CC BY 4.0
                </a>{" "}
                · Temperatures rounded to °C
              </div>
            )}
          </div>
        </aside>
        {children}
      </div>
    </section>
  );
}
