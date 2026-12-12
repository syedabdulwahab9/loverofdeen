import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { useContent } from "@/lib/content";
import { pageHead } from "@/lib/head";
import { SocialLinks } from "@/components/site/SocialLinks";
import { shownLinks, shownProfiles } from "@/lib/about";
import { isExternal } from "@/lib/links";

export const Route = createFileRoute("/about")({
  head: () => pageHead("About Us", "Who we are, whom we serve and our approach to Islamic learning.", "/about"),
  component: Page,
});

function Page() {
  const c = useContent("about");
  const profiles = shownProfiles(c.profiles);
  const links = shownLinks(c.links);
  return (
    <>
      <PageHero eyebrow={c.eyebrow} title={c.title} text={c.intro} />
      <section className="mx-auto max-w-4xl space-y-6 px-6 py-20 font-serif text-xl leading-relaxed text-foreground/85">
        {c.paragraphs.map((p, i) => <p key={i}>{p.text}</p>)}
        <Link to="/mission" className="inline-block font-display text-sm font-bold tracking-wider text-primary underline decoration-gold decoration-2 underline-offset-8">{c.linkText}</Link>
      </section>
      {profiles.length > 0 && (
        <section className="bg-secondary/60 px-4 py-12 sm:px-6 sm:py-20">
          <div className="mx-auto max-w-5xl">
            {(c.profilesEyebrow || c.profilesTitle) && (
              <div className="mb-10 text-center">
                {c.profilesEyebrow && <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">{c.profilesEyebrow}</p>}
                {c.profilesTitle && <h2 className="mt-3 font-display text-2xl font-bold text-primary md:text-3xl">{c.profilesTitle}</h2>}
              </div>
            )}
            <div className="space-y-5 sm:space-y-8">
              {profiles.map((p, i) => (
                <article key={i} className="grid gap-4 rounded-2xl border border-gold/40 bg-card p-5 shadow-elegant sm:grid-cols-[10rem_minmax(0,1fr)] sm:items-start sm:gap-7 sm:rounded-3xl sm:p-7 md:grid-cols-[12rem_minmax(0,1fr)]">
                  {p.image && <img src={p.image} alt={p.title} loading="lazy" className="mx-auto aspect-[4/5] w-32 rounded-xl object-cover ring-2 ring-gold/40 sm:w-full sm:rounded-2xl" />}
                  <div className={`min-w-0 text-center sm:text-left ${p.image ? "" : "sm:col-span-2"}`}>
                    {p.title && <h3 className="font-display text-lg font-bold text-primary sm:text-xl [overflow-wrap:anywhere]">{p.title}</h3>}
                    {p.subtitle && <p className="mt-1 text-sm font-semibold text-gold">{p.subtitle}</p>}
                    {p.description && <p className="mt-3 whitespace-pre-line font-serif text-base leading-relaxed sm:mt-4 sm:text-lg text-foreground/85 [overflow-wrap:anywhere]">{p.description}</p>}
                    <SocialLinks items={p.links} align="start" />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
      {links.length > 0 && (
        <section className="mx-auto max-w-4xl px-6 py-16 text-center">
          {c.linksTitle && <h2 className="font-display text-2xl font-bold text-primary">{c.linksTitle}</h2>}
          <ul className="mt-6 flex flex-wrap justify-center gap-3">
            {links.map((l, i) => (
              <li key={i}>
                <a href={l.href} {...(isExternal(l.href) ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="inline-flex max-w-full items-center rounded-full border border-gold bg-card px-5 py-2.5 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground [overflow-wrap:anywhere]">{l.label}</a>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
