export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: "Origin & Harvest" | "Nutrition" | "Snacking";
  publishedAt: string;
  readTime: string;
  image: string;
  imageAlt: string;
  keywords: string[];
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "how-makhana-is-harvested-in-mithila-bihar",
    title: "How Makhana Is Harvested in Mithila's Ponds",
    excerpt:
      "Inside the traditional underwater harvest of Euryale ferox lotus seeds in Bihar's wetlands, and why Mithila remains the heartland of Indian makhana.",
    category: "Origin & Harvest",
    publishedAt: "2026-12-10",
    readTime: "4 min read",
    image: "/images/NEW22.jpg",
    imageAlt: "Farmers in Bihar harvesting black Euryale ferox lotus seeds in woven baskets",
    keywords: [
      "Mithila makhana",
      "Bihar makhana harvest",
      "Euryale ferox",
      "how makhana is grown",
      "fox nuts origin",
    ],
    sections: [
      {
        heading: "Growing Underwater in Mithila's Wetlands",
        paragraphs: [
          "True makhana comes from Euryale ferox, a prickly water lily that grows in the shallow, nutrient-rich ponds of North Bihar's Mithila region. Unlike dryland crops, the entire lifecycle happens in standing water.",
          "When the lotus pods mature and sink to the pond floor, experienced harvesters wade in with bamboo poles and woven baskets to gather the dark, hard-shelled seeds by hand from the silt.",
        ],
      },
      {
        heading: "Sun-Drying, Grading, and Popping",
        paragraphs: [
          "Once collected, the black seeds are washed clean and spread under natural sunlight to bring down moisture evenly. They are then graded by size so each batch pops uniformly.",
          "In small cast-iron pans over controlled heat, the dried seeds are roasted and popped by hand, turning the hard dark kernel into the crisp white puff we know as makhana.",
        ],
      },
      {
        heading: "Why Origin Matters for Crunch",
        paragraphs: [
          "Mithila's alluvial soil and pond ecosystems produce larger, denser kernels that expand cleanly without turning chalky. At POKHAR, we source directly from Bihar farms and slow-roast in olive oil to preserve that natural lightness.",
        ],
      },
    ],
  },
  {
    slug: "roasted-makhana-nutrition-protein-fibre-guide",
    title: "Roasted Makhana Nutrition: Protein, Fibre, and Why Olive Oil Matters",
    excerpt:
      "A clear breakdown of what is inside a 145 g jar of slow-roasted makhana: 8g+ plant protein, ~14.8g dietary fibre per 100g, and 0g trans fat.",
    category: "Nutrition",
    publishedAt: "2026-12-16",
    readTime: "3 min read",
    image: "/images/about-makhana.webp",
    imageAlt: "Slow-roasted POKHAR makhana served in a carved wooden bowl",
    keywords: [
      "roasted makhana nutrition",
      "makhana protein per 100g",
      "olive oil roasted makhana",
      "healthy Indian snacks",
      "zero trans fat snack",
    ],
    sections: [
      {
        heading: "Protein and Fibre Without the Heavy Feeling",
        paragraphs: [
          "Per 100 grams, POKHAR roasted makhana delivers between 8.3g and 8.8g of natural plant protein alongside roughly 14.8g of dietary fibre. That combination keeps you satisfied between meals without the grease of deep-fried snacks.",
          "Every flavour is 100% vegetarian, contains 0mg cholesterol, and carries 0g trans fat.",
        ],
      },
      {
        heading: "Slow-Roasting in Olive Oil vs. Deep-Frying",
        paragraphs: [
          "Many packaged namkeens and chips rely on refined palm oil and high-heat frying, which saturates porous snacks with excess fat. Slow-roasting makhana in olive oil coats the surface lightly so spices stick cleanly while keeping the core airy and crisp.",
        ],
      },
      {
        heading: "Portioning Made Simple",
        paragraphs: [
          "Because roasted makhana is high in volume and low in density, a generous handful feels substantial. Resealable 145 g jars help lock out humidity so the last serving stays just as crunchy as the first.",
        ],
      },
    ],
  },
  {
    slug: "four-ways-to-enjoy-roasted-makhana-every-day",
    title: "Four Ways to Enjoy Roasted Makhana Beyond Tea Time",
    excerpt:
      "From pairing Classic Salted with masala chai to swapping potato chips for Peri Peri or Tangy Cheese, here are simple ways to keep clean crunch on hand.",
    category: "Snacking",
    publishedAt: "2026-12-22",
    readTime: "3 min read",
    image: "/images/mithila-orchards.webp",
    imageAlt: "Traditional makhana harvest and preparation in Mithila, Bihar",
    keywords: [
      "best makhana flavours",
      "peri peri makhana",
      "classic salted makhana",
      "tangy cheese makhana",
      "tea time snacks India",
    ],
    sections: [
      {
        heading: "1. Beside Your Evening Cup of Chai",
        paragraphs: [
          "Lightly seasoned Classic Salted makhana has a clean, toasted finish that pairs naturally with spiced masala chai or filter coffee without overpowering it.",
        ],
      },
      {
        heading: "2. Plain Makhana at Your Desk or in Recipes",
        paragraphs: [
          "Unflavoured Plain Makhana gives you pure roasted crunch straight from the jar, and doubles as a crisp topping for soups, raitas, or homemade trail mixes.",
        ],
      },
      {
        heading: "3. Bold Spice for Movie Nights & Gifting",
        paragraphs: [
          "When you want the punch of chips without deep-frying, Peri Peri brings smoky chilli warmth and Tangy Cheese adds savoury zest. Packaged in 145 g jars, all four flavours also travel well for corporate and festive gifting.",
        ],
      },
    ],
  },
  {
    slug: "why-resealable-jars-keep-roasted-makhana-crisp",
    title: "Why We Pack POKHAR Makhana in 145 g Resealable Jars",
    excerpt:
      "Makhana absorbs monsoon humidity within minutes if left open. Here is why airtight jars protect crunch better than single-use foil pouches.",
    category: "Snacking",
    publishedAt: "2026-12-26",
    readTime: "2 min read",
    image: "/images/our-story.webp",
    imageAlt: "Slow-roasted makhana with whole natural spices",
    keywords: [
      "makhana storage",
      "keep makhana crispy",
      "resealable makhana jar",
      "POKHAR 145g jar",
    ],
    sections: [
      {
        heading: "Porous Texture Needs Airtight Storage",
        paragraphs: [
          "Popped lotus seeds have a honeycomb-like interior that makes them light and crisp, but also quick to pull moisture from humid air. Once a flimsy pouch is torn open, leftover makhana can turn chewy by evening.",
        ],
      },
      {
        heading: "Built for Repeated Opening",
        paragraphs: [
          "Our 145 g jars seal tightly after every handful, keeping the olive-oil roast and spice coating dry on kitchen shelves, office desks, and road trips.",
        ],
      },
    ],
  },
];
