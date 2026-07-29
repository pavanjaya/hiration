import { Button } from "@/components/ui/Button";

export function DemoCTABand({
  title,
  description,
  primaryLabel = "Book a Demo",
  secondaryLabel,
  secondaryHref,
}: {
  title: string;
  description?: string;
  primaryLabel?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}) {
  return (
    <div className="rounded-[var(--radius-card)] bg-indigo px-8 py-14 text-center text-cream sm:px-16">
      <h2 className="display-heading mx-auto max-w-2xl text-3xl sm:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="mx-auto mt-4 max-w-xl text-cream/70">{description}</p>
      ) : null}
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Button href="/higher-ed/demo/">{primaryLabel}</Button>
        {secondaryLabel && secondaryHref ? (
          <Button href={secondaryHref} variant="on-dark">
            {secondaryLabel}
          </Button>
        ) : null}
      </div>
    </div>
  );
}
