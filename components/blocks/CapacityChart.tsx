export function CapacityChart() {
  return (
    <div className="flex h-full flex-col justify-between rounded-[var(--radius-card)] bg-[#F9F6EC] p-8">
      <div className="flex items-center gap-2 text-ink/40">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.5}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-5 w-5"
          aria-hidden
        >
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3.5 2" />
        </svg>
        <p className="eyebrow">Per-term capacity</p>
      </div>

      <div className="mt-10 flex flex-1 items-end justify-center gap-10 sm:gap-16">
        <div className="flex flex-col items-center">
          <span className="mb-2 text-sm font-semibold text-ink/70">100%</span>
          <div className="h-44 w-16 rounded-t-xl bg-coral sm:w-20" />
          <p className="mt-4 max-w-[7rem] text-center text-xs font-medium text-ink/60">
            Student demand for career prep
          </p>
        </div>
        <div className="flex flex-col items-center">
          <span className="mb-2 text-sm font-semibold text-ink/70">~35%</span>
          <div className="h-16 w-16 self-end rounded-t-xl bg-indigo sm:w-20" />
          <p className="mt-4 max-w-[7rem] text-center text-xs font-medium text-ink/60">
            Available advisor office hours
          </p>
        </div>
      </div>

      <p className="mt-10 text-center text-xs text-ink/40">
        Illustrative gap — actual capacity varies by institution and term.
      </p>
    </div>
  );
}
