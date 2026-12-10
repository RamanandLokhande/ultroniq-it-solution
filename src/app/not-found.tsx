import { ArrowLeft } from "lucide-react";
import { ButtonLink } from "@/components/common/Button";

export default function NotFound() {
  return (
    <section className="flex min-h-[60vh] items-center justify-center bg-white px-4 py-20 sm:px-6 lg:px-8">
      <div className="max-w-md text-center">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-blue-700">
          404 · Page Not Found
        </p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950">
          The requested page is unavailable.
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          The link may be outdated or moved. Return to the Ultroniq homepage or
          reach out to our consultation desk.
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <ButtonLink href="/" variant="primary" size="md">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </ButtonLink>
          <ButtonLink href="/contact" variant="outline" size="md">
            Contact Us
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
