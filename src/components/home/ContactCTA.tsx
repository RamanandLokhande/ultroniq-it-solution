import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/common/Button";
import { FadeIn } from "@/components/common/MotionWrapper";

interface ContactCTAProps {
  heading?: string;
  description?: string;
  buttonLabel?: string;
  href?: string;
}

export function ContactCTA({
  heading = "Let's Build Your Technology Roadmap.",
  description = "Connect with Ultroniq to discuss your enterprise technology requirements.",
  buttonLabel = "Begin a Consultation",
  href = "/contact",
}: ContactCTAProps) {
  return (
    <section className="bg-slate-950 py-16 text-white sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="flex flex-col items-start justify-between gap-8 rounded-2xl border border-slate-800 bg-slate-900/60 p-8 sm:p-12 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-400">
                Enterprise Consultation
              </p>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight text-white sm:text-3xl lg:text-4xl">
                {heading}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-300">
                {description}
              </p>
            </div>

            <div className="shrink-0">
              <ButtonLink
                href={href}
                variant="primary"
                size="lg"
                className="bg-blue-600 hover:bg-blue-500"
              >
                <span>{buttonLabel}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
