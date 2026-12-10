import type { Metadata } from "next";
import { ArrowRight, Check, Compass, Cpu, ShieldCheck } from "lucide-react";
import { COMPANY_INFO, CORE_BUSINESS_AREAS } from "@/data/ultroniq-data";
import { PageHeader } from "@/components/common/PageHeader";
import { SectionHeading } from "@/components/common/SectionHeading";
import { ButtonLink } from "@/components/common/Button";
import { FadeIn } from "@/components/common/MotionWrapper";
import { ContactCTA } from "@/components/home/ContactCTA";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Ultroniq IT Solution is the technology lifecycle partner for enterprises, PSUs, and government bodies worldwide—delivering end-to-end IT consultation, custom hardware, and security.",
};

const LIFECYCLE_STAGES = [
  {
    phase: "Phase 01",
    title: "Discovery & Assessment",
    detail:
      "Evaluate existing IT infrastructure, operational dependencies, security exposure, and institutional requirements.",
  },
  {
    phase: "Phase 02",
    title: "Architecture & Investment Planning",
    detail:
      "Identify suitable technologies and build clear roadmaps so stakeholders can make informed IT investment decisions.",
  },
  {
    phase: "Phase 03",
    title: "Custom Deployment & Integration",
    detail:
      "Assemble and integrate enterprise hardware, networking, security controls, and process-mapped software platforms.",
  },
  {
    phase: "Phase 04",
    title: "Ongoing Lifecycle Stewardship",
    detail:
      "Sustain performance through managed ITSM/ITAM/ITOM operations, NOC/SOC vigilance, and multi-tier field engineering.",
  },
];

