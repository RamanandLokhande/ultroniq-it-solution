import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { SOLUTIONS_DATA } from "@/data/ultroniq-data";
import { PageHeader } from "@/components/common/PageHeader";
import { IconMapper } from "@/components/common/IconMapper";
import { ButtonLink } from "@/components/common/Button";
import { FadeIn } from "@/components/common/MotionWrapper";
import { ContactCTA } from "@/components/home/ContactCTA";

export const metadata: Metadata = {
  title: "Solutions",
  description:
    "Explore Ultroniq IT Solution enterprise architectures: Physical & Tactical Defense, Security Architecture, Networking Solutions, Server & Storage, and Software Solutions.",
};

export default function SolutionsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Enterprise Solutions"
        currentPage="Solutions"
        title="Integrated technology architectures engineered for operational resilience."
        description="From physical perimeter defense and network hardening to enterprise compute and process-mapped software suites, each solution is designed to eliminate operational fragmentation."
      />

      {/* Quick Anchor Bar */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-2 text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">
              Jump to:
            </span>
            {SOLUTIONS_DATA.map((solution) => (
              <Link
                key={solution.id}
                href={`#${solution.slug}`}
                className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
              >
                {solution.title}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Dedicated Solution Sections */}
      <section className="bg-white py-14 sm:py-18 lg:py-20">
        <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
          {SOLUTIONS_DATA.map((solution, index) => (
            <FadeIn key={solution.id}>
              <article
                id={solution.slug}
                className="scroll-mt-24 overflow-hidden rounded-2xl border border-slate-200 bg-white"
              >
                <div className="border-b border-slate-200 bg-slate-50/80 px-6 py-6 sm:px-8">
                  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div className="flex items-center gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-blue-50 text-blue-700">
                        <IconMapper name={solution.iconName} className="h-5 w-5" />
                      </div>
                      <div>
                        <span className="font-mono text-xs font-semibold text-blue-700">
                          Solution 0{index + 1}
                        </span>
                        <h2 className="text-xl font-semibold tracking-tight text-slate-950 sm:text-2xl">
                          {solution.title}
                        </h2>
                      </div>
                    </div>

                    <ButtonLink
                      href={`/contact?service=${encodeURIComponent(solution.title)}`}
                      variant="primary"
                      size="sm"
                    >
                      <span>Enquire About This Solution</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </ButtonLink>
                  </div>
                  <p className="mt-4 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base">
                    {solution.shortDescription}
                  </p>
                </div>

                <div className="grid grid-cols-1 divide-y divide-slate-200 lg:grid-cols-3 lg:divide-x lg:divide-y-0">
                  {/* What it covers */}
                  <div className="p-6 sm:p-8">
                    <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
                      What the Solution Covers
                    </h3>
                    <ul className="mt-4 space-y-3">
                      {solution.covers.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-blue-700"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Business Relevance */}
                  <div className="p-6 sm:p-8">
                    <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
                      Business Relevance
                    </h3>
                    <p className="mt-4 text-sm leading-relaxed text-slate-600">
                      {solution.businessRelevance}
                    </p>
                  </div>

                  {/* Technology Applications */}
                  <div className="p-6 sm:p-8 bg-slate-50/40">
                    <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
                      Technology Applications
                    </h3>
                    <ul className="mt-4 space-y-2.5">
                      {solution.applications.map((app) => (
                        <li
                          key={app}
                          className="rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-700"
                        >
                          {app}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </section>

      <ContactCTA
        heading="Planning an Infrastructure Upgrade?"
        description="Discuss your architecture, security, or hardware requirements with Ultroniq's solution engineering team."
      />
    </>
  );
}
