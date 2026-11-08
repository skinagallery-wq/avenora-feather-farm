import { useCountUp } from "./hooks";

// DEMO VALUES — replace with verified company information.
const STATS = [
  { n: 15, suffix: "+", label: "Years of Experience" },
  { n: 40000, suffix: "", label: "Eggs per Day" },
  { n: 120000, suffix: "", label: "Bird Farm Capacity" },
  { n: 4, suffix: "", label: "Product Categories" },
];

function Stat({ n, suffix, label }: (typeof STATS)[number]) {
  const { ref, value } = useCountUp<HTMLDivElement>(n);
  return (
    <div ref={ref} className="reveal text-center">
      <div className="font-display text-5xl font-medium text-deep md:text-6xl">
        {value.toLocaleString("en-US")}
        <span className="text-brick">{suffix}</span>
      </div>
      <div className="mt-2 text-sm font-semibold uppercase tracking-[0.15em] text-forest">{label}</div>
    </div>
  );
}

export function Stats() {
  return (
    <section aria-label="Company statistics" className="relative overflow-hidden bg-gold py-20">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid grid-cols-2 gap-y-12 lg:grid-cols-4">
          {STATS.map((s) => (
            <Stat key={s.label} {...s} />
          ))}
        </div>
        <p className="mt-12 text-center text-xs font-medium text-deep/70">
          Demo content — all figures are sample values until replaced with verified company information.
        </p>
      </div>
    </section>
  );
}
