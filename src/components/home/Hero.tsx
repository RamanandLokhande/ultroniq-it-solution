import { ArrowRight } from "lucide-react";
import { COMPANY_INFO } from "@/data/ultroniq-data";
import { ButtonLink } from "@/components/common/Button";
import { FadeIn } from "@/components/common/MotionWrapper";
import { HeroArchitectureVisual } from "@/components/common/EnterpriseVisual";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Editorial Headline & CTAs */}
          <div className="lg:col-span-7">
            <FadeIn immediate>
              <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-xs font-medium text-slate-700">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-blue-700"
                  aria-hidden="true"
                />
                <span>{COMPANY_INFO.businessType}</span>
              </div>

              <h1 className="mt-6 text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]">
                {COMPANY_INFO.heroHeadlineLine1}
                <br />
                <span className="text-slate-700">
                  {COMPANY_INFO.heroHeadlineLine2}
                </span>
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
                {COMPANY_INFO.heroSubheadline}
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <ButtonLink href="/contact" variant="primary" size="lg">
                  <span>Optimize Your Infrastructure</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
                <ButtonLink href="/solutions" variant="outline" size="lg">
                  Explore Our Solutions
                </ButtonLink>
              </div>

              <div className="mt-10 border-t border-slate-200 pt-6">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">
                  Serving Institutions Worldwide
                </p>
                <p className="mt-2 text-sm text-slate-600">
                  {COMPANY_INFO.positioning}
                </p>
              </div>
            </FadeIn>
          </div>

          {/* Right Column: Enterprise Architecture Visual */}
          <div className="lg:col-span-5">
            <FadeIn immediate delay={0.1}>
              <HeroArchitectureVisual />
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
