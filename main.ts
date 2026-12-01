// The Useless Invention Pitch Tank — entry: a solar flashlight that is
// useless exactly where you need it, and perfect exactly where you don't.
// Sold with a straight face: a serious sales pitch for a product that
// solves nothing — the twist lands in the final clause, where the light
// finally shines brightest next to the batteries it never needed.
// Deterministic: no network, no randomness, one fixed pitch line.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PITCH =
  "Meet the SunHoarder 3000: a solar flashlight that charges all day in the sun, dies the moment you take it indoors, and shines brightest in the drawer full of batteries it never needed.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), PITCH + "\n", "utf8");
