import type { Metadata } from "next";
import { Hero } from "@/components/blocks/Hero";
import { Section, SectionHeading } from "@/components/layout/Section";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ProductScreenshotFrame } from "@/components/blocks/ProductScreenshotFrame";
import { MetricBlock } from "@/components/blocks/MetricBlock";
import { CustomerQuote } from "@/components/blocks/CustomerQuote";
import { FAQAccordion } from "@/components/blocks/FAQAccordion";
import { RelatedPageCards } from "@/components/blocks/RelatedPageCards";
import { DemoCTABand } from "@/components/blocks/DemoCTABand";

export const metadata: Metadata = {
  title: "Resume Builder & Review",
  description:
    "Students move from a blank page or weak resume to a stronger, review-ready document — with structured feedback and advisor review built in.",
};

const faqItems = [
  {
    question: "Can students upload an existing resume?",
    answer:
      "Yes. Students can import an existing resume, and Hiration parses it into the editor so they can improve it rather than starting over.",
  },
  {
    question: "What export formats are supported?",
    answer: "Students can export finished resumes as PDF or Word documents.",
  },
  {
    question: "What do the ATS checks actually do?",
    answer:
      "They're rules-based checks for common ATS-readability issues — formatting, section structure, and parsing pitfalls. They're not a guarantee that any specific applicant tracking system will process the resume a certain way.",
  },
  {
    question: "Can advisors review student resumes?",
    answer:
      "Yes. Students can send resumes for review; advisors are assigned as reviewers, leave comments, and set status. Students can resubmit after edits.",
  },
  {
    question: "Can our institution use custom templates?",
    answer:
      "Institutions can select from available templates and configure programme-specific defaults where supported. Advanced custom-template work is handled by Hiration as part of implementation, not self-service design.",
  },
  {
    question: "Does this include cover letters and CVs?",
    answer:
      "Yes. The Cover Letter Builder and CV Builder live alongside the resume editor so students can produce a full application package.",
  },
  {
    question: "Which feedback is rules-based versus AI?",
    answer:
      "Resume score, structure checks, and ATS-readability checks are rules-based and deterministic. Bullet improvement, section rewriting, and question-led suggestions are genuinely AI-assisted — and labeled as such in the product.",
  },
];

