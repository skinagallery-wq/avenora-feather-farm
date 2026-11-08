import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import { addToCart, cartTotals, setQty, type CartLine } from "@/lib/catalog";

interface CartCtx {
  cart: CartLine[];
  open: boolean;
  setOpen: (v: boolean) => void;
  add: (id: string, qty: number) => void;
  update: (id: string, qty: number) => void;
  clear: () => void;
  count: number;
  totals: ReturnType<typeof cartTotals>;
}

const Ctx = createContext<CartCtx | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartLine[]>([]);
  const [open, setOpen] = useState(false);
  const value = useMemo<CartCtx>(
    () => ({
      cart,
      open,
      setOpen,
      add: (id, qty) => setCart((c) => addToCart(c, id, qty)),
      update: (id, qty) => setCart((c) => setQty(c, id, qty)),
      clear: () => setCart([]),
      count: cart.reduce((s, l) => s + l.qty, 0),
      totals: cartTotals(cart),
    }),
    [cart, open],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCart() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useCart outside CartProvider");
  return c;
}
