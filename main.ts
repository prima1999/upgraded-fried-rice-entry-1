import { mkdirSync, writeFileSync } from "node:fs";

const lines = [
  "Smoky Sambal-Teri Fried Rice (serves 2; 400g cold jasmine rice)",
  "Sauce: 1½ tbsp kecap manis (sweet soy), 1 tbsp soy, 1 tsp fish sauce, 1 tsp lime",
  "Protein: 50g dried anchovies (teri), rinsed/dry; 120g peeled prawns",
  "Veg+egg: 120g shredded cabbage, 80g peas, 2 spring onions; 2 beaten eggs, pinch salt",
  "Aromatics: 4 sliced shallots, 3 minced garlic, 2 red chillies, 1 tbsp sambal; 3 tbsp oil",
  "1. High heat, 1 tbsp oil: teri 2 min crisp, remove; prawns 1 min/side pink, remove.",
  "2. Medium-high, rest of oil: shallots 3 min golden; garlic/chilli/sambal 30 sec.",
  "3. Push aside; egg 45 sec soft ribbons. Highest heat: rice thin layer, still 60 sec, toss; repeat x2.",
  "4. Cabbage/peas 2 min; sauce round edge, toss 1 min glossy. Return protein/spring onion 30 sec. Fiery, bright.",
  "Variations: a) 150g chicken thigh + 1 tsp shrimp paste. b) Veggie: 150g tempeh + mushroom soy, no seafood.",
  "Tips: 1) Day-old dry rice. 2) Ripping-hot wok + stillness = smoky crust. 3) Sauce last, at edge—separate, never soggy.",
];

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", lines.join("\n") + "\n", "utf8");
