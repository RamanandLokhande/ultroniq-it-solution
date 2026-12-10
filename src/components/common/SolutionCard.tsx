import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { SolutionItem } from "@/types/ultroniq";
import { IconMapper } from "./IconMapper";

interface SolutionCardProps {
  solution: SolutionItem;
}

export function SolutionCard({ solution }: SolutionCardProps) {
  return (
    <Link
      href={`/solutions#${solution.slug}`}
      className="group flex h-full flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 transition-all duration-200 hover:border-blue-300 hover:shadow-sm"
    >
      <div>
        <div className="mb-5 flex items-center justify-between">
          <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-blue-100 bg-blue-50 text-blue-700 transition-colors group-hover:bg-blue-700 group-hover:text-white">
            <IconMapper name={solution.iconName} className="h-5 w-5" />
          </div>
          <ArrowUpRight
            className="h-4 w-4 text-slate-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-blue-700"
            aria-hidden="true"
          />
        </div>
        <h3 className="text-lg font-semibold tracking-tight text-slate-950 group-hover:text-blue-700 transition-colors">
          {solution.title}
        </h3>
        <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
          {solution.shortDescription}
        </p>
      </div>
      <div className="mt-5 pt-4 border-t border-slate-100">
        <span className="text-xs font-medium text-slate-500 group-hover:text-blue-700 transition-colors">
          Explore Architecture
        </span>
      </div>
    </Link>
  );
}
