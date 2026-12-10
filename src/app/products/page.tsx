import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, Cpu, HardDrive, Monitor, Server, Sparkles } from "lucide-react";
import { HPC_PRODUCT, VEXTRA_PRODUCT } from "@/data/ultroniq-data";
import { PageHeader } from "@/components/common/PageHeader";
import { SectionHeading } from "@/components/common/SectionHeading";
import { ButtonLink } from "@/components/common/Button";
import { FadeIn } from "@/components/common/MotionWrapper";
import { ContactCTA } from "@/components/home/ContactCTA";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Vextra AI-ERP enterprise suite and Assembled HPC Solutions (workstations, desktops, servers, and high-performance computing hardware) by Ultroniq IT Solution.",
};

const HARDWARE_ICONS = [Cpu, Server, Monitor, HardDrive] as const;

export default function ProductsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Products & Platforms"
        currentPage="Products"
        title="Custom-fit enterprise platforms and precision-assembled compute hardware."
        description="Ultroniq delivers software and hardware engineered around your operational workflows—combining Vextra AI-ERP with dedicated HPC, server, workstation, and desktop builds."
      />

      {/* Quick Anchor Bar */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-2 text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">
              Product Suite:
            </span>
            <Link
              href="#vextra-ai-erp"
              className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
            >
              Vextra AI-ERP
            </Link>
            <Link
              href="#assembled-hpc-solutions"
              className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
            >
              Assembled HPC Solutions
            </Link>
          </div>
        </div>
      </section>

      {/* Product 1: Vextra AI-ERP */}
      <section
        id="vextra-ai-erp"
        className="scroll-mt-20 border-b border-slate-200 bg-white py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <FadeIn>
                <div className="inline-flex items-center gap-2 rounded-md border border-blue-100 bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{VEXTRA_PRODUCT.category}</span>
                </div>
                <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
                  {VEXTRA_PRODUCT.name}
                </h2>
                <p className="mt-4 text-base font-medium leading-relaxed text-slate-800">
                  {VEXTRA_PRODUCT.tagline}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                  {VEXTRA_PRODUCT.overview}
                </p>

                <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
                    Process-First Deployment Model
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700">
                    Rather than forcing institutions to rewrite internal
                    procedures around rigid box software, Vextra is configured
                    following structured process consulting—integrating an AI
                    semantic layer across unified enterprise modules.
                  </p>
                </div>

                <div className="mt-8">
                  <ButtonLink
                    href="/contact?service=Vextra%20AI-ERP"
                    variant="primary"
                    size="md"
                  >
                    <span>{VEXTRA_PRODUCT.ctaLabel}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </ButtonLink>
                </div>
              </FadeIn>
            </div>

            <div className="lg:col-span-7">
              <FadeIn delay={0.08}>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {VEXTRA_PRODUCT.highlights.map((module, idx) => (
                    <div
                      key={module.title}
                      className="rounded-xl border border-slate-200 bg-slate-50/60 p-5 transition-colors hover:border-blue-200 hover:bg-white"
                    >
                      <div className="flex items-center justify-between">
                        <h3 className="text-base font-semibold tracking-tight text-slate-950">
                          {module.title}
                        </h3>
                        <span className="font-mono text-xs text-slate-400">
                          0{idx + 1}
                        </span>
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        {module.description}
                      </p>
                    </div>
                  ))}
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* Product 2: Assembled HPC Solutions */}
      <section
        id="assembled-hpc-solutions"
        className="scroll-mt-20 border-b border-slate-200 bg-slate-50 py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <SectionHeading
                eyebrow={HPC_PRODUCT.category}
                title={HPC_PRODUCT.name}
                description={HPC_PRODUCT.overview}
              />
              <ButtonLink
                href="/contact?service=Assembled%20HPC%20%26%20Custom%20Hardware"
                variant="dark"
                size="md"
              >
                <span>{HPC_PRODUCT.ctaLabel}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            </div>
          </FadeIn>

          {/* Hardware Lineup Cards */}
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {HPC_PRODUCT.highlights.map((item, idx) => {
              const Icon = HARDWARE_ICONS[idx % HARDWARE_ICONS.length];
              return (
                <FadeIn key={item.title} delay={idx * 0.05}>
                  <article className="flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-7">
                    <div>
                      <div className="flex items-center justify-between">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-slate-950 text-white">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <span className="font-mono text-xs font-medium uppercase tracking-wider text-slate-400">
                          Hardware Tier 0{idx + 1}
                        </span>
                      </div>

                      <h3 className="mt-5 text-xl font-semibold tracking-tight text-slate-950">
                        {item.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 text-xs font-medium text-slate-600">
                      <span className="inline-flex items-center gap-1.5">
                        <Check
                          className="h-3.5 w-3.5 text-blue-700"
                          aria-hidden="true"
                        />
                        Workload-matched configuration
                      </span>
                      <Link
                        href="/contact?service=Assembled%20HPC%20%26%20Custom%20Hardware"
                        className="text-blue-700 hover:text-blue-800"
                      >
                        Request Specs
                      </Link>
                    </div>
                  </article>
                </FadeIn>
              );
            })}
          </div>

          {/* Hardware Engineering Assurance Strip */}
          <FadeIn delay={0.1}>
            <div className="mt-10 rounded-2xl border border-slate-800 bg-slate-950 p-7 text-white sm:p-9">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:divide-x md:divide-slate-800">
                <div className="md:pr-6">
                  <p className="font-mono text-xs uppercase tracking-wider text-blue-400">
                    01 · Workload Sizing
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    Hardware specifications calibrated to real compute, memory,
                    storage, and rendering workloads.
                  </p>
                </div>
                <div className="md:px-6">
                  <p className="font-mono text-xs uppercase tracking-wider text-blue-400">
                    02 · Precision Assembly
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    Structured rigging, thermal balancing, and validation before
                    institutional deployment.
                  </p>
                </div>
                <div className="md:pl-6">
                  <p className="font-mono text-xs uppercase tracking-wider text-blue-400">
                    03 · Lifecycle Support
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    Backed by Ultroniq&apos;s ongoing infrastructure management
                    and L1/L2/L3 field engineering teams.
                  </p>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      <ContactCTA
        heading="Configure Your Software or Hardware Stack."
        description="Speak with our engineering team to evaluate Vextra AI-ERP workflows or specify custom HPC, server, and workstation systems."
      />
    </>
  );
}
