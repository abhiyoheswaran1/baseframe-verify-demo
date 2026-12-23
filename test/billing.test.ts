import { describe, expect, it } from "vitest";
import {
  applyAnnualDiscount,
  calculateSeatSubtotal,
  formatUsd,
} from "../src/billing.js";

describe("billing helpers", () => {
  it("multiplies seats by unitPriceCents", () => {
    expect(calculateSeatSubtotal(5, 14900)).toBe(74500);
  });

  it("rejects non-positive seats", () => {
    expect(() => calculateSeatSubtotal(0, 14900)).toThrow(RangeError);
  });

  it("formats positive and negative cent amounts", () => {
    expect(formatUsd(14900)).toBe("$149.00");
    expect(formatUsd(-505)).toBe("-$5.05");
  });

  it("applies annual discount percentage", () => {
    expect(applyAnnualDiscount(14900, 20)).toBe(143040);
  });
});
