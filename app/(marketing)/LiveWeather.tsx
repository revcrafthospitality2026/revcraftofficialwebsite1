"use client";
import { heroScene, places } from "@/lib/heroWeather";
import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import {
  MapPin,
  Check,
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
const destinations = [
  { ...places.coorg, state: "Karnataka" },
  { ...places.wayanad, state: "Kerala" },
  { ...places.ooty, state: "Tamil Nadu" },
];

function LocationPicker({
  place,
  onChange,
}: {
  place: string;
  onChange: (name: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    function outside(e: PointerEvent) {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [open]);
  function close() {
    setOpen(false);
    trigger.current?.focus();
  }
  return (
    <div
      className="weather-picker"
      ref={root}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          e.preventDefault();
          close();
          return;
        }
        if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
        e.preventDefault();
        setOpen(true);
        const step = e.key === "ArrowDown" ? 1 : -1;
        requestAnimationFrame(() => {
          const items = Array.from(
            list.current?.querySelectorAll("button") ?? [],
          );
          if (!items.length) return;
          const i = items.findIndex((el) => el === document.activeElement);
          items[
            i < 0
              ? step === 1
                ? 0
                : items.length - 1
              : (i + step + items.length) % items.length
          ].focus();
        });
      }}
    >
      <button
        type="button"
        className="weather-place"
        ref={trigger}
        aria-label={"Weather location, " + place}
        aria-expanded={open}
        aria-controls="weather-choices"
        onClick={(e) => {
          e.currentTarget.focus();
          setOpen((v) => !v);
        }}
      >
        <MapPin aria-hidden="true" />
        {place}
        <ChevronDown aria-hidden="true" />
      </button>
      <div
        hidden={!open}
        id="weather-choices"
        role="group"
        aria-label="Choose location"
        ref={list}
      >
        <small>Choose location</small>
        {destinations.map(({ name, state }) => (
          <button
            type="button"
            key={name}
            aria-pressed={name === place}
            onClick={() => {
              onChange(name);
              close();
            }}
          >
            <span
              className="weather-thumb"
              aria-hidden="true"
              style={{
                backgroundImage: "url(/" + name.toLowerCase() + "-day.webp)",
              }}
            />
            <span>
              {name}
              <span className="weather-state">{state}</span>
            </span>
            {name === place && <Check aria-hidden="true" />}
          </button>
        ))}
      </div>
    </div>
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
          <LocationPicker place={place} onChange={setPlace} />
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
