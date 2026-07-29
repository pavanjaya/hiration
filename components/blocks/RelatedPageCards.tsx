import Link from "next/link";

export type RelatedPage = {
  label: string;
  description: string;
  href: string;
};

export function RelatedPageCards({ pages }: { pages: RelatedPage[] }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {pages.map((page) => (
        <Link
          key={page.href}
          href={page.href}
          className="focus-ring group block rounded-[var(--radius-card-sm)] border border-line bg-cream p-5 transition-shadow hover:shadow-md"
        >
          <p className="text-sm font-semibold">{page.label}</p>
          <p className="mt-1 text-xs text-ink/60">{page.description}</p>
          <span className="mt-3 inline-block text-xs font-semibold text-ink group-hover:underline">
            Learn more →
          </span>
        </Link>
      ))}
    </div>
  );
}
