import { cn } from "@/lib/utils";

/** Hand-crafted Kopi Siku wordmark with a coffee-bean dot. */
export function Logo({
  className,
  variant = "dark",
}: {
  className?: string;
  variant?: "dark" | "light";
}) {
  return (
    <a
      href="#home"
      className={cn("group flex items-center gap-2.5", className)}
      aria-label="Kopi Siku — home"
    >
      <span className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-coffee-600 to-coffee-400 shadow-warm transition-transform duration-300 group-hover:-rotate-6">
        <BeanMark className="h-5 w-5 text-cream" />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-heading text-xl font-semibold tracking-tight",
            variant === "dark" ? "text-foreground" : "text-white"
          )}
        >
          Kopi Siku
        </span>
        <span
          className={cn(
            "text-[10px] font-medium uppercase tracking-[0.25em]",
            variant === "dark" ? "text-coffee-500" : "text-cream/80"
          )}
        >
          Specialty Coffee
        </span>
      </span>
    </a>
  );
}

function BeanMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <ellipse
        cx="12"
        cy="12"
        rx="6"
        ry="9.5"
        transform="rotate(35 12 12)"
        fill="currentColor"
      />
      <path
        d="M12 3.5c2.4 3 2.4 14 0 17"
        stroke="#8B5E3C"
        strokeWidth="1.4"
        strokeLinecap="round"
        transform="rotate(35 12 12)"
      />
    </svg>
  );
}
