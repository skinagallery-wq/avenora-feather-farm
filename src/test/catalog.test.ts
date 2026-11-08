import { describe, expect, it } from "vitest";
import { addToCart, cartTotals, setQty } from "@/lib/catalog";

describe("cart", () => {
  it("merges quantities for the same product", () => {
    expect(addToCart([{ id: "eggs-12", qty: 2 }], "eggs-12", 3)).toEqual([{ id: "eggs-12", qty: 5 }]);
  });
  it("removes a line when quantity drops to zero", () => {
    expect(setQty([{ id: "eggs-12", qty: 2 }], "eggs-12", 0)).toEqual([]);
  });
  it("adds the demo delivery fee under $50", () => {
    expect(cartTotals([{ id: "eggs-12", qty: 2 }])).toEqual({ subtotal: 9.6, delivery: 5, total: 14.6 });
  });
  it("delivers free from $50", () => {
    expect(cartTotals([{ id: "fr-whole", qty: 4 }])).toEqual({ subtotal: 58, delivery: 0, total: 58 });
  });
});
