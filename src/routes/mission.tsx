import { createFileRoute } from "@tanstack/react-router";
import { PageHero, SectionTitle, cardClass } from "@/components/site/PageHero";
import { useContent } from "@/lib/content";
import { pageHead } from "@/lib/head";

export const Route = createFileRoute("/mission")({
  head: () => pageHead("Vision and Mission", "Our mission, vision and the values that guide us.", "/mission"),
  component: Page,
});

function Page() {
  const c = useContent("mission");
  return (
    <>
      <PageHero eyebrow={c.eyebrow} title={c.pageTitle} text={c.intro} />
      <section className="mx-auto grid max-w-5xl gap-8 px-6 py-20 md:grid-cols-2">
        <div className={cardClass}><h2 className="font-display text-2xl font-bold text-primary">{c.missionTitle}</h2><p className="mt-4 text-muted-foreground">{c.mission}</p></div>
        <div className={cardClass}><h2 className="font-display text-2xl font-bold text-primary">{c.visionTitle}</h2><p className="mt-4 text-muted-foreground">{c.vision}</p></div>
      </section>
      <section className="bg-secondary islamic-pattern py-20"><div className="mx-auto max-w-6xl px-6"><SectionTitle eyebrow={c.valuesEyebrow} title={c.valuesTitle} />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">{c.values.map((v, i) => (<div key={i} className="rounded-t-[3rem] border border-gold/50 bg-card p-6 text-center"><p className="font-display text-lg font-bold text-primary">{v.name}</p><p className="mt-2 text-sm text-muted-foreground">{v.text}</p></div>))}</div></div></section>
    </>
  );
}
