function XIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      className="h-3 w-3"
      aria-hidden
    >
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-3 w-3"
      aria-hidden
    >
      <path d="M5 12.5 9.5 17 19 7" />
    </svg>
  );
}

export function WorkflowComparison({
  without,
  withHiration,
}: {
  without: string[];
  withHiration: string[];
}) {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="rounded-[var(--radius-card)] bg-[#F9F6EC] p-6 sm:p-8">
        <p className="eyebrow text-ink/40">Without a connected workflow</p>
        <ul className="mt-5 space-y-4">
          {without.map((item) => (
            <li key={item} className="flex gap-3 text-sm text-ink/70">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-ink/10 text-ink/50">
                <XIcon />
              </span>
              {item}
            </li>
          ))}
        </ul>
      </div>
      <div className="rounded-[var(--radius-card)] bg-moss-100 p-6 sm:p-8">
        <p className="eyebrow text-[var(--color-moss)]">With Hiration</p>
        <ul className="mt-5 space-y-4">
          {withHiration.map((item) => (
            <li key={item} className="flex gap-3 text-sm font-medium text-ink/85">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--color-moss)] text-moss-100">
                <CheckIcon />
              </span>
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
