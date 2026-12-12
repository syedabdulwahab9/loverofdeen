/** About page profiles and extra links, as the owner fills them in from the admin panel. */
import { safeLink } from "@/lib/links";

export type AboutProfile = { image: string; title: string; subtitle: string; description: string; links: { name: string; link: string }[] };
export type AboutLink = { label: string; link: string };

const text = (v: unknown) => (typeof v === "string" ? v.trim() : "");

/** Profiles worth showing: one appears once it has a picture, a name or some details. */
export function shownProfiles(list: unknown): AboutProfile[] {
  if (!Array.isArray(list)) return [];
  return list
    .map((p: Partial<AboutProfile> | null) => ({ image: text(p?.image), title: text(p?.title), subtitle: text(p?.subtitle), description: text(p?.description), links: Array.isArray(p?.links) ? p.links : [] }))
    .filter((p) => p.image || p.title || p.description);
}

/** Extra links worth showing: one appears once it has both a name and a usable address. */
export function shownLinks(list: unknown): { label: string; href: string }[] {
  if (!Array.isArray(list)) return [];
  return list.map((l: Partial<AboutLink> | null) => ({ label: text(l?.label), href: safeLink(l?.link) })).filter((l) => l.label && l.href);
}
