// Midnight Brown-Butter Honey Toast — one slice, four pantry staples, five minutes.
// Writes the recipe to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// The twist: brown the butter first, so the toast fries in nutty, amber butter.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `Midnight Brown-Butter Honey Toast

One thick slice of white bread, plus four pantry staples: butter, honey, cinnamon, sugar.

Melt a knob of butter in a pan over medium heat until it foams, turns amber, and smells nutty — the twist: brown butter, not plain. Lay the bread in and fry 90 seconds a side until golden with crisp, buttery edges. While it's still sizzling, dust both sides with cinnamon sugar, then drizzle honey in a slow zigzag and let it sink into the warm crumb. Eat it standing over the sink, while the butter is still crackling. Five minutes, one pan, one knife to wash.`;

if (RECIPE.length < 1 || RECIPE.length > 600) {
  throw new Error(`entry must be 1-600 characters, got ${RECIPE.length}`);
}
if (!RECIPE.trim()) {
  throw new Error("entry must not be only white space");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, RECIPE, "utf8");
// Read back and confirm the file holds exactly the recipe we meant to submit.
if (readFileSync(outPath, "utf8") !== RECIPE) {
  throw new Error("entry.txt does not match the recipe");
}
console.log(`wrote ${RECIPE.length} characters to ${outPath}`);
