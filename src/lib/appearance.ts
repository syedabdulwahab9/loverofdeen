/**
 * The look the owner can change from the admin panel: colours, fonts and overall text size.
 * A value is applied only when it differs from the original and is on the allowed list,
 * so an untouched site renders exactly as designed and nothing typed in can inject CSS.
 */
export const appearanceDefaults = {
  pageBackgroundColor: "#fbf6ec",
  sectionBackgroundColor: "#f1e7d2",
  cardBackgroundColor: "#fffbf4",
  mainColor: "#034a2e",
  darkBackgroundColor: "#002215",
  goldColor: "#d9a440",
  textColor: "#0b2519",
  softTextColor: "#4f6358",
  textOnDarkColor: "#fbf4e6",
  borderColor: "#e0d3b7",
  headingFont: "Cinzel",
  bodyFont: "Inter",
  accentFont: "Cormorant Garamond",
  textSize: "Normal",
};

export type Appearance = typeof appearanceDefaults;

const SERIF = "Georgia, serif";
const SANS = "system-ui, sans-serif";

/** Font name -> the fallback used while it loads. Every font here is loaded from Google Fonts. */
const FONTS: Record<string, string> = {
  Cinzel: SERIF,
  "Cormorant Garamond": SERIF,
  "Playfair Display": SERIF,
  Marcellus: SERIF,
  Lora: SERIF,
  "EB Garamond": SERIF,
  Amiri: SERIF,
  Inter: SANS,
  Poppins: SANS,
  Montserrat: SANS,
  Lato: SANS,
  "Open Sans": SANS,
  Nunito: SANS,
  Roboto: SANS,
};

const TEXT_SIZES: Record<string, string> = { Small: "93.75%", Normal: "100%", Large: "106.25%", "Extra large": "112.5%" };

/** The choices offered in the admin panel for each drop-down field. */
export const appearanceChoices: Record<string, string[]> = {
  headingFont: ["Cinzel", "Playfair Display", "Marcellus", "Cormorant Garamond", "Amiri", "Poppins", "Montserrat"],
  bodyFont: ["Inter", "Poppins", "Lato", "Open Sans", "Nunito", "Roboto", "Lora"],
  accentFont: ["Cormorant Garamond", "Playfair Display", "Lora", "EB Garamond", "Amiri"],
  textSize: Object.keys(TEXT_SIZES),
};

const HEX = /^#[0-9a-f]{6}$/i;

/** Which CSS variables each colour field sets. */
const COLOR_VARS: Record<string, string[]> = {
  pageBackgroundColor: ["--background"],
  sectionBackgroundColor: ["--secondary", "--muted"],
  cardBackgroundColor: ["--card", "--popover"],
  mainColor: ["--primary"],
  darkBackgroundColor: ["--emerald-deep"],
  goldColor: ["--gold", "--accent", "--ring"],
  textColor: ["--foreground", "--card-foreground", "--popover-foreground"],
  softTextColor: ["--muted-foreground"],
  textOnDarkColor: ["--primary-foreground"],
  borderColor: ["--border", "--input"],
};

const FONT_VARS: Record<string, string> = { headingFont: "--site-font-display", bodyFont: "--site-font-sans", accentFont: "--site-font-serif" };

/** The CSS that applies the owner's choices, and the web fonts it needs. Empty when nothing was changed. */
export function appearanceCss(a: Partial<Record<keyof Appearance, unknown>>): { css: string; fonts: string[] } {
  const root: string[] = [];
  const fonts: string[] = [];
  const read = (k: keyof Appearance) => (typeof a[k] === "string" ? (a[k] as string).trim() : "");
  for (const [key, vars] of Object.entries(COLOR_VARS)) {
    const v = read(key as keyof Appearance);
    if (!HEX.test(v) || v.toLowerCase() === appearanceDefaults[key as keyof Appearance]) continue;
    for (const name of vars) root.push(`${name}:${v}`);
    if (key === "goldColor") {
      root.push(`--gold-light:color-mix(in oklab, ${v}, white 40%)`);
      root.push(`--gradient-gold:linear-gradient(135deg, color-mix(in oklab, ${v}, white 40%), color-mix(in oklab, ${v}, black 8%))`);
    }
  }
  for (const [key, name] of Object.entries(FONT_VARS)) {
    const v = read(key as keyof Appearance);
    const fallback = FONTS[v];
    if (!fallback || !appearanceChoices[key]?.includes(v) || v === appearanceDefaults[key as keyof Appearance]) continue;
    root.push(`${name}:"${v}", ${fallback}`);
    fonts.push(v);
  }
  const size = TEXT_SIZES[read("textSize")];
  let css = root.length ? `:root{${root.join(";")}}` : "";
  if (size && size !== "100%") css += `html{font-size:${size}}`;
  return { css, fonts };
}

/** The Google Fonts stylesheet address for one of the allowed fonts. */
export const fontHref = (font: string) => `https://fonts.googleapis.com/css2?family=${font.replace(/ /g, "+")}:wght@400;500;600;700&display=swap`;
