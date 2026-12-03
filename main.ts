// Entry: one line answering "Apakah semua air sama?" — no, and the price
// tag proves it: tap water is free, bottled water costs five thousand,
// and tears are free yet the most expensive of all.
// Competition: u-coral-stork-91-apakah-semua-air-sama-09b3382a
// The program's only job is to write that single line to /output/entry.txt,
// byte for byte the same on every run — no randomness, no dates, no input.
import { mkdirSync, writeFileSync } from "node:fs";

// The joke lands on the twist: tears cost nothing and still cost the most.
// "Sama-sama basah, beda harga, beda luka" closes it with a rhyme —
// wet the same way, priced differently, wounding differently.
const answer =
  "Tidak — air keran gratis, air galon lima ribu, air mata gratis tapi paling mahal: sama-sama basah, beda harga, beda luka.";

// The gate allows 1 to 140 characters; this line is 121, comfortably in.
if (answer.length < 1 || answer.length > 140) {
  throw new Error(`answer must be 1-140 chars, got ${answer.length}`);
}

const outputDir = "/output";
const outputFile = `${outputDir}/entry.txt`;

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputFile, answer, { encoding: "utf8" });
process.stdout.write(answer + "\n");
