export function Badge({
  children,
  tone = "cream",
}: {
  children: React.ReactNode;
  tone?: "cream" | "moss" | "indigo";
}) {
  const toneClasses = {
    cream: "bg-cream-200 text-ink",
    moss: "bg-moss-100 text-[var(--color-moss)]",
    indigo: "bg-white/10 text-cream",
  }[tone];

  return (
    <span
      className={`eyebrow inline-flex items-center rounded-[var(--radius-pill)] px-3 py-1 ${toneClasses}`}
    >
      {children}
    </span>
  );
}
