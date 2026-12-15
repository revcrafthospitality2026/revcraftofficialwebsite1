import type { Metadata } from "next";
import { BRAND, CONTACT, OFFICE } from "./constants";
import { pages } from "./pages";

import { SITE_URL } from "./site.mjs";

type Path = keyof typeof pages;
const absolute = (path: string) => new URL(path, SITE_URL).href;
const image = {
  url: absolute("/wayanad.webp"),
  alt: "Illustration of a Wayanad hillside resort at sunset",
};

export function metadataFor(path: Path): Metadata {
  const page = pages[path];
  const title = page.name;
  const description = page.description;
  const url = absolute(path);
  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    alternates: { canonical: url },
    robots: {
      index: true,
      follow: true,
      googleBot: { "max-image-preview": "large" },
    },
    openGraph: {
      type: "headline" in page ? "article" : "website",
      siteName: "RevCraft Hospitality",
      locale: "en_IN",
      title,
      description,
      url,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

const agency = { "@id": absolute("/#agency") };
const areaServed = [
  "Coorg, Karnataka",
  "Wayanad, Kerala",
  "Ooty, Tamil Nadu",
].map((name) => ({ "@type": "Place", name }));

export function StructuredData({ path }: { path: Path }) {
  const page = pages[path];
  const url = absolute(path);
  const graph: Record<string, unknown>[] = [
    {
      "@type": "Organization",
      ...agency,
      name: "RevCraft Hospitality",
      url: absolute("/"),
      founder: { "@type": "Person", ...BRAND.founder },
      telephone: CONTACT.phoneTel.slice(4),
      areaServed,
      address: {
        "@type": "PostalAddress",
        ...OFFICE,
        addressCountry: "IN",
      },
    },
    {
      "@type": "headline" in page ? "Article" : "WebPage",
      "@id": url + "#page",
      name: page.name,
      description: page.description,
      url,
      inLanguage: "en-IN",
      publisher: agency,
      image: image.url,
      ...("headline" in page
        ? { headline: page.headline, author: agency }
        : {}),
    },
  ];
  if (path === "/")
    graph.push({
      "@type": "WebSite",
      name: "RevCraft Hospitality",
      url,
      publisher: agency,
    });
  if ("service" in page)
    graph.push({
      "@type": "Service",
      name: page.service,
      description: page.description,
      url,
      provider: agency,
      areaServed:
        "area" in page ? { "@type": "Place", name: page.area } : areaServed,
    });
  if ("breadcrumbs" in page)
    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: page.breadcrumbs.map(([name, href], i) => ({
        "@type": "ListItem",
        position: i + 1,
        name,
        item: absolute(href),
      })),
    });
  const json = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": graph,
  }).replace(/</g, "\\u003c");
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: json }}
    />
  );
}
