export function ResourceCard({
  type,
  title,
  description,
}: {
  type: string;
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-[var(--radius-card-sm)] border border-line bg-cream-100 p-5">
      <span className="eyebrow text-[var(--color-moss)]">{type}</span>
      <p className="mt-2 text-sm font-semibold">{title}</p>
      <p className="mt-1 text-xs text-ink/60">{description}</p>
      <p className="mt-3 text-xs italic text-ink/35">[COMING SOON]</p>
    </div>
  );
}
