import { useEffect, useState } from "react";
import { z } from "zod";
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { CATEGORY_LABELS, ORDER_PRODUCTS, money, type Category } from "@/lib/catalog";
import { useCart } from "./cart";
import { cn } from "@/lib/utils";

function QtyStepper({ value, onChange, label }: { value: number; onChange: (n: number) => void; label: string }) {
  return (
    <div className="inline-flex items-center rounded-full border border-border" role="group" aria-label={label}>
      <button type="button" onClick={() => onChange(value - 1)} aria-label="Decrease" className="grid h-9 w-9 place-items-center hover:text-brick"><Minus className="h-4 w-4" /></button>
      <span className="w-8 text-center text-sm font-semibold">{value}</span>
      <button type="button" onClick={() => onChange(value + 1)} aria-label="Increase" className="grid h-9 w-9 place-items-center hover:text-forest"><Plus className="h-4 w-4" /></button>
    </div>
  );
}

function ProductRow({ id }: { id: string }) {
  const p = ORDER_PRODUCTS.find((x) => x.id === id)!;
  const [qty, setQty] = useState(1);
  const { add, setOpen } = useCart();
  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-5 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <div className="text-xs font-bold uppercase tracking-widest text-brick">{CATEGORY_LABELS[p.category]}</div>
        <div className="mt-1 font-semibold text-deep">{p.name}</div>
        <div className="text-sm text-muted-foreground">{money(p.price)} {p.unit} <span className="italic">(demo price)</span></div>
      </div>
      <div className="flex items-center gap-3">
        <QtyStepper value={qty} onChange={(n) => setQty(Math.max(1, Math.min(99, n)))} label={`Quantity for ${p.name}`} />
        <button
          onClick={() => { add(p.id, qty); setQty(1); setOpen(true); }}
          className="rounded-full bg-forest px-5 py-2.5 text-sm font-semibold text-cream transition-colors hover:bg-deep"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export function Order() {
  const [cat, setCat] = useState<Category | "all">("all");
  useEffect(() => {
    const on = (e: Event) => setCat((e as CustomEvent<Category>).detail);
    window.addEventListener("avenora:category", on);
    return () => window.removeEventListener("avenora:category", on);
  }, []);
  const list = ORDER_PRODUCTS.filter((p) => cat === "all" || p.category === cat);
  return (
    <section id="order" className="bg-secondary py-24 md:py-32">
      <div className="mx-auto max-w-5xl px-5 md:px-8">
        <p className="reveal text-xs font-bold uppercase tracking-[0.3em] text-brick">Order Online</p>
        <h2 className="reveal mt-4 text-4xl font-medium text-deep md:text-6xl">Fresh from the farm, <em className="text-forest">to your door.</em></h2>
        <p className="mt-4 text-sm text-muted-foreground">All prices are demonstration values. No payment is taken online — orders are confirmed by our team.</p>
        <div className="mt-8 flex flex-wrap gap-2">
          {(["all", ...Object.keys(CATEGORY_LABELS)] as (Category | "all")[]).map((c) => (
            <button key={c} onClick={() => setCat(c)} aria-pressed={cat === c} className={cn("rounded-full border px-4 py-2 text-sm font-medium", cat === c ? "border-forest bg-forest text-cream" : "border-border text-deep hover:border-forest")}>
              {c === "all" ? "All" : CATEGORY_LABELS[c]}
            </button>
          ))}
        </div>
        <div className="mt-8 space-y-3">{list.map((p) => <ProductRow key={p.id} id={p.id} />)}</div>
      </div>
    </section>
  );
}

const customerSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(100),
  email: z.string().trim().email("Enter a valid email").max(255),
  phone: z.string().trim().regex(/^[+\d][\d\s()-]{6,19}$/, "Enter a valid phone number"),
  address: z.string().trim().min(5, "Please enter a delivery address").max(300),
});

