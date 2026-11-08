import { ArrowDown, ArrowRight } from "lucide-react";
import hero from "@/assets/hero.jpg";
import { scrollToId, useScrollY } from "./hooks";

export function Hero() {
  const y = useScrollY();
  const p = Math.min(y, 900);

  return (
    <section id="home" className="grain relative h-[100svh] min-h-[640px] overflow-hidden bg-deep">
      <img
        src={hero}
        alt="A brown hen standing in a sunlit free-range pasture in front of a farm barn"
        width={1920}
        height={1088}
        fetchPriority="high"
        className="absolute inset-0 h-[115%] w-full object-cover will-change-transform"
        style={{ transform: `translate3d(0, ${p * 0.3}px, 0) scale(${1 + p * 0.0002})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-deep/90 via-deep/55 to-deep/5" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-deep/70 to-transparent" />

      {/* floating feathers / seeds */}
      <svg className="animate-float absolute right-[38%] top-[22%] h-10 w-10 text-gold/70" viewBox="0 0 24 24" aria-hidden style={{ transform: `translateY(${-p * 0.2}px)` }}>
        <path fill="currentColor" d="M20 3C11 4 5 10 4 20l2 1c.5-3 2-6 4-8-1 3-1.5 5-1.5 7 6-1 10-7 11.5-17z" />
      </svg>
      <svg className="animate-float absolute right-[12%] top-[70%] h-6 w-6 text-cream/50 [animation-delay:-3s]" viewBox="0 0 24 24" aria-hidden>
        <path fill="currentColor" d="M20 3C11 4 5 10 4 20l2 1c.5-3 2-6 4-8-1 3-1.5 5-1.5 7 6-1 10-7 11.5-17z" />
      </svg>
      <span className="animate-float absolute left-[8%] top-[78%] h-3 w-3 rounded-full bg-gold/60 [animation-delay:-1.5s]" aria-hidden />

      <div
        className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-center px-5 md:px-8"
        style={{ transform: `translate3d(0, ${-p * 0.12}px, 0)`, opacity: 1 - p / 800 }}
      >
        <p className="mb-6 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-gold animate-in fade-in slide-in-from-bottom-3 duration-1000">
          <span className="h-px w-10 bg-gold" /> Premium Poultry Farming
        </p>
        <h1 className="max-w-3xl text-5xl font-medium leading-[0.98] text-cream sm:text-7xl lg:text-8xl animate-in fade-in slide-in-from-bottom-6 duration-1000">
          Nature&rsquo;s Best.
          <br />
          <em className="font-normal text-gold">Fresh Every Day.</em>
        </h1>
        <p className="mt-7 max-w-lg text-lg leading-relaxed text-cream/80 animate-in fade-in duration-1000 [animation-delay:300ms] [animation-fill-mode:both]">
          Premium poultry farming built on care, quality and innovation.
        </p>
        <div className="mt-10 flex flex-wrap gap-4 animate-in fade-in duration-1000 [animation-delay:500ms] [animation-fill-mode:both]">
          <button
            onClick={() => scrollToId("products")}
            className="group inline-flex items-center gap-2 rounded-full bg-gold px-7 py-4 font-semibold text-deep transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-gold/30"
          >
            Explore Products <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>
          <button
            onClick={() => scrollToId("farm")}
            className="inline-flex items-center gap-2 rounded-full border border-cream/40 px-7 py-4 font-semibold text-cream backdrop-blur-sm transition-colors hover:bg-cream hover:text-deep"
          >
            Discover Our Farm
          </button>
        </div>
      </div>

      <button
        onClick={() => scrollToId("products")}
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-[11px] uppercase tracking-[0.3em] text-cream/70 hover:text-cream"
        aria-label="Scroll to products"
      >
        Scroll <ArrowDown className="h-4 w-4 animate-bounce" />
      </button>
    </section>
  );
}
