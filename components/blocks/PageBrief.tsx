import { Section, SectionHeading } from "@/components/layout/Section";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Badge } from "@/components/ui/Badge";
import { DemoCTABand } from "@/components/blocks/DemoCTABand";
import { RelatedPageCards, RelatedPage } from "@/components/blocks/RelatedPageCards";

export type BriefSection = {
  heading: string;
  bullets: string[];
  note?: string;
};

export function PageBrief({
  crumb,
  title,
  purpose,
  sections,
  related,
}: {
  crumb: { label: string; href?: string }[];
  title: string;
  purpose: string;
  sections: BriefSection[];
  related: RelatedPage[];
}) {
  return (
    <>
      <Breadcrumbs items={crumb} />
      <Section>
        <Badge>Scaffolded route — content brief</Badge>
        <h1 className="display-heading mt-5 max-w-3xl text-4xl sm:text-5xl">
          {title}
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-ink/70">{purpose}</p>
        <p className="mt-4 max-w-2xl text-sm italic text-ink/40">
          This route is live but not yet built out as a full page — the brief
          below documents the structure and content it should ship with.
        </p>
      </Section>

      {sections.map((section) => (
        <Section key={section.heading} tone="cream-100">
          <SectionHeading title={section.heading} />
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {section.bullets.map((b) => (
              <li
                key={b}
                className="rounded-[var(--radius-card-sm)] border border-line bg-cream px-4 py-3 text-sm text-ink/75"
              >
                {b}
              </li>
            ))}
          </ul>
          {section.note ? (
            <p className="mt-4 text-xs italic text-ink/40">{section.note}</p>
          ) : null}
        </Section>
      ))}

      <Section>
        <SectionHeading eyebrow="Related" title="Continue exploring." />
        <div className="mt-10">
          <RelatedPageCards pages={related} />
        </div>
      </Section>

      <Section tone="cream-100">
        <DemoCTABand
          title="Want to see this in a live walkthrough?"
          secondaryLabel="Back to Higher Education overview"
          secondaryHref="/higher-ed/"
        />
      </Section>
    </>
  );
}
