const GROUPS = [
  { label: "Universities", count: 3 },
  { label: "Business Schools", count: 3 },
  { label: "Online Institutions", count: 2 },
  { label: "Career-Training Organizations", count: 2 },
];

function LogoPlaceholder({ i }: { i: number }) {
  return (
    <div
      key={i}
      className="flex h-10 w-28 items-center justify-center rounded-full bg-ink/[0.04] text-[11px] font-medium text-ink/35"
    >
      Logo
    </div>
  );
}

export function ProofLogoGroup() {
  return (
    <div className="bg-[#F9F6EC]">
      <div className="container-page py-16">
        <p className="eyebrow text-center text-ink/40">
          Trusted by career-services teams across
        </p>
        <div className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {GROUPS.map((group) => (
            <div key={group.label} className="flex flex-col items-center">
              <p className="mb-4 text-center text-xs font-semibold text-ink/45">
                {group.label}
              </p>
              <div className="flex flex-wrap justify-center gap-2.5">
                {Array.from({ length: group.count }).map((_, i) => (
                  <LogoPlaceholder key={i} i={i} />
                ))}
              </div>
            </div>
          ))}
        </div>
        <p className="mt-10 text-center text-xs text-ink/35">
          Logos displayed once each institution confirms permission to publish.
        </p>
      </div>
    </div>
  );
}
