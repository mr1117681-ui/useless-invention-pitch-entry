// The Useless Invention Pitch Tank — entry by R4SEED
//
// Drafted variants (ATM: mini-story + one concrete detail + a twist):
//   1. Self-Inflating Umbrella: opens indoors, traps you in a nylon bubble,
//      and refuses to close until the rain has already passed.
//   2. Solar-Powered Flashlight: charges all day in the sun, turns itself off
//      the moment you walk indoors, and glows brightest inside the drawer
//      where you keep the batteries it doesn't need.  <-- CHOSEN (sharpest:
//      cleanest job-to-failure arc, and the battery twist lands last)
//   3. Bluetooth Toaster: pairs with your phone, plays a jingle, and burns
//      your bread while asking you to rate the experience five stars.
//
// The chosen pitch is a single line, well under the 200-character limit,
// deterministic, no network, no randomness.

import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const pitch =
  "The Solar-Powered Flashlight: charges all day in the sun, turns itself off the moment you walk indoors, and glows brightest inside the drawer where you keep the batteries it doesn't need.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), pitch, "utf8");
