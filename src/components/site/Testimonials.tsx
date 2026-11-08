import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { prefersReducedMotion } from "./hooks";
import { cn } from "@/lib/utils";

// DEMO testimonials — placeholders to be replaced with real, permissioned customer feedback.
const ITEMS = [
  { quote: "Consistent egg quality week after week. Deliveries arrive on time and every tray is carefully packed.", name: "Customer Name", role: "Bakery owner (demo)", stars: 5 },
  { quote: "The day-old chicks arrived lively and healthy. The team explained exactly how to manage the first week.", name: "Customer Name", role: "Small-scale farmer (demo)", stars: 5 },
  { quote: "Our kitchen relies on fresh chicken cuts every morning. Trimming and packaging are always clean and precise.", name: "Customer Name", role: "Restaurant chef (demo)", stars: 4 },
];

export function Testimonials() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = ITEMS.length;
  const go = (d: number) => setI((v) => (v + d + n) % n);

  useEffect(() => {
    if (paused || prefersReducedMotion()) return;
    const t = setInterval(() => setI((v) => (v + 1) % n), 6500);
    return () => clearInterval(t);
  }, [paused, n]);

  return (
    <section
      aria-label="Customer testimonials"
      className="mx-auto max-w-5xl px-5 py-24 text-center md:px-8 md:py-32"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <p className="reveal text-xs font-bold uppercase tracking-[0.3em] text-brick">Testimonials</p>
      <Quote className="reveal mx-auto mt-6 h-12 w-12 text-gold" strokeWidth={1.2} />

      <div className="relative mt-6 overflow-hidden">
        <div className="flex transition-transform duration-700 ease-[cubic-bezier(.2,.7,.2,1)]" style={{ transform: `translateX(-${i * 100}%)` }}>
          {ITEMS.map((t, idx) => (
            <figure key={idx} className="w-full shrink-0 px-2" aria-hidden={idx !== i}>
              <div className="flex justify-center gap-1" aria-label={`${t.stars} out of 5 stars`}>
                {Array.from({ length: 5 }).map((_, s) => (
                  <Star key={s} className={cn("h-5 w-5", s < t.stars ? "fill-gold text-gold" : "text-border")} />
                ))}
              </div>
              <blockquote className="mt-6 font-display text-2xl leading-snug text-deep md:text-4xl">&ldquo;{t.quote}&rdquo;</blockquote>
              <figcaption className="mt-8">
                <div className="font-semibold text-deep">{t.name}</div>
                <div className="text-sm text-muted-foreground">{t.role}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      <div className="mt-10 flex items-center justify-center gap-4">
        <button onClick={() => go(-1)} aria-label="Previous testimonial" className="grid h-11 w-11 place-items-center rounded-full border border-border text-deep transition-colors hover:bg-forest hover:text-cream">
          <ChevronLeft className="h-5 w-5" />
        </button>
        <div className="flex gap-2">
          {ITEMS.map((_, idx) => (
            <button key={idx} onClick={() => setI(idx)} aria-label={`Show testimonial ${idx + 1}`} className={cn("h-2 rounded-full transition-all", idx === i ? "w-8 bg-forest" : "w-2 bg-border")} />
          ))}
        </div>
        <button onClick={() => go(1)} aria-label="Next testimonial" className="grid h-11 w-11 place-items-center rounded-full border border-border text-deep transition-colors hover:bg-forest hover:text-cream">
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
      <p className="mt-8 text-xs italic text-muted-foreground">Illustrative demo testimonials — not genuine customer reviews.</p>
    </section>
  );
}
