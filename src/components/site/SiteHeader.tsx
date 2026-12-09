import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import { useContent, useNavLinks } from "@/lib/content";
import { isExternal, safeLink } from "@/lib/links";


const TOGGLE_ID = "site-menu-toggle";

/**
 * The menu opens and closes through a hidden checkbox and CSS (see .site-menu-* in styles.css),
 * so it responds to the very first tap, even before the page's scripts have finished loading.
 */
export function SiteHeader() {
  const s = useContent("settings");
  // The slide-in menu leaves out Donate: the owner asked for it to be removed from this menu.
  const menuLinks = useNavLinks().filter((l) => l.to !== "/donate");
  const extraLinks = (s.extraMenuLinks ?? []).map((l) => ({ label: l.label?.trim(), href: safeLink(l.link) })).filter((l) => l.label && l.href);
  const toggle = useRef<HTMLInputElement>(null);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const close = () => { if (toggle.current) toggle.current.checked = false; };
  useEffect(close, [pathname]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  return (
    <>
    <input ref={toggle} id={TOGGLE_ID} type="checkbox" aria-label="Menu" className="site-menu-toggle sr-only" style={{ position: "fixed", top: 0, left: 0 }} />
    <header className="sticky top-0 z-50 border-b-2 border-gold/60 bg-card">
      <div className="h-1 bg-gold-gradient" />
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-3 min-[360px]:gap-4 min-[360px]:px-4 sm:px-6 sm:py-4">
        <Link to="/" className="mr-auto flex min-w-0 shrink-0 items-center gap-2 sm:gap-2.5" aria-label="Lover of Deen Institution Online — Home">
          <img src={s.headerLogo} alt="Lover of Deen Institution Online logo" width={1147} height={866} decoding="async" fetchPriority="high" className="h-[40px] w-auto shrink-0 object-contain min-[360px]:h-[46px] sm:h-[56px]" />
          <span className="flex min-w-0 flex-col items-center leading-none pt-[14px] sm:pt-[10px]">
            <span className="font-display text-[16px] font-bold uppercase tracking-[0.08em] text-primary min-[360px]:text-[19px] sm:text-[23px]">{s.siteName}</span>
            <span className="mt-[9px] rounded-[4px] bg-gold-gradient px-3 py-[3px] font-display text-[7px] font-bold uppercase tracking-[0.32em] text-accent-foreground shadow-sm sm:text-[8.5px]">{s.headerBadge}</span>
          </span>
        </Link>
        <div className="flex items-center gap-3">
          <Link to="/donate" className="hidden sm:inline-block rounded-full bg-gold-gradient px-5 py-2.5 font-display text-[13px] font-bold tracking-wider text-accent-foreground shadow-elegant transition-transform hover:scale-105">
            {s.donateButton}
          </Link>
          <label
            htmlFor={TOGGLE_ID}
            data-testid="menu-button"
            className="site-menu-button relative z-[60] flex h-12 w-12 shrink-0 cursor-pointer touch-manipulation select-none flex-col items-center justify-center gap-1.5 rounded-lg border-2 border-gold bg-primary transition-colors hover:bg-primary/90"
          >
            <span className="h-0.5 w-6 rounded bg-gold" />
            <span className="h-0.5 w-6 rounded bg-gold" />
            <span className="h-0.5 w-6 rounded bg-gold" />
          </label>
        </div>
      </div>
    </header>
      <label htmlFor={TOGGLE_ID} aria-hidden="true" className="site-menu-backdrop fixed inset-0 z-40" />
      <nav
        aria-label="Main menu"
        className="site-menu-panel islamic-pattern fixed inset-y-0 right-0 z-50 w-[70vw] max-w-[400px] overflow-y-auto overscroll-contain border-l-2 border-gold/60 bg-secondary shadow-elegant"
      >
        <div className="flex items-center justify-between border-b border-gold/50 px-6 py-5">
          <span className="font-display text-sm font-bold tracking-[0.3em] uppercase text-primary">{s.menuTitle}</span>
          <label htmlFor={TOGGLE_ID} data-testid="menu-close" aria-label="Close menu" className="flex h-10 w-10 cursor-pointer touch-manipulation select-none items-center justify-center rounded-full border border-gold bg-card text-xl text-primary transition-colors hover:bg-gold/20">×</label>
        </div>
        <div className="grid px-6 py-3">
          {menuLinks.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              onClick={close}
              className="touch-manipulation border-b border-gold/30 py-3.5 font-display text-[15px] font-semibold leading-snug tracking-wide text-primary transition-colors hover:text-gold sm:py-4 sm:text-base"
            >
              {l.label}
            </Link>
          ))}
          {extraLinks.map((l, i) => (
            <a
              key={i}
              href={l.href}
              onClick={close}
              {...(isExternal(l.href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="touch-manipulation border-b border-gold/30 py-3.5 font-display text-[15px] font-semibold leading-snug tracking-wide text-primary transition-colors hover:text-gold sm:py-4 sm:text-base"
            >
              {l.label}
            </a>
          ))}
        </div>
      </nav>
    </>
  );
}
