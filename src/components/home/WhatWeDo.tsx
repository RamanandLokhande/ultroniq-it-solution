import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { CORE_BUSINESS_AREAS } from "@/data/ultroniq-data";
import { SectionHeading } from "@/components/common/SectionHeading";
import { IconMapper } from "@/components/common/IconMapper";
import {
  FadeIn,
  StaggerContainer,
  StaggerItem,
} from "@/components/common/MotionWrapper";

export function WhatWeDo() {
  return (
    <section className="border-b border-slate-200 bg-slate-50 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <SectionHeading
            eyebrow="What We Do"
            title="Three integrated pillars across your technology lifecycle."
            description="Ultroniq brings consultation, custom-engineered hardware, and security architecture together under one accountable partnership."
          />
        </FadeIn>

        <StaggerContainer className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {CORE_BUSINESS_AREAS.map((area) => (
            <StaggerItem key={area.id}>
              <article className="group flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-7 transition-all duration-200 hover:border-blue-300 hover:shadow-sm">
                <div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-blue-100 bg-blue-50 text-blue-700 transition-colors group-hover:bg-blue-700 group-hover:text-white">
                    <IconMapper name={area.iconName} className="h-5 w-5" />
                  </div>
                  <h3 className="mt-6 text-xl font-semibold tracking-tight text-slate-950">
                    {area.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {area.summary}
                  </p>
                  <ul className="mt-5 space-y-2.5 border-t border-slate-100 pt-5">
                    {area.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-slate-700"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-blue-700"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 pt-4 border-t border-slate-100">
                  <Link
                    href={area.href}
                    className="inline-flex items-center gap-2 text-sm font-medium text-blue-700 transition-colors hover:text-blue-800"
                  >
                    <span>Learn More</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
