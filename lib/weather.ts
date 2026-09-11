// Weather utilities for the hero widget.
// Uses Open-Meteo (https://open-meteo.com) — free, no API key required.

export type Atmosphere =
  | "sunny"
  | "cloudy"
  | "drizzle"
  | "rain"
  | "thunderstorm"
  | "fog";

export type IconKey =
  | "sun"
  | "cloud-sun"
  | "cloud"
  | "cloud-drizzle"
  | "cloud-rain"
  | "cloud-lightning"
  | "cloud-fog"
  | "snowflake";

export type WeatherReading = {
  temperatureC: number;
  condition: string;
  atmosphere: Atmosphere;
  icon: IconKey;
};

// Default location: Wayanad, Kerala — RevCraft's home region and where
// several client properties operate. This is a fixed business location,
// not the visitor's device location.
export const DEFAULT_LOCATION = {
  name: "Wayanad, Kerala",
  latitude: 11.6854,
  longitude: 76.132,
};

const WEATHER_CODE_MAP: Record<
  number,
  { condition: string; atmosphere: Atmosphere; icon: IconKey }
> = {
  0: { condition: "Clear sky", atmosphere: "sunny", icon: "sun" },
  1: { condition: "Mainly clear", atmosphere: "sunny", icon: "cloud-sun" },
  2: { condition: "Partly cloudy", atmosphere: "cloudy", icon: "cloud-sun" },
  3: { condition: "Overcast", atmosphere: "cloudy", icon: "cloud" },
  45: { condition: "Foggy", atmosphere: "fog", icon: "cloud-fog" },
  48: { condition: "Depositing rime fog", atmosphere: "fog", icon: "cloud-fog" },
  51: { condition: "Light drizzle", atmosphere: "drizzle", icon: "cloud-drizzle" },
  53: { condition: "Drizzle", atmosphere: "drizzle", icon: "cloud-drizzle" },
  55: { condition: "Dense drizzle", atmosphere: "drizzle", icon: "cloud-drizzle" },
  56: { condition: "Freezing drizzle", atmosphere: "drizzle", icon: "cloud-drizzle" },
  57: { condition: "Freezing drizzle", atmosphere: "drizzle", icon: "cloud-drizzle" },
  61: { condition: "Light rain", atmosphere: "rain", icon: "cloud-rain" },
  63: { condition: "Rain", atmosphere: "rain", icon: "cloud-rain" },
  65: { condition: "Heavy rain", atmosphere: "rain", icon: "cloud-rain" },
  66: { condition: "Freezing rain", atmosphere: "rain", icon: "cloud-rain" },
  67: { condition: "Heavy freezing rain", atmosphere: "rain", icon: "cloud-rain" },
  71: { condition: "Light snow", atmosphere: "cloudy", icon: "snowflake" },
  73: { condition: "Snow", atmosphere: "cloudy", icon: "snowflake" },
  75: { condition: "Heavy snow", atmosphere: "cloudy", icon: "snowflake" },
  77: { condition: "Snow grains", atmosphere: "cloudy", icon: "snowflake" },
  80: { condition: "Light showers", atmosphere: "rain", icon: "cloud-rain" },
  81: { condition: "Showers", atmosphere: "rain", icon: "cloud-rain" },
  82: { condition: "Heavy showers", atmosphere: "rain", icon: "cloud-rain" },
  85: { condition: "Snow showers", atmosphere: "cloudy", icon: "snowflake" },
  86: { condition: "Heavy snow showers", atmosphere: "cloudy", icon: "snowflake" },
  95: { condition: "Thunderstorm", atmosphere: "thunderstorm", icon: "cloud-lightning" },
  96: { condition: "Thunderstorm with hail", atmosphere: "thunderstorm", icon: "cloud-lightning" },
  99: { condition: "Thunderstorm with hail", atmosphere: "thunderstorm", icon: "cloud-lightning" },
};

export function describeWeatherCode(code: number) {
  return WEATHER_CODE_MAP[code] ?? { condition: "Weather unavailable", atmosphere: "cloudy" as Atmosphere, icon: "cloud" as IconKey };
}

export async function fetchCurrentWeather(
  latitude = DEFAULT_LOCATION.latitude,
  longitude = DEFAULT_LOCATION.longitude,
  signal?: AbortSignal
): Promise<WeatherReading | null> {
  try {
    const url = new URL("https://api.open-meteo.com/v1/forecast");
    url.searchParams.set("latitude", String(latitude));
    url.searchParams.set("longitude", String(longitude));
    url.searchParams.set("current", "temperature_2m,weather_code");
    url.searchParams.set("timezone", "auto");

    const res = await fetch(url.toString(), { signal, cache: "no-store" });
    if (!res.ok) return null;

    const data = await res.json();
    const code = data?.current?.weather_code;
    const temp = data?.current?.temperature_2m;

    if (typeof code !== "number" || typeof temp !== "number") return null;

    const meta = describeWeatherCode(code);
    return {
      temperatureC: Math.round(temp),
      condition: meta.condition,
      atmosphere: meta.atmosphere,
      icon: meta.icon,
    };
  } catch {
    // Network failure, CORS issue, timeout, or malformed response.
    // The hero must never break because of this — caller shows a fallback.
    return null;
  }
}
