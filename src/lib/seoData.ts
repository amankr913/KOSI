import { BLOG_POSTS, type BlogPost } from "@/data/blogs";
import { KOSHI_PRODUCTS, type FlavourProduct } from "@/data/products";
import { getWebpSrc } from "@/lib/utils";

export const SITE_URL = "https://www.pokhar.in";
export const SITE_NAME = "POKHAR Roasted Makhana";
export const BRAND_NAME = "POKHAR";
export const CONTACT_EMAIL = "hello@pokharsnacks.com";
export const DEFAULT_OG_IMAGE = "/images/NEW22.jpg";
export const DEFAULT_OG_IMAGE_WIDTH = 1200;
export const DEFAULT_OG_IMAGE_HEIGHT = 1200;
export const DEFAULT_OG_IMAGE_ALT =
  "Farmers in Mithila, Bihar harvesting Euryale ferox lotus seeds (makhana) in woven baskets";
export const BRAND_LOGO_URL = `${SITE_URL}/favicon.svg`;
export const SITE_LAST_MODIFIED = "2026-12-27";

export const STOCKIST_CITIES = [
  { city: "Ranchi", state: "Jharkhand", country: "India", lat: 23.3441, lng: 85.3096 },
  { city: "Dhanbad", state: "Jharkhand", country: "India", lat: 23.7957, lng: 86.4304 },
  { city: "Jamshedpur", state: "Jharkhand", country: "India", lat: 22.8046, lng: 86.2029 },
  { city: "Hazaribagh", state: "Jharkhand", country: "India", lat: 23.9925, lng: 85.3637 },
] as const;

export const PROCESS_STEPS_SEO = [
  {
    name: "Sourced from Bihar Farms",
    text: "Hand-harvested Euryale ferox lotus seeds collected underwater from Mithila wetland ponds in Bihar, India.",
  },
  {
    name: "Traditionally Processed",
    text: "Cleaned, sun-dried under natural sunlight, graded by size, and gently popped for a crisp, airy puff.",
  },
  {
    name: "Carefully Roasted",
    text: "Slow-roasted in olive oil with natural spices—never deep fried.",
  },
  {
    name: "Packed with Care",
    text: "Sealed fresh in airtight resealable jars (145 g flavoured variants and 200 g unflavoured plain makhana).",
  },
] as const;

export const BRAND_VIDEOS = [
  {
    id: "harvest-and-making",
    name: "Makhana Harvest & Making — From Mithila Ponds to Popped Crunch",
    description:
      "Inside the traditional underwater harvest and preparation of Euryale ferox lotus seeds (makhana) from Mithila's wetland ponds in Bihar, India.",
    contentUrl: `${SITE_URL}/videos/videoplayback.mp4`,
    thumbnailUrl: `${SITE_URL}/images/NEW22.jpg`,
    duration: "PT17S",
    uploadDate: "2026-12-10T00:00:00+05:30",
    pagePath: "/our-story",
  },
  {
    id: "bihar-makhana-origin",
    name: "Heartland of Bihar — Where India's Finest Euryale ferox Makhana Grows",
    description:
      "Real footage from Bihar's wetland orchards showing the Mithila region where POKHAR lotus seeds are hand-harvested.",
    contentUrl: `${SITE_URL}/videos/bihar-makhana-origin.mp4`,
    thumbnailUrl: `${SITE_URL}/images/mithila-orchards.webp`,
    duration: "PT22S",
    uploadDate: "2026-12-10T00:00:00+05:30",
    pagePath: "/",
  },
  {
    id: "how-makhana-is-made",
    name: "From Seed to Makhana — Traditional Processing and Slow-Roasting",
    description:
      "Step-by-step film showing how dark lotus seeds harvested underwater become crisp, white popped makhana slow-roasted in olive oil.",
    contentUrl: `${SITE_URL}/videos/how-makhana-is-made.mp4`,
    thumbnailUrl: `${SITE_URL}/images/about-makhana.webp`,
    duration: "PT19S",
    uploadDate: "2026-12-10T00:00:00+05:30",
    pagePath: "/process",
  },
] as const;

