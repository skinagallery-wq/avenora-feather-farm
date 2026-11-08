import { Egg, Fan, Home, Microscope, ShieldPlus, Wheat } from "lucide-react";
import barn from "@/assets/farm-barn.jpg";
import eggLine from "@/assets/egg-collection.jpg";
import bio from "@/assets/biosecurity.jpg";
import freerange from "@/assets/product-freerange.jpg";

const ITEMS = [
  { icon: Home, title: "Poultry housing", text: "Spacious, naturally lit houses with clean litter and room for natural behaviour." },
  { icon: Fan, title: "Ventilation systems", text: "Climate-controlled airflow keeps temperature, humidity and air quality steady." },
  { icon: Wheat, title: "Feeding systems", text: "Automated feed and water lines deliver balanced rations at every stage of growth." },
  { icon: Egg, title: "Egg collection", text: "Gentle conveyor collection limits handling and protects shell quality." },
  { icon: ShieldPlus, title: "Hygiene & biosecurity", text: "Footbaths, protective clothing and controlled access at every house entrance." },
  { icon: Microscope, title: "Quality inspection", text: "Candling, grading and batch checks before any product is packed." },
];

export function Facilities() {
  return (
    <section id="farm" className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
      <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
        <div className="reveal">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-brick">Our Farm</p>
          <h2 className="mt-4 text-4xl font-medium leading-tight text-deep md:text-6xl">
            Modern Farming. <em className="text-forest">Responsible Production.</em>
          </h2>
        </div>
        <p className="reveal max-w-md text-muted-foreground lg:justify-self-end">
          Every AVENORA facility is designed around one idea: healthy birds produce better food. Here is a look inside.
        </p>
      </div>

      <div className="mt-14 grid auto-rows-[220px] gap-4 md:grid-cols-4 md:auto-rows-[260px]">
        <figure className="reveal group relative overflow-hidden rounded-3xl md:col-span-2 md:row-span-2">
          <img src={barn} alt="Poultry house interior with feeding lines and ventilation fans" width={1600} height={1072} loading="lazy" className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105" />
          <figcaption className="absolute bottom-4 left-4 rounded-full bg-cream/90 px-4 py-1.5 text-xs font-semibold text-deep">Housing & ventilation</figcaption>
        </figure>
        <figure className="reveal group relative overflow-hidden rounded-3xl md:col-span-2">
          <img src={eggLine} alt="Egg collection conveyor with quality inspection" width={1280} height={1280} loading="lazy" className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105" />
          <figcaption className="absolute bottom-4 left-4 rounded-full bg-cream/90 px-4 py-1.5 text-xs font-semibold text-deep">Egg collection & inspection</figcaption>
        </figure>
        <figure className="reveal group relative overflow-hidden rounded-3xl">
          <img src={bio} alt="Staff member stepping through a disinfection footbath" width={1280} height={1280} loading="lazy" className="h-full w-full object-cover object-top transition-transform duration-1000 group-hover:scale-105" />
          <figcaption className="absolute bottom-4 left-4 rounded-full bg-cream/90 px-4 py-1.5 text-xs font-semibold text-deep">Biosecurity</figcaption>
        </figure>
        <figure className="reveal group relative overflow-hidden rounded-3xl">
          <img src={freerange} alt="Hens foraging outdoors" width={1024} height={1280} loading="lazy" className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105" />
          <figcaption className="absolute bottom-4 left-4 rounded-full bg-cream/90 px-4 py-1.5 text-xs font-semibold text-deep">Outdoor range</figcaption>
        </figure>
      </div>

      <div className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
        {ITEMS.map((it, i) => (
          <div key={it.title} className="reveal group bg-background p-8 transition-colors hover:bg-card" style={{ transitionDelay: `${(i % 3) * 70}ms` }}>
            <div className="grid h-12 w-12 place-items-center rounded-full bg-forest text-gold transition-transform group-hover:-translate-y-1">
              <it.icon className="h-5 w-5" strokeWidth={1.6} />
            </div>
            <h3 className="mt-5 text-xl font-medium text-deep">{it.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{it.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
