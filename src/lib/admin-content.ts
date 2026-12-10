/** Helpers for the admin content editor: field kinds, labels and blank list items. */
import { appearanceChoices } from "@/lib/appearance";
import { contactKinds } from "@/lib/contact";

/** Fields the admin panel shows as a drop-down list, by field name. */
export const fieldChoices: Record<string, string[]> = { ...appearanceChoices, opens: contactKinds };

const IMAGE_KEYS = new Set(["logo", "headerLogo", "heroImage", "image", "photo"]);
const LONG_KEYS = new Set(["text", "intro", "bio", "summary", "description", "heroText", "welcomeText", "supportText", "contactText", "footerText", "boxText", "mission", "vision"]);

export type FieldKind = "image" | "color" | "choice" | "long" | "short";

export function fieldKind(key: string, value: string): FieldKind {
  if (IMAGE_KEYS.has(key)) return "image";
  if (key.endsWith("Color")) return "color";
  if (key in fieldChoices) return "choice";
  if (LONG_KEYS.has(key) || value.length > 90) return "long";
  return "short";
}

export function humanize(key: string): string {
  const spaced = key.replace(/([A-Z])/g, " $1").replace(/_/g, " ").trim();
  return spaced.charAt(0).toUpperCase() + spaced.slice(1);
}

/** A copy of a list item with every text emptied and every list cleared, for "Add". */
export function blankLike(value: unknown): unknown {
  if (typeof value === "string") return "";
  if (Array.isArray(value)) return [];
  if (value && typeof value === "object") {
    const out: Record<string, unknown> = {};
    // A drop-down starts on its first choice, which is what the list shows before anything is picked.
    for (const [k, v] of Object.entries(value)) out[k] = typeof v === "string" && fieldChoices[k]?.[0] ? fieldChoices[k][0] : blankLike(v);
    return out;
  }
  return value;
}

/** Saved content merged over defaults, so fields added later still show in the editor. */
export function mergeWithDefaults(def: unknown, saved: unknown): unknown {
  if (Array.isArray(def)) {
    if (!Array.isArray(saved)) return def;
    const template = def[0];
    return template === undefined ? saved : saved.map((item) => mergeWithDefaults(blankLike(template), item));
  }
  if (def && typeof def === "object") {
    const s = saved && typeof saved === "object" && !Array.isArray(saved) ? (saved as Record<string, unknown>) : {};
    const out: Record<string, unknown> = { ...s };
    for (const [k, v] of Object.entries(def)) out[k] = k in s ? mergeWithDefaults(v, s[k]) : v;
    return out;
  }
  return typeof saved === typeof def ? saved : def;
}
