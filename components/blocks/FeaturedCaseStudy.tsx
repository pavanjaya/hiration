import { Button } from "@/components/ui/Button";

export function FeaturedCaseStudy({
  institutionType,
  challenge,
  approach,
  result,
  quote,
  name,
  role,
}: {
  institutionType: string;
  challenge: string;
  approach: string;
  result: string;
  quote: string;
  name: string;
  role: string;
}) {
  return (
    <div className="grid gap-0 overflow-hidden rounded-[var(--radius-card)] lg:grid-cols-2">
      <div className="bg-indigo p-8 text-cream sm:p-10">
        <p className="eyebrow text-coral">{institutionType}</p>
        <blockquote className="display-heading mt-4 text-2xl leading-snug sm:text-3xl">
          &ldquo;{quote}&rdquo;
        </blockquote>
        <p className="mt-6 text-sm text-cream/70">
          {name}, {role}
        </p>
        <p className="mt-1 text-xs italic text-cream/40">
          [QUOTE PENDING CUSTOMER APPROVAL]
        </p>
      </div>
      <div className="flex flex-col justify-center gap-6 bg-[#F9F6EC] p-8 sm:p-10">
        <div>
          <p className="text-xs font-bold uppercase tracking-wide text-ink/50">
            Original challenge
          </p>
          <p className="mt-1 text-sm text-ink/80">{challenge}</p>
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-wide text-ink/50">
            Implementation approach
          </p>
          <p className="mt-1 text-sm text-ink/80">{approach}</p>
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-wide text-ink/50">
            Measurable result
          </p>
          <p className="mt-1 text-sm font-semibold text-[var(--color-moss)]">
            {result}
          </p>
          <p className="mt-1 text-xs italic text-ink/40">
            [RESULT PENDING VERIFICATION]
          </p>
        </div>
        <Button href="/higher-ed/customer-stories/" variant="secondary" className="self-start">
          Read more customer stories
        </Button>
      </div>
    </div>
  );
}
