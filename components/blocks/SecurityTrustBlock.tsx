import Link from "next/link";
import { Icon, IconName } from "@/components/ui/Icon";

const ITEMS: { label: string; value: string; icon: IconName }[] = [
  { label: "Security certifications", value: "[PENDING VERIFIED LANGUAGE]", icon: "shield-check" },
  { label: "Privacy & education-data practices", value: "[PENDING VERIFIED LANGUAGE]", icon: "eye" },
  { label: "Accessibility", value: "[PENDING VERIFIED LANGUAGE]", icon: "users" },
  { label: "SSO & access options", value: "[PENDING VERIFIED LANGUAGE]", icon: "key" },
  { label: "Data hosting", value: "[PENDING VERIFIED LANGUAGE]", icon: "folder" },
  { label: "AI-provider data handling", value: "[PENDING VERIFIED LANGUAGE]", icon: "sparkle" },
];

export function SecurityTrustBlock() {
  return (
    <div className="rounded-[var(--radius-card)] bg-[#F9F6EC] p-6 sm:p-8">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {ITEMS.map((item) => (
          <div key={item.label}>
            <Icon name={item.icon} className="h-6 w-6 text-ink/40" />
            <p className="mt-3 text-sm font-semibold text-ink">{item.label}</p>
            <p className="mt-1 text-xs italic text-ink/45">{item.value}</p>
          </div>
        ))}
      </div>
      <Link
        href="/higher-ed/security/"
        className="focus-ring mt-6 inline-block text-sm font-semibold text-ink underline underline-offset-4"
      >
        Read the full Security &amp; Privacy overview →
      </Link>
    </div>
  );
}
