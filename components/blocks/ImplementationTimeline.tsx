import { Icon, IconName } from "@/components/ui/Icon";

const STEPS: { title: string; description: string; icon: IconName }[] = [
  {
    title: "Select products & workflows",
    description:
      "The institution chooses which products, cohorts, and workflows to enable for launch.",
    icon: "clipboard-list",
  },
  {
    title: "Technical enablement",
    description:
      "Hiration handles branding, access configuration, and advanced setup (SSO, LTI where applicable).",
    icon: "sliders",
  },
  {
    title: "Training & launch planning",
    description:
      "Admin and advisor training delivered according to the agreed implementation plan.",
    icon: "graduation-cap",
  },
  {
    title: "Ongoing operations",
    description:
      "Admins manage day-to-day operations — rosters, cohorts, review queues, and reporting.",
    icon: "rocket",
  },
];

export function ImplementationTimeline() {
  return (
    <div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {STEPS.map((step, i) => (
          <div
            key={step.title}
            className="rounded-[var(--radius-card-sm)] bg-[#F9F6EC] p-5"
          >
            <div className="flex items-center justify-between">
              <Icon name={step.icon} className="h-6 w-6 text-ink/40" />
              <span className="display-heading text-xl text-ink/30">
                {String(i + 1).padStart(2, "0")}
              </span>
            </div>
            <p className="mt-4 text-sm font-semibold">{step.title}</p>
            <p className="mt-2 text-xs text-ink/60">{step.description}</p>
          </div>
        ))}
      </div>
      <p className="mt-5 text-xs italic text-ink/40">
        Timeline: [CONFIRMED IMPLEMENTATION TIMELINE] — communicated during
        the sales and onboarding process, based on scope.
      </p>
    </div>
  );
}
