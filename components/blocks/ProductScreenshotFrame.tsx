export function ProductScreenshotFrame({
  label,
  tone = "cream",
}: {
  label: string;
  tone?: "cream" | "indigo";
}) {
  const isIndigo = tone === "indigo";
  return (
    <div
      className={`rounded-[var(--radius-card)] border ${
        isIndigo
          ? "border-white/15 bg-white/5"
          : "border-line bg-cream-100"
      } p-3 shadow-sm`}
    >
      <div className="flex gap-1.5 px-2 pb-3 pt-1">
        <span className="h-2.5 w-2.5 rounded-full bg-coral" />
        <span className="h-2.5 w-2.5 rounded-full bg-[var(--color-moss)]" />
        <span
          className={`h-2.5 w-2.5 rounded-full ${
            isIndigo ? "bg-white/40" : "bg-ink/20"
          }`}
        />
      </div>
      <div
        className={`flex aspect-[16/10] items-center justify-center rounded-[calc(var(--radius-card)-8px)] border border-dashed ${
          isIndigo ? "border-white/20 text-cream/50" : "border-ink/15 text-ink/40"
        } text-center text-sm font-medium`}
      >
        <span className="max-w-xs px-6">{label}</span>
      </div>
    </div>
  );
}