export interface PageSeoMeta {
  title: string;
  description: string;
  path: string;
  markdownPath?: string;
  image?: string;
  imageWidth?: number;
  imageHeight?: number;
  imageAlt?: string;
  type?: "website" | "article";
  robots?: string;
  keywords?: string[];
  publishedTime?: string;
  modifiedTime?: string;
  section?: string;
  tags?: string[];
  jsonLd?: Record<string, unknown>;
}

export function absoluteUrl(path: string): string {
  if (/^https?:\/\//i.test(path)) return path;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${normalized}`;
}

export function getMarkdownPath(routePath: string): string {
  if (routePath === "/" || routePath === "") return "/index.md";
  return `${routePath.replace(/\/+$/, "")}.md`;
}

function buildOrganizationNode() {
  return {
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: SITE_NAME,
    alternateName: [BRAND_NAME, "POKHAR Makhana", "pokhar.in", "pokharsnacks"],
    url: SITE_URL,
    logo: {
      "@type": "ImageObject",
      url: BRAND_LOGO_URL,
      width: 512,
      height: 512,
    },
    image: absoluteUrl(DEFAULT_OG_IMAGE),
    description:
      "POKHAR crafts slow-roasted Mithila makhana (Euryale ferox fox nuts) hand-harvested in Bihar's wetlands and packed in resealable jars across four variants: Classic Salted, Peri Peri, Tangy Cheese, and Unflavoured Plain Makhana.",
    email: CONTACT_EMAIL,
    foundingLocation: {
      "@type": "Place",
      name: "Mithila & Jharkhand, India",
    },
    areaServed: [
      { "@type": "Country", name: "India" },
      { "@type": "State", name: "Bihar" },
      { "@type": "State", name: "Jharkhand" },
      ...STOCKIST_CITIES.map((item) => ({
        "@type": "City",
        name: item.city,
        containedInPlace: { "@type": "State", name: item.state },
      })),
    ],
    knowsAbout: [
      "Makhana",
      "Roasted Fox Nuts",
      "Euryale ferox",
      "Mithila Wetlands",
      "Bihar Agriculture",
      "Popped Lotus Seeds",
      "Olive Oil Roasted Snacks",
    ],
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "customer service",
        email: CONTACT_EMAIL,
        areaServed: "IN",
        availableLanguage: ["English", "Hindi"],
      },
      {
        "@type": "ContactPoint",
        contactType: "sales",
        email: CONTACT_EMAIL,
        areaServed: "IN",
        availableLanguage: ["English", "Hindi"],
      },
    ],
  };
}

function buildWebSiteNode() {
  return {
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: SITE_NAME,
    alternateName: BRAND_NAME,
    description:
      "Official website of POKHAR Roasted Makhana — hand-harvested Mithila fox nuts from Bihar, slow-roasted in olive oil across four clean flavours.",
    inLanguage: "en-IN",
    publisher: { "@id": `${SITE_URL}/#organization` },
  };
}

