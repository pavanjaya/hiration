import type { Metadata } from "next";
import { PageBrief } from "@/components/blocks/PageBrief";

export const metadata: Metadata = {
  title: "CasePrep",
  description:
    "Live, conversational case practice for consulting-track students — repeated practice that supports, not replaces, career coaches.",
};

export default function CasePrepPage() {
  return (
    <PageBrief
      crumb={[
        { label: "Higher Education", href: "/higher-ed/" },
        { label: "Platform", href: "/higher-ed/platform/" },
        { label: "CasePrep" },
      ]}
      title="CasePrep"
      purpose="For consulting-track and business-school students who need repetitions on case interviews, fit questions, and behavioral prep — practice that supports career coaches rather than replacing them."
      sections={[
        {
          heading: "Practice format",
          bullets: [
            "Live conversational case practice",
            "Case library",
            "Skill drills",
            "Fit and behavioural preparation",
          ],
        },
        {
          heading: "Review & relevance",
          bullets: [
            "Structured review",
            "Business-school-specific relevance",
            "Repeated practice without replacing career coaches",
          ],
        },
      ]}
      related={[
        {
          label: "Interview Preparation",
          description: "General recorded interview practice.",
          href: "/higher-ed/platform/interview-preparation/",
        },
        {
          label: "Business Schools",
          description: "See the full business-school offering.",
          href: "/higher-ed/business-schools/",
        },
        {
          label: "Platform Overview",
          description: "See how every product connects.",
          href: "/higher-ed/platform/",
        },
      ]}
    />
  );
}
