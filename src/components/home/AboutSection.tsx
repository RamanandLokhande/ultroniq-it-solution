import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { ButtonLink } from "@/components/common/Button";
import { FadeIn } from "@/components/common/MotionWrapper";

const LIFECYCLE_PILLARS = [
  {
    step: "01",
    title: "Enterprise Requirements",
    description:
      "We evaluate operational realities across enterprises, PSUs, and government units before recommending any hardware or software stack.",
  },
  {
    step: "02",
    title: "Technology Planning",
    description:
      "Clear modernization roadmaps help leadership make informed IT investment decisions without vendor lock-in or fragmented architectures.",
  },
  {
    step: "03",
    title: "Customized Infrastructure",
    description:
      "From assembled HPC nodes and enterprise servers to Vextra AI-ERP workflows, every deployment is tailored to your workload profile.",
  },
  {
    step: "04",
    title: "Long-Term Partnerships",
    description:
      "Beyond product delivery, Ultroniq operates as a lifecycle partner providing managed operations, field engineering, and continuous security.",
  },
];

export function AboutSection() {
  return (
    <section className="border-b border-slate-200 bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <FadeIn>
              <SectionHeading
                eyebrow="About Ultroniq"
                title="A long-term technology partner, not a transactional vendor."
                description="Organizations rarely struggle from a lack of hardware or software options—they struggle when disconnected systems create operational friction. Ultroniq aligns strategy, custom infrastructure, and ongoing management into one cohesive lifecycle."
              />
              <div className="mt-8">
                <ButtonLink href="/about" variant="dark" size="md">
                  <span>Discover Our Company</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
              </div>
            </FadeIn>
          </div>

          <div className="lg:col-span-7">
            <FadeIn delay={0.08}>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {LIFECYCLE_PILLARS.map((pillar) => (
                  <div
                    key={pillar.step}
                    className="rounded-xl border border-slate-200 bg-slate-50/70 p-6"
                  >
                    <span className="font-mono text-xs font-semibold text-blue-700">
                      {pillar.step}
                    </span>
                    <h3 className="mt-3 text-base font-semibold tracking-tight text-slate-950">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {pillar.description}
                    </p>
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
