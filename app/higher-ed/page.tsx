import type { Metadata } from "next";
import Image from "next/image";
import { Hero } from "@/components/blocks/Hero";
import { ProofLogoGroup } from "@/components/blocks/ProofLogoGroup";
import { Section, SectionHeading } from "@/components/layout/Section";
import { WorkflowComparison } from "@/components/blocks/WorkflowComparison";
import { CapacityChart } from "@/components/blocks/CapacityChart";
import { CapabilityGroupGrid, CapabilityGroup } from "@/components/blocks/CapabilityGroupGrid";
import { SecurityTrustBlock } from "@/components/blocks/SecurityTrustBlock";
import { FeaturedCaseStudy } from "@/components/blocks/FeaturedCaseStudy";
import { CustomerQuote } from "@/components/blocks/CustomerQuote";
import { ImplementationTimeline } from "@/components/blocks/ImplementationTimeline";
import { FAQAccordion } from "@/components/blocks/FAQAccordion";
import { DemoCTABand } from "@/components/blocks/DemoCTABand";
import { Icon, IconName } from "@/components/ui/Icon";

export const metadata: Metadata = {
  title: "Career Readiness for Higher Education",
  description:
    "Hiration helps career-services teams scale foundational preparation so advisors can focus on higher-value coaching. Built for colleges, universities, and business schools.",
};

const capabilityGroups: CapabilityGroup[] = [
  {
    icon: "explore",
    title: "Explore",
    description: "Help undecided students find direction before they prepare.",
    items: ["Career Compass"],
    href: "/higher-ed/platform/career-compass/",
  },
  {
    icon: "prepare",
    title: "Prepare",
    description: "Build the core application materials every student needs.",
    items: ["Resume", "LinkedIn", "Cover Letters", "CVs", "Interview Learning"],
    href: "/higher-ed/platform/resume-builder-and-review/",
  },
  {
    icon: "practise",
    title: "Practise",
    description: "Repeated, low-stakes practice with structured feedback.",
    items: ["Interview Preparation", "CasePrep"],
    href: "/higher-ed/platform/interview-preparation/",
  },
  {
    icon: "apply",
    title: "Apply & organise",
    description: "Keep applications and job search activity in one place.",
    items: ["Job Tracker", "Job discovery"],
  },
  {
    icon: "guidance",
    title: "Get human guidance",
    description: "Keep advisors in the loop at every stage of preparation.",
    items: ["Advisor review", "Peer review", "Reviewer workflows"],
  },
  {
    icon: "programme",
    title: "Run the programme",
    description: "Give career-services teams control over their operation.",
    items: ["Cohorts", "Assignments", "Reporting", "Roles"],
    href: "/higher-ed/career-services-admin/",
  },
];

const adoptionItems: { label: string; icon: IconName }[] = [
  { label: "Cohorts", icon: "users" },
  { label: "Bulk onboarding", icon: "upload" },
  { label: "Assigned interviews", icon: "clipboard-check" },
  { label: "Due dates", icon: "calendar" },
  { label: "LTI launch (where configured)", icon: "link" },
  { label: "Grade passback (supported workflows)", icon: "clipboard-list" },
  { label: "Targeted notices", icon: "megaphone" },
  { label: "Reminders & acknowledgements", icon: "bell" },
  { label: "Institution-provided resources", icon: "book" },
  { label: "Activity visibility", icon: "eye" },
];

const controlItems: { label: string; icon: IconName }[] = [
  { label: "Student rosters", icon: "users" },
  { label: "Cohorts", icon: "graduation-cap" },
  { label: "Student portfolios", icon: "folder" },
  { label: "Review queues", icon: "inbox" },
  { label: "Interview assignments", icon: "clipboard-check" },
  { label: "Attention signals", icon: "eye" },
  { label: "Reports & exports", icon: "bar-chart" },
  { label: "Roles & permissions", icon: "key" },
];

