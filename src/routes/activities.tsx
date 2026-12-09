import { createFileRoute } from "@tanstack/react-router";
import { PageHero, SectionTitle, cardClass } from "@/components/site/PageHero";
import { Facts } from "@/components/site/Facts";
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
        <p className="mx-auto mt-5 max-w-2xl text-center text-sm leading-relaxed text-muted-foreground">{c.activitiesNote}</p>
        <div className="mt-12 space-y-14">
          {c.groups.map((g, gi) => (
            <div key={gi}>
              <h3 className="flex items-center gap-3 font-display text-xl font-bold text-primary">
                <span className="h-2 w-2 shrink-0 rotate-45 bg-gold" />{g.name}
              </h3>
              <div className="mt-6 grid gap-6 md:grid-cols-2">
                {g.items.map((a, i) => (
                  <article key={i} className={`min-w-0 ${cardClass}`}>
                    {a.image && <img src={a.image} alt={a.title} loading="lazy" className="mb-4 aspect-video w-full rounded-lg object-cover" />}
                    <h4 className="font-display text-lg font-bold text-primary">{a.title}</h4>
                    <div className="mt-4">
                      <Facts rows={[
                        { label: "Duration", value: a.duration },
                        { label: "Purpose", value: a.purpose },
                        { label: "Participation", value: a.participation },
                      ]} />
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
