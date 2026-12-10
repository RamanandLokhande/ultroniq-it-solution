import { ArrowRight, Cpu, Sparkles } from "lucide-react";
import { HPC_PRODUCT, VEXTRA_PRODUCT } from "@/data/ultroniq-data";
import { SectionHeading } from "@/components/common/SectionHeading";
import { ButtonLink } from "@/components/common/Button";
import { FadeIn } from "@/components/common/MotionWrapper";

export function ProductsSection() {
  return (
    <section className="border-b border-slate-200 bg-slate-50 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Products"
              title="Purpose-built software and hardware platforms."
              description="Customizable enterprise software and precision-assembled computing systems engineered around institutional workloads."
            />
            <ButtonLink href="/products" variant="outline" size="md">
              <span>Explore All Products</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </div>
        </FadeIn>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Product 1: Vextra AI-ERP */}
          <FadeIn>
            <article className="flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-7 sm:p-8">
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-blue-100 bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-700">
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{VEXTRA_PRODUCT.category}</span>
                  </span>
                  <span className="font-mono text-xs text-slate-400">01</span>
                </div>

                <h3 className="mt-5 text-2xl font-semibold tracking-tight text-slate-950">
                  {VEXTRA_PRODUCT.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                  {VEXTRA_PRODUCT.overview}
                </p>

                <div className="mt-6 grid grid-cols-2 gap-2.5 border-t border-slate-100 pt-6 sm:grid-cols-4">
                  {VEXTRA_PRODUCT.highlights.map((module) => (
                    <div
                      key={module.title}
                      className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-800"
                    >
                      {module.title}
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3 pt-4 border-t border-slate-100">
                <ButtonLink
                  href="/products#vextra-ai-erp"
                  variant="dark"
                  size="sm"
                >
                  <span>Explore Vextra AI-ERP</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
                <ButtonLink
                  href="/contact?service=Vextra%20AI-ERP"
                  variant="ghost"
                  size="sm"
                >
                  {VEXTRA_PRODUCT.ctaLabel}
                </ButtonLink>
              </div>
            </article>
          </FadeIn>

          {/* Product 2: Assembled HPC Solutions */}
          <FadeIn delay={0.08}>
            <article className="flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-7 sm:p-8">
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700">
                    <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{HPC_PRODUCT.category}</span>
                  </span>
                  <span className="font-mono text-xs text-slate-400">02</span>
                </div>

                <h3 className="mt-5 text-2xl font-semibold tracking-tight text-slate-950">
                  {HPC_PRODUCT.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                  {HPC_PRODUCT.overview}
                </p>

                <div className="mt-6 grid grid-cols-1 gap-2.5 border-t border-slate-100 pt-6 sm:grid-cols-2">
                  {HPC_PRODUCT.highlights.map((item) => (
                    <div
                      key={item.title}
                      className="rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5"
                    >
                      <p className="text-xs font-semibold text-slate-900">
                        {item.title}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3 pt-4 border-t border-slate-100">
                <ButtonLink
                  href="/products#assembled-hpc-solutions"
                  variant="dark"
                  size="sm"
                >
                  <span>Explore HPC Solutions</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
                <ButtonLink
                  href="/contact?service=Assembled%20HPC%20%26%20Custom%20Hardware"
                  variant="ghost"
                  size="sm"
                >
                  {HPC_PRODUCT.ctaLabel}
                </ButtonLink>
              </div>
            </article>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
