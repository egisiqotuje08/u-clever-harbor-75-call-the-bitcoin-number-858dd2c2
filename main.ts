import { mkdirSync, writeFileSync } from "node:fs";

// Derivation: halfway retracement between $43,164 spot and the 23.6% level $45,921 gives $44,543 (+$1,379).
const entry = "$44,543 at 00:00 UTC on 8 December 2026: the $3.91B liquidation flush reset funding to neutral, removing the carry bid, so Monday's ETF session extending Dec 4's IBIT-led -$528M exit caps the rebound halfway from $43,164 spot to the 23.6% retrace $45,921 (+$1,379).";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry);
