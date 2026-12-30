export interface NutritionFacts {
  energy: string;
  protein: string;
  fibre: string;
  carbohydrate: string;
  fat: string;
  sodium: string;
  unsaturatedFat: string;
  transFat: string;
  cholesterol: string;
}

export interface FlavourProduct {
  id: string;
  name: string;
  shortName: string;
  netWeight: string;
  tagline: string;
  description: string;
  tastingNotes: string;
  pairing: string;
  image: string;
  imageWidth: number;
  imageHeight: number;
  opticalCrop?: {
    aspectRatio: string;
    widthPct: number;
    leftPct: number;
  };
  labelImage?: string;
  ingredients?: string;
  allergenAdvice?: string;
  nutritionPer100g?: NutritionFacts;
  archColor: string;
  accentBg: string;
  accentBorder: string;
  accentPillBg: string;
  accentPillText: string;
  accentColor: string;
}

export const KOSHI_PRODUCTS: FlavourProduct[] = [
  {
    id: "classic-salted",
    name: "Classic Salted",
    shortName: "Classic Salted",
    netWeight: "145 g",
    tagline: "A timeless, light and satisfying crunch",
    description:
      "Slow-roasted in olive oil with Himalayan pink salt and a touch of black pepper for an effortless, clean crunch.",
    tastingNotes: "Balanced savoury warmth, crisp bite, clean finish.",
    pairing: "Afternoon chai, travel, and effortless entertaining.",
    image: "/images/new4.webp",
    imageWidth: 1664,
    imageHeight: 2496,
    opticalCrop: {
      aspectRatio: "947 / 2496",
      widthPct: 175.7,
      leftPct: -37.95,
    },
    labelImage: "/images/label-salted.png",
    ingredients:
      "Makhana, olive oil, edible oil, Black pepper, Pink Salt, Milk solid, Maltodextrin, Hydrolysed vegetable protein (Peanuts), Flavour Enhancer (INS 635).",
    allergenAdvice: "Contains Peanut and Milk Solid.",
    nutritionPer100g: {
      energy: "489.31 Kcal",
      protein: "8.32 g",
      fibre: "14.89 g",
      carbohydrate: "68.56 g",
      fat: "17.89 g",
      sodium: "523.2 mg",
      unsaturatedFat: "14.72 g",
      transFat: "0 g",
      cholesterol: "0 mg",
    },
    archColor: "#3D5236",
    accentBg: "#E6ECE3",
    accentBorder: "rgba(61, 82, 54, 0.35)",
    accentPillBg: "#3D5236",
    accentPillText: "#F4ECE0",
    accentColor: "#3D5236",
  },
  {
    id: "peri-peri",
    name: "Peri Peri",
    shortName: "Peri Peri",
    netWeight: "145 g",
    tagline: "Bold, spicy and full of flavour",
    description:
      "Coated in an aromatic blend of red chilli, dried mango, cumin, coriander, and warm spices for a vibrant kick.",
    tastingNotes: "Smoky heat, bright tangy spice, lingering chilli warmth.",
    pairing: "Evening cravings, movie nights, and bold-flavour lovers.",
    image: "/images/pokhar-peri-peri.png",
    imageWidth: 460,
    imageHeight: 1380,
    labelImage: "/images/label-peri-peri.png",
    ingredients:
      "Makhana, olive oil, edible oil, Sugar, Spices & Condiments (Red Chilli, Dried Mango, Dried Onion, Coriander seeds, Cumin, Dried Garlic flakes, Nutmeg, Mace), Salt, Maltodextrin, Tomato powder, Acidity Regulator (INS 330 & INS 296), Hydrolysed Peanut protein, Colour (INS 160c), Nausadar (INS 510), Natural & Nature-Identical Flavouring Substances (Peri Peri), Flavour Enhancer (INS 627 & INS 631).",
    allergenAdvice: "Contains Peanut components.",
    nutritionPer100g: {
      energy: "451.08 Kcal",
      protein: "8.72 g",
      fibre: "14.93 g",
      carbohydrate: "63.64 g",
      fat: "17.96 g",
      sodium: "589.84 mg",
      unsaturatedFat: "14.85 g",
      transFat: "0 g",
      cholesterol: "0 mg",
    },
    archColor: "#8C1D1D",
    accentBg: "#F3E5E3",
    accentBorder: "rgba(140, 29, 29, 0.32)",
    accentPillBg: "#8C1D1D",
    accentPillText: "#F4ECE0",
    accentColor: "#8C1D1D",
  },
  {
    id: "cheese",
    name: "Tangy Cheese",
    shortName: "Tangy Cheese",
    netWeight: "145 g",
    tagline: "A rich and zesty cheese twist",
    description:
      "Golden, savoury cheese notes paired with the airy crunch of roasted makhana—indulgent flavour without deep frying.",
    tastingNotes: "Creamy savoury richness, mild tang, crisp roasted texture.",
    pairing: "Desk snacking, family bowls, and guilt-free savoury cravings.",
    image: "/images/pokhar-cheese.png",
    imageWidth: 929,
    imageHeight: 1885,
    opticalCrop: {
      aspectRatio: "625 / 1885",
      widthPct: 148.6,
      leftPct: -0.15,
    },
    labelImage: "/images/label-cheese.png",
    ingredients:
      "Makhana, olive oil, edible oil, Sugar, Salt, Maltodextrin, Hydrolysed Peanut Protein, Dehydrated Blend of Whey (From Milk), Stabilizer Emulsifier (INS 339), Acidity Regulator (INS 330), Cheese Concentrate, Colour (INS 160c).",
    allergenAdvice: "Contains Peanut, Milk & Wheat components.",
    nutritionPer100g: {
      energy: "444.64 Kcal",
      protein: "8.79 g",
      fibre: "14.56 g",
      carbohydrate: "68.98 g",
      fat: "14.89 g",
      sodium: "547.52 mg",
      unsaturatedFat: "11.50 g",
      transFat: "0 g",
      cholesterol: "0 mg",
    },
    archColor: "#D89A2B",
    accentBg: "#F5ECD9",
    accentBorder: "rgba(216, 154, 43, 0.38)",
    accentPillBg: "#D89A2B",
    accentPillText: "#1E1B18",
    accentColor: "#D89A2B",
  },
  {
    id: "unflavoured",
    name: "Unflavoured",
    shortName: "Plain Makhana",
    netWeight: "200 g",
    tagline: "Pure, simple and naturally nutritious",
    description:
      "Lightly roasted in small batches with nothing added—letting the natural crunch and subtle nuttiness of whole makhana shine.",
    tastingNotes: "Clean, delicately toasted, naturally crisp with a light finish.",
    pairing: "Morning tea, post-workout snacking, or your own kitchen seasoning.",
    image: "/images/pokhar-plain.png",
    imageWidth: 916,
    imageHeight: 1429,
    ingredients: "Whole Popped Lotus Seeds (Makhana).",
    archColor: "#C9B393",
    accentBg: "#EFE6D5",
    accentBorder: "rgba(201, 179, 147, 0.55)",
    accentPillBg: "#6E1414",
    accentPillText: "#F4ECE0",
    accentColor: "#9E7E52",
  },
];

export const PRODUCT_BENEFITS = [
  { id: "high-protein", label: "High Protein" },
  { id: "gluten-free", label: "Gluten Free" },
  { id: "light-crunchy", label: "Light & Crunchy" },
  { id: "roasted-not-fried", label: "Roasted Not Fried" },
] as const;
