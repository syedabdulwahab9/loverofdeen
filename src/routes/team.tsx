import { createFileRoute } from "@tanstack/react-router";
import { PageHero, cardClass } from "@/components/site/PageHero";
import { useContent } from "@/lib/content";
import { pageHead } from "@/lib/head";
import { SocialLinks } from "@/components/site/SocialLinks";

export const Route = createFileRoute("/team")({
  head: () => pageHead("Our Team and Leadership", "The teachers, scholars and leadership behind the institution.", "/team"),
  component: Page,
});

function Page() {
  const c = useContent("team");
  return (
    <>
      <PageHero eyebrow={c.eyebrow} title={c.pageTitle} text={c.intro} />
      <section className="mx-auto grid max-w-6xl gap-6 px-6 py-20 sm:grid-cols-2 lg:grid-cols-4">
        {c.members.map((m, i) => (
          <article key={i} className={`${cardClass} text-center`}>
            {m.photo ? <img src={m.photo} alt={m.name} loading="lazy" className="mx-auto h-24 w-24 rounded-full object-cover ring-4 ring-gold/40" /> : <div className="mx-auto h-24 w-24 rounded-full bg-primary islamic-pattern ring-4 ring-gold/40" />}
            <h2 className="mt-4 font-display text-lg font-bold text-primary">{m.name}</h2>
            <p className="mt-1 text-sm text-gold">{m.role}</p>
            {m.bio && <p className="mt-3 text-sm text-muted-foreground">{m.bio}</p>}
            <SocialLinks items={m.socials ?? []} />
          </article>
        ))}
      </section>
    </>
  );
}
