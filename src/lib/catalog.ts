// Demo catalog. All prices are SAMPLE values for demonstration only.
export type Category = "meat" | "eggs" | "chicks" | "free-range";

export interface Product {
  id: string;
  name: string;
  category: Category;
  unit: string;
  price: number; // demo price in USD
}

export const CATEGORY_LABELS: Record<Category, string> = {
  meat: "Fresh Chicken",
  eggs: "Eggs",
  chicks: "Day-Old Chicks",
  "free-range": "Free-Range",
};

export const ORDER_PRODUCTS: Product[] = [
  { id: "whole-chicken", name: "Whole Fresh Chicken", category: "meat", unit: "per kg", price: 6.5 },
  { id: "breast-fillet", name: "Chicken Breast Fillet", category: "meat", unit: "per kg", price: 9.9 },
  { id: "eggs-30", name: "Farm Fresh Eggs — Tray of 30", category: "eggs", unit: "per tray", price: 7.2 },
  { id: "eggs-12", name: "Free-Range Eggs — Box of 12", category: "eggs", unit: "per box", price: 4.8 },
  { id: "chicks-layer", name: "Day-Old Layer Chicks", category: "chicks", unit: "per 10 chicks", price: 18 },
  { id: "chicks-broiler", name: "Day-Old Broiler Chicks", category: "chicks", unit: "per 10 chicks", price: 15 },
  { id: "fr-whole", name: "Free-Range Whole Bird", category: "free-range", unit: "per bird", price: 14.5 },
];

export interface CartLine {
  id: string;
  qty: number;
}

export const MAX_QTY = 99;

export function clampQty(n: number) {
  return Math.max(1, Math.min(MAX_QTY, Math.round(n)));
}

export function addToCart(cart: CartLine[], id: string, qty: number): CartLine[] {
  const existing = cart.find((l) => l.id === id);
  if (existing) return cart.map((l) => (l.id === id ? { ...l, qty: clampQty(l.qty + qty) } : l));
  return [...cart, { id, qty: clampQty(qty) }];
}

export function setQty(cart: CartLine[], id: string, qty: number): CartLine[] {
  if (qty <= 0) return cart.filter((l) => l.id !== id);
  return cart.map((l) => (l.id === id ? { ...l, qty: clampQty(qty) } : l));
}

export const DELIVERY_FEE = 5; // demo
export const FREE_DELIVERY_OVER = 50; // demo

export function cartTotals(cart: CartLine[]) {
  const subtotal = cart.reduce((sum, l) => {
    const p = ORDER_PRODUCTS.find((x) => x.id === l.id);
    return sum + (p ? p.price * l.qty : 0);
  }, 0);
  const rounded = Math.round(subtotal * 100) / 100;
  const delivery = rounded === 0 || rounded >= FREE_DELIVERY_OVER ? 0 : DELIVERY_FEE;
  return { subtotal: rounded, delivery, total: Math.round((rounded + delivery) * 100) / 100 };
}

export const money = (n: number) => `$${n.toFixed(2)}`;
