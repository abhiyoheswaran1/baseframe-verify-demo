/**
 * Calculate monthly invoice total in cents for a team seat count.
 */
export function calculateSeatSubtotal(
  seats: number,
  unitPriceCents: number,
): number {
  if (!Number.isInteger(seats) || seats < 1) {
    throw new RangeError("seats must be a positive integer");
  }
  if (!Number.isInteger(unitPriceCents) || unitPriceCents < 0) {
    throw new RangeError("unitPriceCents must be a non-negative integer");
  }
  return seats * unitPriceCents;
}

/**
 * Format cents as a USD string (e.g. 14900 -> "$149.00").
 */
export function formatUsd(cents: number): string {
  if (!Number.isInteger(cents)) {
    throw new RangeError("cents must be an integer");
  }
  const sign = cents < 0 ? "-" : "";
  const abs = Math.abs(cents);
  const dollars = Math.floor(abs / 100);
  const rem = String(abs % 100).padStart(2, "0");
  return `${sign}$${dollars}.${rem}`;
}

/**
 * Apply a percentage annual billing discount to a monthly total in cents.
 */
export function applyAnnualDiscount(
  monthlyCents: number,
  discountPercent: number,
): number {
  if (!Number.isInteger(monthlyCents) || monthlyCents < 0) {
    throw new RangeError("monthlyCents must be a non-negative integer");
  }
  if (discountPercent < 0 || discountPercent > 100) {
    throw new RangeError("discountPercent must be between 0 and 100");
  }
  return Math.round(monthlyCents * 12 * (1 - discountPercent / 100));
}
