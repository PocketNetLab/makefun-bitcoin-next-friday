// Bitcoin Next Friday: One Number, One Reason
// Entry for the make.fun bounty of the same name.
export const predictionUsd = 49200;
export const reason =
  "After a 10% weekly rebound off the lows and a higher low near $47.4k, momentum plus short-covering should carry BTC toward the $50k psychological level by Friday, even if it doesn't quite break it.";
export const entry = `$${predictionUsd.toLocaleString("en-US")} - ${reason}`;

export function prediction(): string {
  return entry.trim();
}

if (import.meta.url === `file://${process.argv[1]}`) {
  console.log(prediction());
}
