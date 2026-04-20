import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  label?: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
  light?: boolean;
}

export default function SectionHeading({
  label,
  title,
  subtitle,
  centered = true,
  light = false,
}: SectionHeadingProps) {
  return (
    <div className={cn("mb-12 md:mb-16", centered && "text-center")}>
      {label && (
        <span
          className={cn(
            "inline-block text-xs tracking-[0.25em] uppercase font-semibold mb-3 px-3 py-1 rounded-full",
            light
              ? "text-green-200 bg-white/10"
              : "text-forest-600 bg-forest-100"
          )}
        >
          {label}
        </span>
      )}
      <h2
        className={cn(
          "font-display text-3xl sm:text-4xl md:text-5xl font-semibold leading-tight",
          light ? "text-white" : "text-forest-900"
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            "mt-4 text-base sm:text-lg max-w-2xl leading-relaxed",
            centered && "mx-auto",
            light ? "text-green-100" : "text-forest-700"
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
