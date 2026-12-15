// Run against a local production server, or pass a deployed site as the first argument.
import assert from "node:assert/strict";

const origin = process.argv[2] || "http://localhost:3000";
import { SITE_URL as canonical } from "../lib/site.mjs";
const get = async (path) => {
  const result = await fetch(new URL(path, origin), { redirect: "manual" });
  assert.equal(result.status, 200, path + " returned " + result.status);
  return result.text();
};
const robots = await get("/robots.txt");
assert.ok(robots.includes("Sitemap: " + canonical + "/sitemap.xml"));
assert.doesNotMatch(robots, /Disallow:\s*\/\s*$/m);
const xml = await get("/sitemap.xml");
const paths = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, href]) => {
  const url = new URL(href);
  assert.equal(url.origin, canonical);
  return url.pathname;
});
assert.equal(paths.length, new Set(paths).size);
for (const expected of [
  "/",
  "/destinations/coorg",
  "/destinations/wayanad",
  "/destinations/ooty",
  "/solutions",
  "/contact",
])
  assert.ok(paths.includes(expected), expected);
const titles = new Set(),
  descriptions = new Set(),
  links = new Map(),
  assets = new Set();
let total = 0;
for (const path of paths) {
  const doc = await get(path);
  assert.doesNotMatch(doc, /chatgpt\.site|noindex/i, path);
  assert.ok(doc.includes("Request a callback"), path + " callback launcher");
  const title = doc.match(/<title>([^<]+)<\/title>/)?.[1];
  const desc = doc.match(/<meta name="description" content="([^"]+)"/)?.[1];
  assert.ok(title && !titles.has(title), path + " title");
  assert.ok(desc && !descriptions.has(desc), path + " description");
  titles.add(title);
  descriptions.add(desc);
  assert.equal(
    new URL(doc.match(/<link rel="canonical" href="([^"]+)"/)?.[1]).href,
    canonical + path,
    path,
  );
  assert.equal(
    [...doc.matchAll(/<h1(?:\s|>)/g)].length,
    1,
    path + " main heading",
  );
  if (path !== "/solutions") {
    const schema = doc.match(
      /<script type="application\/ld\+json">(.+?)<\/script>/,
    )?.[1];
    assert.ok(schema, path + " structured data");
    const graph = JSON.parse(schema)["@graph"];
    assert.ok(
      graph.some(
        (node) =>
          node.url === canonical + path &&
          ["WebPage", "Article"].includes(node["@type"]),
      ),
      path,
    );
    if (path.startsWith("/services/") || path.startsWith("/destinations/"))
      assert.ok(
        graph.some((node) => node["@type"] === "Service"),
        path,
      );
  }
  const next = [];
  for (const [, href] of doc.matchAll(/<a [^>]*?href="([^"]+)"/g)) {
    if (href.startsWith("#")) {
      assert.ok(doc.includes('id="' + href.slice(1) + '"'), path + " " + href);
      continue;
    }
    if (!href.startsWith("/")) continue;
    const dest = new URL(href, canonical).pathname;
    assert.ok(paths.includes(dest), path + " links to " + dest);
    next.push(dest);
    total++;
  }
  links.set(path, next);
  for (const [, src] of doc.matchAll(
    /<(?:script|link|img) [^>]*?(?:src|href)="(\/[^"]+)"/g,
  ))
    assets.add(src);
  if (path === "/") {
    assert.ok(
      doc.includes("More bookings for") && doc.includes("Chat on WhatsApp"),
    );
    assert.ok(doc.includes("Weather location"));
    assert.ok(doc.includes("tel:+919591507528"));
  }
}
const visited = new Set(["/"]);
for (const path of visited)
  for (const linked of links.get(path)) visited.add(linked);
assert.equal(
  visited.size,
  paths.length,
  "Every page should be linked from the site",
);
for (const path of [
  ...assets,
  "/wayanad.webp",
  "/wayanad-small.webp",
  "/property-art.webp",
  "/fraunces-latin-400-italic.woff2",
  "/manrope-latin-wght-normal.woff2",
]) {
  const response = await fetch(new URL(path, origin), { method: "HEAD" });
  assert.ok(response.ok, path);
}
console.log(
  paths.length,
  "pages,",
  total,
  "links, static assets, titles, descriptions, canonicals, JSON-LD, robots and sitemap passed.",
);
