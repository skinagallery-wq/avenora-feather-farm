import { useState } from "react";
import { z } from "zod";
import { Logo } from "./Logo";
import { NAV } from "./Header";
import { SOCIALS } from "./Contact";
import { scrollToId } from "./hooks";

export function Footer() {
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const sub = (e: React.FormEvent) => {
    e.preventDefault();
    if (!z.string().trim().email().max(255).safeParse(email).success) return setMsg({ ok: false, text: "Enter a valid email." });
    setMsg({ ok: true, text: "Thanks for subscribing (demo)." });
    setEmail("");
  };
  return (
    <footer className="bg-deep text-cream">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-2 md:px-8 lg:grid-cols-4">
        <div>
          <Logo light />
          <p className="mt-4 text-sm leading-relaxed text-cream/65">Premium poultry farming built on care, quality and innovation.</p>
          <div className="mt-5 flex gap-2">
            {SOCIALS.map((s) => <a key={s.label} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label} className="grid h-9 w-9 place-items-center rounded-full border border-cream/20 hover:bg-gold hover:text-deep"><s.icon className="h-4 w-4" /></a>)}
          </div>
        </div>
        <div>
          <h3 className="font-sans text-sm font-bold uppercase tracking-widest text-gold">Navigate</h3>
          <ul className="mt-4 space-y-2 text-sm text-cream/70">{NAV.map((n) => <li key={n.id}><button onClick={() => scrollToId(n.id)} className="hover:text-cream">{n.label}</button></li>)}</ul>
        </div>
        <div>
          <h3 className="font-sans text-sm font-bold uppercase tracking-widest text-gold">Products</h3>
          <ul className="mt-4 space-y-2 text-sm text-cream/70">{["Fresh Chicken", "Farm Fresh Eggs", "Day-Old Chicks", "Free-Range Poultry"].map((p) => <li key={p}><button onClick={() => scrollToId("products")} className="hover:text-cream">{p}</button></li>)}</ul>
          <p className="mt-6 text-sm text-cream/50">Address, phone & email — to be added</p>
        </div>
        <form onSubmit={sub} noValidate>
          <h3 className="font-sans text-sm font-bold uppercase tracking-widest text-gold">Newsletter</h3>
          <p className="mt-4 text-sm text-cream/70">Seasonal news from the farm.</p>
          <div className="mt-4 flex rounded-full border border-cream/20 p-1">
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Your email" aria-label="Email address" className="min-w-0 flex-1 bg-transparent px-3 text-sm outline-none placeholder:text-cream/40" />
            <button className="rounded-full bg-gold px-4 py-2 text-sm font-semibold text-deep">Subscribe</button>
          </div>
          {msg && <p className={msg.ok ? "mt-2 text-xs text-gold" : "mt-2 text-xs text-brick"} role="status">{msg.text}</p>}
        </form>
      </div>
      <div className="border-t border-cream/10 py-6 text-center text-xs text-cream/50">© {new Date().getFullYear()} AVENORA. All rights reserved.</div>
    </footer>
  );
}
