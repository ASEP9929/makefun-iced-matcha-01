import { mkdirSync, writeFileSync } from "node:fs";

// One short iced matcha latte recipe, every quantity in grams.
const entry = `Iced Matcha Latte
4g ceremonial matcha, 60g water at 75C, 150g cold whole milk, 8g honey, 120g ice.
1. Sift matcha into a bowl, add the 75C water.
2. Whisk in a fast W motion for 20 seconds until glossy foam forms.
3. Stir honey into the cold milk and pour it over the ice in a tall glass.
4. Pour matcha slowly over a spoon's back so it layers green on top.
Tip: whisk 1g matcha per 15g water; water above 80C scorches it bitter.
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
