import { NextResponse } from "next/server";

const labels: Record<number, string> = {
  0: "Clear", 1: "Mainly clear", 2: "Partly cloudy", 3: "Overcast",
  45: "Fog", 48: "Rime fog", 51: "Drizzle", 53: "Drizzle", 55: "Drizzle",
  56: "Freezing drizzle", 57: "Freezing drizzle", 61: "Rain", 63: "Rain",
  65: "Heavy rain", 66: "Freezing rain", 67: "Freezing rain", 71: "Snow",
  73: "Snow", 75: "Heavy snow", 77: "Snow grains", 80: "Rain showers",
  81: "Rain showers", 82: "Heavy rain showers", 85: "Snow showers",
  86: "Snow showers", 95: "Thunderstorm", 96: "Thunderstorm", 99: "Thunderstorm"
};

export async function GET() {
  const lat = process.env.WEATHER_LATITUDE || "11.6854";
  const lon = process.env.WEATHER_LONGITUDE || "75.9911";
  const location = process.env.WEATHER_LOCATION || "Wayanad";
  try {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${encodeURIComponent(lat)}&longitude=${encodeURIComponent(lon)}&current=temperature_2m,weather_code`;
    const response = await fetch(url, { next: { revalidate: 600 } });
    if (!response.ok) throw new Error("Weather API failed");
    const data = await response.json();
    return NextResponse.json({
      temperature: Math.round(data.current.temperature_2m),
      code: data.current.weather_code,
      label: labels[data.current.weather_code] || "Current conditions",
      location
    });
  } catch {
    return NextResponse.json({ error: "Weather unavailable" }, { status: 503 });
  }
}