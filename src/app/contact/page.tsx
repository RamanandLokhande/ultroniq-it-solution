import { Suspense } from "react";
import type { Metadata } from "next";
import { Building2, Mail, ShieldCheck } from "lucide-react";
import { COMPANY_INFO } from "@/data/ultroniq-data";
import { PageHeader } from "@/components/common/PageHeader";
import { ContactForm } from "@/components/contact/ContactForm";
import { FadeIn } from "@/components/common/MotionWrapper";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Connect with Ultroniq IT Solution to discuss enterprise IT consultation, custom hardware, Vextra AI-ERP, security architecture, or managed services.",
};

function ContactFormFallback() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-8">
      <div className="h-6 w-48 animate-pulse rounded bg-slate-100" />
      <div className="mt-4 h-4 w-72 animate-pulse rounded bg-slate-100" />
      <div className="mt-8 space-y-4">
        <div className="h-11 w-full animate-pulse rounded-lg bg-slate-100" />
        <div className="h-11 w-full animate-pulse rounded-lg bg-slate-100" />
        <div className="h-28 w-full animate-pulse rounded-lg bg-slate-100" />
      </div>
    </div>
  );
}

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact Ultroniq"
        currentPage="Contact Us"
        title="Let's Build Your Technology Roadmap."
        description="Connect with Ultroniq to discuss your enterprise technology requirements across IT consultation, custom hardware, security architecture, or managed services."
      />

      <section className="bg-white py-14 sm:py-18 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left Info Column */}
            <div className="lg:col-span-4 space-y-6">
              <FadeIn>
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-7">
                  <h2 className="text-lg font-semibold tracking-tight text-slate-950">
                    Direct Support &amp; Enquiries
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    For enterprise consultations, PSU procurement discussions,
                    or technical support inquiries, reach us directly via email
                    or submit the consultation form.
                  </p>

                  <div className="mt-6 border-t border-slate-200 pt-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
                      Official Email
                    </p>
                    <a
                      href={`mailto:${COMPANY_INFO.email}`}
                      className="mt-2 inline-flex items-center gap-2.5 text-sm font-medium text-blue-700 hover:text-blue-800"
                    >
                      <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{COMPANY_INFO.email}</span>
                    </a>
                  </div>
                </div>
              </FadeIn>

              <FadeIn delay={0.06}>
                <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7">
                  <div className="flex items-start gap-3">
                    <Building2
                      className="mt-0.5 h-5 w-5 shrink-0 text-blue-700"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="text-sm font-semibold text-slate-950">
                        Who We Partner With
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                        {COMPANY_INFO.positioning}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 flex items-start gap-3 border-t border-slate-100 pt-5">
                    <ShieldCheck
                      className="mt-0.5 h-5 w-5 shrink-0 text-blue-700"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="text-sm font-semibold text-slate-950">
                        Consultation Scope
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                        Infrastructure assessments, custom HPC and server
                        sizing, Vextra AI-ERP workflow mapping, security
                        architecture, and managed operations.
                      </p>
                    </div>
                  </div>
                </div>
              </FadeIn>
            </div>

            {/* Right Form Column */}
            <div className="lg:col-span-8">
              <FadeIn delay={0.08}>
                <Suspense fallback={<ContactFormFallback />}>
                  <ContactForm />
                </Suspense>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
