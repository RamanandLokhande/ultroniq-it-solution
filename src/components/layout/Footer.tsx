import Link from "next/link";
import { Mail, ArrowUpRight } from "lucide-react";
import {
  COMPANY_INFO,
  DETAILED_SERVICES,
  NAV_ITEMS,
  SOLUTIONS_DATA,
} from "@/data/ultroniq-data";
import { UltroniqLogo } from "@/components/common/UltroniqLogo";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50 text-slate-700">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand & Company Overview */}
          <div className="lg:col-span-4">
            <UltroniqLogo />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-600">
              {COMPANY_INFO.positioning} {COMPANY_INFO.description}
            </p>
            <div className="mt-6 inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700">
              <span
                className="h-2 w-2 rounded-full bg-blue-700"
                aria-hidden="true"
              />
              <span>Enterprises · PSUs · Government Bodies</span>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-950">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-slate-600 transition-colors hover:text-blue-700"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Solutions */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-950">
              Solutions
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SOLUTIONS_DATA.map((solution) => (
                <li key={solution.id}>
                  <Link
                    href={`/solutions#${solution.slug}`}
                    className="text-slate-600 transition-colors hover:text-blue-700"
                  >
                    {solution.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services & Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-950">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {DETAILED_SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/services#${service.slug}`}
                    className="text-slate-600 transition-colors hover:text-blue-700"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-7 border-t border-slate-200 pt-5">
              <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-950">
                Contact
              </h3>
              <div className="mt-3 space-y-2 text-sm">
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="inline-flex items-center gap-2 text-slate-700 transition-colors hover:text-blue-700"
                >
                  <Mail className="h-4 w-4 text-blue-700" aria-hidden="true" />
                  <span>{COMPANY_INFO.email}</span>
                </a>
                <div>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1 font-medium text-blue-700 hover:text-blue-800"
                  >
                    <span>Begin a Consultation</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-slate-200 pt-8 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>
            © 2026 {COMPANY_INFO.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/about" className="hover:text-slate-900">
              Enterprise Lifecycle Approach
            </Link>
            <Link href="/products" className="hover:text-slate-900">
              Vextra AI-ERP &amp; HPC
            </Link>
            <Link href="/contact" className="hover:text-slate-900">
              Business Enquiries
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
