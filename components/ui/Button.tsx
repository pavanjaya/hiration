import Link from "next/link";
import type { ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "ghost" | "on-dark";

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-coral text-ink hover:bg-[var(--color-coral-600)]",
  secondary:
    "bg-transparent text-ink border border-ink/20 hover:border-ink/50",
  ghost: "bg-transparent text-ink hover:bg-ink/5",
  "on-dark":
    "bg-cream text-ink hover:bg-cream/90",
};

export function Button({
  href,
  children,
  variant = "primary",
  className = "",
  ...rest
}: {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  className?: string;
} & React.AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <Link
      href={href}
      className={`focus-ring inline-flex items-center justify-center gap-2 rounded-[var(--radius-pill)] px-6 py-3 text-sm font-semibold transition-colors ${variantClasses[variant]} ${className}`}
      {...rest}
    >
      {children}
    </Link>
  );
}
