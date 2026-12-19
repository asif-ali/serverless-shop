import { describe, it, expect } from "vitest";
import { getInStockProducts, getProductById } from "./catalogue.js";

describe("getInStockProducts", () => {
  it("gets products in stock", () => {
    const result = getInStockProducts();
    expect(result.length).toBeGreaterThan(0);
    const inStockOnly = result.every((item) => item.stock > 0);
    expect(inStockOnly).toBe(true);
  });
});

describe("getProductById", () => {
  it("gets product by id", () => {
    const result = getProductById("p1");
    expect(result.id).toBe("p1");
  });
  it("returns undefined when id not found", () => {
    const result = getProductById("p0");
    expect(result).toBeUndefined();
  });
});