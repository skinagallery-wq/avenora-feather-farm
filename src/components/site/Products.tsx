import { useRef, useState, type MouseEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import chicken from "@/assets/product-chicken.jpg";
import eggs from "@/assets/product-eggs.jpg";
import chicks from "@/assets/product-chicks.jpg";
import freerange from "@/assets/product-freerange.jpg";
import { CATEGORY_LABELS, type Category } from "@/lib/catalog";
import { prefersReducedMotion, scrollToId } from "./hooks";
import { cn } from "@/lib/utils";

const CARDS: {
  cat: Category;
  title: string;
  img: string;
  alt: string;
  desc: string;
  tag: string;
  accent: string;
  chip: string;
}[] = [
  {
    cat: "meat",
    title: "Fresh Chicken",
    img: chicken,
    alt: "Raw whole chicken and breast fillets on a slate board with rosemary",
    desc: "Whole birds and hand-trimmed cuts, chilled and packed within hours of processing.",
    tag: "Meat",
    accent: "bg-brick",
    chip: "bg-brick text-snow",
  },
  {
    cat: "eggs",
    title: "Farm Fresh Eggs",
    img: eggs,
    alt: "Brown eggs resting in a woven straw basket",
    desc: "Graded, candled and collected daily for consistent size, shell quality and freshness.",
    tag: "Eggs",
    accent: "bg-gold",
    chip: "bg-gold text-deep",
  },
  {
    cat: "chicks",
    title: "Day-Old Chicks",
    img: chicks,
    alt: "Fluffy yellow day-old chicks under a warm brooder lamp",
    desc: "Healthy layer and broiler chicks from monitored breeder flocks, ready for your farm.",
    tag: "Chicks",
    accent: "bg-cream",
    chip: "bg-cream text-deep",
  },
  {
    cat: "free-range",
    title: "Free-Range Poultry",
    img: freerange,
    alt: "Free-range hens foraging in a green orchard meadow",
    desc: "Birds raised with daily outdoor access to pasture, shade and room to forage.",
    tag: "Free-Range",
    accent: "bg-forest",
    chip: "bg-forest text-cream",
  },
];

function TiltCard({ card, index }: { card: (typeof CARDS)[number]; index: number }) {
  const ref = useRef<HTMLElement>(null);
  const onMove = (e: MouseEvent) => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const yy = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(900px) rotateY(${x * 8}deg) rotateX(${-yy * 8}deg) translateY(-6px)`;
  };
  const reset = () => {
    if (ref.current) ref.current.style.transform = "";
  };
  const explore = () => {
    window.dispatchEvent(new CustomEvent("avenora:category", { detail: card.cat }));
    scrollToId("order");
  };

  return (
    <article
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={reset}
      className="reveal group relative flex flex-col overflow-hidden rounded-3xl bg-card shadow-[0_20px_50px_-30px] shadow-deep/40 transition-transform duration-300 ease-out"
      style={{ transitionDelay: `${index * 80}ms` }}
    >
      <div className="relative aspect-[4/5] overflow-hidden">
        <img
          src={card.img}
          alt={card.alt}
          width={1024}
          height={1280}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <span className={cn("absolute left-4 top-4 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-widest", card.chip)}>
          {card.tag}
        </span>
      </div>
      <div className={cn("h-1.5 w-full", card.accent)} />
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-2xl font-medium text-deep">{card.title}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{card.desc}</p>
        <button
          onClick={explore}
          className="mt-5 inline-flex items-center gap-1.5 self-start text-sm font-semibold text-forest underline-offset-4 hover:underline"
        >
          Explore Product <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </button>
      </div>
    </article>
  );
}

export function Products() {
  const [filter, setFilter] = useState<Category | "all">("all");
  const shown = CARDS.filter((c) => filter === "all" || c.cat === filter);

  return (
    <section id="products" className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
      <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
        <div className="reveal max-w-xl">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-brick">Our Products</p>
          <h2 className="mt-4 text-4xl font-medium leading-tight text-deep md:text-6xl">
            Premium Products from <em className="text-forest">Our Farm</em>
          </h2>
        </div>
        <div className="reveal flex flex-wrap gap-2" role="tablist" aria-label="Filter products">
          {(["all", ...Object.keys(CATEGORY_LABELS)] as (Category | "all")[]).map((c) => (
            <button
              key={c}
              role="tab"
              aria-selected={filter === c}
              onClick={() => setFilter(c)}
              className={cn(
                "rounded-full border px-4 py-2 text-sm font-medium transition-all",
                filter === c ? "border-forest bg-forest text-cream" : "border-border text-deep hover:border-forest",
              )}
            >
              {c === "all" ? "All" : CATEGORY_LABELS[c]}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {shown.map((c, i) => (
          <TiltCard key={c.cat} card={c} index={i} />
        ))}
      </div>
    </section>
  );
}
