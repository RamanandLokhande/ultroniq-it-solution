import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { HomepageServiceItem } from "@/types/ultroniq";
import { IconMapper } from "./IconMapper";

interface ServiceCardProps {
  service: HomepageServiceItem;
}

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <Link
      href={service.href}
      className="group flex h-full flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 transition-all duration-200 hover:border-slate-300 hover:bg-slate-50/70"
    >
      <div>
        <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-800 transition-colors group-hover:border-blue-200 group-hover:bg-blue-50 group-hover:text-blue-700">
          <IconMapper name={service.iconName} className="h-5 w-5" />
        </div>
        <h3 className="text-base font-semibold tracking-tight text-slate-950">
          {service.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          {service.description}
        </p>
      </div>
      <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-blue-700">
        <span>Service Scope</span>
        <ArrowRight
          className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      </div>
    </Link>
  );
}
