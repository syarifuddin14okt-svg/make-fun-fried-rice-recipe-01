// fried-rice-recipe-01 — make.fun entry for
// "The Seriously Upgraded Fried Rice Recipe"
// (u-jackxyz72-the-seriously-upgraded-fried-rice-recipe-faa2b02e).
//
// Writes one complete fried rice recipe to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt). No network,
// no model call, no randomness: the same recipe on every run.
//
// The recipe: smoky chilli-crisp fried rice with lap cheong and
// charred sweetcorn — the upgrade is the sauce poured down the
// screaming-hot wok edge so it caramelises before it ever touches
// the rice, plus crispy chilli oil folded in at the end.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `SMOKY CHILLI-CRISP FRIED RICE — serves 2, 15 min
Sauce: 2 tbsp light soy, 1 tbsp kecap manis, 1 tsp fish sauce, 1 tsp sesame oil, 1/2 tsp pepper.
You need: 400g day-old jasmine rice, 150g lap cheong, 2 eggs, 80g corn, 100g peas, 4 garlic cloves, 1 thumb ginger, 3 spring onions, 1 chilli, 2 tbsp chilli crisp.
1. Wok on highest heat 2 min till smoking. 1 tbsp oil, lap cheong 2 min till curled; remove.
2. Garlic, ginger, chilli 30 sec; corn 1 min till charred.
3. Push aside, eggs in, scramble 45 sec into ribbons.
4. Rice in, press flat, 1 min untouched for a crust; toss. Sauce down the wok edge, never on the rice; toss 2 min.
5. Sausage, peas back in, 1 min. Off heat: spring onions, chilli crisp.
Variations: veggie — tofu + mushrooms swap the sausage; breakfast — kimchi swaps the corn, fried egg on top.
Tips: (1) day-old rice only — fresh rice steams and clumps. (2) wok ripping hot, never crowded; in batches. (3) sauce down the hot edge, never on the rice — it caramelises, never sogs.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

function main(): void {
  const text = RECIPE.trim();
  if (text.length < 1 || text.length > 1000) {
    throw new Error(
      `entry text is ${text.length} characters, outside the 1-1000 gate`,
    );
  }
  if (!/\S/.test(text)) {
    throw new Error("entry text is blank");
  }
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, text, "utf8");
  console.log(`wrote ${text.length} characters to ${target}`);
}

main();
