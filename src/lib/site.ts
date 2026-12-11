/**
 * Lover of Deen Institution Online
 * Founder: Syed Basharath Ali
 * Head Developer: Syed Abdul Wahab, CEO of Sawaa Enterprises
 * Made with Sawaa Enterprises, who also built Raah e Hidayath (https://www.raahehidayath.online)
 */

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

/**
 * Who is behind the site. These names are read only by search engines (head tags, JSON-LD,
 * humans.txt); nothing here is shown on a page.
 */
export const FOUNDER = { name: "Syed Basharath Ali", jobTitle: "Founder" };
export const DEVELOPER = { name: "Syed Abdul Wahab", jobTitle: "Chief Executive Officer and Head Developer", company: "Sawaa Enterprises" };
export const DEVELOPER_CREDIT = `${DEVELOPER.name}, CEO of ${DEVELOPER.company} (Head Developer)`;
/** Another project built by the same developer and company. */
export const RELATED_SITE = { name: "Raah e Hidayath", url: "https://www.raahehidayath.online/" };

const ORG_ID = `${SITE_URL}/#organization`;
const DEVELOPER_ORG_ID = `${SITE_URL}/#developer`;

/** schema.org reference to the institution, with its founder, for JSON-LD. */
export function founderSchema() {
  return { "@type": "Person", name: FOUNDER.name, jobTitle: FOUNDER.jobTitle, worksFor: { "@id": ORG_ID } };
}

/** schema.org description of the developer's other site, credited to the same company. */
export function relatedSiteSchema() {
  return { "@context": "https://schema.org", "@type": "WebSite", name: RELATED_SITE.name, url: RELATED_SITE.url, creator: { "@id": DEVELOPER_ORG_ID } };
}

/** schema.org description of the company and person who built the site. */
export function developerSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": DEVELOPER_ORG_ID,
    name: DEVELOPER.company,
    employee: { "@type": "Person", name: DEVELOPER.name, jobTitle: DEVELOPER.jobTitle, worksFor: { "@id": DEVELOPER_ORG_ID } },
  };
}

export const schemaIds = { organization: ORG_ID, developer: DEVELOPER_ORG_ID };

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
