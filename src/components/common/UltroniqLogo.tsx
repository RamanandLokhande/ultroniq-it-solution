import Link from "next/link";
import { cn } from "@/lib/utils";

interface UltroniqLogoProps {
  className?: string;
  showSubtext?: boolean;
  variant?: "dark" | "light";
}

/**
 * Brand wordmark and geometric emblem for Ultroniq IT Solution.
 */
export function UltroniqLogo({
  className,
  showSubtext = true,
  variant = "dark",
}: UltroniqLogoProps) {
  const isLight = variant === "light";

  return (
    <Link
      href="/"
      className={cn(
        "inline-flex items-center gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 rounded-md",
        className
      )}
      aria-label="Ultroniq IT Solution - Home"
    >
      <span
        className={cn(
          "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-colors",
          isLight
            ? "bg-white text-slate-950 border-white/20"
            : "bg-slate-950 text-white border-slate-900 group-hover:border-blue-700"
        )}
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M5 4.5V14C5 17.866 8.13401 21 12 21C15.866 21 19 17.866 19 14V4.5"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="square"
          />
          <path
            d="M9.5 4.5V13.5C9.5 14.8807 10.6193 16 12 16C13.3807 16 14.5 14.8807 14.5 13.5V4.5"
            stroke="#3B82F6"
            strokeWidth="2.1"
            strokeLinecap="square"
          />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "text-[15px] font-semibold tracking-[0.12em] uppercase",
            isLight ? "text-white" : "text-slate-950"
          )}
        >
          Ultroniq
        </span>
        {showSubtext && (
          <span
            className={cn(
              "mt-1 text-[10px] font-medium tracking-[0.2em] uppercase",
              isLight ? "text-slate-400" : "text-slate-500"
            )}
          >
            IT Solution
          </span>
        )}
      </span>
    </Link>
  );
}
