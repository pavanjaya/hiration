"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { primaryNav, productLinks, whoWeServeLinks, demoHref } from "@/lib/nav";

export function Header() {
  const [openMenu, setOpenMenu] = useState<"products" | "serve" | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-cream/90 backdrop-blur">
      <div className="container-page flex h-20 items-center justify-between">
        <Link href="/higher-ed/" className="focus-ring" aria-label="Hiration home">
          <Logo variant="dark" className="h-7 w-auto" />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          <div
            className="relative"
            onMouseEnter={() => setOpenMenu("products")}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <button
              className="focus-ring rounded-full px-4 py-2 text-sm font-medium text-ink/80 hover:text-ink"
              aria-expanded={openMenu === "products"}
              onClick={() =>
                setOpenMenu((prev) => (prev === "products" ? null : "products"))
              }
            >
              Products
            </button>
            {openMenu === "products" && (
              <div className="absolute left-1/2 top-full w-[340px] -translate-x-1/2 pt-3">
                <div className="rounded-[var(--radius-card)] border border-line bg-cream p-3 shadow-xl">
                  {productLinks.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="focus-ring block rounded-2xl px-4 py-3 hover:bg-cream-100"
                    >
                      <p className="text-sm font-semibold">{item.label}</p>
                      <p className="mt-0.5 text-xs text-ink/60">
                        {item.description}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {primaryNav.slice(0, 1).map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="focus-ring rounded-full px-4 py-2 text-sm font-medium text-ink/80 hover:text-ink"
            >
              {item.label}
            </Link>
          ))}

          <div
            className="relative"
            onMouseEnter={() => setOpenMenu("serve")}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <button
              className="focus-ring rounded-full px-4 py-2 text-sm font-medium text-ink/80 hover:text-ink"
              aria-expanded={openMenu === "serve"}
              onClick={() =>
                setOpenMenu((prev) => (prev === "serve" ? null : "serve"))
              }
            >
              Who We Serve
            </button>
            {openMenu === "serve" && (
              <div className="absolute left-1/2 top-full w-[300px] -translate-x-1/2 pt-3">
                <div className="rounded-[var(--radius-card)] border border-line bg-cream p-3 shadow-xl">
                  {whoWeServeLinks.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="focus-ring block rounded-2xl px-4 py-3 hover:bg-cream-100"
                    >
                      <p className="text-sm font-semibold">{item.label}</p>
                      <p className="mt-0.5 text-xs text-ink/60">
                        {item.description}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {primaryNav.slice(1).map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="focus-ring rounded-full px-4 py-2 text-sm font-medium text-ink/80 hover:text-ink"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Button href={demoHref}>Book a Demo</Button>
        </div>

        <button
          className="focus-ring rounded-lg p-2 lg:hidden"
          aria-expanded={mobileOpen}
          aria-label="Toggle menu"
          onClick={() => setMobileOpen((v) => !v)}
        >
          <span className="block h-0.5 w-6 bg-ink" />
          <span className="mt-1.5 block h-0.5 w-6 bg-ink" />
          <span className="mt-1.5 block h-0.5 w-6 bg-ink" />
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-line bg-cream px-6 pb-6 lg:hidden">
          <p className="eyebrow mt-4 text-ink/50">Products</p>
          <div className="mt-2 flex flex-col">
            {productLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="focus-ring py-2 text-sm font-medium"
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </div>
          <p className="eyebrow mt-4 text-ink/50">Who We Serve</p>
          <div className="mt-2 flex flex-col">
            {whoWeServeLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="focus-ring py-2 text-sm font-medium"
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </div>
          <div className="mt-2 flex flex-col border-t border-line pt-2">
            {primaryNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="focus-ring py-2 text-sm font-medium"
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </div>
          <Button href={demoHref} className="mt-4 w-full">
            Book a Demo
          </Button>
        </div>
      )}
    </header>
  );
}
