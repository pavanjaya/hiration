import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { footerNav } from "@/lib/nav";

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div>
      <p className="eyebrow text-cream/50">{title}</p>
      <ul className="mt-4 space-y-3">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="focus-ring text-sm text-cream/80 hover:text-cream"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="bg-[#292854] text-cream">
      <div className="container-page py-16">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-4">
          <div className="col-span-2 md:col-span-1">
            <Link href="/higher-ed/" className="focus-ring" aria-label="Hiration home">
              <Logo variant="light" className="h-7 w-auto" />
            </Link>
            <p className="mt-4 max-w-xs text-sm text-cream/70">
              Career-readiness software for colleges, universities, and
              business schools.
            </p>
          </div>
          <FooterColumn title="Platform" links={footerNav.platform} />
          <FooterColumn title="Who We Serve" links={footerNav.whoWeServe} />
          <FooterColumn title="Trust &amp; Company" links={footerNav.trust} />
        </div>

        <div className="mt-14 flex flex-col gap-4 rounded-[var(--radius-card)] bg-white/5 p-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm font-medium text-cream/90">
            Ready to see Hiration on your campus?
          </p>
          <div className="flex gap-3">
            <Link
              href="/higher-ed/demo/"
              className="focus-ring inline-flex items-center rounded-[var(--radius-pill)] bg-coral px-5 py-2.5 text-sm font-semibold text-ink hover:bg-[var(--color-coral-600)]"
            >
              Book a Demo
            </Link>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 pt-8 text-xs text-cream/50 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} Hiration. All rights reserved.</p>
          <p>
            Placeholder — legal, privacy, and accessibility policy links to be
            added once finalized.
          </p>
        </div>
      </div>
    </footer>
  );
}
