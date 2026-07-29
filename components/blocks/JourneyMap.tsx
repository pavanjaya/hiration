export type JourneyStage = {
  stage: string;
  capabilities: string[];
};

export function JourneyMap({ stages }: { stages: JourneyStage[] }) {
  return (
    <div className="grid gap-4 lg:grid-cols-5">
      {stages.map((s, i) => (
        <div key={s.stage} className="relative">
          <div className="rounded-[var(--radius-card-sm)] border border-line bg-cream-100 p-5">
            <p className="eyebrow text-ink">
              {String(i + 1).padStart(2, "0")}
            </p>
            <p className="display-heading mt-2 text-lg">{s.stage}</p>
            <ul className="mt-3 space-y-1.5">
              {s.capabilities.map((c) => (
                <li key={c} className="text-xs text-ink/65">
                  {c}
                </li>
              ))}
            </ul>
          </div>
          {i < stages.length - 1 && (
            <span
              className="absolute -right-3 top-1/2 hidden -translate-y-1/2 text-lg text-ink/25 lg:block"
              aria-hidden
            >
              →
            </span>
          )}
        </div>
      ))}
    </div>
  );
}
