import { createFileRoute } from "@tanstack/react-router";
import { MessageCircle, Phone, MessageSquare, Mail, BookOpen, Globe } from "lucide-react";
import { PageHero, SectionTitle } from "@/components/site/PageHero";
import { useContent } from "@/lib/content";
import { pageHead } from "@/lib/head";
import { emailLink, messages, whatsappLink } from "@/lib/messages";

export const Route = createFileRoute("/contact")({
  head: () => pageHead("Contact Us", "Get in touch about courses, support or questions.", "/contact"),
  component: Page,
});

function Page() {
  const c = useContent("contact");
  const s = useContent("settings");
  const tel = String(s.phone ?? "").replace(/[^\d+]/g, "");
  const hello = whatsappLink(s.whatsapp, messages.general());
  const courses = whatsappLink(s.whatsapp, messages.courseList());
  const details = [
    { label: "WhatsApp", value: s.phone, action: "Chat", href: hello, icon: MessageCircle, ext: true },
    { label: "Telephone", value: s.phone, action: "Call", href: `tel:${tel}`, icon: Phone, ext: false },
    { label: "SMS", value: s.phone, action: "Message", href: `sms:${tel}`, icon: MessageSquare, ext: false },
    { label: "Email", value: s.email, action: "Write", href: emailLink(s.email), icon: Mail, ext: false },
    { label: "Social media", value: s.social, action: "", href: "", icon: Globe, ext: false },
  ];
  const steps = [
    "Choose WhatsApp or email from the contact details.",
    "A ready-written enquiry opens. Add your name and any details you wish to include.",
    "Send it, and our team will reply to you, in shā’ Allāh.",
  ];
  return (
    <>
      <PageHero eyebrow="Contact Us" title="Get in Touch" text={c.intro} />
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-20">
        <SectionTitle eyebrow="We are here to help" title="Contact Lover of Deen" />
        <div className="mt-10 grid gap-6 lg:grid-cols-5 lg:gap-8">
          <div className="min-w-0 rounded-2xl border border-border border-t-4 border-t-gold bg-card shadow-elegant lg:col-span-3">
            <div className="border-b border-border px-5 py-5 sm:px-7">
              <h3 className="font-display text-lg font-bold text-primary">Contact Details</h3>
              <p className="mt-1 text-sm text-muted-foreground">Reach the institution directly through any of the following.</p>
            </div>
            <ul className="divide-y divide-border">
              {details.map((d) => {
                const Icon = d.icon;
                return (
                  <li key={d.label} className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 px-5 py-4 sm:px-7">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary text-gold">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-display text-[11px] font-bold uppercase tracking-wider text-gold">{d.label}</p>
                      <p className="mt-0.5 text-sm font-medium [overflow-wrap:anywhere] text-foreground">{d.value}</p>
                    </div>
                    {d.href ? (
                      <a
                        href={d.href}
                        aria-label={`${d.action} — ${d.label}`}
                        {...(d.ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        className="shrink-0 rounded-full border border-primary px-4 py-1.5 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
                      >
                        {d.action}
                      </a>
                    ) : <span />}
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="flex min-w-0 flex-col gap-6 lg:col-span-2">
            <div className="rounded-2xl border border-gold/40 bg-primary p-6 sm:p-7">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary-foreground/10 text-gold">
                <BookOpen className="h-5 w-5" />
              </span>
              <h3 className="mt-4 font-display text-lg font-bold text-primary-foreground">Courses and Admissions</h3>
              <p className="mt-2 text-sm leading-relaxed text-primary-foreground/80">Ask for the current list of courses with their schedules, fees and the admission procedure.</p>
              <a href={courses} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold-gradient px-6 py-2.5 font-display text-sm font-bold tracking-wider text-accent-foreground">
                <MessageCircle className="h-4 w-4" /> Enquire about courses
              </a>
            </div>
            <div className="rounded-2xl border border-border bg-card p-6 shadow-elegant sm:p-7">
              <h3 className="font-display text-lg font-bold text-primary">How to Enquire</h3>
              <ol className="mt-4 space-y-4">
                {steps.map((t, i) => (
                  <li key={i} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full border border-gold font-sans text-sm font-bold text-primary">{i + 1}</span>
                    <p className="text-sm leading-relaxed text-muted-foreground">{t}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
