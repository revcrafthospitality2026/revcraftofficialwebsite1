"use client";
import { useEffect, useState } from "react";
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
function Reading({ place }: { place: string }) {
  const [data, setData] = useState<Conditions | null | undefined>();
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
        if (!stopped) setData(result);
      } catch {
        if (!stopped) setData(null);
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
      <WeatherIcon {...data} />
      <strong>{data.temperature}°C</strong>
      <span className="weather-detail">{data.label} · {data.humidity}% humidity · {data.wind} km/h wind</span>
    </span>
  );
}
export function LiveWeather() {
  const [showSource, setShowSource] = useState(false);
  const [place, setPlace] = useState("Wayanad");
  return (
    <aside className="live-weather" aria-label="Local weather">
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
        <Reading key={place + refreshKey} place={place} />
      </span>
      <div
        className="weather-info"
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) setShowSource(false);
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
            <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>{" "}
            · Temperatures rounded to °C
          </div>
        )}
      </div>
    </aside>
  );
}
