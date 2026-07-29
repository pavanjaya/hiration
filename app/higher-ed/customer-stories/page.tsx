import type { Metadata } from "next";
import { PageBrief } from "@/components/blocks/PageBrief";

export const metadata: Metadata = {
  title: "Customer Stories",
  description:
    "A filterable index of institutional case studies — verified metrics, open and readable, never gated behind a form.",
};

export default function CustomerStoriesPage() {
  return (
    <PageBrief
      crumb={[{ label: "Higher Education", href: "/higher-ed/" }, { label: "Customer Stories" }]}
      title="Customer Stories"
      purpose="A proof hub, not a lead-gen trap. Case studies stay readable without a form — filterable by institution type, challenge, and product."
      sections={[
        {
          heading: "Index structure",
          bullets: [
            "Filter by institution type (university, business school, online, career-training org)",
            "Filter by challenge",
            "Filter by product used",
          ],
        },
        {
          heading: "Individual case-study template",
          bullets: [
            "Institution type & context",
            "Original challenge",
            "Implementation approach",
            "Verified measurable results",
            "Customer quote",
            "Related case studies",
          ],
          note: "Every metric requires institutional sign-off before publishing — no estimated or inferred numbers.",
        },
      ]}
      related={[
        {
          label: "Business Schools",
          description: "Segment-specific proof and fit.",
          href: "/higher-ed/business-schools/",
        },
        {
          label: "Pricing",
          description: "How institutional pricing works.",
          href: "/higher-ed/pricing/",
        },
        {
          label: "Higher Education overview",
          description: "The institutional case for Hiration.",
          href: "/higher-ed/",
        },
      ]}
    />
  );
}
