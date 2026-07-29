import type { Metadata } from "next";
import { Section, SectionHeading } from "@/components/layout/Section";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Badge } from "@/components/ui/Badge";
import { DemoForm } from "@/components/blocks/DemoForm";
import { ProofLogoGroup } from "@/components/blocks/ProofLogoGroup";

export const metadata: Metadata = {
  title: "Book a Demo",
  description:
    "See Hiration's career-readiness platform for your institution. Tell us what you're looking for and we'll tailor the walkthrough.",
};

export default function DemoPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Higher Education", href: "/higher-ed/" }, { label: "Book a Demo" }]} />
      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-start">
          <div>
            <Badge>Book a Demo</Badge>
            <h1 className="display-heading mt-5 text-4xl sm:text-5xl">
              See Hiration on <span className="text-ink">your campus.</span>
            </h1>
            <p className="mt-6 max-w-md text-lg text-ink/70">
              A focused walkthrough of the products relevant to your
              institution — no generic sales deck.
            </p>

            <div className="mt-8 space-y-5">
              <div>
                <p className="text-sm font-semibold">What the demo covers</p>
                <p className="mt-1 text-sm text-ink/60">
                  A walkthrough of the products you select below, how the
                  student and advisor workflows connect, and how
                  implementation typically works for institutions like yours.
                </p>
              </div>
              <div>
                <p className="text-sm font-semibold">Who it&rsquo;s for</p>
                <p className="mt-1 text-sm text-ink/60">
                  Career-services directors, advisors, and administrators
                  evaluating a career-readiness platform for their
                  institution.
                </p>
              </div>
              <div>
                <p className="text-sm font-semibold">Privacy</p>
                <p className="mt-1 text-sm text-ink/60">
                  Your details are used only to schedule and prepare your
                  demo. See our{" "}
                  <a href="/higher-ed/security/" className="focus-ring underline underline-offset-4">
                    Security &amp; Privacy overview
                  </a>{" "}
                  for how student and institutional data is handled.
                </p>
              </div>
            </div>
          </div>

          <DemoForm />
        </div>
      </Section>

      <ProofLogoGroup />
    </>
  );
}
