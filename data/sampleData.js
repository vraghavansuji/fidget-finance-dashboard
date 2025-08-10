// data/sampleData.js

// Snapshot numbers for the dashboard (₹ values are raw numbers; we format in the UI)
export const snapshot = {
  // headline metrics
  mrr: 785000,        // Monthly Recurring Revenue
  arr: 9420000,       // Annual Recurring Revenue
  cash: 3150000,      // Cash on hand
  burn: 210000,       // Monthly burn
  runwayMonths: 15,   // Months of runway at current burn

  // 7-point trends (e.g., last 7 weeks or months depending on your labeling)
  mrrTrend:   [620000, 650000, 690000, 720000, 740000, 770000, 785000],
  arrTrend:   [7800000, 8200000, 8600000, 8900000, 9100000, 9320000, 9420000],
  runwayTrend:[13, 13.5, 14, 14.2, 14.6, 14.8, 15], // months
};

// Fake top customers (use any names/tiers you like)
export const topCustomers = [
  { name: "Usiru Technologies",        tier: "Enterprise", mrr: 120000, since: "2022-06-01" },
  { name: "Vidhana Infotech",  tier: "Enterprise", mrr:  95000, since: "2022-12-01" },
  { name: "Neuralschema",       tier: "Mid-Market", mrr:  75000, since: "2023-03-15" },
  { name: "IGS",         tier: "SMB",        mrr:  42000, since: "2023-10-01" },
  { name: "VidVijay",         tier: "SMB",        mrr:  30000, since: "2024-02-10" },
];