function buildBreadcrumbNode(items: Array<{ name: string; path: string }>, pageUrl: string) {
  return {
    "@type": "BreadcrumbList",
    "@id": `${pageUrl}#breadcrumb`,
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

function parseNetWeightGrams(netWeight: string): number | undefined {
  const match = netWeight.match(/([\d.]+)\s*g/i);
  return match ? Number(match[1]) : undefined;
}

function normalizeNutrient(value: string): string {
  return value.replace(/\bKcal\b/i, "kcal").trim();
}

export function buildProductNode(product: FlavourProduct): Record<string, unknown> {
  const productUrl = `${SITE_URL}/flavours#${product.id}`;
  const productImage = absoluteUrl(getWebpSrc(product.image));
  const weightGrams = parseNetWeightGrams(product.netWeight);

  const additionalProperty: Array<Record<string, unknown>> = [
    { "@type": "PropertyValue", name: "Origin", value: "Mithila Wetlands, Bihar, India" },
    { "@type": "PropertyValue", name: "Botanical Name", value: "Euryale ferox" },
    { "@type": "PropertyValue", name: "Dietary Preference", value: "100% Vegetarian" },
    { "@type": "PropertyValue", name: "Tasting Notes", value: product.tastingNotes },
    { "@type": "PropertyValue", name: "Serving Pairing", value: product.pairing },
  ];

  if (product.ingredients) {
    additionalProperty.push({
      "@type": "PropertyValue",
      name: "Ingredients",
      value: product.ingredients,
    });
  }

  if (product.allergenAdvice) {
    additionalProperty.push({
      "@type": "PropertyValue",
      name: "Allergen Advice",
      value: product.allergenAdvice,
    });
  }

  const node: Record<string, unknown> = {
    "@type": "Product",
    "@id": productUrl,
    name: `POKHAR ${product.name} Roasted Makhana`,
    alternateName: product.shortName,
    description: `${product.tagline}. ${product.description}`,
    category: "Roasted Fox Nuts / Makhana",
    image: [productImage],
    url: productUrl,
    sku: `POKHAR-${product.id.toUpperCase()}`,
    brand: { "@type": "Brand", name: BRAND_NAME },
    manufacturer: { "@id": `${SITE_URL}/#organization` },
    countryOfOrigin: { "@type": "Country", name: "India" },
    suitableForDiet: ["https://schema.org/VegetarianDiet"],
    additionalProperty,
  };

  if (weightGrams !== undefined) {
    node.weight = {
      "@type": "QuantitativeValue",
      value: weightGrams,
      unitCode: "GRM",
      unitText: "g",
    };
  }

  if (product.nutritionPer100g) {
    const n = product.nutritionPer100g;
    node.nutrition = {
      "@type": "NutritionInformation",
      servingSize: "100 g",
      calories: normalizeNutrient(n.energy),
      proteinContent: normalizeNutrient(n.protein),
      fiberContent: normalizeNutrient(n.fibre),
      carbohydrateContent: normalizeNutrient(n.carbohydrate),
      fatContent: normalizeNutrient(n.fat),
      unsaturatedFatContent: normalizeNutrient(n.unsaturatedFat),
      transFatContent: normalizeNutrient(n.transFat),
      cholesterolContent: normalizeNutrient(n.cholesterol),
      sodiumContent: normalizeNutrient(n.sodium),
    };
  }

  return node;
}

function buildProductListNode(pageUrl: string) {
  return {
    "@type": "ItemList",
    "@id": `${pageUrl}#product-range`,
    name: "POKHAR Roasted Makhana Product Range",
    numberOfItems: KOSHI_PRODUCTS.length,
    itemListElement: KOSHI_PRODUCTS.map((product, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: { "@id": `${SITE_URL}/flavours#${product.id}` },
    })),
  };
}

function buildVideoNode(video: (typeof BRAND_VIDEOS)[number]) {
  return {
    "@type": "VideoObject",
    "@id": `${SITE_URL}${video.pagePath}#video-${video.id}`,
    name: video.name,
    description: video.description,
    thumbnailUrl: [video.thumbnailUrl],
    contentUrl: video.contentUrl,
    duration: video.duration,
    uploadDate: video.uploadDate,
    inLanguage: "en-IN",
    publisher: { "@id": `${SITE_URL}/#organization` },
  };
}

function countBlogPostWords(post: BlogPost): number {
  const text = [
    post.title,
    post.excerpt,
    ...post.sections.flatMap((section) => [section.heading, ...section.paragraphs]),
  ].join(" ");
  return text.trim().split(/\s+/).filter(Boolean).length;
}

export function getHomeSeo(): PageSeoMeta {
  const pageUrl = `${SITE_URL}/`;
  return {
    title: "POKHAR Roasted Makhana — Slow-Roasted Fox Nuts from Bihar",
    description:
      "Hand-harvested Mithila makhana from Bihar, slow-roasted in olive oil across four clean flavours: Classic Salted, Peri Peri, Tangy Cheese, and Plain Makhana.",
    path: "/",
    markdownPath: getMarkdownPath("/"),
    image: DEFAULT_OG_IMAGE,
    imageWidth: DEFAULT_OG_IMAGE_WIDTH,
    imageHeight: DEFAULT_OG_IMAGE_HEIGHT,
    imageAlt: DEFAULT_OG_IMAGE_ALT,
    type: "website",
    keywords: [
      "POKHAR makhana",
      "roasted makhana Bihar",
      "Mithila makhana",
      "olive oil roasted fox nuts",
      "Euryale ferox",
      "healthy Indian snacks",
      "Classic Salted makhana",
      "Peri Peri makhana",
      "Tangy Cheese makhana",
      "Plain makhana",
    ],
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        buildOrganizationNode(),
        buildWebSiteNode(),
        {
          "@type": "WebPage",
          "@id": `${pageUrl}#webpage`,
          url: pageUrl,
          name: "POKHAR Roasted Makhana — Slow-Roasted Fox Nuts from Bihar",
          description:
            "Hand-harvested Mithila makhana from Bihar, slow-roasted in olive oil across four clean flavours: Classic Salted, Peri Peri, Tangy Cheese, and Plain Makhana.",
          inLanguage: "en-IN",
          isPartOf: { "@id": `${SITE_URL}/#website` },
          about: { "@id": `${SITE_URL}/#organization` },
          primaryImageOfPage: {
            "@type": "ImageObject",
            url: absoluteUrl(DEFAULT_OG_IMAGE),
            width: DEFAULT_OG_IMAGE_WIDTH,
            height: DEFAULT_OG_IMAGE_HEIGHT,
          },
          dateModified: SITE_LAST_MODIFIED,
          speakable: {
            "@type": "SpeakableSpecification",
            cssSelector: ["h1", "#origin-showcase-heading", "#landing-craft-heading"],
          },
        },
        buildProductListNode(pageUrl),
        ...KOSHI_PRODUCTS.map(buildProductNode),
        buildVideoNode(BRAND_VIDEOS[1]),
        buildVideoNode(BRAND_VIDEOS[2]),
      ],
    },
  };
}

