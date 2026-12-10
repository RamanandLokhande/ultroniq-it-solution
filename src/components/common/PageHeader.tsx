import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { FadeIn } from "@/components/common/MotionWrapper";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
  currentPage: string;
}

export function PageHeader({
  eyebrow,
  title,
  description,
  currentPage,
}: PageHeaderProps) {
  return (
    <section className="border-b border-slate-200 bg-slate-50 py-14 sm:py-18 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn immediate>
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex items-center gap-1.5 text-xs font-medium text-slate-500"
          >
            <Link href="/" className="hover:text-slate-900 transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
            <span className="text-slate-900">{currentPage}</span>
          </nav>

          <div className="max-w-3xl">
            <p className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-blue-700">
              <span
                className="inline-block h-1.5 w-1.5 rounded-full bg-blue-700"
                aria-hidden="true"
              />
              {eyebrow}
            </p>
            <h1 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
              {title}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
              {description}
            </p>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
