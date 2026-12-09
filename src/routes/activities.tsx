import { createFileRoute } from "@tanstack/react-router";
import { PageHero, SectionTitle, cardClass } from "@/components/site/PageHero";
import { useContent } from "@/lib/content";
import { pageHead } from "@/lib/head";

export const Route = createFileRoute("/activities")({
  head: () => pageHead("Activities and Achievements", "Five years of Islamic courses, workshops and community programmes.", "/activities"),
  component: Page,
});

function Page() {
  const c = useContent("activities");
  return (
    <>
      <PageHero eyebrow="Activities and Achievements" title="Five Years of Service" text={c.intro} />
      <section className="mx-auto max-w-6xl px-4 pt-16 sm:px-6 md:pt-20">
        <SectionTitle eyebrow="ACHIEVEMENTS" title={c.achievementsTitle} />
        <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3">
          {c.achievements.map((a, i) => (
            <div key={i} className="rounded-2xl border border-gold/50 bg-card p-5 text-center shadow-elegant sm:p-7">
              <p className="font-sans text-3xl font-bold tracking-tight text-primary">{a.number}</p>
              <p className="mt-1 font-display text-xs font-bold uppercase tracking-wider text-gold sm:text-sm">{a.label}</p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{a.text}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-20">
        <SectionTitle eyebrow="ACTIVITIES" title={c.activitiesTitle} />
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {c.items.map((a, i) => (
            <article key={i} className={cardClass}>
              {a.image && <img src={a.image} alt={a.title} loading="lazy" className="mb-4 aspect-video w-full rounded-lg object-cover" />}
              <h2 className="font-display text-lg font-bold text-primary">{a.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{a.description}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