export function getFlavoursSeo(): PageSeoMeta {
  const pageUrl = `${SITE_URL}/flavours`;
  return {
    title: "Our Range — Roasted Makhana Flavours & Nutrition Facts",
    description:
      "Explore all four POKHAR roasted makhana variants: Classic Salted (145 g), Peri Peri (145 g), Tangy Cheese (145 g), and Unflavoured Plain Makhana (200 g) with full nutrition and ingredients.",
    path: "/flavours",
    markdownPath: getMarkdownPath("/flavours"),
    image: "/images/pokhar-salted.webp",
    imageWidth: 640,
    imageHeight: 1009,
    imageAlt: "POKHAR Roasted Makhana jars — Classic Salted, Peri Peri, Tangy Cheese, and Plain Makhana",
    type: "website",
    keywords: [
      "POKHAR flavours",
      "makhana nutrition per 100g",
      "Classic Salted makhana 145g",
      "Peri Peri makhana 145g",
      "Tangy Cheese makhana 145g",
      "Unflavoured plain makhana 200g",
    ],
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        buildOrganizationNode(),
        buildWebSiteNode(),
        {
          "@type": "CollectionPage",
          "@id": `${pageUrl}#webpage`,
          url: pageUrl,
          name: "POKHAR Roasted Makhana Range & Nutrition Facts",
          description:
            "All four slow-roasted Mithila makhana variants by POKHAR with net weights, tasting notes, ingredients, allergen declarations, and per-100g nutrition facts.",
          inLanguage: "en-IN",
          isPartOf: { "@id": `${SITE_URL}/#website` },
          breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
          mainEntity: { "@id": `${pageUrl}#product-range` },
          dateModified: SITE_LAST_MODIFIED,
        },
        buildBreadcrumbNode(
          [
            { name: "Home", path: "/" },
            { name: "Our Range", path: "/flavours" },
          ],
          pageUrl
        ),
        buildProductListNode(pageUrl),
        ...KOSHI_PRODUCTS.map(buildProductNode),
      ],
    },
  };
}

