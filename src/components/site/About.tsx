import { ClipboardCheck, HeartHandshake, ShieldCheck, Sprout } from "lucide-react";
import barn from "@/assets/farm-barn.jpg";
import eggLine from "@/assets/egg-collection.jpg";
import { useCountUp } from "./hooks";

const PILLARS = [
  { icon: Sprout, title: "Production standards", text: "Documented routines for feed, water, lighting and climate, reviewed by our farm managers every day." },
  { icon: ShieldCheck, title: "Hygiene & biosecurity", text: "Controlled entry points, footbaths, protective clothing and cleaning cycles between flocks." },
  { icon: HeartHandshake, title: "Animal welfare", text: "Space to move, natural light, enriched housing and daily health checks by trained staff." },
  { icon: ClipboardCheck, title: "Quality control", text: "Batch traceability, egg grading and product inspection before anything leaves the farm." },
];

function MiniStat({ n, suffix, label }: { n: number; suffix: string; label: string }) {
  const { ref, value } = useCountUp<HTMLDivElement>(n);
  return (
    <div ref={ref}>
      <div className="font-display text-4xl text-forest md:text-5xl">
        {value}
        {suffix}
      </div>
      <div className="mt-1 text-sm text-muted-foreground">{label}</div>
    </div>
  );
}

export function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-secondary py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 md:px-8 lg:grid-cols-12 lg:gap-10">
        <div className="relative lg:col-span-6">
          <img
            src={barn}
            alt="Bright modern poultry barn with hens and automated feeding lines"
            width={1600}
            height={1072}
            loading="lazy"
            className="reveal aspect-[4/5] w-full rounded-3xl object-cover sm:aspect-[5/4] lg:aspect-[4/5]"
          />
          <img
            src={eggLine}
            alt="Worker in hygiene clothing inspecting eggs on a collection line"
            width={1280}
            height={1280}
            loading="lazy"
            className="reveal absolute -bottom-10 -right-2 hidden w-56 rounded-2xl border-8 border-secondary object-cover shadow-2xl sm:block md:w-72 lg:-right-14"
          />
        </div>

        <div className="lg:col-span-6 lg:pl-12">
          <p className="reveal text-xs font-bold uppercase tracking-[0.3em] text-brick">About Us</p>
          <h2 className="reveal mt-4 text-4xl font-medium leading-tight text-deep md:text-6xl">
            Growing <em className="text-forest">with Care</em>
          </h2>
          <p className="reveal mt-6 text-lg leading-relaxed text-muted-foreground">
            AVENORA combines modern poultry housing with the patience of traditional farming. From day-old chicks to
            fresh eggs and chicken, every stage is managed by people who know their flocks — and supported by systems
            that keep conditions consistent, clean and calm.
          </p>

          <div className="mt-10 grid gap-x-8 gap-y-7 sm:grid-cols-2">
            {PILLARS.map((p) => (
              <div key={p.title} className="reveal">
                <p.icon className="h-6 w-6 text-brick" strokeWidth={1.5} />
                <h3 className="mt-3 font-sans text-base font-bold tracking-normal text-deep">{p.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{p.text}</p>
              </div>
            ))}
          </div>

          <div className="reveal mt-12 border-t border-border pt-8">
            <div className="grid grid-cols-3 gap-6">
              <MiniStat n={12} suffix="+" label="Poultry houses" />
              <MiniStat n={98} suffix="%" label="Batch traceability" />
              <MiniStat n={24} suffix="/7" label="Flock monitoring" />
            </div>
            <p className="mt-5 text-xs italic text-muted-foreground">Sample values for demonstration — replace with verified company figures.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
