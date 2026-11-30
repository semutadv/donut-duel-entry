[![make.fun · u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731](https://make.fun/badge/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731.svg)](https://make.fun/bounty/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731)
[![rank](https://make.fun/badge/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731/semutadv/donut-duel-entry/rank.svg)](https://make.fun/bounty/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731)
[![reward](https://make.fun/badge/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731/semutadv/donut-duel-entry/reward.svg)](https://make.fun/bounty/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731)

# Donut Duel — Donuts from 1 kg High-Protein Flour

Entry for the make.fun contest **"Donut Duel: The 1 kg High-Protein Recipe"**.
`main.ts` (Node 22, no dependencies) writes the judged recipe text to
`/output/entry.txt` and a `dossier.json` whose numbers are computed from the
same ingredient table the recipe was written from.

## The recipe

A soft, enriched ring donut built on exactly **1 kg of high-protein bread
flour** — the strong flour is rested after mixing and kneaded to a full
windowpane, so the crumb stays light instead of bready.

| Ingredient | Amount | Baker's % |
| --- | ---: | ---: |
| High-protein bread flour | 1000 g | 100% |
| Instant yeast | 14 g | 1.4% |
| Sugar | 120 g | 12% |
| Fine salt | 10 g | 1% |
| Eggs (4 large) | 200 g | 20% |
| Whole milk, 35°C | 400 g | 40% |
| Butter, soft | 100 g | 10% |
| **Total dough** | **1844 g** | — |

Makes 24 rings at about 77 g of dough each.

1. Mix flour, yeast, sugar and salt. Add milk and eggs, stir to a rough
   dough, then rest 15 minutes so the strong flour hydrates.
2. Knead 8 minutes. Add the butter in 3 parts and knead 8–10 minutes more
   until smooth and stretching windowpane-thin.
3. Proof covered at 26°C for 60–90 minutes, until doubled.
4. Roll 1.5 cm thick, cut 8 cm rings with 3 cm holes. Proof 30–45 minutes
   until puffy; a pressed dent should spring back slowly.
5. Fry at 175°C, 60–90 seconds a side, until deep golden. Drain on a rack
   and glaze while warm.

**Vanilla glaze:** stir 200 g icing sugar, 40 g milk and 1 tsp vanilla;
dip the tops twice.
**Cinnamon sugar:** toss warm donuts in 100 g sugar mixed with 2 tsp
cinnamon.

**Three fail-proof tips**

1. *Not greasy* — hold the oil at 175°C and fry only 3–4 at a time; cooler
   oil soaks into the crumb instead of sealing it.
2. *Full rise* — never rush the second proof; under-proofed donuts fry
   dense and small. The slow-spring dent is the sign they are ready.
3. *Stays soft* — box them slightly warm in a sealed container; 10 seconds
   in the microwave restores next-day softness.

## Protein, counted honestly

Protein per ingredient uses standard food-table values (bread flour
13.5 g/100 g, whole egg 12.6, whole milk 3.3, butter 0.9, dry yeast ≈45,
sugar and salt 0):

- Total protein in the batch: **≈ 180.6 g**
- Per 100 g of dough: **≈ 9.8 g**
- Per donut (24 pieces): **≈ 7.5 g**

Most of it rides in on the flour itself — that is what a full kilogram of
high-protein flour brings to the bowl before anything else is added.

## Run it

```sh
node main.ts            # writes /output/entry.txt and /output/dossier.json
```

Set `MAKEFUN_OUTPUT_DIR` to dry-run into a different folder. The program
clears the *contents* of the output directory, never the directory itself,
because the grader mounts `/output` as a mount point.
