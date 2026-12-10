import { ArrowRight } from "lucide-react";
import { SOLUTIONS_DATA } from "@/data/ultroniq-data";
import { SectionHeading } from "@/components/common/SectionHeading";
import { SolutionCard } from "@/components/common/SolutionCard";
import { ButtonLink } from "@/components/common/Button";
import {
  FadeIn,
  StaggerContainer,
  StaggerItem,
} from "@/components/common/MotionWrapper";

export function SolutionsSection() {
  return (
    <section className="border-b border-slate-200 bg-slate-50 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Solutions"
              title="Integrated enterprise architectures built for resilience."
              description="Five core solution domains designed to secure physical perimeters, harden networks, power compute workloads, and unify business software."
            />
            <ButtonLink href="/solutions" variant="outline" size="md">
              <span>View All Solutions</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </div>
        </FadeIn>

        <StaggerContainer className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SOLUTIONS_DATA.map((solution) => (
            <StaggerItem key={solution.id}>
              <SolutionCard solution={solution} />
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