export function getOurStorySeo(): PageSeoMeta {
  const pageUrl = `${SITE_URL}/our-story`;
  return {
    title: "Our Story — Mithila Wetland Origin & What Is Makhana",
    description:
      "Discover the Mithila heritage behind POKHAR: how Euryale ferox lotus seeds are hand-harvested in Bihar's wetlands and slow-roasted in small batches with olive oil.",
    path: "/our-story",
    markdownPath: getMarkdownPath("/our-story"),
    image: "/images/our-story.webp",
    imageWidth: 1152,
    imageHeight: 864,
    imageAlt: "Slow-roasted makhana paired with natural spices from Bihar",
    type: "website",
    keywords: [
      "what is makhana",
      "Euryale ferox origin",
      "Mithila wetland harvest",
      "Bihar fox nuts story",
      "POKHAR origin",
    ],
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        buildOrganizationNode(),
        buildWebSiteNode(),
        {
          "@type": "AboutPage",
          "@id": `${pageUrl}#webpage`,
          url: pageUrl,
          name: "Our Story — The Goodness of Bihar",
          description:
            "The origin and heritage of POKHAR Roasted Makhana from Bihar's Mithila wetlands, explaining what Euryale ferox makhana is and how it is slow-roasted.",
          inLanguage: "en-IN",
          isPartOf: { "@id": `${SITE_URL}/#website` },
          about: { "@id": `${SITE_URL}/#organization` },
          breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
          dateModified: SITE_LAST_MODIFIED,
          speakable: {
            "@type": "SpeakableSpecification",
            cssSelector: ["h1", "#craft h2", "#craft p"],
          },
        },
        buildBreadcrumbNode(
          [
            { name: "Home", path: "/" },
            { name: "Our Story", path: "/our-story" },
          ],
          pageUrl
        ),
        {
          "@type": "DefinedTerm",
          "@id": `${pageUrl}#makhana-term`,
          name: "Makhana",
          alternateName: ["Fox Nuts", "Popped Lotus Seeds", "Euryale ferox"],
          description:
            "Popped seeds of the Euryale ferox prickly water lily grown in the shallow wetland ponds of North Bihar's Mithila region. Farmers gather the dark seeds by hand, sun-dry them, pop them over heat, and slow-roast them in olive oil.",
          inDefinedTermSet: "Indian Traditional Agricultural Produce",
        },
        buildVideoNode(BRAND_VIDEOS[0]),
      ],
    },
  };
}

