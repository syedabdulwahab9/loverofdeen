import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { navLinks } from "./data";

/** The slide-in menu leaves out Donate: the owner asked for it to be removed from this menu. */
const menuLinks = navLinks.filter((l) => l.to !== "/donate");

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = prev; window.removeEventListener("keydown", onKey); };
  }, [open]);
  return (
    <>
    <header className="sticky top-0 z-50 border-b-2 border-gold/60 bg-card/95 backdrop-blur-md">
      <div className="h-1 bg-gold-gradient" />
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-3 min-[360px]:gap-4 min-[360px]:px-4 sm:px-6 sm:py-4">
        <Link to="/" className="mr-auto flex min-w-0 shrink-0 items-center gap-2 sm:gap-2.5" aria-label="Lover of Deen Institution Online — Home">
          <img src="/images/lover-of-deen-emblem.png" alt="Lover of Deen Institution Online logo" width={1147} height={866} decoding="async" fetchPriority="high" className="h-[40px] w-auto shrink-0 object-contain min-[360px]:h-[46px] sm:h-[56px]" />
          <span className="flex min-w-0 flex-col items-center leading-none pt-[14px] sm:pt-[10px]">
            <span className="font-display text-[16px] font-bold uppercase tracking-[0.08em] text-primary min-[360px]:text-[19px] sm:text-[23px]">Lover of Deen</span>
            <span className="mt-[9px] rounded-[4px] bg-gold-gradient px-3 py-[3px] font-display text-[7px] font-bold uppercase tracking-[0.32em] text-accent-foreground shadow-sm sm:text-[8.5px]">Institution</span>
          </span>
        </Link>
        <div className="flex items-center gap-3">
          <Link to="/donate" className="hidden sm:inline-block rounded-full bg-gold-gradient px-5 py-2.5 font-display text-[13px] font-bold tracking-wider text-accent-foreground shadow-elegant transition-transform hover:scale-105">
            Donate
          </Link>
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          className="flex h-12 w-12 shrink-0 flex-col items-center justify-center gap-1.5 rounded-lg border-2 border-gold bg-primary relative z-[60] transition-colors hover:bg-primary/90"
        >
          <span className={`h-0.5 w-6 rounded bg-gold transition-all duration-300 ${open ? "translate-y-2 rotate-45" : ""}`} />
          <span className={`h-0.5 w-6 rounded bg-gold transition-all duration-300 ${open ? "opacity-0" : ""}`} />
          <span className={`h-0.5 w-6 rounded bg-gold transition-all duration-300 ${open ? "-translate-y-2 -rotate-45" : ""}`} />
        </button>
        </div>
      </div>
    </header>
      <div
        onClick={() => setOpen(false)}
        aria-hidden="true"
        className={`fixed inset-0 z-40 bg-primary/50 transition-opacity duration-300 ease-out ${open ? "opacity-100" : "pointer-events-none opacity-0"}`}
      />
      <nav
        aria-label="Main menu"
        aria-hidden={!open}
        className={`islamic-pattern fixed inset-y-0 right-0 z-50 w-[70vw] max-w-[400px] overflow-y-auto overscroll-contain border-l-2 border-gold/60 bg-primary shadow-elegant will-change-transform transition-[transform,visibility] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${open ? "visible translate-x-0" : "invisible translate-x-full"}`}
      >
        <div className="flex items-center justify-between border-b border-gold/30 px-6 py-5">
          <span className="font-display text-sm font-bold tracking-[0.3em] text-gold">MENU</span>
          <button type="button" onClick={() => setOpen(false)} aria-label="Close menu" className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/60 text-xl text-gold transition-colors hover:bg-gold/15">×</button>
        </div>
        <div className="grid px-6 py-3">
          {menuLinks.map((l, i) => (
            <Link
              key={l.to}
              to={l.to}
              tabIndex={open ? 0 : -1}
              onClick={() => setOpen(false)}
              style={{ transitionDelay: open ? `${60 + i * 25}ms` : "0ms" }}
              className={`border-b border-gold/15 py-3.5 font-display text-[15px] font-semibold leading-snug tracking-wide text-primary-foreground transition-[transform,opacity,color,padding] duration-300 ease-out motion-reduce:transition-none hover:pl-1 sm:py-4 sm:text-base hover:text-gold ${open ? "translate-x-0 opacity-100" : "translate-x-6 opacity-0"}`}
            >
              {l.label}
            </Link>
          ))}
        </div>
      </nav>
    </>
  );
}
