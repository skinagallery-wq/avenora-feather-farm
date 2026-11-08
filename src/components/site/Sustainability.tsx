import sustain from "@/assets/sustainability.jpg";
import { useScrollY } from "./hooks";

const POINTS = [
  { n: "01", title: "Responsible farming", text: "Flock sizes and stocking plans set around bird wellbeing, not just output." },
  { n: "02", title: "Efficient resource management", text: "Monitoring feed, water and energy use so we can keep reducing waste." },
  { n: "03", title: "Animal welfare", text: "Daily care routines, enriched housing and outdoor access for free-range flocks." },
  { n: "04", title: "Environmental responsibility", text: "Careful manure handling and protection of surrounding fields and hedgerows." },
  { n: "05", title: "Sustainable production", text: "Working toward practices that keep our land productive for generations." },
];

export function Sustainability() {
  const y = useScrollY();
  return (
    <section id="sustainability" className="grain relative overflow-hidden bg-forest text-cream">
      <div className="relative h-[55vh] min-h-[360px] overflow-hidden">
        <img
          src={sustain}
          alt="Rolling green farmland with hens grazing and a barn with rooftop solar panels at sunset"
          width={1600}
          height={1072}
          loading="lazy"
          className="absolute inset-0 h-[130%] w-full object-cover"
          style={{ transform: `translate3d(0, ${(y % 4000) * -0.04}px, 0)` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-forest/20 to-forest" />
      </div>
      <div className="relative mx-auto -mt-32 max-w-7xl px-5 pb-24 md:px-8 md:pb-32">
        <p className="reveal text-xs font-bold uppercase tracking-[0.3em] text-gold">Sustainability</p>
        <h2 className="reveal mt-4 max-w-3xl text-4xl font-medium leading-tight md:text-6xl">
          Better Farming for a <em className="text-gold">Better Future</em>
        </h2>
        <p className="reveal mt-6 max-w-xl text-cream/75">
          Sustainability is a direction we work toward every season. These are the principles that guide our decisions.
        </p>
        <div className="mt-14 grid gap-10 md:grid-cols-2 lg:grid-cols-5 lg:gap-6">
          {POINTS.map((p, i) => (
            <div key={p.n} className="reveal border-t border-cream/20 pt-6" style={{ transitionDelay: `${i * 80}ms` }}>
              <span className="font-display text-3xl text-gold">{p.n}</span>
              <h3 className="mt-3 font-sans text-base font-bold tracking-normal">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-cream/70">{p.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
