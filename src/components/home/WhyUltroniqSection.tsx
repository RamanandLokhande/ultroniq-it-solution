import { CheckCircle2 } from "lucide-react";
import { COMPANY_INFO, WHY_ULTRONIQ_PILLARS } from "@/data/ultroniq-data";
import { SectionHeading } from "@/components/common/SectionHeading";
import { FadeIn } from "@/components/common/MotionWrapper";

export function WhyUltroniqSection() {
  return (
    <section className="border-b border-slate-200 bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <FadeIn>
              <SectionHeading
                eyebrow="Why Ultroniq"
                title="Built for institutions that require continuity, control, and clarity."
                description="Working with a dedicated technology lifecycle partner eliminates the friction of coordinating separate IT consultants, hardware integrators, security vendors, and operations teams."
              />

              <div className="mt-8 rounded-xl border border-slate-200 bg-slate-50 p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
                  Core Institutional Sectors
                </p>
                <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {COMPANY_INFO.targetSectors.map((sector) => (
                    <li
                      key={sector}
                      className="flex items-center gap-2 text-sm font-medium text-slate-800"
                    >
                      <CheckCircle2
                        className="h-4 w-4 shrink-0 text-blue-700"
                        aria-hidden="true"
                      />
                      <span>{sector}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>
          </div>

          <div className="lg:col-span-7">
            <FadeIn delay={0.08}>
              <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
                {WHY_ULTRONIQ_PILLARS.map((pillar, index) => (
                  <div
                    key={pillar.title}
                    className="flex flex-col gap-2 p-6 sm:flex-row sm:items-start sm:gap-6"
                  >
                    <span className="font-mono text-xs font-semibold text-blue-700 sm:pt-1">
                      0{index + 1}
                    </span>
                    <div>
                      <h3 className="text-base font-semibold tracking-tight text-slate-950">
                        {pillar.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
