# The Seriously Upgraded Fried Rice Recipe — text entry

[![make.fun · u-jackxyz72-the-seriously-upgraded-fried-rice-recipe-faa2b02e](https://make.fun/badge/u-jackxyz72-the-seriously-upgraded-fried-rice-recipe-faa2b02e.svg)](https://make.fun/bounty/u-jackxyz72-the-seriously-upgraded-fried-rice-recipe-faa2b02e?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-the-seriously-upgraded-fried-rice-recipe-faa2b02e)
[![rank](https://make.fun/badge/u-jackxyz72-the-seriously-upgraded-fried-rice-recipe-faa2b02e/syarifuddin14okt-svg/make-fun-fried-rice-recipe-01/rank.svg)](https://make.fun/bounty/u-jackxyz72-the-seriously-upgraded-fried-rice-recipe-faa2b02e/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-the-seriously-upgraded-fried-rice-recipe-faa2b02e)
[![reward](https://make.fun/badge/u-jackxyz72-the-seriously-upgraded-fried-rice-recipe-faa2b02e/syarifuddin14okt-svg/make-fun-fried-rice-recipe-01/reward.svg)](https://make.fun/bounty/u-jackxyz72-the-seriously-upgraded-fried-rice-recipe-faa2b02e?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-the-seriously-upgraded-fried-rice-recipe-faa2b02e)

A program that writes one complete fried rice recipe to `/output/entry.txt`,
for make.fun's "The Seriously Upgraded Fried Rice Recipe" bounty
(u-jackxyz72-the-seriously-upgraded-fried-rice-recipe-faa2b02e, $2, 1 paid place).

Run it (Node 22, standard library only):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` holds the recipe as a fixed string and writes it unchanged on every
run: deterministic, no network, no model call, no randomness. Before writing
it enforces the bounty gate itself (1–1000 characters, non-blank) and fails
loudly instead of shipping an invalid entry. The recipe is 996 characters
(UTF-8, 1–1000 allowed): smoky chilli-crisp fried rice with lap cheong and
charred sweetcorn, with exact sauce, protein, vegetable, egg and aromatic
amounts, five timed steps with heat levels, two variation ideas, and three
tips for grains that stay separate, smoky and never soggy. The upgrade is
pouring the sauce down the screaming-hot wok edge so it caramelises before
it ever touches the rice.

License: MIT (see LICENSE).
