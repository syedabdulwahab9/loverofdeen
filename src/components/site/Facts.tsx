/** A labelled list of programme facts. Rows without a value are left out, so only confirmed information is shown. */
export function Facts({ rows }: { rows: { label: string; value: string | undefined }[] }) {
  const shown = rows.filter((r) => r.value && r.value.trim());
  if (!shown.length) return null;
  return (
    <dl className="divide-y divide-border border-y border-border text-sm">
      {shown.map((r) => (
        <div key={r.label} className="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-3 py-2.5">
          <dt className="font-display text-[11px] font-bold uppercase tracking-wider text-gold">{r.label}</dt>
          <dd className="leading-relaxed text-foreground/85">{r.value}</dd>
        </div>
      ))}
    </dl>
  );
}
