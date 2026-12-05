import { mkdirSync, writeFileSync } from "node:fs";

const entry = `Brown-Butter Mushroom Omelette (20cm pan)
Need: 3 eggs/150g, 1 tbsp milk, 1/4 tsp salt, pepper, 15g butter, 80g mushrooms, 1 tsp oil, 1 garlic clove, 1/2 tsp thyme, 30g Gruyere, 1 tbsp chives.
1) Whisk eggs/milk/salt/pepper 30s; rest 5 min.
2) Med-high: mushrooms in oil, undisturbed 2 min, stir 1 min till golden; chopped garlic/thyme 20s; tip out.
3) Medium: butter 60-90s, swirling, till amber/nutty; add eggs.
4) Low-medium: spatula circles, shake pan, 45-60s for soft curds. Level, add mushrooms/Gruyere; 30s till edges set, centre glossy.
5) Fold, rest 1 min on warm plate (carryover finishes it); chives atop.
Variations: A) Sambal-tomato: blister 60g cherry tomatoes 2 min+1 tsp sambal, no mushrooms; fill 40g mozzarella/basil. B) Salmon-dill: fill 40g smoked salmon+2 tbsp cream cheese; dill/lemon zest atop.
Tips: 1) Room-temp eggs, rested=tender. 2) Low heat, wet centre: carryover cooks it; overcooked protein weeps=rubbery. 3) Foaming, not smoking, butter=golden edges, fluffy top.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry);
console.log(entry);
console.log("\n--- chars:", [...entry].length);