export function getProcessSeo(): PageSeoMeta {
  const pageUrl = `${SITE_URL}/process`;
  return {
    title: "From Farm to Pack — How POKHAR Makhana Is Made",
    description:
      "Follow POKHAR's 4-step makhana process from underwater wetland harvest in Mithila, Bihar, to sun-drying, hand-popping, olive oil slow-roasting, and airtight jar packing.",
    path: "/process",
    markdownPath: getMarkdownPath("/process"),
    image: "/images/mithila-orchards.webp",
    imageWidth: 1152,
    imageHeight: 676,
    imageAlt: "Traditional makhana harvesting process in Mithila ponds, Bihar",
    type: "website",
    keywords: [
      "how makhana is made",
      "makhana processing steps",
      "from farm to pack makhana",
      "slow-roasted makhana olive oil",
    ],
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        buildOrganizationNode(),
        buildWebSiteNode(),
        {
          "@type": "WebPage",
          "@id": `${pageUrl}#webpage`,
          url: pageUrl,
          name: "From Farm to Pack — How Makhana Is Made",
          description:
            "Step-by-step look at how POKHAR sources, sun-dries, pops, slow-roasts in olive oil, and packs Mithila makhana in airtight jars.",
          inLanguage: "en-IN",
          isPartOf: { "@id": `${SITE_URL}/#website` },
          breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
          mainEntity: { "@id": `${pageUrl}#howto` },
          dateModified: SITE_LAST_MODIFIED,
        },
        buildBreadcrumbNode(
          [
            { name: "Home", path: "/" },
            { name: "From Farm to Pack", path: "/process" },
          ],
          pageUrl
        ),
        {
          "@type": "HowTo",
          "@id": `${pageUrl}#howto`,
          name: "How POKHAR Roasted Makhana Is Made from Farm to Pack",
          description:
            "The four-stage process transforming underwater Euryale ferox lotus seeds from Bihar's Mithila ponds into crisp slow-roasted makhana.",
          image: absoluteUrl("/images/mithila-orchards.webp"),
          step: PROCESS_STEPS_SEO.map((step, index) => ({
            "@type": "HowToStep",
            position: index + 1,
            name: step.name,
            text: step.text,
          })),
        },
        buildVideoNode(BRAND_VIDEOS[2]),
      ],
    },
  };
}

export function getBlogSeo(): PageSeoMeta {
  const pageUrl = `${SITE_URL}/blog`;
  return {
    title: "POKHAR Journal — Bihar Makhana Harvest, Nutrition & Snacking",
    description:
      "Read stories on how Mithila makhana is harvested in Bihar, roasted makhana nutrition facts, and everyday ways to enjoy olive-oil roasted fox nuts.",
    path: "/blog",
    markdownPath: getMarkdownPath("/blog"),
    image: DEFAULT_OG_IMAGE,
    imageWidth: DEFAULT_OG_IMAGE_WIDTH,
    imageHeight: DEFAULT_OG_IMAGE_HEIGHT,
    imageAlt: DEFAULT_OG_IMAGE_ALT,
    type: "website",
    keywords: [
      "POKHAR Journal",
      "makhana blog",
      "makhana nutrition guide",
      "Mithila makhana harvest",
      "roasted fox nuts articles",
    ],
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        buildOrganizationNode(),
        buildWebSiteNode(),
        {
          "@type": "Blog",
          "@id": `${pageUrl}#blog`,
          name: "POKHAR Journal",
          description:
            "Stories on Bihar makhana harvesting, nutrition facts, storage, and slow-roasted fox nut flavours.",
          url: pageUrl,
          inLanguage: "en-IN",
          publisher: { "@id": `${SITE_URL}/#organization` },
          blogPost: BLOG_POSTS.map((post) => ({
            "@type": "BlogPosting",
            "@id": `${SITE_URL}/blog/${post.slug}#article`,
            headline: post.title,
            url: `${SITE_URL}/blog/${post.slug}`,
            datePublished: post.publishedAt,
            image: absoluteUrl(post.image),
            description: post.excerpt,
          })),
        },
        buildBreadcrumbNode(
          [
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" },
          ],
          pageUrl
        ),
      ],
    },
  };
}

