// Donut Duel — "The 1 kg High-Protein Recipe"
// Entry program (program/v1, Node 22): writes the recipe text the judge
// reads to /output/entry.txt, plus a dossier.json with the dough maths
// worked out from the ingredient table below, so every number in the
// dossier is derived from the recipe itself and never typed in twice.

import {
  existsSync,
  mkdirSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { join } from "node:path";

interface Ingredient {
  name: string;
  grams: number;
  // Grams of protein per 100 g of the ingredient, from standard food
  // tables (bread flour 13.5, whole egg 12.6, whole milk 3.3, butter 0.9,
  // dry yeast about 45; sugar and salt carry none).
  proteinPer100g: number;
}

// The dough, built on exactly 1 kg of high-protein (strong bread) flour.
// Baker's percentages against the flour: yeast 1.4%, sugar 12%, salt 1%,
// butter 10%, eggs 20%, milk 40% — a soft enriched dough that strong
// flour can hold up through two proofs and a hot fry.
const DOUGH: Ingredient[] = [
  { name: "high-protein bread flour", grams: 1000, proteinPer100g: 13.5 },
  { name: "instant yeast", grams: 14, proteinPer100g: 45 },
  { name: "sugar", grams: 120, proteinPer100g: 0 },
  { name: "fine salt", grams: 10, proteinPer100g: 0 },
  { name: "eggs (4 large)", grams: 200, proteinPer100g: 12.6 },
  { name: "whole milk", grams: 400, proteinPer100g: 3.3 },
  { name: "butter, soft", grams: 100, proteinPer100g: 0.9 },
];

const FLOUR_G = 1000;
const PIECES = 24; // 1,844 g of dough cut at about 77 g a ring

// The judged text. The gate accepts 1 to 1000 characters, so the recipe
// is written tight: exact amounts, every time and temperature stated,
// two glazes, and the three tips (grease, rise, softness) at the end.
const ENTRY_TEXT = [
  "DONUTS FROM 1 KG HIGH-PROTEIN FLOUR",
  "Dough: 1000 g high-protein bread flour, 14 g instant yeast, 120 g sugar, 10 g salt, 4 eggs (200 g), 400 g milk (35°C), 100 g soft butter.",
  "1) Mix flour, yeast, sugar, salt. Add milk and eggs; stir rough. Rest 15 min so the flour hydrates.",
  "2) Knead 8 min. Add butter in 3 parts; knead 8-10 min more until smooth, stretching windowpane-thin.",
  "3) Proof covered at 26°C, 60-90 min, until doubled.",
  "4) Roll 1.5 cm thick; cut rings 8 cm, holes 3 cm. Proof 30-45 min until puffy; a pressed dent springs back slowly.",
  "5) Fry at 175°C, 60-90 sec a side, deep golden. Drain on a rack; glaze warm.",
  "Vanilla glaze: stir 200 g icing sugar, 40 g milk, 1 tsp vanilla; dip tops twice. Cinnamon sugar: toss warm donuts in 100 g sugar + 2 tsp cinnamon.",
  "Tips: 1) Hold oil at 175°C and fry 3-4 at once; cooler oil soaks in, making donuts greasy. 2) Never rush proof two; under-proofed donuts fry dense. 3) Box them slightly warm, sealed; 10 sec microwaving restores softness.",
].join("\n");

function outputDir(): string {
  // The grader mounts the output directory at /output; the environment
  // override exists only so the same program can be dry-run locally.
  return process.env.MAKEFUN_OUTPUT_DIR || "/output";
}

function clearOutputContents(dir: string): void {
  // /output is a mount point in the grader: never remove the directory
  // itself (that throws EBUSY), only clear what is inside it.
  if (!existsSync(dir)) {
    mkdirSync(dir, { recursive: true });
    return;
  }
  for (const child of readdirSync(dir)) {
    rmSync(join(dir, child), { recursive: true, force: true });
  }
}

// --- Dough maths -----------------------------------------------------
// Everything below is computed from DOUGH so the dossier can never drift
// from the recipe: totals, baker's percentages and the protein figures
// all come out of the same table the entry text was written from.

function totalGrams(list: Ingredient[]): number {
  return list.reduce((sum, item) => sum + item.grams, 0);
}

function totalProtein(list: Ingredient[]): number {
  return list.reduce(
    (sum, item) => sum + (item.grams * item.proteinPer100g) / 100,
    0,
  );
}

function bakersPercent(ingredient: Ingredient): number {
  return Math.round((ingredient.grams / FLOUR_G) * 1000) / 10;
}

function round1(value: number): number {
  return Math.round(value * 10) / 10;
}

// Fail loudly before writing anything if the entry ever stops matching
// the contest: the gate wants 1..1000 characters of real text, and the
// brief wants the dough built on exactly 1 kg of flour.
function selfCheck(): void {
  const chars = [...ENTRY_TEXT].length;
  if (chars < 1 || chars > 1000 || ENTRY_TEXT.trim().length === 0) {
    throw new Error(`entry text is ${chars} characters, outside 1..1000`);
  }
  const flour = DOUGH[0];
  if (!flour || flour.grams !== FLOUR_G) {
    throw new Error("the dough must be built on exactly 1000 g of flour");
  }
  for (const needed of ["yeast", "sugar", "eggs", "milk", "butter", "salt"]) {
    if (!DOUGH.some((item) => item.name.includes(needed))) {
      throw new Error(`ingredient missing from the dough: ${needed}`);
    }
  }
}

function buildDossier(): Record<string, unknown> {
  const doughTotal = totalGrams(DOUGH);
  const proteinTotal = totalProtein(DOUGH);
  return {
    competition: "u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731",
    title: "Donuts from 1 kg high-protein flour — soft, fully risen, never greasy",
    flour_g: FLOUR_G,
    dough_total_g: doughTotal,
    yield_pieces: PIECES,
    dough_per_piece_g: round1(doughTotal / PIECES),
    protein_total_g: round1(proteinTotal),
    protein_per_100g_dough_g: round1((proteinTotal / doughTotal) * 100),
    protein_per_piece_g: round1(proteinTotal / PIECES),
    ingredients: DOUGH.map((item) => ({
      name: item.name,
      grams: item.grams,
      bakers_percent: bakersPercent(item),
      protein_g: round1((item.grams * item.proteinPer100g) / 100),
    })),
    method_summary: [
      "rest the mixed dough 15 min so the strong flour hydrates",
      "knead 8 min, work the butter in, knead 8-10 min to windowpane",
      "proof 60-90 min at 26°C until doubled",
      "roll 1.5 cm, cut 8 cm rings, proof 30-45 min until puffy",
      "fry at 175°C, 60-90 sec a side, drain on a rack",
    ],
    glazes: ["vanilla glaze", "cinnamon sugar"],
    tips_cover: ["not greasy (oil held at 175°C)", "full rise (never rush proof two)", "stays soft (sealed warm, 10 sec microwave revive)"],
    entry_characters: [...ENTRY_TEXT].length,
  };
}

function main(): void {
  selfCheck();
  const dir = outputDir();
  clearOutputContents(dir);
  writeFileSync(join(dir, "entry.txt"), ENTRY_TEXT + "\n", "utf8");
  writeFileSync(
    join(dir, "dossier.json"),
    JSON.stringify(buildDossier(), null, 2) + "\n",
    "utf8",
  );
  console.log(`entry.txt written: ${[...ENTRY_TEXT].length} characters`);
  console.log("dossier.json written");
}

main();
