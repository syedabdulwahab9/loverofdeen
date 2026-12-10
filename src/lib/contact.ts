/** The rows of the Contact page: what each kind of row opens when its button is tapped. */
import { isExternal, safeLink } from "@/lib/links";
import { emailLink, messages, whatsappLink } from "@/lib/messages";

export const contactKinds = ["WhatsApp chat", "Phone call", "SMS", "Email", "Web link", "Text only"];

export type ContactDetail = { label: string; value: string; opens: string; button: string; link: string };

/** A number typed without a country code (10 digits) is treated as an Indian number. */
export const whatsappNumber = (value: string) => {
  const d = value.replace(/\D/g, "");
  return d.length === 10 ? `91${d}` : d;
};

const dial = (value: string) => value.replace(/[^\d+]/g, "");

/** The address a contact row opens, or "" when it has nothing to open. */
export function contactHref(d: Pick<ContactDetail, "value" | "opens" | "link">): string {
  const value = String(d.value ?? "").trim();
  if (d.opens === "Web link") return safeLink(String(d.link ?? "").trim() || value);
  if (!value) return "";
  if (d.opens === "WhatsApp chat") return whatsappNumber(value) ? whatsappLink(whatsappNumber(value), messages.general()) : "";
  if (d.opens === "Phone call") return dial(value) ? `tel:${dial(value)}` : "";
  if (d.opens === "SMS") return dial(value) ? `sms:${dial(value)}` : "";
  if (d.opens === "Email") return value.includes("@") ? emailLink(value) : "";
  return "";
}

/** True for rows that leave the site, which open in a new tab. */
export const contactOpensNewTab = (href: string) => isExternal(href);
