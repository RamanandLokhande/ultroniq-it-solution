import { ArrowRight } from "lucide-react";
import { HOMEPAGE_SERVICES } from "@/data/ultroniq-data";
import { SectionHeading } from "@/components/common/SectionHeading";
import { ServiceCard } from "@/components/common/ServiceCard";
import { ButtonLink } from "@/components/common/Button";
import {
  FadeIn,
  StaggerContainer,
  StaggerItem,
} from "@/components/common/MotionWrapper";

export function ServicesSection() {
  return (
    <section className="border-b border-slate-200 bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Services"
              title="Operational execution across infrastructure, field support, and talent."
              description="Structured IT service delivery spanning global field dispatches, continuous monitoring, enterprise connectivity, and specialized workforce augmentation."
            />
            <ButtonLink href="/services" variant="outline" size="md">
              <span>Explore Services</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </div>
        </FadeIn>

        <StaggerContainer className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {HOMEPAGE_SERVICES.map((service) => (
            <StaggerItem key={service.id}>
              <ServiceCard service={service} />
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
