import { createFileRoute } from "@tanstack/react-router";
import { MessageCircle, Phone, MessageSquare, Mail, BookOpen, Globe, ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { useContent } from "@/lib/content";
import { pageHead } from "@/lib/head";

export const Route = createFileRoute("/contact")({
  head: () => pageHead("Contact Us", "Get in touch about courses, support or questions.", "/contact"),
  component: Page,
});

function Page() {
  const c = useContent("contact");
  const s = useContent("settings");
  const wa = String(s.whatsapp ?? "").replace(/\D/g, "");
  const tel = String(s.phone ?? "").replace(/[^\d+]/g, "");
  const hello = encodeURIComponent("Assalamu Alaikum 🌙 I would like to know more about Lover of Deen Institution Online.");
  const options = [
    { k: "WhatsApp Chat", v: s.phone, href: `https://wa.me/${wa}?text=${hello}`, icon: MessageCircle, ext: true },
    { k: "Call Us", v: s.phone, href: `tel:${tel}`, icon: Phone },
    { k: "Send SMS", v: s.phone, href: `sms:${tel}`, icon: MessageSquare },
    { k: "Email", v: s.email, href: `mailto:${s.email}`, icon: Mail },
    { k: "Course Enquiry", v: "Ask about any course on WhatsApp", href: `https://wa.me/${wa}?text=${encodeURIComponent("Assalamu Alaikum 🌙 Could you kindly share the list of current courses, timings and fees? JazakAllahu Khairan 🤍")}`, icon: BookOpen, ext: true },
    { k: "Social", v: s.social, href: "", icon: Globe },
  ];
  return (
    <>
      <PageHero eyebrow="Contact Us" title="Get in Touch" text={c.intro} />
      <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-20">
        <div className="text-center">
          <p className="font-display text-xs uppercase tracking-[0.35em] text-gold">We're here to help</p>
          <h2 className="mt-3 font-display text-2xl font-bold text-primary sm:text-3xl">Choose how to reach us</h2>
          <div className="mx-auto mt-4 h-px w-20 bg-gold-gradient" />
        </div>
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {options.map((o) => {
            const Icon = o.icon;
            const inner = (
              <>
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary text-gold">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-display text-base font-bold text-primary">{o.k}</span>
                  <span className="mt-1 block text-sm [overflow-wrap:anywhere] text-muted-foreground">{o.v}</span>
                </span>
                {o.href && <ArrowUpRight className="h-4 w-4 shrink-0 text-gold transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />}
              </>
            );
            const cls = "group flex w-full min-w-0 items-center gap-4 rounded-2xl border border-border bg-card p-5 text-left shadow-elegant transition-all duration-300";
            return o.href ? (
              <a key={o.k} href={o.href} {...(o.ext ? { target: "_blank", rel: "noopener noreferrer" } : {})} className={`${cls} hover:-translate-y-0.5 hover:border-gold`}>{inner}</a>
            ) : (<div key={o.k} className={cls}>{inner}</div>);
          })}
        </div>
        <div className="mt-12 rounded-2xl border border-gold/40 bg-primary px-6 py-8 text-center">
          <p className="font-display text-lg font-bold text-primary-foreground">Prefer a quick reply?</p>
          <p className="mt-2 text-sm text-primary-foreground/80">Message us on WhatsApp and we'll get back to you, in shā’ Allāh.</p>
          <a href={`https://wa.me/${wa}?text=${hello}`} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 rounded-full bg-gold-gradient px-6 py-3 font-display text-sm font-bold tracking-wider text-accent-foreground transition-transform hover:scale-105">
            <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
          </a>
        </div>
      </section>
    </>
  );
}
