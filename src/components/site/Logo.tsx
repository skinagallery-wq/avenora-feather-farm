import { cn } from "@/lib/utils";

/** AVENORA mark: an egg silhouette holding a stylised comb and leaf. */
export function Logo({ className, light = false }: { className?: string; light?: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <svg viewBox="0 0 40 40" className="h-9 w-9" aria-hidden>
        <path
          d="M20 4c7 0 13 10 13 19a13 13 0 0 1-26 0C7 14 13 4 20 4z"
          className={light ? "fill-cream" : "fill-forest"}
        />
        <path d="M15 12c1.5-3 3.5-3 4 0 1-3.5 3.5-3.5 4.2 0 1.3-2.5 3.6-1.6 3.3 1.5-3 .5-8.5.8-11.5-1.5z" className="fill-brick" />
        <path
          d="M13 27c4-6 10-7 15-6-3 5-9 8-15 6z"
          className="fill-gold"
        />
        <path d="M13 27c5-2 9-4 13-5.5" className={cn("fill-none stroke-[1.2]", light ? "stroke-forest" : "stroke-cream")} />
      </svg>
      <span className={cn("font-display text-xl font-semibold tracking-[0.18em]", light ? "text-cream" : "text-forest")}>
        AVENORA
      </span>
    </span>
  );
}
