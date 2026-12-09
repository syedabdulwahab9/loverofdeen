/**
 * Turns a link typed in the admin panel into a safe address, or "" when it cannot be used.
 * Site paths ("/contact"), web addresses, and mailto:, tel: and WhatsApp links are allowed; a bare
 * "instagram.com/name" gets https:// added. Anything else (such as javascript:) is refused.
 */
export function safeLink(raw: unknown): string {
  const v = String(raw ?? "").trim();
  if (!v) return "";
  if (v.startsWith("/") && !v.startsWith("//")) return v;
  if (/^(https?:\/\/|mailto:|tel:)/i.test(v)) return v;
  if (/^[a-z][a-z0-9+.-]*:/i.test(v)) return "";
  return /^[\w-]+(\.[\w-]+)+(\/\S*)?$/.test(v) ? `https://${v}` : "";
}

/** True for links that leave the site, which open in a new tab. */
export const isExternal = (link: string) => /^https?:\/\//i.test(link);
