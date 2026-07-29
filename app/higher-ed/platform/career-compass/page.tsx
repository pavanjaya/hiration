import type { Metadata } from "next";
import { PageBrief } from "@/components/blocks/PageBrief";

export const metadata: Metadata = {
  title: "Career Compass",
  description:
    "Help undecided students explore direction with interest, skills, values, and personality assessments — backed by O*NET and BLS labor-market data.",
};

export default function CareerCompassPage() {
  return (
    <PageBrief
      crumb={[
        { label: "Higher Education", href: "/higher-ed/" },
        { label: "Platform", href: "/higher-ed/platform/" },
        { label: "Career Compass" },
      ]}
      title="Career Compass"
      purpose="For students who haven't landed on a direction yet — structured exploration grounded in real labor-market data, with a clear handoff to an advisor when a student needs to talk it through."
      sections={[
        {
          heading: "Exploration & assessment",
          bullets: [
            "Interests, skills, values, personality, and workplace assessments",
            "Career Fit Index",
            "Major-to-career connections",
            "Career comparison",
          ],
        },
        {
          heading: "Labor-market grounding",
          bullets: [
            "O*NET and BLS data",
            "Local salary and employment outlook",
          ],
          note: "Data sourced from public labor-market datasets, refreshed on a defined cadence — not real-time.",
        },
        {
          heading: "From insight to action",
          bullets: [
            "Resume gap analysis",
            "Development plans",
            "Advisor handoff",
            "Admin activity visibility",
          ],
        },
      ]}
      related={[
        {
          label: "Resume Builder & Review",
          description: "Turn direction into a strong application.",
          href: "/higher-ed/platform/resume-builder-and-review/",
        },
        {
          label: "Interview Preparation",
          description: "Practise once a direction is set.",
          href: "/higher-ed/platform/interview-preparation/",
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
