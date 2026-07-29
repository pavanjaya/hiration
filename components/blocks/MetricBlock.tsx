export function MetricBlock({
  metrics,
  tone = "cream",
}: {
  metrics: { value: string; label: string; note?: string }[];
  tone?: "cream" | "indigo";
}) {
  const isIndigo = tone === "indigo";
  return (
    <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
      {metrics.map((m) => (
        <div
          key={m.label}
          className={`rounded-[var(--radius-card-sm)] border p-5 ${
            isIndigo ? "border-white/15 bg-white/5" : "border-line bg-cream-100"
          }`}
        >
          <p
            className={`display-heading text-3xl ${
              isIndigo ? "text-coral" : "text-ink"
            }`}
          >
            {m.value}
          </p>
          <p
            className={`mt-1 text-xs font-medium ${
              isIndigo ? "text-cream/70" : "text-ink/60"
            }`}
          >
            {m.label}
          </p>
          {m.note ? (
            <p
              className={`mt-2 text-[11px] italic ${
                isIndigo ? "text-cream/40" : "text-ink/35"
              }`}
            >
              {m.note}
            </p>
          ) : null}
        </div>
      ))}
    </div>
  );
}