const faqItems = [
  {
    question: "Which products can an institution enable?",
    answer:
      "Institutions choose from Resume Builder & Review, Interview Preparation, LinkedIn Review, Career Compass, CasePrep, and the Career Services Admin layer. Products are enabled per deployment based on your programme's needs.",
  },
  {
    question: "Can the platform use our branding?",
    answer:
      "Yes. Deployments are configured with institution branding as part of implementation. The extent of visual customization depends on the agreed implementation scope.",
  },
  {
    question: "How do students sign in?",
    answer:
      "Students can sign in directly, or through single sign-on (SSO) where configured for your institution. See the Security page for supported access options.",
  },
  {
    question: "Can we organise students into cohorts?",
    answer:
      "Yes. Admins can group students into cohorts for onboarding, assignments, due dates, and reporting.",
  },
  {
    question: "Can advisors review student work?",
    answer:
      "Yes. Advisors can be assigned as reviewers for resumes, LinkedIn profiles, and interview attempts, with comments, status tracking, and resubmission workflows.",
  },
  {
    question: "Can Hiration connect with an LMS?",
    answer:
      "LTI launch and grade passback are available for supported workflows where configured as part of your implementation.",
  },
  {
    question: "What activity can administrators report on?",
    answer:
      "Admins can view roster-level activity, review-queue status, interview assignment completion, and cohort-level engagement through reports and exports.",
  },
  {
    question: "How does Hiration use AI?",
    answer:
      "Some feedback is rules-based and deterministic (structure checks, scoring against a rubric). Other capabilities are genuinely AI-assisted, such as bullet rewriting and question-led improvement. We label these differently rather than calling everything \"AI-powered.\"",
  },
  {
    question: "Does student data train public AI models?",
    answer:
      "[CONFIRMED AI-PROVIDER DATA HANDLING LANGUAGE PENDING] — full detail will be published on the Security page once verified with our AI providers.",
  },
  {
    question: "What does implementation involve?",
    answer:
      "The institution selects relevant products and workflows; Hiration handles technical enablement and advanced configuration; admins manage day-to-day operations after launch. Training and launch planning follow the agreed implementation plan.",
  },
  {
    question: "How is institutional pricing determined?",
    answer:
      "Pricing depends on product selection, student population, implementation scope, and support needs. See the Institutional Pricing page for how the process works.",
  },
];

