// The Daily Solana Research Formula — make.fun bounty
// u-cukimbekk-the-daily-solana-research-formula-6210d10f
//
// Writes one practical AI workflow formula for daily Solana market
// research and alerting to <output dir>/entry.txt. The formula is fixed
// in this file: the program takes no input, reads no clock and touches
// no network, so every run writes the exact same bytes.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORMULA =
  "07:00 UTC daily: 1) CoinGecko SOL + top-20 prices, Birdeye volume; Helius on-chain: new wallets, whale moves >$250k, DEX liquidity. 2) Santiment social volume + LunarCrush Galaxy Score. 3) Alert when 24h move ±5% with volume >2x 7d median, whale inflow >$1M, or Galaxy +15pts. Score alerts 0-1 (0.4 move, 0.3 volume, 0.3 sentiment); send only >=0.70, hold the rest for the 18:00 digest. 4) GPT-5-mini ranks alerts, dedupes same token+signal 6h. 5) Telegram #sol-alerts; critical → PagerDuty; log to Postgres. Retry 3x, cache 60s, page #ops if a feed dies; same loop on quiet Sundays.";

const chars = [...FORMULA].length;

// The entry gate: /output/entry.txt must hold 1–600 characters of
// non-blank UTF-8 text. Refuse to write anything invalid instead of
// handing in a formula the gate would reject.
if (FORMULA.trim().length === 0 || chars < 1 || chars > 600) {
  console.error(
    `formula is ${chars} characters; it must be 1–600 non-blank characters`,
  );
  process.exit(1);
}
if (FORMULA !== FORMULA.trim()) {
  console.error("formula must not start or end with whitespace");
  process.exit(1);
}
console.log(`formula is ${chars} characters`);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), FORMULA, "utf8");
