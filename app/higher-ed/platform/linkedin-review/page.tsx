import type { Metadata } from "next";
import { PageBrief } from "@/components/blocks/PageBrief";

export const metadata: Metadata = {
  title: "LinkedIn Review",
  description:
    "Score and strengthen student LinkedIn profiles, with a clear line between rules-based scoring and AI rewriting.",
};

export default function LinkedInReviewPage() {
  return (
    <PageBrief
      crumb={[
        { label: "Higher Education", href: "/higher-ed/" },
        { label: "Platform", href: "/higher-ed/platform/" },
        { label: "LinkedIn Review" },
      ]}
      title="LinkedIn Review"
      purpose="Help students turn a thin or outdated LinkedIn profile into one that reflects their real experience — scored, section-by-section, with an honest split between rules-based scoring and AI rewriting."
      sections={[
        {
          heading: "Core workflow",
          bullets: [
            "Profile PDF upload",
            "Score out of 100",
            "Section-by-section guidance (headline, about, experience, skills)",
            "Downloadable report",
          ],
        },
        {
          heading: "AI-assisted capability",
          bullets: [
            "AI rewrite generated from an existing resume",
            "Labeled distinctly from rules-based scoring",
          ],
          note: "Scoring is deterministic; rewriting is the AI-assisted layer — the two should never be described identically.",
        },
        {
          heading: "Institutional layer",
          bullets: [
            "Institution-branded access",
            "Usable standalone or alongside Resume Builder & Review",
          ],
        },
      ]}
      related={[
        {
          label: "Resume Builder & Review",
          description: "Build and get feedback on the core resume.",
          href: "/higher-ed/platform/resume-builder-and-review/",
        },
        {
          label: "Career Compass",
          description: "Help students explore direction before they prepare.",
          href: "/higher-ed/platform/career-compass/",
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
