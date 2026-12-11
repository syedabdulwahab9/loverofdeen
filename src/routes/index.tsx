import { createFileRoute, Link } from "@tanstack/react-router";
import { SectionTitle } from "@/components/site/PageHero";
import { useContent } from "@/lib/content";
import { BookOpen, HeartHandshake, MessageCircle, Moon, Star } from "lucide-react";
import { messages, whatsappLink } from "@/lib/messages";
import { LOGO_IMAGE, RELATED_SITE, SHARE_IMAGE, SITE_NAME, SITE_SHORT_NAME, absoluteUrl, developerSchema, founderSchema, relatedSiteSchema, schemaIds, shareImageMeta } from "@/lib/site";
import { defaults } from "@/components/site/data";

export const Route = createFileRoute("/")({
  head: () => {
    const description = "Online Islamic learning made accessible: Tajweed, Qur’an with translation, Namaz training, Nikah course and workshops.";
    const home = absoluteUrl("/");
    return {
      meta: [
        { title: `${SITE_NAME} — Learn, Grow and Strengthen Your Deen` },
        { name: "description", content: description },
        { property: "og:title", content: SITE_NAME },
        { property: "og:description", content: "Learn, grow and strengthen your Deen with our online Islamic programmes." },
        { property: "og:type", content: "website" },
        { property: "og:url", content: home },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: SITE_NAME },
        { name: "twitter:description", content: description },
        ...shareImageMeta(),
      ],
      links: [{ rel: "canonical", href: home }],
      scripts: [
        // WebSite tells Google which name to show for the site in search results instead of the address.
        { type: "application/ld+json", children: JSON.stringify({ "@context": "https://schema.org", "@type": "WebSite", name: SITE_NAME, alternateName: [SITE_SHORT_NAME, "Lover of Deen Institution"], url: home, publisher: { "@id": schemaIds.organization }, creator: { "@id": schemaIds.developer } }) },
        { type: "application/ld+json", children: JSON.stringify({ "@context": "https://schema.org", "@type": "EducationalOrganization", "@id": schemaIds.organization, founder: founderSchema(), name: SITE_NAME, alternateName: SITE_SHORT_NAME, url: home, logo: absoluteUrl(LOGO_IMAGE), image: absoluteUrl(SHARE_IMAGE), description, email: defaults.settings.email, telephone: defaults.settings.phone, slogan: defaults.settings.tagline }) },
        // Who built the site, and the related site, for search engines only; neither is shown on the page.
        { type: "application/ld+json", children: JSON.stringify(developerSchema()) },
        { type: "application/ld+json", children: JSON.stringify(relatedSiteSchema()) },
        { type: "application/ld+json", children: JSON.stringify({ "@context": "https://schema.org", "@type": "WebPage", "@id": `${home}#webpage`, url: home, name: SITE_NAME, about: { "@id": schemaIds.organization }, relatedLink: RELATED_SITE.url }) },
      ],
    };
  },
  component: Index,
});


