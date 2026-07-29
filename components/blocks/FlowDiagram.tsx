export function FlowDiagram({
  steps,
  tone = "cream",
}: {
  steps: string[];
  tone?: "cream" | "indigo";
}) {
  const isIndigo = tone === "indigo";
  return (
    <div
      className={`rounded-[var(--radius-card)] border p-6 ${
        isIndigo ? "border-white/15 bg-white/5" : "border-line bg-cream-100"
      }`}
    >
      <ol className="flex flex-col gap-0">
        {steps.map((step, i) => (
          <li key={step} className="relative pb-8 pl-9 last:pb-0">
            {i < steps.length - 1 && (
              <span
                className={`absolute left-[11px] top-6 h-full w-px ${
                  isIndigo ? "bg-white/20" : "bg-ink/15"
                }`}
                aria-hidden
              />
            )}
            <span
              className={`absolute left-0 top-0.5 flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold ${
                isIndigo
                  ? "bg-coral text-cream"
                  : "bg-indigo text-cream"
              }`}
            >
              {i + 1}
            </span>
            <p
              className={`text-sm font-semibold ${
                isIndigo ? "text-cream" : "text-ink"
              }`}
            >
              {step}
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}
