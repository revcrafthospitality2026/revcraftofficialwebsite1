import { NextRequest, NextResponse } from "next/server";
import { describeWeatherCode } from "@/lib/weather";
import { SITE_URL } from "@/lib/site.mjs";

// Representative towns for these hill regions. Visitors never supply coordinates.
const places = {
  coorg: { name: "Coorg", town: "Madikeri", lat: 12.4244, lon: 75.7382 },
  wayanad: { name: "Wayanad", town: "Kalpetta", lat: 11.6087, lon: 76.0834 },
  ooty: { name: "Ooty", town: "Ooty", lat: 11.4102, lon: 76.695 },
};
type Period = {
  time: string;
  data: {
    instant: { details: { air_temperature: number } };
    next_1_hours?: { summary: { symbol_code: string } };
    next_6_hours?: { summary: { symbol_code: string } };
  };
};

// Keep the existing /api/weather response fields and WMO-style weather codes.
function conditionCode(symbol: string) {
  if (symbol.includes("thunder")) return 95;
  if (symbol.includes("snow") || symbol.includes("sleet")) return 73;
  if (symbol.includes("rainshowers")) return 81;
  if (symbol.includes("heavyrain")) return 65;
  if (symbol.includes("lightrain")) return 61;
  if (symbol.includes("rain")) return 63;
  if (symbol.includes("fog")) return 45;
  if (symbol.includes("partlycloudy")) return 2;
  if (symbol.includes("cloudy")) return 3;
  if (symbol.includes("fair")) return 1;
  if (symbol.includes("clearsky")) return 0;
  return -1;
}

export async function GET(request: NextRequest) {
  const key =
    request.nextUrl.searchParams.get("place")?.toLowerCase() ?? "wayanad";
  if (!Object.hasOwn(places, key))
    return NextResponse.json({ error: "Unknown destination" }, { status: 400 });
  const place = places[key as keyof typeof places];
  const custom = !request.nextUrl.searchParams.has("place");
  const lat =
    custom && process.env.WEATHER_LATITUDE
      ? Number(process.env.WEATHER_LATITUDE)
      : place.lat;
  const lon =
    custom && process.env.WEATHER_LONGITUDE
      ? Number(process.env.WEATHER_LONGITUDE)
      : place.lon;
  const name = (custom && process.env.WEATHER_LOCATION) || place.name;
  try {
    const url = new URL(
      "https://api.met.no/weatherapi/locationforecast/2.0/compact",
    );
    url.searchParams.set("lat", String(Number(lat.toFixed(4))));
    url.searchParams.set("lon", String(Number(lon.toFixed(4))));
    const response = await fetch(url, {
      headers: {
        "User-Agent": "RevCraftHospitality/1.0 " + SITE_URL + "/contact",
      },
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(20000),
    });
    if (!response.ok) throw new Error("Weather service unavailable");
    const { properties } = await response.json();
    const periods: Period[] = properties.timeseries;
    const now = Date.now();
    const period = periods.find(
      (p) =>
        Math.abs(now - Date.parse(p.time)) < 3600000 &&
        Date.parse(p.time) <= now,
    );
    const temp = period?.data.instant.details.air_temperature;
    if (!period || typeof temp !== "number" || !Number.isFinite(temp))
      throw new Error("Current hour unavailable");
    const symbol =
      (period.data.next_1_hours ?? period.data.next_6_hours)?.summary
        .symbol_code ?? "";
    const code = conditionCode(symbol);
    const label =
      code < 0 ? "Temperature" : describeWeatherCode(code).condition;
    return NextResponse.json(
      {
        temperature: Math.round(temp),
        code,
        label,
        location: name,
        town:
          custom &&
          (process.env.WEATHER_LATITUDE || process.env.WEATHER_LONGITUDE)
            ? name
            : place.town,
        time: period.time,
        night: symbol.endsWith("_night"),
      },
      { headers: { "Cache-Control": "public, max-age=60, s-maxage=300" } },
    );
  } catch (error) {
    console.warn(
      "Weather request failed",
      key,
      error instanceof Error ? error.message : "No data",
    );
    return NextResponse.json(
      { error: "Weather unavailable" },
      { status: 503, headers: { "Cache-Control": "no-store" } },
    );
  }
}