export function getBlogPostSeo(post: BlogPost): PageSeoMeta {
  const path = `/blog/${post.slug}`;
  const pageUrl = absoluteUrl(path);
  const imageUrl = absoluteUrl(post.image);
  return {
    title: post.title,
    description: post.excerpt,
    path,
    markdownPath: getMarkdownPath(path),
    image: post.image,
    imageAlt: post.imageAlt,
    type: "article",
    keywords: post.keywords,
    publishedTime: post.publishedAt,
    modifiedTime: post.publishedAt,
    section: post.category,
    tags: post.keywords,
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        buildOrganizationNode(),
        buildWebSiteNode(),
        {
          "@type": "BlogPosting",
          "@id": `${pageUrl}#article`,
          mainEntityOfPage: {
            "@type": "WebPage",
            "@id": pageUrl,
          },
          headline: post.title,
          description: post.excerpt,
          image: [imageUrl],
          datePublished: post.publishedAt,
          dateModified: post.publishedAt,
          inLanguage: "en-IN",
          articleSection: post.category,
          keywords: post.keywords.join(", "),
          wordCount: countBlogPostWords(post),
          author: { "@id": `${SITE_URL}/#organization` },
          publisher: { "@id": `${SITE_URL}/#organization` },
          isPartOf: { "@id": `${SITE_URL}/blog#blog` },
          speakable: {
            "@type": "SpeakableSpecification",
            cssSelector: ["article h1", "article header p", "article h2"],
          },
        },
        buildBreadcrumbNode(
          [
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" },
            { name: post.title, path },
          ],
          pageUrl
        ),
      ],
    },
  };
}

export function getContactSeo(): PageSeoMeta {
  const pageUrl = `${SITE_URL}/contact`;
  return {
    title: "Contact POKHAR — Wholesale, Gifting & Stockist Inquiries",
    description:
      "Contact POKHAR Roasted Makhana for retail stockists, corporate and festive gifting, or nutrition inquiries. Sourced in Mithila, Bihar and stocked across Jharkhand (Ranchi, Dhanbad, Jamshedpur, Hazaribagh).",
    path: "/contact",
    markdownPath: getMarkdownPath("/contact"),
    image: DEFAULT_OG_IMAGE,
    imageWidth: DEFAULT_OG_IMAGE_WIDTH,
    imageHeight: DEFAULT_OG_IMAGE_HEIGHT,
    imageAlt: DEFAULT_OG_IMAGE_ALT,
    type: "website",
    keywords: [
      "contact POKHAR",
      "makhana wholesale India",
      "makhana corporate gifting",
      "POKHAR stockists Jharkhand",
    ],
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        buildOrganizationNode(),
        buildWebSiteNode(),
        {
          "@type": "ContactPage",
          "@id": `${pageUrl}#webpage`,
          url: pageUrl,
          name: "Contact POKHAR Roasted Makhana",
          description:
            "Get in touch with POKHAR for retail stockist partnerships, wholesale orders, corporate and festive gifting, or product questions.",
          inLanguage: "en-IN",
          isPartOf: { "@id": `${SITE_URL}/#website` },
          mainEntity: { "@id": `${SITE_URL}/#organization` },
          breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
          dateModified: SITE_LAST_MODIFIED,
        },
        buildBreadcrumbNode(
          [
            { name: "Home", path: "/" },
            { name: "Contact", path: "/contact" },
          ],
          pageUrl
        ),
      ],
    },
  };
}

export function getLoginSeo(): PageSeoMeta {
  return {
    title: "Account Sign In",
    description: "Sign in to manage your POKHAR Roasted Makhana account and preferences.",
    path: "/login",
    type: "website",
    robots: "noindex, follow",
  };
}

export function getRouteSeo(pathname: string): PageSeoMeta {
  const clean = pathname === "/" ? "/" : pathname.replace(/\/+$/, "");
  switch (clean) {
    case "/":
      return getHomeSeo();
    case "/flavours":
      return getFlavoursSeo();
    case "/our-story":
      return getOurStorySeo();
    case "/process":
      return getProcessSeo();
    case "/blog":
      return getBlogSeo();
    case "/contact":
      return getContactSeo();
    case "/login":
      return getLoginSeo();
    default: {
      if (clean.startsWith("/blog/")) {
        const slug = clean.slice("/blog/".length);
        const post = BLOG_POSTS.find((item) => item.slug === slug);
        if (post) return getBlogPostSeo(post);
      }
      return {
        ...getHomeSeo(),
        path: clean,
        robots: "noindex, follow",
      };
    }
  }
}
