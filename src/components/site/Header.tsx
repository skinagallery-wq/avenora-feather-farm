import { useEffect, useState } from "react";
import { Menu, ShoppingBag, X } from "lucide-react";
import { Logo } from "./Logo";
import { useCart } from "./cart";
import { scrollToId, useScrollY } from "./hooks";
import { cn } from "@/lib/utils";

export const NAV = [
  { id: "home", label: "Home" },
  { id: "farm", label: "Our Farm" },
  { id: "products", label: "Products" },
  { id: "about", label: "About Us" },
  { id: "sustainability", label: "Sustainability" },
  { id: "contact", label: "Contact" },
];

export function Header() {
  const y = useScrollY();
  const solid = y > 40;
  const [menu, setMenu] = useState(false);
  const [active, setActive] = useState("home");
  const { count, setOpen } = useCart();

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    NAV.forEach((n) => {
      const el = document.getElementById(n.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  const go = (id: string) => {
    setMenu(false);
    scrollToId(id);
  };

  const light = !solid && !menu;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        solid || menu ? "bg-cream/90 py-3 shadow-[0_8px_30px_-12px] shadow-deep/20 backdrop-blur-md" : "bg-transparent py-5",
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 md:px-8">
        <button onClick={() => go("home")} aria-label="AVENORA home">
          <Logo light={light} />
        </button>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {NAV.map((n) => (
            <button
              key={n.id}
              onClick={() => go(n.id)}
              className={cn(
                "group relative px-3.5 py-2 text-sm font-medium transition-colors",
                light ? "text-cream/85 hover:text-cream" : "text-deep/75 hover:text-deep",
                active === n.id && (light ? "text-cream" : "text-forest"),
              )}
            >
              {n.label}
              <span
                className={cn(
                  "absolute inset-x-3.5 -bottom-0.5 h-px origin-left scale-x-0 bg-gold transition-transform duration-300 group-hover:scale-x-100",
                  active === n.id && "scale-x-100",
                )}
              />
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setOpen(true)}
            aria-label={`Open cart, ${count} items`}
            className={cn(
              "relative grid h-10 w-10 place-items-center rounded-full transition-colors",
              light ? "text-cream hover:bg-cream/10" : "text-deep hover:bg-deep/5",
            )}
          >
            <ShoppingBag className="h-5 w-5" />
            {count > 0 && (
              <span className="absolute -right-0.5 -top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-brick px-1 text-[10px] font-bold text-snow">
                {count}
              </span>
            )}
          </button>
          <button
            onClick={() => go("order")}
            className="hidden rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-deep transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-gold/40 sm:inline-flex"
          >
            Order Now
          </button>
          <button
            className={cn("grid h-10 w-10 place-items-center rounded-full lg:hidden", light ? "text-cream" : "text-deep")}
            onClick={() => setMenu((m) => !m)}
            aria-expanded={menu}
            aria-label={menu ? "Close menu" : "Open menu"}
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {menu && (
        <nav className="mx-auto max-w-7xl px-5 pb-6 pt-4 lg:hidden animate-in fade-in slide-in-from-top-2" aria-label="Mobile">
          {NAV.map((n) => (
            <button
              key={n.id}
              onClick={() => go(n.id)}
              className="block w-full border-b border-border py-3.5 text-left font-display text-2xl text-deep"
            >
              {n.label}
            </button>
          ))}
          <button onClick={() => go("order")} className="mt-5 w-full rounded-full bg-gold py-3.5 font-semibold text-deep">
            Order Now
          </button>
        </nav>
      )}
    </header>
  );
}
