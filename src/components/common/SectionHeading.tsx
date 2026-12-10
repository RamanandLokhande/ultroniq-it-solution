import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  as?: "h1" | "h2" | "h3";
  className?: string;
  titleClassName?: string;
}

/**
 * Consistent editorial section header used across all corporate pages.
 */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  as = "h2",
  className,
  titleClassName,
}: SectionHeadingProps) {
  const HeadingTag = as;
  const isCentered = align === "center";

  return (
    <div
      className={cn(
        "max-w-3xl",
        isCentered ? "mx-auto text-center" : "text-left",
        className
      )}
    >
      {eyebrow && (
        <p className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-blue-700">
          <span
            className="inline-block h-1.5 w-1.5 rounded-full bg-blue-700"
            aria-hidden="true"
          />
          {eyebrow}
        </p>
      )}
      <HeadingTag
        className={cn(
          as === "h1"
            ? "text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl lg:leading-[1.12]"
            : "text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl lg:text-[2.25rem] lg:leading-[1.2]",
          titleClassName
        )}
      >
        {title}
      </HeadingTag>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}
