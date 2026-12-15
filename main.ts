// Bitcoin Next Friday: One Number, One Reason
// Entry for the make.fun bounty of the same name.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

export const predictionUsd = 46200;
export const reason =
  "After a 5% drop to $45k, oversold short-covering lifts BTC by Friday, but $47k-$48k now caps upside.";
export const entry = `$${predictionUsd.toLocaleString("en-US")} - ${reason}`;

export function prediction(): string {
  return entry.trim();
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(out, { recursive: true });
  writeFileSync(join(out, "entry.txt"), prediction() + "\n");
  console.log(prediction());
}
