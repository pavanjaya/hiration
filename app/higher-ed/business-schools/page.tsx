import type { Metadata } from "next";
import { PageBrief } from "@/components/blocks/PageBrief";

export const metadata: Metadata = {
  title: "Business Schools",
  description:
    "Career preparation built for MBA and specialized master's populations — consulting prep, experienced-professional resumes, and alumni needs.",
};

export default function BusinessSchoolsPage() {
  return (
    <PageBrief
      crumb={[{ label: "Higher Education", href: "/higher-ed/" }, { label: "Business Schools" }]}
      title="Business Schools"
      purpose="MBA and specialized master's students bring different needs than undergraduates — consulting recruiting, experienced-professional resumes, and tighter alumni ties. This page should read as its own case, not the Higher Education page with new photography."
      sections={[
        {
          heading: "Population-specific needs",
          bullets: [
            "MBA and specialized master's populations",
            "Consulting and case preparation",
            "Experienced-professional resumes",
            "Career exploration for career-switchers",
          ],
        },
        {
          heading: "Programme fit",
          bullets: [
            "Interview preparation",
            "Job tracking",
            "Alumni and programme-specific needs",
            "Advisor efficiency for high-touch programmes",
          ],
        },
        {
          heading: "Proof",
          bullets: [
            "Business-school-specific case studies and metrics",
          ],
          note: "Relevant business-school proof to be sourced separately from general higher-ed proof.",
        },
      ]}
      related={[
        {
          label: "CasePrep",
          description: "Live case practice built for consulting recruiting.",
          href: "/higher-ed/platform/case-prep/",
        },
        {
          label: "Interview Preparation",
          description: "Recorded practice with structured feedback.",
          href: "/higher-ed/platform/interview-preparation/",
        },
        {
          label: "Customer Stories",
          description: "See how other institutions use Hiration.",
          href: "/higher-ed/customer-stories/",
        },
      ]}
    />
  );
}
