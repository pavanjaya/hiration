import type { Metadata } from "next";
import { PageBrief } from "@/components/blocks/PageBrief";

export const metadata: Metadata = {
  title: "Institutional Pricing",
  description:
    "Pricing is institution-specific. See the factors that shape it and what happens during the pricing process — no invented prices.",
};

export default function PricingPage() {
  return (
    <PageBrief
      crumb={[{ label: "Higher Education", href: "/higher-ed/" }, { label: "Pricing" }]}
      title="Institutional Pricing"
      purpose="Set expectations honestly: pricing is institution-specific and shaped by scope, not a published price list. This page should explain the factors and process, never invent a number."
      sections={[
        {
          heading: "What shapes pricing",
          bullets: [
            "Product and module selection",
            "Student population size",
            "Implementation scope",
            "Customisation needs",
            "Support level",
          ],
        },
        {
          heading: "The pricing process",
          bullets: [
            "Initial conversation to scope needs",
            "Proposal based on selected products and population",
            "Implementation plan agreed before contract",
          ],
          note: "No self-serve pricing calculator — figures are never invented or estimated without institutional input.",
        },
      ]}
      related={[
        {
          label: "Demo",
          description: "Start the pricing conversation.",
          href: "/higher-ed/demo/",
        },
        {
          label: "Platform Overview",
          description: "See what's available to select from.",
          href: "/higher-ed/platform/",
        },
        {
          label: "Customer Stories",
          description: "See how other institutions scoped their deployment.",
          href: "/higher-ed/customer-stories/",
        },
      ]}
    />
  );
}
