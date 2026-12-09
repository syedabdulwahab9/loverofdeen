/**
 * The site's public identity for search engines and link previews.
 * SITE_URL is the owner's live address with no trailing slash (e.g. "https://www.example.com");
 * while it is empty, links stay relative and the share image is left out.
 * The same address is written in public/sitemap.xml and public/robots.txt.
 */
export const SITE_URL = "https://www.loverofdeeninstitution.org";
export const SITE_NAME = "Lover of Deen Institution Online";
export const SITE_SHORT_NAME = "Lover of Deen";
export const SHARE_IMAGE = "/images/lover-of-deen-share.jpg";
export const LOGO_IMAGE = "/icon-512.png";

/** Full address of a page or file; pages end in "/" because that is how they are served. */
export function absoluteUrl(path: string) {
  const isFile = /\.[a-z0-9]+$/i.test(path);
  const clean = path === "/" || isFile || path.endsWith("/") ? path : `${path}/`;
  return `${SITE_URL}${clean}`;
}

/** Share-image tags, only once the live address is known (previews need a full address). */
export function shareImageMeta() {
  if (!SITE_URL) return [];
  const url = absoluteUrl(SHARE_IMAGE);
  return [
    { property: "og:image", content: url },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { property: "og:image:alt", content: `${SITE_NAME} logo` },
    { name: "twitter:image", content: url },
  ];
}