function Index() {
  const h = useContent("home");
  const settings = useContent("settings");
  const { values, mission } = useContent("mission");
  const { groups } = useContent("programmes");
  const { posts } = useContent("news");
  const featured = groups.map((g) => g.items[0]).filter((p) => p !== undefined).slice(0, 3);
  const stats = h.stats;
  const waLink = (title: string) => whatsappLink(settings.whatsapp, messages.course(title));
  return (
    <>
      {/* Hero */}
      <section className="relative isolate min-h-[88vh] overflow-hidden bg-emerald-deep">
        <img src={h.heroImage} alt="Golden lantern-lit arches of a mosque" className="absolute inset-0 -z-10 h-full w-full object-cover" fetchPriority="high" />
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-emerald-deep via-emerald-deep/85 to-emerald-deep/10" />
        <div className="absolute inset-0 -z-10 islamic-pattern opacity-60" />
        <div className="mx-auto flex min-h-[88vh] max-w-7xl flex-col justify-center px-6 py-20">
          <p className="font-serif text-2xl text-gold md:text-3xl" lang="ar" dir="rtl" style={{ textAlign: "left" }}>{h.bismillah}</p>
          <p className="mt-6 font-display text-xs uppercase tracking-[0.4em] text-gold-light">{h.eyebrow}</p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-bold leading-tight text-primary-foreground md:text-5xl">
            {h.heroTitle}
          </h1>
          <p className="mt-6 max-w-xl font-serif text-lg leading-relaxed text-primary-foreground/85 md:text-xl">{h.heroText}</p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link to="/programs" className="rounded-full bg-gold-gradient px-7 py-3 font-display text-sm font-bold tracking-wider text-accent-foreground shadow-elegant transition-transform hover:scale-105">{h.primaryButton}</Link>
            <Link to="/donate" className="rounded-full border-2 border-gold px-7 py-3 font-display text-sm font-bold tracking-wider text-gold transition-colors hover:bg-gold hover:text-accent-foreground">{h.secondaryButton}</Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="relative z-10 mx-auto -mt-16 max-w-6xl px-6">
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-gold/50 bg-gold/40 shadow-elegant md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="bg-card px-6 py-8 text-center">
              <p className="font-sans text-3xl font-bold tracking-tight text-primary">{s.number}</p>
              <p className="mt-1 text-sm font-medium tracking-wide text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Welcome */}
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-24 md:grid-cols-2">
        <div className="relative mx-auto">
          <div className="absolute -inset-4 rounded-t-full border-2 border-gold/60" />
          <div className="overflow-hidden rounded-t-full border-4 border-gold bg-card p-8 shadow-elegant">
            <img src={settings.logo} alt="Lover of Deen Institution Online logo" loading="lazy" decoding="async" className="w-72" />
          </div>
        </div>
        <div>
          <p className="font-display text-xs tracking-[0.35em] uppercase text-gold">{h.welcomeEyebrow}</p>
          <h2 className="mt-3 font-display text-3xl font-bold text-primary md:text-4xl">{h.welcomeTitle}</h2>
          <p className="mt-6 font-serif text-lg leading-relaxed text-foreground/80">{h.welcomeText}</p>
          <Link to="/about" className="mt-8 inline-block border-b-2 border-gold pb-1 font-display text-sm font-bold tracking-wider text-primary hover:text-gold">{h.welcomeLink}</Link>
        </div>
      </section>

      {/* Values */}
      <section className="bg-emerald-deep islamic-pattern py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionTitle eyebrow={h.valuesEyebrow} title={h.valuesTitle} light />
          <p className="mx-auto mt-6 max-w-2xl text-center font-serif text-lg text-primary-foreground/80">{mission}</p>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {values.map((v) => (
              <div key={v.name + v.text} className="rounded-t-[3rem] border border-gold/40 bg-primary/40 p-6 text-center backdrop-blur-sm">
                <Star className="mx-auto h-6 w-6 text-gold" />
                <p className="mt-3 font-display text-lg font-bold text-gold">{v.name}</p>
                <p className="mt-2 text-sm text-primary-foreground/75">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Programmes */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <SectionTitle eyebrow={h.programmesEyebrow} title={h.programmesTitle} />
        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {featured.map((p, i) => {
            const Icon = [BookOpen, Moon, HeartHandshake][i] ?? BookOpen;
            return (
              <article key={p.title} className="group relative overflow-hidden rounded-t-[4rem] rounded-b-2xl border border-border bg-card p-8 pt-12 text-center shadow-elegant transition-transform hover:-translate-y-2">
                <div className="absolute inset-x-0 top-0 h-1.5 bg-gold-gradient" />
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary text-gold ring-4 ring-gold/30"><Icon className="h-7 w-7" /></div>
                <h3 className="mt-6 font-display text-xl font-bold text-primary">{p.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p.summary}</p>
                <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-gold">{p.audience}</p>
                <a href={waLink(String(p.title ?? ""))} target="_blank" rel="noopener noreferrer" className="mt-6 inline-block rounded-full border border-primary px-5 py-2 text-sm font-semibold text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">{h.programmeButton}</a>
              </article>
            );
          })}
        </div>
        <div className="mt-12 text-center">
          <Link to="/programs" className="font-display text-sm font-bold tracking-wider text-primary underline decoration-gold decoration-2 underline-offset-8 hover:text-gold">{h.programmesLink}</Link>
        </div>
      </section>

      {/* Resources / blog */}
      <section className="bg-secondary islamic-pattern py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionTitle eyebrow={h.newsEyebrow} title={h.newsTitle} />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {posts.slice(0, 3).map((p) => (
              <article key={p.title} className="rounded-2xl border border-border bg-card p-7">
                <span className="rounded-full bg-primary px-3 py-1 text-xs font-semibold text-gold">{p.category}</span>
                <h3 className="mt-5 font-display text-lg font-bold text-primary">{p.title}</h3>
                <p className="mt-3 text-xs text-muted-foreground">{p.date}</p>
              </article>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link to="/news" className="font-display text-sm font-bold tracking-wider text-primary underline decoration-gold decoration-2 underline-offset-8 hover:text-gold">{h.newsLink}</Link>
          </div>
        </div>
      </section>

      {/* Support */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="relative overflow-hidden rounded-3xl border border-gold/60 bg-card p-8 shadow-elegant sm:p-10 md:p-16">
          {/* A soft gold Islamic pattern that fades out towards the text, so the box stays white and easy to read. */}
          <div aria-hidden="true" className="islamic-pattern absolute inset-0 [mask-image:linear-gradient(to_top_left,black,transparent_70%)]" />
          <div className="absolute inset-x-0 top-0 h-1.5 bg-gold-gradient" />
          <div className="relative grid items-center gap-10 md:grid-cols-[minmax(0,1fr)_auto]">
            <div>
              <p className="font-display text-xs tracking-[0.35em] uppercase text-gold">{h.supportEyebrow}</p>
              <h2 className="mt-3 font-display text-3xl font-bold text-primary md:text-4xl">{h.supportTitle}</h2>
              <p className="mt-4 max-w-2xl font-serif text-lg text-foreground/85">{h.supportText}</p>
            </div>
            <Link to="/donate" className="justify-self-start rounded-full bg-gold-gradient px-7 py-3 font-display text-sm font-bold tracking-wider text-accent-foreground shadow-elegant">{h.supportButton}</Link>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="border-t border-border pb-24 pt-4 text-center">
        <MessageCircle className="mx-auto h-10 w-10 text-gold" />
        <h2 className="mt-4 font-display text-3xl font-bold text-primary">{h.contactTitle}</h2>
        <p className="mx-auto mt-3 max-w-xl text-muted-foreground">{h.contactText}</p>
        <Link to="/contact" className="mt-8 inline-block rounded-full bg-primary px-7 py-3 font-display text-sm font-bold tracking-wider text-primary-foreground hover:bg-primary/90">{h.contactButton}</Link>
      </section>
    </>
  );
}
