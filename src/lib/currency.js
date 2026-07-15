// DummyJSON (our live product source) returns prices in USD. We convert
// once, at the data layer, so every screen in the app already deals in
// rupees — no page re-does its own math.
// Rate as of July 2026 (~₹95/$1); rounded to the nearest ₹10 for clean,
// realistic-looking price tags.
const USD_TO_INR_RATE = 95;

export function toINR(usdPrice) {
  return Math.round((usdPrice * USD_TO_INR_RATE) / 10) * 10;
}

/** Formats a plain rupee amount as "₹47,500" using Indian digit grouping. */
export function formatINR(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}
