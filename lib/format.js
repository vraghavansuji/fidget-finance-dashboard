// lib/format.js

// INR formatter
const inrFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0, // No decimals for whole rupees
});

// USD formatter
const usdFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
});

export function formatINR(value) {
  return inrFormatter.format(value);
}

export function formatUSD(value) {
  return usdFormatter.format(value);
}
