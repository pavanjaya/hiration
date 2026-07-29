import type { Metadata } from "next";
import { PageBrief } from "@/components/blocks/PageBrief";

export const metadata: Metadata = {
  title: "Career Services Admin",
  description:
    "Run rosters, cohorts, review queues, and reporting — day-to-day admin control with Hiration-supported technical configuration.",
};

export default function CareerServicesAdminPage() {
  return (
    <PageBrief
      crumb={[{ label: "Higher Education", href: "/higher-ed/" }, { label: "Career Services Admin" }]}
      title="Career Services Admin"
      purpose="The operational layer career-services teams use every day — rosters, cohorts, review queues, and reporting — without needing to manage the technical platform underneath it."
      sections={[
        {
          heading: "Roster & programme structure",
          bullets: [
            "Students",
            "Cohorts",
            "Multiple cohorts",
            "Team roles",
          ],
        },
        {
          heading: "Review & assignment",
          bullets: [
            "Review Centre",
            "Reviewer queues",
            "Interview assignments",
            "Student portfolios",
            "Attention signals",
          ],
        },
        {
          heading: "Communication & reporting",
          bullets: [
            "Notice Board",
            "Reporting and exports",
          ],
          note: "Day-to-day admin control, with Hiration-supported technical configuration for advanced setup.",
        },
      ]}
      related={[
        {
          label: "Platform Overview",
          description: "See how every product connects.",
          href: "/higher-ed/platform/",
        },
        {
          label: "Security",
          description: "Roles, permissions, and access controls.",
          href: "/higher-ed/security/",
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
