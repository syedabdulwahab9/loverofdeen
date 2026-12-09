import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { toast } from "sonner";
import { PageHero, SectionTitle, cardClass } from "@/components/site/PageHero";
import { useContent } from "@/lib/content";
import { pageHead } from "@/lib/head";
import { messages, whatsappLink } from "@/lib/messages";

export const Route = createFileRoute("/donate")({
  head: () => pageHead("Donations and Support", "Support the institution and help keep Islamic learning accessible.", "/donate"),
  component: Page,
});

function Page() {
  const c = useContent("donate");
  const s = useContent("settings");
  const num = String(c.upiNumber ?? "").replace(/\D/g, "");
  const vpa = String(c.upiId ?? "").trim();
  const wa = String(s.whatsapp ?? "").replace(/\D/g, "");
  const [amount, setAmount] = useState("");
  const [monthly, setMonthly] = useState(false);

  const amt = amount.replace(/\D/g, "");
  const shown = amt ? Number(amt).toLocaleString("en-IN") : "";
  const note = monthly ? "Monthly donation" : "Donation";
  const upi = vpa
    ? `upi://pay?pa=${encodeURIComponent(vpa)}&pn=${encodeURIComponent(String(c.payeeName ?? ""))}&cu=INR&tn=${encodeURIComponent(note)}${amt ? `&am=${amt}.00` : ""}`
    : "";
  const waMsg = messages.donated(shown, monthly);
  const waMonthly = messages.monthlyDonation();

  const copy = (t: string) => { void navigator.clipboard?.writeText(t).then(() => toast.success("Copied")); };
  const share = async () => {
    const text = `Support Lover of Deen Institution Online — UPI: ${num}`;
    if (navigator.share) {
      try { await navigator.share({ title: "Lover of Deen Institution Online", text }); } catch { /* cancelled */ }
    } else copy(text);
  };

  const bank = String(c.bankAccount ?? "").trim();

  return (
    <>
      <PageHero eyebrow={c.eyebrow} title={c.pageTitle} text={c.intro} />

      <section className="mx-auto max-w-4xl px-6 py-16">
        <div className="grid gap-6 sm:grid-cols-3">{c.needs.map((n, i) => (<div key={i} className={`${cardClass} text-center`}><p className="font-display font-bold text-primary">{n.text}</p></div>))}</div>

        <div className="mt-14">
          <SectionTitle eyebrow={c.amountEyebrow} title={c.amountTitle} />
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {c.amounts.map((a, i) => {
              const on = amt === String(a).replace(/\D/g, "");
              return (
                <button key={i} type="button" onClick={() => setAmount(String(a).replace(/\D/g, ""))} className={`rounded-full border-2 px-6 py-3 font-display text-sm font-bold transition ${on ? "border-gold bg-gold-gradient text-accent-foreground" : "border-border bg-card text-primary hover:border-gold"}`}>
                  ₹{Number(String(a).replace(/\D/g, "") || 0).toLocaleString("en-IN")}
                </button>
              );
            })}
          </div>
          <div className="mx-auto mt-5 flex max-w-sm items-center gap-3 rounded-2xl border border-border bg-card p-3">
            <span className="pl-2 font-display text-lg font-bold text-primary">₹</span>
            <input value={amount} onChange={(e) => setAmount(e.target.value.replace(/\D/g, ""))} inputMode="numeric" placeholder={c.ownAmountPlaceholder} aria-label={c.ownAmountPlaceholder} className="min-w-0 flex-1 bg-transparent py-1 text-lg font-semibold text-foreground outline-none placeholder:text-muted-foreground/70" />
            {amt && <button type="button" onClick={() => setAmount("")} className="pr-2 text-xs font-semibold text-muted-foreground hover:text-destructive">{c.clearButton}</button>}
          </div>
          <div className="mt-5 flex justify-center">
            <button type="button" onClick={() => setMonthly(!monthly)} className={`inline-flex items-center gap-2 rounded-full border-2 px-5 py-2.5 text-sm font-semibold transition ${monthly ? "border-gold bg-primary text-primary-foreground" : "border-border bg-card text-primary hover:border-gold"}`}>
              <span className={`flex h-4 w-4 items-center justify-center rounded-full border-2 ${monthly ? "border-gold bg-gold" : "border-muted-foreground/50"}`}>{monthly && <span className="h-1.5 w-1.5 rounded-full bg-primary" />}</span>
              {c.monthlyButton}
            </button>
          </div>
          <p className="mx-auto mt-4 max-w-md text-center font-serif text-sm text-muted-foreground">{c.monthlyNote}</p>
        </div>

        <div className="mt-14">
          <SectionTitle eyebrow={c.impactEyebrow} title={c.impactTitle} />
          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {c.causes.map((n, i) => (
              <div key={i} className="flex items-start gap-4 rounded-2xl border border-border bg-card p-6 shadow-elegant">
                <span className="shrink-0 rounded-full bg-gold/15 px-4 py-2 font-display text-base font-bold text-primary">{n.amount}</span>
                <p className="pt-1.5 text-sm text-foreground/90">{n.text}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 rounded-3xl bg-emerald-deep islamic-pattern p-8 text-center md:p-10">
          <p className="font-display text-2xl font-bold text-gold">{c.boxTitle}</p>
          <p className="mx-auto mt-3 max-w-xl text-primary-foreground/80">{c.boxText}</p>

          <div className="mx-auto mt-8 max-w-md space-y-3 rounded-2xl border border-gold/50 bg-card/95 p-6 text-left">
            {num && (
              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-xs uppercase tracking-wider text-muted-foreground">{c.upiNumberLabel}</p>
                  <p className="font-display text-xl font-bold text-primary">{num}</p>
                </div>
                <button type="button" onClick={() => copy(num)} className="shrink-0 rounded-full border border-gold px-4 py-2 text-sm font-semibold text-primary">{c.copyButton}</button>
              </div>
            )}
            {vpa && (
              <div className="flex items-center justify-between gap-3 border-t border-border pt-3">
                <div className="min-w-0"><p className="text-xs uppercase tracking-wider text-muted-foreground">{c.upiIdLabel}</p><p className="truncate font-display text-lg font-bold text-primary">{vpa}</p></div>
                <button type="button" onClick={() => copy(vpa)} className="shrink-0 rounded-full border border-gold px-4 py-2 text-sm font-semibold text-primary">{c.copyButton}</button>
              </div>
            )}
            {c.payeeName && <p className="text-sm text-muted-foreground">{c.nameLabel}: {c.payeeName}</p>}
            {amt && <p className="border-t border-border pt-3 text-sm text-muted-foreground">{c.amountNote} <span className="font-semibold text-primary">₹{shown}</span>{monthly ? ` — ${c.everyMonthNote}` : ""}</p>}
          </div>

          {bank && (
            <div className="mx-auto mt-6 max-w-md rounded-2xl border border-gold/40 bg-card/95 p-6 text-left">
              <p className="font-display text-sm font-bold uppercase tracking-wider text-primary">{c.bankTitle}</p>
              <div className="mt-3 space-y-2 text-sm">
                {c.bankName && <div className="flex justify-between gap-3"><span className="text-muted-foreground">{c.bankNameLabel}</span><span className="font-semibold text-primary">{c.bankName}</span></div>}
                <div className="flex items-center justify-between gap-3"><span className="text-muted-foreground">{c.bankAccountLabel}</span><button type="button" onClick={() => copy(bank)} className="font-semibold text-primary hover:underline">{bank} · {c.copyButton}</button></div>
                {c.bankIfsc && <div className="flex items-center justify-between gap-3"><span className="text-muted-foreground">{c.bankIfscLabel}</span><button type="button" onClick={() => copy(c.bankIfsc)} className="font-semibold text-primary hover:underline">{c.bankIfsc} · {c.copyButton}</button></div>}
                {c.bankBranch && <div className="flex justify-between gap-3"><span className="text-muted-foreground">{c.bankBranchLabel}</span><span className="font-semibold text-primary">{c.bankBranch}</span></div>}
              </div>
            </div>
          )}

          <div className="mt-7 flex flex-wrap justify-center gap-3">
            {upi && <a href={upi} className="rounded-full bg-gold-gradient px-8 py-3 font-display text-sm font-bold text-accent-foreground">{c.payButton}</a>}
            <a href={whatsappLink(wa, waMsg)} target="_blank" rel="noopener noreferrer" className="rounded-full border-2 border-gold px-8 py-3 font-display text-sm font-bold text-gold">{c.donatedButton}</a>
            <a href={whatsappLink(wa, waMonthly)} target="_blank" rel="noopener noreferrer" className="rounded-full border-2 border-gold/60 px-8 py-3 font-display text-sm font-bold text-gold/90">{c.monthlySetupButton}</a>
          </div>
          <div className="mt-5 flex justify-center">
            <button type="button" onClick={() => void share()} className="text-sm font-semibold text-primary-foreground/80 underline-offset-4 hover:text-gold hover:underline">{c.shareButton}</button>
          </div>
        </div>

        {c.quote && <p className="mx-auto mt-12 max-w-2xl text-center font-serif text-xl italic text-primary/80">{c.quote}</p>}
      </section>
    </>
  );
}
