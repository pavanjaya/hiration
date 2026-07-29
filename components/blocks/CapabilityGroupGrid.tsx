export type CapabilityIcon =
  | "explore"
  | "prepare"
  | "practise"
  | "apply"
  | "guidance"
  | "programme";

export type CapabilityGroup = {
  icon: CapabilityIcon;
  title: string;
  description: string;
  items: string[];
  href?: string;
};

const ICONS: Record<CapabilityIcon, React.ReactNode> = {
  explore: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M14.5 9.5 13 13l-3.5 1.5L11 11l3.5-1.5Z" />
    </>
  ),
  prepare: (
    <>
      <path d="M7 3.5h7l3 3v14a.5.5 0 0 1-.5.5h-9.5a.5.5 0 0 1-.5-.5v-16.5a.5.5 0 0 1 .5-.5Z" />
      <path d="M14 3.5v3h3" />
      <path d="M9 12h6M9 15.5h6M9 8.5h2" />
    </>
  ),
  practise: (
    <>
      <rect x="9" y="3" width="6" height="11" rx="3" />
      <path d="M6 11a6 6 0 0 0 12 0" />
      <path d="M12 17v4M9 21h6" />
    </>
  ),
  apply: (
    <>
      <rect x="3.5" y="7.5" width="17" height="12" rx="1.5" />
      <path d="M8.5 7.5V6a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v1.5" />
      <path d="M3.5 12.5h17" />
    </>
  ),
  guidance: (
    <>
      <circle cx="8.5" cy="8" r="3" />
      <circle cx="16" cy="9" r="2.3" />
      <path d="M3.5 20c.5-3.5 2.8-5.5 5-5.5s4.5 2 5 5.5" />
      <path d="M14.5 14.8c1.8.2 3.3 1.9 3.7 4.7" />
    </>
  ),
  programme: (
    <>
      <rect x="3.5" y="3.5" width="7" height="7" rx="1.2" />
      <rect x="13.5" y="3.5" width="7" height="7" rx="1.2" />
      <rect x="3.5" y="13.5" width="7" height="7" rx="1.2" />
      <rect x="13.5" y="13.5" width="7" height="7" rx="1.2" />
    </>
  ),
};

function GroupIcon({ icon }: { icon: CapabilityIcon }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-10 w-10 text-ink"
      aria-hidden
    >
      {ICONS[icon]}
    </svg>
  );
}

export function CapabilityGroupGrid({ groups }: { groups: CapabilityGroup[] }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {groups.map((group) => {
        const content = (
          <>
            <GroupIcon icon={group.icon} />
            <h3 className="display-heading mt-4 text-xl">{group.title}</h3>
            <p className="mt-2 text-sm text-ink/60">{group.description}</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="rounded-full bg-cream px-3 py-1 text-xs font-medium text-ink/70"
                >
                  {item}
                </li>
              ))}
            </ul>
          </>
        );
        return (
          <div
            key={group.title}
            className="rounded-[var(--radius-card)] bg-[#F9F6EC] p-6"
          >
            {content}
          </div>
        );
      })}
    </div>
  );
}
