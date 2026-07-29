import type { Metadata } from "next";
import { Hero } from "@/components/blocks/Hero";
import { Section, SectionHeading } from "@/components/layout/Section";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ProductScreenshotFrame } from "@/components/blocks/ProductScreenshotFrame";
import { CustomerQuote } from "@/components/blocks/CustomerQuote";
import { FAQAccordion } from "@/components/blocks/FAQAccordion";
import { RelatedPageCards } from "@/components/blocks/RelatedPageCards";
import { DemoCTABand } from "@/components/blocks/DemoCTABand";

export const metadata: Metadata = {
  title: "Interview Preparation",
  description:
    "Students practise relevant interviews repeatedly with recorded sessions and structured feedback, while institutions assign, review, and manage preparation.",
};

const faqItems = [
  {
    question: "How is an interview created?",
    answer:
      "From a job description, a job role, a student's resume, an admissions programme, or a question set the institution creates.",
  },
  {
    question: "Is the feedback fully automated?",
    answer:
      "Automated feedback is one perspective. Advisors, counsellors, and peers (where enabled) can add their own review on the same attempt — it's not intended to replace human judgment.",
  },
  {
    question: "How accurate is the delivery and posture feedback?",
    answer:
      "It's a useful, consistent signal — not a claim of perfect accuracy or human-equivalent judgment. We recommend pairing it with advisor review for high-stakes practice.",
  },
  {
    question: "Can institutions assign specific interviews?",
    answer:
      "Yes — to a cohort or an individual student, with due dates, question banks, and optional short access codes for guest or event-based access.",
  },
  {
    question: "Is proctoring required?",
    answer:
      "No. Proctoring is an available institutional capability where enabled, not a default or a central part of the practice experience.",
  },
  {
    question: "Does this connect to an LMS?",
    answer:
      "LTI launch and grade passback are available for supported workflows where configured as part of your implementation.",
  },
];

export default function InterviewPreparationPage() {
  return (
    <>
      <Breadcrumbs
        items={[
          { label: "Higher Education", href: "/higher-ed/" },
          { label: "Platform", href: "/higher-ed/platform/" },
          { label: "Interview Preparation" },
        ]}
      />
      <Hero
        eyebrow="Interview Preparation"
        title={
          <>Practise before the real interview. Get feedback <span className="text-ink">they can act on.</span></>
        }
        description="Recorded practice, repeated as many times as it takes, with specific feedback — plus the ability for advisors and peers to weigh in on the same attempt."
        primaryCta={{ label: "Book a Demo", href: "/higher-ed/demo/" }}
        secondaryCta={{ label: "See Resume Builder & Review", href: "/higher-ed/platform/resume-builder-and-review/" }}
        visualLabel="Recorded interview session with question panel"
      />

      <Section>
        <SectionHeading eyebrow="Relevant practice" title="Interviews built around the real thing." />
        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {["Job description", "Job role", "Resume", "Admissions programme", "Institution question set"].map(
            (item) => (
              <div
                key={item}
                className="rounded-[var(--radius-card-sm)] border border-line bg-cream-100 px-4 py-4 text-center text-sm font-medium"
              >
                {item}
              </div>
            )
          )}
        </div>
      </Section>

      <Section tone="cream-100">
        <SectionHeading eyebrow="Recorded practice" title="A realistic practice environment." />
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <ProductScreenshotFrame label="Camera + mic recording interface with think-time countdown" />
          <div className="grid content-center gap-3">
            {[
              "Camera & microphone recording",
              "Think time before answering",
              "Time limits per question",
              "Retakes where enabled",
              "Question audio",
              "Playback",
              "Attempt history",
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
          eyebrow="Feedback"
          title="Feedback across three dimensions."
          description="A useful, consistent signal — not a claim of perfect accuracy or human-equivalent judgment."
        />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          <div className="rounded-[var(--radius-card)] border border-line bg-cream-100 p-6">
            <p className="eyebrow text-ink">Answer content</p>
            <p className="mt-2 text-sm text-ink/70">
              Whether the response addresses the question, structure, and
              relevant detail.
            </p>
          </div>
          <div className="rounded-[var(--radius-card)] border border-line bg-cream-100 p-6">
            <p className="eyebrow text-ink">Speech & delivery</p>
            <p className="mt-2 text-sm text-ink/70">
              Pace, filler words, clarity, and confidence markers in how the
              answer was delivered.
            </p>
          </div>
          <div className="rounded-[var(--radius-card)] border border-line bg-cream-100 p-6">
            <p className="eyebrow text-ink">Posture & presentation</p>
            <p className="mt-2 text-sm text-ink/70">
              Eye contact, framing, and visual presence during a recorded
              response.
            </p>
          </div>
        </div>
      </Section>

      <Section tone="cream-100">
        <SectionHeading
          eyebrow="Multiple perspectives"
          title="One report, several layers of feedback."
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <ProductScreenshotFrame label="Feedback report with automated / advisor / peer tabs" />
          <div className="grid content-center gap-3">
            {[
              "Automated feedback",
              "Advisor or counsellor review",
              "Self-review",
              "Peer review (where enabled)",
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
          eyebrow="Institution-assigned practice"
          title="Assign, track, and review at scale."
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            "Cohort assignment",
            "Individual assignment",
            "Due dates",
            "Question banks",
            "Short access codes",
            "Reviewer queues",
            "Configurable interview settings",
            "LTI launch & grade passback (where configured)",
          ].map((item) => (
            <div
              key={item}
              className="rounded-[var(--radius-card-sm)] border border-line bg-cream-100 px-4 py-3 text-sm font-medium"
            >
              {item}
            </div>
          ))}
        </div>
      </Section>

      <Section tone="cream-100">
        <SectionHeading eyebrow="Learning connection" title="Learn is the preparation layer." />
        <p className="mt-6 max-w-2xl text-ink/70">
          Guided tracks, video lessons, quizzes, and role-specific questions
          hand off directly into practice — so students build the underlying
          skill before they're recorded on it.
        </p>
      </Section>

      <Section>
        <SectionHeading eyebrow="Integrity" title="Proctoring, available where you need it." />
        <p className="mt-6 max-w-2xl text-ink/70">
          Proctoring is available as an institutional capability where
          enabled — for example, for graded or assessed practice. It is not
          the central value of the product; most practice happens without it.
        </p>
      </Section>

      <Section tone="cream-100">
        <SectionHeading eyebrow="Proof" title="What institutions are seeing." />
        <div className="mt-10">
          <CustomerQuote
            quote="[CUSTOMER QUOTE PENDING APPROVAL]"
            name="[NAME PENDING]"
            role="Assistant Director, Career Development"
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
                label: "CasePrep",
                description: "Live case practice for consulting tracks.",
                href: "/higher-ed/platform/case-prep/",
              },
              {
                label: "Resume Builder & Review",
                description: "Build and get feedback on application materials.",
                href: "/higher-ed/platform/resume-builder-and-review/",
              },
              {
                label: "Career Services Admin",
                description: "Assign, track, and review at the programme level.",
                href: "/higher-ed/career-services-admin/",
              },
            ]}
          />
        </div>
      </Section>

      <Section>
        <DemoCTABand
          title="See a recorded practice session and feedback report."
          secondaryLabel="Explore the Platform"
          secondaryHref="/higher-ed/platform/"
        />
      </Section>
    </>
  );
}
