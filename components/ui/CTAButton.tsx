import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface CTAButtonProps {
  href: string;
  type: "primary" | "secondary";
  children: ReactNode;
  className?: string;
  target?: string;
  rel?: string;
}

export default function CTAButton({
  href,
  type,
  children,
  className,
  target,
  rel,
}: CTAButtonProps) {
  return (
    <a
      href={href}
      target={target}
      rel={rel}
      className={cn(
        "inline-flex items-center justify-center gap-2 font-semibold rounded-full px-7 py-3.5 text-sm sm:text-base transition-all duration-300 whitespace-nowrap",
        type === "primary"
          ? "shimmer-btn text-white shadow-lg shadow-forest-500/30 hover:shadow-forest-500/50 hover:scale-105 active:scale-95"
          : "bg-white text-forest-700 border-2 border-forest-300 hover:border-forest-500 hover:bg-forest-50 hover:text-forest-800 hover:scale-105 active:scale-95",
        className
      )}
    >
      {children}
    </a>
  );
}
