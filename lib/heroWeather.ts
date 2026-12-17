// Representative towns for these hill regions. Visitors never supply coordinates.
export const places = {
  coorg: { name: "Coorg", town: "Madikeri", lat: 12.4244, lon: 75.7382 },
  wayanad: { name: "Wayanad", town: "Kalpetta", lat: 11.6087, lon: 76.0834 },
  ooty: { name: "Ooty", town: "Ooty", lat: 11.4102, lon: 76.695 },
};

// Approximate solar elevation in UTC, independent of the visitor's time zone.
// Use a short golden-hour window on both sides of the horizon.
function sunlight({ lat, lon }: { lat: number; lon: number }, now: Date) {
  const rad = Math.PI / 180;
  const minutes = now.getUTCHours() * 60 + now.getUTCMinutes();
  const day = (now.getTime() - Date.UTC(now.getUTCFullYear(), 0, 1)) / 86400000;
  const angle = (2 * Math.PI * (day - 80)) / 365.25;
  const correction =
    9.87 * Math.sin(2 * angle) - 7.53 * Math.cos(angle) - 1.5 * Math.sin(angle);
  const declination = 23.44 * rad * Math.sin(angle);
  const hourAngle = ((minutes + 4 * lon + correction - 720) * rad) / 4;
  const elevation =
    Math.asin(
      Math.sin(lat * rad) * Math.sin(declination) +
        Math.cos(lat * rad) * Math.cos(declination) * Math.cos(hourAngle),
    ) / rad;
  const phase =
    elevation < -6
      ? "night"
      : elevation > 7
        ? "day"
        : Math.sin(hourAngle) < 0
          ? "sunrise"
          : "sunset";
  return { phase, night: elevation < -0.83 };
}

export function heroScene(
  place: (typeof places)[keyof typeof places],
  code: number,
  now?: Date,
) {
  const light = now ? sunlight(place, now) : { phase: "initial", night: false };
  const rain =
    code === 95 || code === 65
      ? "heavy"
      : code === 61
        ? "light"
        : code === 63 || code === 81
          ? "steady"
          : undefined;
  const sky =
    code === 45
      ? "fog"
      : rain || code === 3 || code === 73
        ? "cloud"
        : code === 2
          ? "partial"
          : "open";
  const suffix =
    sky === "cloud" || sky === "fog"
      ? "-cloud"
      : light.phase === "night"
        ? "-night"
        : light.phase === "day"
          ? "-day"
          : "";
  return { ...light, sky, rain, suffix };
}