export default function ResumeBuilderPage() {
  return (
    <>
      <Breadcrumbs
        items={[
          { label: "Higher Education", href: "/higher-ed/" },
          { label: "Platform", href: "/higher-ed/platform/" },
          { label: "Resume Builder & Review" },
        ]}
      />
      <Hero
        eyebrow="Resume Builder & Review"
        title={
          <>From blank page to <span className="text-ink">review-ready</span> — before the advisor meeting.</>
        }
        description="Students build or import a resume, get immediate structured feedback, and send it for advisor review — all in one workflow. We don't promise guaranteed ATS passage or more interviews; we help students arrive prepared."
        primaryCta={{ label: "Book a Demo", href: "/higher-ed/demo/" }}
        secondaryCta={{ label: "See Interview Preparation", href: "/higher-ed/platform/interview-preparation/" }}
        visualLabel="Resume editor with live score panel"
      />

      <Section>
        <SectionHeading eyebrow="Build & edit" title="Build and edit in one place." />
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <ProductScreenshotFrame label="Live editor with template switcher and PDF preview" />
          <div className="grid content-center gap-3">
            {[
              "Live editor with real-time formatting",
              "Multiple templates",
              "Side-by-side PDF preview",
              "Word and PDF export",
              "Resume import & parsing",
              "Cover Letter Builder",
              "CV Builder",
            ].map((item) => (
              <div
                key={item}
                className="rounded-[var(--radius-card-sm)] border border-line bg-cream-100 px-4 py-3 text-sm font-medium"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section tone="cream-100">
        <SectionHeading
          eyebrow="Rules-based feedback"
          title="Immediate, structured guidance."
          description="Deterministic checks students can act on right away — consistent and explainable, not AI-generated."
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            "Resume score",
            "Structure feedback",
            "Bullet analysis",
            "Skills analysis",
            "Common ATS-readability checks",
            "Job-description matching",
          ].map((item) => (
            <div
              key={item}
              className="rounded-[var(--radius-card-sm)] border border-line bg-cream px-4 py-3 text-sm font-medium"
            >
              {item}
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeading
          eyebrow="Genuine AI-assisted capabilities"
          title="Guided improvement, kept honest."
          description="Separate from rules-based scoring — these capabilities help students reflect and improve without replacing their own voice."
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            "Bullet improvement",
            "Section rewriting",
            "Question-led improvement",
            "Cover-letter generation",
            "Resume parsing",
            "Job-description matching (AI-enabled)",
          ].map((item) => (
            <div
              key={item}
              className="rounded-[var(--radius-card-sm)] border border-[var(--color-moss)]/30 bg-moss-100 px-4 py-3 text-sm font-medium"
            >
              {item}
            </div>
          ))}
        </div>
      </Section>

      <Section tone="cream-100">
        <SectionHeading
          eyebrow="Advisor & reviewer workflow"
          title="Advisors stay in the loop, not out of it."
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <ProductScreenshotFrame label="Review queue with status and comment threads" />
          <div className="grid content-center gap-3">
            {[
              "Send for review",
              "Assigned reviewer",
              "Comments & inline feedback",
              "Review status tracking",
              "Recall & resubmit",
              "Finalisation",
              "Review queues",
              "Cohort-based operations",
            ].map((item) => (
              <div
                key={item}
                className="rounded-[var(--radius-card-sm)] border border-line bg-cream px-4 py-3 text-sm font-medium"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section>
        <SectionHeading
          eyebrow="Institution-specific experience"
          title="Configured for your programme, not generic."
        />
        <p className="mt-6 max-w-2xl text-ink/70">
          Institutions select from available templates and branding options;
          programme-specific configuration is supported where available.
          Advanced customization — new templates, unique scoring rubrics — is
          handled by Hiration during implementation rather than being a
          self-service admin tool.
        </p>
      </Section>

      <Section tone="cream-100">
        <SectionHeading eyebrow="Proof" title="Usage and outcomes." />
        <div className="mt-10">
          <MetricBlock
            metrics={[
              { value: "[TBD]", label: "Documents created", note: "Pending verified figure" },
              { value: "[TBD]", label: "Resume completion rate", note: "Pending verified figure" },
              { value: "[TBD]", label: "Advisor time saved", note: "Pending verified figure" },
              { value: "[TBD]", label: "Active student usage", note: "Pending verified figure" },
            ]}
          />
        </div>
        <div className="mt-6">
          <CustomerQuote
            quote="[CUSTOMER QUOTE PENDING APPROVAL]"
            name="[NAME PENDING]"
            role="Career Services Advisor"
            institution="[INSTITUTION PENDING]"
          />
        </div>
      </Section>

      <Section>
        <SectionHeading eyebrow="FAQ" title="Common questions." />
        <div className="mt-10">
          <FAQAccordion items={faqItems} />
        </div>
      </Section>

      <Section tone="cream-100">
        <SectionHeading eyebrow="Related" title="Continue exploring the platform." />
        <div className="mt-10">
          <RelatedPageCards
            pages={[
              {
                label: "Interview Preparation",
                description: "Recorded practice with structured feedback.",
                href: "/higher-ed/platform/interview-preparation/",
              },
              {
                label: "LinkedIn Review",
                description: "Score and strengthen student profiles.",
                href: "/higher-ed/platform/linkedin-review/",
              },
              {
                label: "Platform Overview",
                description: "See how every product connects.",
                href: "/higher-ed/platform/",
              },
            ]}
          />
        </div>
      </Section>

      <Section>
        <DemoCTABand
          title="See the editor, scoring, and review workflow live."
          secondaryLabel="Explore the Platform"
          secondaryHref="/higher-ed/platform/"
        />
      </Section>
    </>
  );
}
