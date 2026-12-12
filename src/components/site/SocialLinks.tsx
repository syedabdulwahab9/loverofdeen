import { Facebook, Globe, Instagram, Linkedin, Mail, MessageCircle, Send, Twitter, Youtube, type LucideIcon } from "lucide-react";
import { isExternal, safeLink } from "@/lib/links";

const ICONS: [RegExp, LucideIcon][] = [
  [/instagram/i, Instagram],
  [/facebook|fb\.com/i, Facebook],
  [/youtu/i, Youtube],
  [/whatsapp|wa\.me/i, MessageCircle],
  [/telegram|t\.me/i, Send],
  [/linkedin/i, Linkedin],
  [/twitter|x\.com|^x$/i, Twitter],
  [/mailto:|e-?mail/i, Mail],
];

/** Picks the logo for a social account from its name or its link; a globe when it is not recognised. */
export function socialIcon(name: string, link: string): LucideIcon {
  for (const [pattern, icon] of ICONS) if (pattern.test(name) || pattern.test(link)) return icon;
  return Globe;
}

/** Social accounts as small buttons, each with its logo and name. Entries without a usable link are left out. */
export function SocialLinks({ items, align = "center" }: { items: { name: string; link: string }[]; align?: "center" | "start" }) {
  const shown = items.map((s) => ({ name: (s.name ?? "").trim(), href: safeLink(s.link) })).filter((s) => s.name && s.href);
  if (!shown.length) return null;
  return (
    <ul className={`mt-4 flex flex-wrap gap-2 ${align === "center" ? "justify-center" : "justify-center sm:justify-start"}`}>
      {shown.map((s, i) => {
        const Icon = socialIcon(s.name, s.href);
        return (
          <li key={i}>
            <a href={s.href} {...(isExternal(s.href) ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="inline-flex items-center gap-1.5 rounded-full border border-gold/60 px-3 py-1.5 text-xs font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground">
              <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
              {s.name}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
