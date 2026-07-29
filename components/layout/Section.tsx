export function Section({
  children,
  className = "",
  tone = "cream",
  id,
}: {
  children: React.ReactNode;
  className?: string;
  tone?: "cream" | "cream-100" | "indigo" | "moss-100";
  id?: string;
}) {
  const toneClasses = {
    cream: "bg-cream text-ink",
    "cream-100": "bg-cream-100 text-ink",
    indigo: "bg-indigo text-cream",
    "moss-100": "bg-moss-100 text-ink",
  }[tone];

  return (
    <section id={id} className={`py-16 md:py-24 ${toneClasses} ${className}`}>
      <div className="container-page">{children}</div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}) {
  return (
    <div
      className={`max-w-3xl ${align === "center" ? "mx-auto text-center" : ""}`}
    >
      {eyebrow ? (
        <p className="eyebrow mb-3 text-[var(--color-moss)]">{eyebrow}</p>
      ) : null}
      <h2 className="display-heading text-3xl md:text-5xl">{title}</h2>
      {description ? (
        <p className="mt-4 text-lg text-ink/70">{description}</p>
      ) : null}
    </div>
  );
}
