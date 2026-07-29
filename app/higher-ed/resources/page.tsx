import type { Metadata } from "next";
import { Section, SectionHeading } from "@/components/layout/Section";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Badge } from "@/components/ui/Badge";
import { ResourceCard } from "@/components/blocks/ResourceCard";
import { DemoCTABand } from "@/components/blocks/DemoCTABand";

export const metadata: Metadata = {
  title: "Resources",
  description:
    "Guides, research, product resources, and adoption content for career-services teams — an inbound content system, not a blog archive.",
};

const categories: { type: string; items: { title: string; description: string }[] }[] = [
  {
    type: "Career-Services Guides",
    items: [
      { title: "Scaling office hours without more headcount", description: "A framework for triaging appointment demand." },
      { title: "Getting faculty buy-in for a new platform", description: "What actually drives adoption beyond the tool." },
    ],
  },
  {
    type: "Research & Reports",
    items: [
      { title: "State of student career readiness", description: "Annual benchmark data across institution types." },
    ],
  },
  {
    type: "Product Guides",
    items: [
      { title: "Setting up cohorts and review queues", description: "A walkthrough for new admins." },
    ],
  },
  {
    type: "Webinars & Templates",
    items: [
      { title: "Launch communications template pack", description: "Emails and notices for a smooth rollout." },
    ],
  },
];

export default function ResourcesPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Higher Education", href: "/higher-ed/" }, { label: "Resources" }]} />
      <Section>
        <Badge>Content hub</Badge>
        <h1 className="display-heading mt-5 max-w-3xl text-4xl sm:text-5xl">
          Resources for career-services teams.
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-ink/70">
          Guides, research, product resources, and adoption content — built
          as an ongoing content system, not a dated blog archive.
        </p>
      </Section>

      {categories.map((cat) => (
        <Section key={cat.type} tone="cream-100">
          <SectionHeading title={cat.type} />
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {cat.items.map((item) => (
              <ResourceCard
                key={item.title}
                type={cat.type}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>
        </Section>
      ))}

      <Section>
        <DemoCTABand
          title="Want resources tailored to your institution type?"
          secondaryLabel="Back to Higher Education overview"
          secondaryHref="/higher-ed/"
        />
      </Section>
    </>
  );
}
