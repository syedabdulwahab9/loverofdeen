import { createFileRoute } from "@tanstack/react-router";
import { PageHero, SectionTitle } from "@/components/site/PageHero";
import { Facts } from "@/components/site/Facts";
import { useContent } from "@/lib/content";
import { pageHead } from "@/lib/head";
import { messages, whatsappLink } from "@/lib/messages";

export const Route = createFileRoute("/programs")({
  head: () => pageHead("Courses and Programmes", "Tajweed, Qur’an with translation, Namaz training, Nikah course, workshops and more.", "/programs"),
  component: Page,
});

function Page() {
  const c = useContent("programmes");
  const settings = useContent("settings");
  const wa = (title: string) => whatsappLink(settings.whatsapp, messages.course(title));
  return (
    <>
      <PageHero eyebrow="Courses and Programmes" title="Courses & Activities" text={c.intro} />
      <div className="mx-auto max-w-7xl space-y-20 px-6 py-20">
        {c.groups.map((g, gi) => (
          <section key={gi}>
            <SectionTitle eyebrow="Programmes" title={g.name} />
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {g.items.map((p, i) => (
                <article key={i} className="flex min-w-0 flex-col rounded-2xl border border-border border-t-4 border-t-gold bg-card p-6 shadow-elegant sm:p-7">
                  <h3 className="font-display text-lg font-bold text-primary">{p.title}</h3>
                  <div className="mt-4 flex-1">
                    <Facts rows={[
                      { label: "Purpose", value: p.summary },
                      { label: "Duration", value: p.duration },
                      { label: "Mode", value: p.mode },
                      { label: "For", value: p.audience },
                      { label: "Participation", value: p.participation },
                      { label: "Fee", value: p.fee },
                    ]} />
                  </div>
                  <a href={wa(p.title)} target="_blank" rel="noopener noreferrer" className="mt-5 rounded-full bg-primary py-2 text-center text-sm font-semibold text-primary-foreground hover:bg-primary/90">Enquire on WhatsApp</a>
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
