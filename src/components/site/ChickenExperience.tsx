import { useEffect, useRef, useState, type PointerEvent } from "react";
import { Move3d, RotateCcw } from "lucide-react";
import chicken from "@/assets/chicken-isolated.png";
import { prefersReducedMotion } from "./hooks";
import { cn } from "@/lib/utils";

const HOTSPOTS = [
  { id: "comb", x: 74, y: 7, title: "Comb & wattles", text: "Bright, full combs are one of the first signs our team checks during daily health walks." },
  { id: "eye", x: 71, y: 13, title: "Alert behaviour", text: "Clear eyes and curious behaviour indicate a calm, well-managed flock environment." },
  { id: "plumage", x: 52, y: 45, title: "Plumage condition", text: "Dense, glossy feathers reflect balanced nutrition and comfortable housing conditions." },
  { id: "legs", x: 52, y: 88, title: "Legs & mobility", text: "Clean litter and room to move support strong legs and natural foraging." },
];

/**
 * Interactive "3D" stage built from a photographic cut-out with CSS perspective,
 * used because no realistic, freely-licensed chicken 3D model was available.
 */
export function ChickenExperience() {
  const stage = useRef<HTMLDivElement>(null);
  const [rot, setRot] = useState({ x: 0, y: -12 });
  const [active, setActive] = useState<string | null>("plumage");
  const [progress, setProgress] = useState(0);
  const drag = useRef<{ x: number; y: number; rx: number; ry: number } | null>(null);

  useEffect(() => {
    const on = () => {
      const el = stage.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const p = 1 - (r.top + r.height / 2) / (window.innerHeight + r.height / 2);
      setProgress(Math.max(0, Math.min(1, p)));
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  const onDown = (e: PointerEvent) => {
    drag.current = { x: e.clientX, y: e.clientY, rx: rot.x, ry: rot.y };
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
  };
  const onMove = (e: PointerEvent) => {
    if (!drag.current) {
      if (e.pointerType === "mouse" && !prefersReducedMotion()) {
        const r = stage.current!.getBoundingClientRect();
        const nx = (e.clientX - r.left) / r.width - 0.5;
        setRot((v) => ({ x: v.x * 0.9 + -((e.clientY - r.top) / r.height - 0.5) * 8 * 0.1, y: v.y * 0.95 + nx * 30 * 0.05 }));
      }
      return;
    }
    const dx = e.clientX - drag.current.x;
    const dy = e.clientY - drag.current.y;
    setRot({ x: Math.max(-15, Math.min(15, drag.current.rx - dy * 0.15)), y: Math.max(-40, Math.min(40, drag.current.ry + dx * 0.3)) });
  };
  const onUp = () => (drag.current = null);

  const spot = HOTSPOTS.find((h) => h.id === active);
  const zoom = spot ? 1.12 : 1;
  const scrollRot = (progress - 0.5) * 18;

  return (
    <section id="experience" className="relative overflow-hidden bg-deep py-24 text-cream md:py-32">
      <div className="pointer-events-none absolute inset-0 opacity-30" aria-hidden>
        <div className="absolute left-1/2 top-1/2 h-[60rem] w-[60rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,var(--forest)_0%,transparent_60%)]" />
      </div>
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 md:px-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="reveal text-xs font-bold uppercase tracking-[0.3em] text-gold">Interactive Experience</p>
          <h2 className="reveal mt-4 text-4xl font-medium leading-tight md:text-5xl">
            Meet the flock, <em className="text-gold">up close.</em>
          </h2>
          <p className="reveal mt-5 text-cream/70">
            Drag to turn the hen and tap a marker to see what our team looks for during every daily health check.
          </p>

          <ul className="mt-8 space-y-2">
            {HOTSPOTS.map((h, i) => (
              <li key={h.id}>
                <button
                  onClick={() => setActive(active === h.id ? null : h.id)}
                  className={cn(
                    "flex w-full items-center gap-4 rounded-xl border px-4 py-3 text-left transition-all",
                    active === h.id ? "border-gold bg-cream/10" : "border-cream/10 hover:border-cream/30",
                  )}
                >
                  <span className={cn("font-display text-sm", active === h.id ? "text-gold" : "text-cream/50")}>0{i + 1}</span>
                  <span className="font-medium">{h.title}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-5">
          <div
            ref={stage}
            onPointerDown={onDown}
            onPointerMove={onMove}
            onPointerUp={onUp}
            onPointerCancel={onUp}
            className="relative mx-auto aspect-square max-w-[560px] cursor-grab touch-pan-y select-none active:cursor-grabbing"
            style={{ perspective: "1100px" }}
            role="img"
            aria-label="Interactive view of a red-brown hen. Drag to rotate."
          >
            {/* platform */}
            <div
              className="absolute bottom-[4%] left-1/2 h-[16%] w-[70%] -translate-x-1/2 rounded-[50%] border border-gold/30 bg-[radial-gradient(ellipse,color-mix(in_oklab,var(--deep)_40%,black)_0%,transparent_70%)]"
              style={{ transform: `translateX(-50%) rotateX(70deg) rotateZ(${rot.y}deg)` }}
            />
            <div
              className="absolute inset-0 transition-transform duration-500 ease-out"
              style={{
                transformStyle: "preserve-3d",
                transform: `scale(${zoom}) rotateX(${rot.x}deg) rotateY(${rot.y + scrollRot}deg)`,
                transformOrigin: spot ? `${spot.x}% ${spot.y}%` : "50% 60%",
              }}
            >
              <img
                src={chicken}
                alt=""
                width={1024}
                height={1024}
                loading="lazy"
                draggable={false}
                className="absolute inset-0 h-full w-full object-contain drop-shadow-[0_40px_40px_rgba(0,0,0,0.45)]"
                style={{ transform: "translateZ(30px)" }}
              />
              {HOTSPOTS.map((h) => (
                <button
                  key={h.id}
                  onPointerDown={(e) => e.stopPropagation()}
                  onClick={() => setActive(active === h.id ? null : h.id)}
                  aria-label={h.title}
                  className={cn(
                    "absolute grid h-7 w-7 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-cream bg-gold/90 transition-transform hover:scale-110",
                    active === h.id ? "scale-110" : "animate-pulse-ring",
                  )}
                  style={{ left: `${h.x}%`, top: `${h.y}%`, transform: "translate(-50%,-50%) translateZ(60px)" }}
                >
                  <span className="h-2 w-2 rounded-full bg-deep" />
                </button>
              ))}
            </div>
          </div>
          <div className="mt-4 flex items-center justify-center gap-4 text-xs text-cream/60">
            <span className="inline-flex items-center gap-1.5"><Move3d className="h-4 w-4" /> Drag to rotate</span>
            <button onClick={() => { setRot({ x: 0, y: -12 }); setActive(null); }} className="inline-flex items-center gap-1.5 hover:text-cream">
              <RotateCcw className="h-4 w-4" /> Reset view
            </button>
          </div>
        </div>

        <div className="lg:col-span-3">
          <div className="min-h-44 rounded-2xl border border-cream/10 bg-cream/5 p-6 backdrop-blur-sm" aria-live="polite">
            {spot ? (
              <div key={spot.id} className="animate-in fade-in slide-in-from-bottom-2 duration-500">
                <p className="text-xs font-bold uppercase tracking-[0.25em] text-gold">Health check</p>
                <h3 className="mt-2 text-2xl">{spot.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-cream/70">{spot.text}</p>
              </div>
            ) : (
              <p className="text-sm text-cream/60">Select a marker on the hen to learn more.</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
