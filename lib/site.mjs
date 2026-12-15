// Keep the sitemap, page metadata and weather attribution on the public origin.
export const SITE_URL = new URL(
  process.env.REVCRAFT_PUBLIC_ORIGIN ||
    "https://revcraftofficialwebsite1.vercel.app",
).origin;
