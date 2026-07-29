import { ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { ProductScreenshotFrame } from "./ProductScreenshotFrame";

type CTA = { label: string; href: string };

export function Hero({
  eyebrow,
  title,
  description,
  primaryCta,
  secondaryCta,
  visual,
  visualLabel,
}: {
  eyebrow?: string;
  title: ReactNode;
  description: string;
  primaryCta: CTA;
  secondaryCta?: CTA;
  visual?: ReactNode;
  visualLabel?: string;
}) {
  return (
    <section className="bg-cream">
      <div className="container-page grid gap-12 py-16 md:py-24 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div>
          {eyebrow ? <Badge>{eyebrow}</Badge> : null}
          <h1 className="display-heading mt-5 text-4xl sm:text-5xl md:text-6xl">
            {title}
          </h1>
          <p className="mt-6 max-w-xl text-[16.2px] leading-[25.2px] text-ink/70">{description}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button href={primaryCta.href}>{primaryCta.label}</Button>
            {secondaryCta ? (
              <Button href={secondaryCta.href} variant="secondary">
                {secondaryCta.label}
              </Button>
            ) : null}
          </div>
        </div>
        <div>
          {visual ?? <ProductScreenshotFrame label={visualLabel ?? "Product visual"} />}
        </div>
      </div>
    </section>
  );
}
