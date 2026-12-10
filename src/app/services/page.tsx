import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { DETAILED_SERVICES } from "@/data/ultroniq-data";
import { PageHeader } from "@/components/common/PageHeader";
import { ButtonLink } from "@/components/common/Button";
import { FadeIn } from "@/components/common/MotionWrapper";
import { ContactCTA } from "@/components/home/ContactCTA";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Managed Infrastructure & ITSM, Global Field Engineering L1/L2/L3, Enterprise Internet Solutions, and Staff Augmentation & HRM Consulting by Ultroniq IT Solution.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Managed & Field Services"
        currentPage="Services"
        title="Disciplined operational services across sites, networks, and technical teams."
        description="Ultroniq executes day-to-day infrastructure operations, multi-tier field engineering, resilient enterprise connectivity, and specialized technical staffing."
      />

      {/* Quick Anchor Bar */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-2 text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">
              Service Practices:
            </span>
            {DETAILED_SERVICES.map((service) => (
              <Link
                key={service.id}
                href={`#${service.slug}`}
                className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
              >
                {service.title}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Dedicated Service Sections */}
      <section className="bg-white py-14 sm:py-18 lg:py-20">
        <div className="mx-auto max-w-7xl space-y-14 px-4 sm:px-6 lg:px-8">
          {DETAILED_SERVICES.map((service, index) => (
            <FadeIn key={service.id}>
              <article
                id={service.slug}
                className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-7 sm:p-10"
              >
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                  {/* Service Summary Column */}
                  <div className="lg:col-span-5">
                    <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-blue-700">
                      0{index + 1} · {service.subtitle}
                    </span>
                    <h2 className="mt-3 text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">
                      {service.title}
                    </h2>
                    <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                      {service.overview}
                    </p>

                    <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-4">
                      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">
                        Operational Scope
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                        {service.scopeSummary}
                      </p>
                    </div>

                    <div className="mt-7">
                      <ButtonLink
                        href={`/contact?service=${encodeURIComponent(service.title)}`}
                        variant="primary"
                        size="md"
                      >
                        <span>Discuss Service Requirements</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </ButtonLink>
                    </div>
                  </div>

                  {/* Capabilities Grid Column */}
                  <div className="lg:col-span-7">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      {service.capabilities.map((cap) => (
                        <div
                          key={cap.title}
                          className="flex h-full flex-col rounded-xl border border-slate-200 bg-slate-50/70 p-5"
                        >
                          <div className="flex items-start gap-2.5">
                            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-700">
                              <Check className="h-3 w-3" aria-hidden="true" />
                            </span>
                            <h3 className="text-sm font-semibold tracking-tight text-slate-950">
                              {cap.title}
                            </h3>
                          </div>
                          <p className="mt-2.5 pl-7.5 text-sm leading-relaxed text-slate-600">
                            {cap.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </section>

      <ContactCTA
        heading="Need Reliable Operations or Field Capacity?"
        description="Connect with Ultroniq to structure managed IT services, field dispatch coverage, or enterprise connectivity tailored to your footprint."
      />
    </>
  );
}
