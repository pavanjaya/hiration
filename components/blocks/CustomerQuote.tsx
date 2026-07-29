export function CustomerQuote({
  quote,
  name,
  role,
  institution,
  isPlaceholder = true,
}: {
  quote: string;
  name: string;
  role: string;
  institution: string;
  isPlaceholder?: boolean;
}) {
  return (
    <figure className="rounded-[var(--radius-card)] bg-[#F9F6EC] p-8">
      <blockquote className="display-heading text-xl leading-snug sm:text-2xl">
        &ldquo;{quote}&rdquo;
      </blockquote>
      <figcaption className="mt-6 text-sm text-ink/60">
        <span className="font-semibold text-ink">{name}</span>, {role} —{" "}
        {institution}
        {isPlaceholder ? (
          <span className="mt-1 block text-xs italic text-ink/40">
            [QUOTE PENDING CUSTOMER APPROVAL]
          </span>
        ) : null}
      </figcaption>
    </figure>
  );
}