export default function HigherEdPage() {
  return (
    <>
      <Hero
        eyebrow="For Colleges, Universities & Business Schools"
        title={
          <>
            More students need career prep than your team can
            deliver <span className="text-ink">one appointment at a time.</span>
          </>
        }
        description="Hiration helps students complete foundational preparation before they meet an advisor — so advisors stay central to the experience, focused on the guidance only they can give."
        primaryCta={{ label: "Book a Demo", href: "/higher-ed/demo/" }}
        secondaryCta={{ label: "Explore the Platform", href: "/higher-ed/platform/" }}
        visual={
          <Image
            src="/illustrations/hero-workflow.png"
            alt="Illustration of the Hiration workflow: student prepares independently, receives structured guidance, the advisor sees progress, then provides higher-value coaching."
            width={1537}
            height={1023}
            priority
            className="h-auto w-full"
          />
        }
      />

      <ProofLogoGroup />

      <Section>
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="The problem"
              title="Demand outpaces office hours."
              description="Students arrive with different readiness levels. Office hours are limited. A meaningful share of every appointment goes to repetitive, foundational coaching — formatting a resume, explaining a first step — instead of decisions, context, and strategy."
            />
            <div className="mt-8 rounded-[var(--radius-card)] bg-moss-100 p-6 sm:p-8">
              <p className="text-lg font-medium text-ink/80">
                The outcome we aim for: students make progress independently,
                while advisors focus on the judgment calls, context,
                confidence-building, and strategy that only a person can
                provide.
              </p>
            </div>
          </div>
          <CapacityChart />
        </div>
      </Section>

      <Section>
        <SectionHeading
          eyebrow="How the workflow changes"
          title="The same appointment, spent differently."
        />
        <div className="mt-10">
          <WorkflowComparison
            without={[
              "Student arrives unprepared",
              "Appointment begins with formatting or first-step explanations",
              "Advisor repeats basic feedback",
              "Follow-up is difficult to track",
            ]}
            withHiration={[
              "Student begins before the appointment",
              "Receives structured preparation and feedback",
              "Advisor reviews progress and submissions ahead of time",
              "Appointment focuses on higher-value guidance",
              "Student continues practising after the meeting",
            ]}
          />
        </div>
        <p className="mt-6 text-sm text-ink/50">
          This does not replace traditional career services — it changes what
          the appointment is used for.
        </p>
      </Section>

      <Section id="platform">
        <SectionHeading
          eyebrow="The platform"
          title="A connected career-preparation platform."
          description="Six capability groups that work together across the student journey — not a flat product grid."
        />
        <div className="mt-10">
          <CapabilityGroupGrid groups={capabilityGroups} />
        </div>
      </Section>

      <Section tone="indigo" className="!bg-[#292854]">
        <SectionHeading
          eyebrow="Supporting adoption"
          title="Mechanisms that support rollout — not a guarantee of it."
        />
        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {adoptionItems.map((item) => (
            <div
              key={item.label}
              className="flex items-center gap-3 rounded-[var(--radius-card-sm)] bg-white/5 px-4 py-3 text-sm font-medium text-cream/90"
            >
              <Icon name={item.icon} className="h-5 w-5 shrink-0 text-coral" />
              {item.label}
            </div>
          ))}
        </div>
        <p className="mt-6 max-w-2xl text-sm text-cream/60">
          These tools support adoption, but successful usage also depends on
          implementation quality, faculty participation, communication, and
          programme relevance.
        </p>
      </Section>

      <Section>
        <SectionHeading
          eyebrow="Career-team control"
          title="Run day-to-day operations without managing the technical platform."
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {controlItems.map((item) => (
            <div
              key={item.label}
              className="flex items-center gap-3 rounded-[var(--radius-card-sm)] bg-[#F9F6EC] px-4 py-3 text-sm font-medium"
            >
              <Icon name={item.icon} className="h-5 w-5 shrink-0 text-ink/50" />
              {item.label}
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeading
          eyebrow="Guided AI, honestly labeled"
          title="Not all feedback is AI. We tell you which is which."
          description="Some checks are rules-based and deterministic — structure, formatting, keyword matching. Others are genuinely AI-assisted, helping students reflect, improve, and practise while preserving their authentic experience."
        />
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="rounded-[var(--radius-card)] bg-[#F9F6EC] p-6">
            <Icon name="gear" className="h-8 w-8 text-ink/40" />
            <p className="eyebrow mt-4 text-ink/40">Rules-based feedback</p>
            <p className="mt-2 text-sm text-ink/70">
              Deterministic checks — resume structure, ATS-readability rules,
              scoring against a fixed rubric. Consistent and explainable.
            </p>
          </div>
          <div className="rounded-[var(--radius-card)] bg-moss-100 p-6">
            <Icon name="sparkle" className="h-8 w-8 text-[var(--color-moss)]" />
            <p className="eyebrow mt-4 text-[var(--color-moss)]">
              Genuine AI-assisted capabilities
            </p>
            <p className="mt-2 text-sm text-ink/70">
              Bullet rewriting, question-led improvement, response practice —
              designed to help students reflect and improve, not replace
              their voice.
            </p>
          </div>
        </div>
      </Section>

      <Section>
        <SectionHeading
          eyebrow="Security & institutional fit"
          title="Built to pass institutional review."
        />
        <div className="mt-10">
          <SecurityTrustBlock />
        </div>
      </Section>

      <Section>
        <SectionHeading eyebrow="Customer proof" title="How institutions use Hiration." />
        <div className="mt-10">
          <FeaturedCaseStudy
            institutionType="[INSTITUTION TYPE PENDING]"
            challenge="[CHALLENGE DESCRIPTION PENDING CUSTOMER INPUT]"
            approach="[IMPLEMENTATION APPROACH PENDING CUSTOMER INPUT]"
            result="[METRIC PENDING VERIFICATION]"
            quote="[FEATURED CUSTOMER QUOTE PENDING APPROVAL]"
            name="[NAME PENDING]"
            role="[ROLE PENDING]"
          />
        </div>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <CustomerQuote
            quote="[SHORT-FORM CUSTOMER QUOTE PENDING APPROVAL]"
            name="[NAME PENDING]"
            role="Director of Career Services"
            institution="[INSTITUTION PENDING]"
          />
          <CustomerQuote
            quote="[SHORT-FORM CUSTOMER QUOTE PENDING APPROVAL]"
            name="[NAME PENDING]"
            role="Associate Dean, Career Management"
            institution="[INSTITUTION PENDING]"
          />
        </div>
      </Section>

      <Section>
        <SectionHeading
          eyebrow="Implementation & support"
          title="How institutions get from contract to launch."
        />
        <div className="mt-10">
          <ImplementationTimeline />
        </div>
      </Section>

      <Section>
        <SectionHeading eyebrow="FAQ" title="Institutional questions, answered." />
        <div className="mt-10">
          <FAQAccordion items={faqItems} />
        </div>
      </Section>

      <Section>
        <DemoCTABand
          title="Give students a head start. Give advisors their time back."
          description="See how Hiration fits your career-services model."
          secondaryLabel="Explore the Platform"
          secondaryHref="/higher-ed/platform/"
        />
      </Section>
    </>
  );
}