export function CartDrawer() {
  const { cart, open, setOpen, update, clear, totals } = useCart();
  const [step, setStep] = useState<"cart" | "details" | "done">("cart");
  const [form, setForm] = useState({ name: "", email: "", phone: "", address: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [ref, setRef] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const r = customerSchema.safeParse(form);
    if (!r.success) {
      setErrors(Object.fromEntries(r.error.issues.map((i) => [String(i.path[0]), i.message])));
      return;
    }
    setErrors({});
    setRef(`AV-${Date.now().toString().slice(-6)}`);
    setStep("done");
    clear();
  };

  const onOpen = (v: boolean) => { setOpen(v); if (!v && step === "done") setStep("cart"); };

  return (
    <Sheet open={open} onOpenChange={onOpen}>
      <SheetContent className="flex w-full flex-col bg-cream sm:max-w-md">
        <SheetHeader><SheetTitle className="font-display text-2xl text-deep">{step === "done" ? "Order received" : step === "details" ? "Your details" : "Your cart"}</SheetTitle></SheetHeader>

        {step === "done" ? (
          <div className="flex flex-1 flex-col items-center justify-center px-4 text-center">
            <CheckCircle2 className="h-14 w-14 text-forest" />
            <p className="mt-4 font-display text-2xl text-deep">Thank you, {form.name.split(" ")[0]}!</p>
            <p className="mt-2 text-sm text-muted-foreground">Reference <strong>{ref}</strong>. This is a demo — no order was sent and no payment was taken.</p>
            <button onClick={() => onOpen(false)} className="mt-6 rounded-full bg-gold px-6 py-3 font-semibold text-deep">Continue browsing</button>
          </div>
        ) : cart.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center text-center text-muted-foreground">
            <ShoppingBag className="h-10 w-10" /><p className="mt-3">Your cart is empty.</p>
          </div>
        ) : step === "cart" ? (
          <>
            <ul className="flex-1 space-y-3 overflow-y-auto px-4">
              {cart.map((l) => {
                const p = ORDER_PRODUCTS.find((x) => x.id === l.id)!;
                return (
                  <li key={l.id} className="rounded-xl border border-border bg-card p-4">
                    <div className="flex justify-between gap-2"><span className="font-semibold text-deep">{p.name}</span><span className="font-semibold">{money(p.price * l.qty)}</span></div>
                    <div className="mt-3 flex items-center justify-between">
                      <QtyStepper value={l.qty} onChange={(n) => update(l.id, n)} label={`Quantity for ${p.name}`} />
                      <button onClick={() => update(l.id, 0)} aria-label={`Remove ${p.name}`} className="text-muted-foreground hover:text-brick"><Trash2 className="h-4 w-4" /></button>
                    </div>
                  </li>
                );
              })}
            </ul>
            <Summary totals={totals} />
            <div className="px-4 pb-4"><button onClick={() => setStep("details")} className="w-full rounded-full bg-gold py-3.5 font-semibold text-deep">Checkout</button></div>
          </>
        ) : (
          <form onSubmit={submit} noValidate className="flex flex-1 flex-col overflow-y-auto">
            <div className="space-y-3 px-4">
              {(["name", "email", "phone", "address"] as const).map((k) => (
                <label key={k} className="block text-sm font-medium capitalize text-deep">
                  {k}
                  <input
                    type={k === "email" ? "email" : k === "phone" ? "tel" : "text"}
                    value={form[k]}
                    onChange={(e) => setForm({ ...form, [k]: e.target.value })}
                    aria-invalid={!!errors[k]}
                    className="mt-1 w-full rounded-lg border border-input bg-card px-3 py-2.5 outline-none focus:ring-2 focus:ring-ring"
                  />
                  {errors[k] && <span className="mt-1 block text-xs text-brick">{errors[k]}</span>}
                </label>
              ))}
            </div>
            <Summary totals={totals} />
            <div className="flex gap-2 px-4 pb-4">
              <button type="button" onClick={() => setStep("cart")} className="rounded-full border border-border px-5 py-3.5 font-semibold">Back</button>
              <button type="submit" className="flex-1 rounded-full bg-gold py-3.5 font-semibold text-deep">Place demo order</button>
            </div>
          </form>
        )}
      </SheetContent>
    </Sheet>
  );
}

function Summary({ totals }: { totals: { subtotal: number; delivery: number; total: number } }) {
  return (
    <div className="mt-auto space-y-1.5 border-t border-border p-4 text-sm">
      <div className="flex justify-between"><span>Subtotal</span><span>{money(totals.subtotal)}</span></div>
      <div className="flex justify-between"><span>Delivery</span><span>{totals.delivery ? money(totals.delivery) : "Free"}</span></div>
      <div className="flex justify-between pt-1 text-base font-bold text-deep"><span>Total</span><span>{money(totals.total)}</span></div>
      <p className="text-xs italic text-muted-foreground">Demo prices. Free delivery from $50. No payment is processed.</p>
    </div>
  );
}
