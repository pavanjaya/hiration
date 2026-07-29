import type { Metadata } from "next";
import { PageBrief } from "@/components/blocks/PageBrief";

export const metadata: Metadata = {
  title: "Security, Privacy & Accessibility",
  description:
    "Verified certifications, data handling, accessibility documentation, and a contact path for institutional security review.",
};

export default function SecurityPage() {
  return (
    <PageBrief
      crumb={[{ label: "Higher Education", href: "/higher-ed/" }, { label: "Security" }]}
      title="Security, Privacy & Accessibility"
      purpose="The trust hub institutional reviewers land on before a contract is signed. Every claim on this page must be verified language, not marketing language — placeholders stay until legal/security confirms them."
      sections={[
        {
          heading: "Certifications & compliance",
          bullets: [
            "Verified security certifications",
            "Compliance frameworks",
            "Encryption (in transit & at rest)",
          ],
          note: "[PENDING VERIFIED LANGUAGE FROM SECURITY TEAM]",
        },
        {
          heading: "Data handling",
          bullets: [
            "Hosting & data residency",
            "Data retention and deletion",
            "AI-provider data handling",
          ],
          note: "[PENDING VERIFIED LANGUAGE FROM SECURITY TEAM]",
        },
        {
          heading: "Access & accessibility",
          bullets: [
            "Authentication and SSO",
            "Accessibility documentation (VPAT or equivalent)",
            "Security review resources for procurement",
            "Contact path for institutional assessment",
          ],
        },
      ]}
      related={[
        {
          label: "Career Services Admin",
          description: "Roles, permissions, and operational control.",
          href: "/higher-ed/career-services-admin/",
        },
        {
          label: "Pricing",
          description: "How institutional pricing is determined.",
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
