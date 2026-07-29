import type { Metadata } from "next";
import { Hero } from "@/components/blocks/Hero";
import { Section, SectionHeading } from "@/components/layout/Section";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { JourneyMap } from "@/components/blocks/JourneyMap";
import { CapabilityMatrix } from "@/components/blocks/CapabilityMatrix";
import { RelatedPageCards } from "@/components/blocks/RelatedPageCards";
import { DemoCTABand } from "@/components/blocks/DemoCTABand";
import { ProductScreenshotFrame } from "@/components/blocks/ProductScreenshotFrame";

export const metadata: Metadata = {
  title: "Platform Overview",
  description:
    "See how Hiration's products and institutional layer work together across the student journey — for students, advisors, and administrators.",
};

const journeyStages = [
  {
    stage: "Explore",
    capabilities: ["Career Compass", "Fit & interest assessments"],
  },
  {
    stage: "Prepare",
    capabilities: ["Resume Builder & Review", "LinkedIn Review", "Cover Letter & CV"],
  },
  {
    stage: "Practise",
    capabilities: ["Interview Preparation", "CasePrep", "Learn"],
  },
  {
    stage: "Apply",
    capabilities: ["Job Tracker", "Job discovery"],
  },
  {
    stage: "Improve",
    capabilities: ["Advisor review", "Attempt history", "Career Compass revisit"],
  },
];

const matrixRows = [
  {
    category: "Student preparation",
    items: ["Resume Builder & Review", "LinkedIn Review", "Career Compass", "CasePrep"],
  },
  {
    category: "Human review",
    items: ["Advisor review", "Peer review", "Reviewer queues"],
  },
  {
    category: "Programme management",
    items: ["Cohorts", "Assignments", "Roles & permissions"],
  },
  {
    category: "Engagement",
    items: ["Notices", "Reminders", "Due dates"],
  },
  {
    category: "Reporting",
    items: ["Activity reports", "Exports", "Attention signals"],
  },
  {
    category: "Access & security",
    items: ["SSO (where configured)", "LTI launch", "Role-based access"],
  },
];

export default function PlatformOverviewPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Higher Education", href: "/higher-ed/" }, { label: "Platform" }]} />
      <Hero
        eyebrow="Platform Overview"
        title={
          <>A connected career-readiness platform — <span className="text-ink">not a bundle of unrelated tools.</span></>
        }
        description="Every product shares a student and admin experience, so preparation, practice, and review connect instead of living in silos."
        primaryCta={{ label: "Book a Demo", href: "/higher-ed/demo/" }}
        secondaryCta={{ label: "See Resume Builder & Review", href: "/higher-ed/platform/resume-builder-and-review/" }}
        visualLabel="Platform overview screenshot"
      />

      <Section>
        <SectionHeading eyebrow="Three perspectives" title="One platform, three different views." />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          <div className="rounded-[var(--radius-card)] border border-line bg-cream-100 p-6">
            <p className="eyebrow text-ink">Student</p>
            <p className="mt-2 text-sm text-ink/70">
              A clear path across exploration, preparation, practice, and job
              search — with progress that carries forward instead of
              resetting at each step.
            </p>
          </div>
          <div className="rounded-[var(--radius-card)] border border-line bg-cream-100 p-6">
            <p className="eyebrow text-ink">Advisor</p>
            <p className="mt-2 text-sm text-ink/70">
              Better-prepared students, review access to submissions, and the
              ability to target intervention where it matters most.
            </p>
          </div>
          <div className="rounded-[var(--radius-card)] border border-line bg-cream-100 p-6">
            <p className="eyebrow text-ink">Administrator</p>
            <p className="mt-2 text-sm text-ink/70">
              Cohorts, permissions, workflows, communications, and reporting —
              with Hiration supporting advanced configuration.
            </p>
          </div>
        </div>
      </Section>

      <Section tone="cream-100">
        <SectionHeading
          eyebrow="Career journey map"
          title="Explore → Prepare → Practise → Apply → Improve"
          description="Each stage maps to specific capabilities students move through, often more than once."
        />
        <div className="mt-10">
          <JourneyMap stages={journeyStages} />
        </div>
      </Section>

      <Section>
        <SectionHeading
          eyebrow="Connected data & workflow"
          title="Activity carries forward through the student and admin experience."
        />
        <p className="mt-6 max-w-2xl text-ink/70">
          Student activity is brought together through the student and admin
          experiences — feeding portfolios, review queues, Career Compass
          activity, interview attempts, cohort views, reports, and attention
          signals. Not every module is fully integrated in the same way; this
          page describes how activity is surfaced today, not a promise of
          uniform integration across every capability.
        </p>
        <div className="mt-8">
          <ProductScreenshotFrame label="Admin activity view across cohorts and review queues" />
        </div>
      </Section>

      <Section tone="cream-100">
        <SectionHeading
          eyebrow="Configurable deployment"
          title="Institutions choose what's enabled."
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {[
            "Institutions choose which products are relevant to their programme",
            "Products are enabled per deployment, not bundled by default",
            "Branding and access are configured during implementation",
            "Hiration supports advanced technical setup (SSO, LTI)",
            "Admins manage daily operations after launch",
          ].map((item) => (
            <div
              key={item}
              className="rounded-[var(--radius-card-sm)] border border-line bg-cream px-4 py-3 text-sm font-medium text-ink/80"
            >
              {item}
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeading eyebrow="Capability matrix" title="What the platform covers." />
        <div className="mt-10">
          <CapabilityMatrix rows={matrixRows} />
        </div>
      </Section>

      <Section tone="cream-100">
        <SectionHeading
          eyebrow="Platform expansion"
          title="An expanding platform, not a fixed product line."
        />
        <p className="mt-6 max-w-2xl text-ink/70">
          Job Tracker, Notice Board, and Learn are part of the platform today,
          surfaced within the products above. Additional capabilities are in
          active development —{" "}
          <span className="italic text-ink/50">
            [ROADMAP ITEMS SHOWN ONLY ONCE SHIPPED]
          </span>
          , not promised ahead of availability.
        </p>
      </Section>

      <Section>
        <SectionHeading eyebrow="Go deeper" title="Explore individual products." />
        <div className="mt-10">
          <RelatedPageCards
            pages={[
              {
                label: "Resume Builder & Review",
                description: "Editor, structured feedback, and advisor review.",
                href: "/higher-ed/platform/resume-builder-and-review/",
              },
              {
                label: "Interview Preparation",
                description: "Recorded practice with feedback across three dimensions.",
                href: "/higher-ed/platform/interview-preparation/",
              },
              {
                label: "Career Services Admin",
                description: "Rosters, cohorts, review queues, and reporting.",
                href: "/higher-ed/career-services-admin/",
              },
            ]}
          />
        </div>
      </Section>

      <Section tone="cream-100">
        <DemoCTABand
          title="See how the platform fits your career-services model."
          secondaryLabel="Back to Higher Education overview"
          secondaryHref="/higher-ed/"
        />
      </Section>
    </>
  );
}
