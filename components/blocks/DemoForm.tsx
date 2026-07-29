"use client";

import { useState } from "react";

const PRODUCTS = [
  "Resume Builder & Review",
  "Interview Preparation",
  "LinkedIn Review",
  "Career Compass",
  "CasePrep",
  "Career Services Admin",
  "Not sure yet",
];

const INSTITUTION_TYPES = [
  "University",
  "College",
  "Business school",
  "Online institution",
  "Career-training organization",
];

const POPULATION_SIZES = ["Under 2,000", "2,000–10,000", "10,000–25,000", "25,000+"];

export function DemoForm() {
  const [submitted, setSubmitted] = useState(false);
  const [selectedProducts, setSelectedProducts] = useState<string[]>([]);

  function toggleProduct(product: string) {
    setSelectedProducts((prev) =>
      prev.includes(product) ? prev.filter((p) => p !== product) : [...prev, product]
    );
  }

  if (submitted) {
    return (
      <div className="rounded-[var(--radius-card)] border border-[var(--color-moss)]/30 bg-moss-100 p-8 text-center">
        <p className="display-heading text-2xl">Request received.</p>
        <p className="mt-3 text-ink/70">
          A member of our team will follow up shortly to schedule your demo.
        </p>
      </div>
    );
  }

  return (
    <form
      className="rounded-[var(--radius-card)] border border-line bg-cream-100 p-6 sm:p-8"
      onSubmit={(e) => {
        e.preventDefault();
        setSubmitted(true);
      }}
    >
      <fieldset>
        <legend className="text-sm font-semibold">
          Which products are you interested in?
        </legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {PRODUCTS.map((product) => {
            const active = selectedProducts.includes(product);
            return (
              <button
                type="button"
                key={product}
                onClick={() => toggleProduct(product)}
                aria-pressed={active}
                className={`focus-ring rounded-full border px-4 py-2 text-xs font-medium transition-colors ${
                  active
                    ? "border-indigo bg-indigo text-cream"
                    : "border-line bg-cream text-ink/70 hover:border-ink/30"
                }`}
              >
                {product}
              </button>
            );
          })}
        </div>
      </fieldset>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <label className="text-sm font-semibold">
          Institution type
          <select
            required
            className="focus-ring mt-1.5 w-full rounded-lg border border-line bg-cream px-3 py-2.5 text-sm font-normal"
            defaultValue=""
          >
            <option value="" disabled>
              Select one
            </option>
            {INSTITUTION_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </label>

        <label className="text-sm font-semibold">
          Student population
          <select
            required
            className="focus-ring mt-1.5 w-full rounded-lg border border-line bg-cream px-3 py-2.5 text-sm font-normal"
            defaultValue=""
          >
            <option value="" disabled>
              Select one
            </option>
            {POPULATION_SIZES.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </label>

        <label className="text-sm font-semibold">
          Full name
          <input
            required
            type="text"
            className="focus-ring mt-1.5 w-full rounded-lg border border-line bg-cream px-3 py-2.5 text-sm font-normal"
          />
        </label>

        <label className="text-sm font-semibold">
          Work email
          <input
            required
            type="email"
            className="focus-ring mt-1.5 w-full rounded-lg border border-line bg-cream px-3 py-2.5 text-sm font-normal"
          />
        </label>

        <label className="text-sm font-semibold">
          Institution name
          <input
            required
            type="text"
            className="focus-ring mt-1.5 w-full rounded-lg border border-line bg-cream px-3 py-2.5 text-sm font-normal"
          />
        </label>

        <label className="text-sm font-semibold">
          Role/title
          <input
            type="text"
            className="focus-ring mt-1.5 w-full rounded-lg border border-line bg-cream px-3 py-2.5 text-sm font-normal"
          />
        </label>
      </div>

      <button
        type="submit"
        className="focus-ring mt-7 w-full rounded-[var(--radius-pill)] bg-coral px-6 py-3.5 text-sm font-semibold text-ink hover:bg-[var(--color-coral-600)]"
      >
        Request a Demo
      </button>

      <p className="mt-4 text-center text-xs text-ink/45">
        No commitment. We&rsquo;ll only use these details to schedule and
        prepare your demo.
      </p>
    </form>
  );
}
