export type NavLink = {
  label: string;
  href: string;
  description?: string;
};

export const productLinks: NavLink[] = [
  {
    label: "Resume Builder & Review",
    href: "/higher-ed/platform/resume-builder-and-review/",
    description: "Build, score, and get resumes review-ready.",
  },
  {
    label: "Interview Preparation",
    href: "/higher-ed/platform/interview-preparation/",
    description: "Recorded practice with structured feedback.",
  },
  {
    label: "LinkedIn Review",
    href: "/higher-ed/platform/linkedin-review/",
    description: "Score and strengthen student profiles.",
  },
  {
    label: "Career Compass",
    href: "/higher-ed/platform/career-compass/",
    description: "Exploration, fit, and outlook data.",
  },
  {
    label: "CasePrep",
    href: "/higher-ed/platform/case-prep/",
    description: "Live case practice for consulting tracks.",
  },
  {
    label: "Career Services Admin",
    href: "/higher-ed/career-services-admin/",
    description: "Run rosters, review queues, and reporting.",
  },
];

export const whoWeServeLinks: NavLink[] = [
  {
    label: "Colleges & Universities",
    href: "/higher-ed/",
    description: "Institutional overview and adoption model.",
  },
  {
    label: "Business Schools",
    href: "/higher-ed/business-schools/",
    description: "MBA, specialized master's, and consulting tracks.",
  },
];

export const primaryNav: NavLink[] = [
  { label: "Platform", href: "/higher-ed/platform/" },
  { label: "Customer Stories", href: "/higher-ed/customer-stories/" },
  { label: "Resources", href: "/higher-ed/resources/" },
  { label: "Security", href: "/higher-ed/security/" },
  { label: "Pricing", href: "/higher-ed/pricing/" },
];

export const footerNav = {
  platform: productLinks.map(({ label, href }) => ({ label, href })),
  whoWeServe: whoWeServeLinks.map(({ label, href }) => ({ label, href })),
  trust: [
    { label: "Security", href: "/higher-ed/security/" },
    { label: "Customer Stories", href: "/higher-ed/customer-stories/" },
    { label: "Pricing", href: "/higher-ed/pricing/" },
    { label: "Resources", href: "/higher-ed/resources/" },
  ] as NavLink[],
  getStarted: [
    { label: "Book a Demo", href: "/higher-ed/demo/" },
    { label: "Explore the Platform", href: "/higher-ed/platform/" },
  ] as NavLink[],
};

export const demoHref = "/higher-ed/demo/";
