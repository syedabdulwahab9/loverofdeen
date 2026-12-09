import { SITE_NAME, absoluteUrl, shareImageMeta } from "./site";

export function pageHead(title: string, description: string, path: string) {
  const full = `${title} — ${SITE_NAME}`;
  const url = absoluteUrl(path);
  return {
    meta: [
      { title: full },
      { name: "description", content: description },
      { property: "og:title", content: full },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: url },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: full },
      { name: "twitter:description", content: description },
      ...shareImageMeta(),
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: path === "/" ? [] : [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
          { "@type": "ListItem", position: 2, name: title, item: url },
        ],
      }),
    }],
  };
}