export default function AboutPage() {
  const consultation = CORE_BUSINESS_AREAS[0];
  const hardware = CORE_BUSINESS_AREAS[1];
  const security = CORE_BUSINESS_AREAS[2];

  return (
    <>
      <PageHeader
        eyebrow="About Ultroniq"
        currentPage="About Us"
        title="The technology lifecycle partner for enterprises, PSUs, and government bodies worldwide."
        description="Ultroniq IT Solution helps organizations manage their complete technology lifecycle through strategic IT consultation, custom hardware engineering, and security-first infrastructure."
      />

      {/* Company Overview & Positioning */}
      <section className="border-b border-slate-200 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <FadeIn>
                <SectionHeading
                  eyebrow="Company Overview"
                  title="Built to be a long-term technology partner."
                />
                <p className="mt-5 text-base leading-relaxed text-slate-600">
                  Modern organizations operate across complex infrastructure
                  environments where hardware, software, connectivity, and
                  security must work as one unified system. Rather than
                  functioning as a transactional IT product reseller,{" "}
                  <strong className="font-semibold text-slate-900">
                    {COMPANY_INFO.name}
                  </strong>{" "}
                  partners with leadership teams across the complete technology
                  lifecycle.
                </p>
                <p className="mt-4 text-base leading-relaxed text-slate-600">
                  From evaluating legacy infrastructure and planning phased
                  modernization to deploying custom compute hardware and
                  operating managed IT services, our focus is reducing technical
                  overhead so institutions stay in full control of their
                  operations.
                </p>
              </FadeIn>
            </div>

            <div className="lg:col-span-6">
              <FadeIn delay={0.08}>
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-7 sm:p-8">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-blue-700">
                    Business Positioning
                  </p>
                  <blockquote className="mt-3 text-xl font-semibold leading-snug tracking-tight text-slate-950 sm:text-2xl">
                    &ldquo;{COMPANY_INFO.positioning}&rdquo;
                  </blockquote>
                  <p className="mt-4 text-sm leading-relaxed text-slate-600">
                    {COMPANY_INFO.description}
                  </p>

                  <div className="mt-6 border-t border-slate-200 pt-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
                      Organizations We Serve
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {COMPANY_INFO.targetSectors.map((sector) => (
                        <span
                          key={sector}
                          className="rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-800"
                        >
                          {sector}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* Technology Lifecycle Approach */}
      <section className="border-b border-slate-200 bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <SectionHeading
              eyebrow="Lifecycle Approach"
              title="Structured stewardship from evaluation to operations."
              description="Every stage of the technology lifecycle informs the next—ensuring hardware investments, software workflows, and security controls stay aligned."
            />
          </FadeIn>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {LIFECYCLE_STAGES.map((stage) => (
              <FadeIn key={stage.phase}>
                <div className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-6">
                  <span className="font-mono text-xs font-semibold text-blue-700">
                    {stage.phase}
                  </span>
                  <h3 className="mt-3 text-base font-semibold tracking-tight text-slate-950">
                    {stage.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {stage.detail}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Core Business Areas: Consultation, Custom Hardware, Security */}
      <section className="border-b border-slate-200 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <SectionHeading
              eyebrow="Core Capabilities"
              title="Three foundational disciplines."
              description="Our core practices work independently or as an integrated engagement depending on your institutional requirements."
            />
          </FadeIn>

          <div className="mt-12 space-y-8">
            {/* IT Consultation */}
            <FadeIn>
              <article
                id="it-consultation"
                className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-7 sm:p-9"
              >
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                  <div className="lg:col-span-7">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-blue-100 bg-blue-50 text-blue-700">
                      <Compass className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 text-2xl font-semibold tracking-tight text-slate-950">
                      {consultation.title}
                    </h3>
                    <p className="mt-3 text-base leading-relaxed text-slate-600">
                      {consultation.summary}
                    </p>
                    <div className="mt-6">
                      <ButtonLink
                        href="/contact?service=IT%20Consultation%20%26%20Technology%20Roadmap"
                        variant="outline"
                        size="sm"
                      >
                        <span>Schedule Consultation</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </ButtonLink>
                    </div>
                  </div>
                  <div className="lg:col-span-5">
                    <ul className="space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-5">
                      {consultation.highlights.map((item) => (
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
                </div>
              </article>
            </FadeIn>

            {/* Custom Hardware */}
            <FadeIn>
              <article
                id="custom-hardware"
                className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-7 sm:p-9"
              >
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                  <div className="lg:col-span-7">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-blue-100 bg-blue-50 text-blue-700">
                      <Cpu className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 text-2xl font-semibold tracking-tight text-slate-950">
                      {hardware.title}
                    </h3>
                    <p className="mt-3 text-base leading-relaxed text-slate-600">
                      {hardware.summary}
                    </p>
                    <div className="mt-6">
                      <ButtonLink
                        href="/products#assembled-hpc-solutions"
                        variant="outline"
                        size="sm"
                      >
                        <span>View Hardware Platforms</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </ButtonLink>
                    </div>
                  </div>
                  <div className="lg:col-span-5">
                    <ul className="space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-5">
                      {hardware.highlights.map((item) => (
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
                </div>
              </article>
            </FadeIn>

            {/* Security */}
            <FadeIn>
              <article
                id="security"
                className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-7 sm:p-9"
              >
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                  <div className="lg:col-span-7">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-blue-100 bg-blue-50 text-blue-700">
                      <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 text-2xl font-semibold tracking-tight text-slate-950">
                      {security.title}
                    </h3>
                    <p className="mt-3 text-base leading-relaxed text-slate-600">
                      {security.summary}
                    </p>
                    <div className="mt-6">
                      <ButtonLink
                        href="/solutions#security-architecture"
                        variant="outline"
                        size="sm"
                      >
                        <span>Explore Security Solutions</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </ButtonLink>
                    </div>
                  </div>
                  <div className="lg:col-span-5">
                    <ul className="space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-5">
                      {security.highlights.map((item) => (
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
                </div>
              </article>
            </FadeIn>
          </div>
        </div>
      </section>

      <ContactCTA />
    </>
  );
}
