"use client";

import { cn } from "@/lib/utils";

type Props = {
  eyebrow?: React.ReactNode;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: "center" | "left";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  className,
}: Props) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" ? "mx-auto text-center" : "text-left",
        className
      )}
    >
      {eyebrow && (
        <div
          className={cn(
            "mb-3 flex items-center gap-2",
            align === "center" && "justify-center"
          )}
        >
          <span className="h-px w-7 bg-coffee-400" />
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-coffee-600">
            {eyebrow}
          </span>
          <span className="h-px w-7 bg-coffee-400" />
        </div>
      )}
      <h2 className="font-heading text-3xl font-semibold leading-[1.1] tracking-tight text-balance sm:text-4xl md:text-[2.75rem]">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-muted-foreground text-balance sm:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}
