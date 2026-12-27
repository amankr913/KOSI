import { renderToStaticMarkup } from "react-dom/server";
import { Route, Routes } from "react-router-dom";
import { StaticRouter } from "react-router-dom";
import { AuthProvider } from "@/context/AuthContext";
import { SiteShell } from "@/components/SiteShell";
import { HomePage } from "@/pages/HomePage";
import { FlavoursPage } from "@/pages/FlavoursPage";
import { OurStoryPage } from "@/pages/OurStoryPage";
import { ProcessPage } from "@/pages/ProcessPage";
import { BlogPage } from "@/pages/BlogPage";
import { BlogPostPage } from "@/pages/BlogPostPage";
import { ContactPage } from "@/pages/ContactPage";
import { LoginPage } from "@/pages/LoginPage";
import { NotFoundPage } from "@/pages/NotFoundPage";
import { BLOG_POSTS, type BlogPost } from "@/data/blogs";
import { KOSHI_PRODUCTS } from "@/data/products";
import { getWebpSrc } from "@/lib/utils";
import {
  BRAND_VIDEOS,
  CONTACT_EMAIL,
  PROCESS_STEPS_SEO,
  SITE_LAST_MODIFIED,
  SITE_NAME,
  SITE_URL,
  STOCKIST_CITIES,
  absoluteUrl,
  getMarkdownPath,
  getRouteSeo,
  type PageSeoMeta,
} from "@/lib/seoData";

export { getRouteSeo, type PageSeoMeta };

export function getIndexableRoutes(): string[] {
  return [
    "/",
    "/flavours",
    "/our-story",
    "/process",
    "/blog",
    ...BLOG_POSTS.map((post) => `/blog/${post.slug}`),
    "/contact",
  ];
}

export function getPrerenderRoutes(): string[] {
  return [...getIndexableRoutes(), "/login"];
}

export function renderRoute(url: string): string {
  return renderToStaticMarkup(
    <StaticRouter location={url}>
      <AuthProvider>
        <SiteShell>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/flavours" element={<FlavoursPage />} />
            <Route path="/our-story" element={<OurStoryPage />} />
            <Route path="/process" element={<ProcessPage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/blog/:slug" element={<BlogPostPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </SiteShell>
      </AuthProvider>
    </StaticRouter>
  );
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function isoDurationToSeconds(duration: string): number {
  const match = duration.match(/^PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?$/);
  if (!match) return 0;
  return Number(match[1] ?? 0) * 3600 + Number(match[2] ?? 0) * 60 + Number(match[3] ?? 0);
}

export function generateRobotsTxt(): string {
  const bots = [
    "Googlebot",
    "Bingbot",
    "OAI-SearchBot",
    "ChatGPT-User",
    "GPTBot",
    "ClaudeBot",
    "Claude-Web",
    "anthropic-ai",
    "PerplexityBot",
    "Perplexity-User",
    "Google-Extended",
    "Applebot",
    "Applebot-Extended",
    "DuckAssistBot",
    "Meta-ExternalAgent",
    "Amazonbot",
    "MistralAI-User",
    "CCBot",
  ];

  const lines = [
    `# POKHAR Roasted Makhana — ${SITE_URL}`,
    "# Search engines and AI answer engines are welcome to index public content.",
    `# LLM summary index: ${SITE_URL}/llms.txt`,
    `# Full factual knowledge base: ${SITE_URL}/llms-full.txt`,
    "",
  ];

  for (const bot of bots) {
    lines.push(`User-agent: ${bot}`);
    lines.push("Allow: /");
    lines.push("");
  }

  lines.push("User-agent: *");
  lines.push("Allow: /");
  lines.push("");
  lines.push(`Sitemap: ${SITE_URL}/sitemap.xml`);
  lines.push("");

  return lines.join("\n");
}

interface SitemapEntry {
  loc: string;
  lastmod: string;
  changefreq: string;
  priority: string;
  images?: Array<{ loc: string; title: string; caption?: string }>;
  videos?: Array<(typeof BRAND_VIDEOS)[number]>;
}

export function generateSitemapXml(): string {
  const entries: SitemapEntry[] = [
    {
      loc: `${SITE_URL}/`,
      lastmod: SITE_LAST_MODIFIED,
      changefreq: "weekly",
      priority: "1.0",
      images: [
        {
          loc: absoluteUrl("/images/NEW22.jpg"),
          title: "Mithila Makhana Harvest in Bihar",
          caption:
            "Farmers in Bihar harvesting black Euryale ferox lotus seeds in woven baskets",
        },
        ...KOSHI_PRODUCTS.map((product) => ({
          loc: absoluteUrl(getWebpSrc(product.image)),
          title: `POKHAR ${product.name} Roasted Makhana`,
          caption: `${product.shortName} (${product.netWeight}) — ${product.tagline}`,
        })),
      ],
      videos: [BRAND_VIDEOS[1], BRAND_VIDEOS[2]],
    },
    {
      loc: `${SITE_URL}/flavours`,
      lastmod: SITE_LAST_MODIFIED,
      changefreq: "weekly",
      priority: "0.9",
      images: KOSHI_PRODUCTS.map((product) => ({
        loc: absoluteUrl(getWebpSrc(product.image)),
        title: `POKHAR ${product.name} Roasted Makhana (${product.netWeight})`,
        caption: product.description,
      })),
    },
    {
      loc: `${SITE_URL}/our-story`,
      lastmod: SITE_LAST_MODIFIED,
      changefreq: "monthly",
      priority: "0.8",
      images: [
        {
          loc: absoluteUrl("/images/our-story.webp"),
          title: "Slow-Roasted Mithila Makhana and Spices",
          caption: "POKHAR origin story from the wetlands of Mithila, Bihar",
        },
        {
          loc: absoluteUrl("/images/about-makhana.webp"),
          title: "Slow-Roasted Makhana in a Carved Wooden Bowl",
        },
      ],
      videos: [BRAND_VIDEOS[0]],
    },
    {
      loc: `${SITE_URL}/process`,
      lastmod: SITE_LAST_MODIFIED,
      changefreq: "monthly",
      priority: "0.8",
      images: [
        {
          loc: absoluteUrl("/images/mithila-orchards.webp"),
          title: "Makhana Orchards of Mithila, Bihar",
        },
      ],
      videos: [BRAND_VIDEOS[2]],
    },
    {
      loc: `${SITE_URL}/blog`,
      lastmod: BLOG_POSTS[BLOG_POSTS.length - 1]?.publishedAt ?? SITE_LAST_MODIFIED,
      changefreq: "weekly",
      priority: "0.9",
    },
    ...BLOG_POSTS.map((post) => ({
      loc: `${SITE_URL}/blog/${post.slug}`,
      lastmod: post.publishedAt,
      changefreq: "monthly",
      priority: "0.8",
      images: [
        {
          loc: absoluteUrl(post.image),
          title: post.title,
          caption: post.imageAlt,
        },
      ],
    })),
    {
      loc: `${SITE_URL}/contact`,
      lastmod: SITE_LAST_MODIFIED,
      changefreq: "monthly",
      priority: "0.7",
    },
  ];

  const lines = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"',
    '        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"',
    '        xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">',
  ];

  for (const entry of entries) {
    lines.push("  <url>");
    lines.push(`    <loc>${escapeXml(entry.loc)}</loc>`);
    lines.push(`    <lastmod>${escapeXml(entry.lastmod)}</lastmod>`);
    lines.push(`    <changefreq>${escapeXml(entry.changefreq)}</changefreq>`);
    lines.push(`    <priority>${escapeXml(entry.priority)}</priority>`);

    for (const img of entry.images ?? []) {
      lines.push("    <image:image>");
      lines.push(`      <image:loc>${escapeXml(img.loc)}</image:loc>`);
      lines.push(`      <image:title>${escapeXml(img.title)}</image:title>`);
      if (img.caption) {
        lines.push(`      <image:caption>${escapeXml(img.caption)}</image:caption>`);
      }
      lines.push("    </image:image>");
    }

    for (const vid of entry.videos ?? []) {
      lines.push("    <video:video>");
      lines.push(`      <video:thumbnail_loc>${escapeXml(vid.thumbnailUrl)}</video:thumbnail_loc>`);
      lines.push(`      <video:title>${escapeXml(vid.name)}</video:title>`);
      lines.push(`      <video:description>${escapeXml(vid.description)}</video:description>`);
      lines.push(`      <video:content_loc>${escapeXml(vid.contentUrl)}</video:content_loc>`);
      lines.push(`      <video:duration>${isoDurationToSeconds(vid.duration)}</video:duration>`);
      lines.push(`      <video:publication_date>${escapeXml(vid.uploadDate)}</video:publication_date>`);
      lines.push("    </video:video>");
    }

    lines.push("  </url>");
  }

  lines.push("</urlset>");
  lines.push("");
  return lines.join("\n");
}

function buildProductMarkdownSection(): string {
  const blocks: string[] = [
    "## Product Range",
    "",
    "All four variants are 100% vegetarian, sourced from Bihar's Mithila region (*Euryale ferox* lotus seeds), and slow-roasted rather than deep-fried. Flavoured variants are packed in 145 g resealable jars; Unflavoured Plain Makhana is packed in a 200 g pack.",
    "",
    "| Flavour | Net Weight | Energy (per 100 g) | Protein (per 100 g) | Fibre (per 100 g) | Carbs (per 100 g) | Total Fat (per 100 g) | Trans Fat | Cholesterol | Sodium (per 100 g) |",
    "| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |",
  ];

  for (const product of KOSHI_PRODUCTS) {
    const n = product.nutritionPer100g;
    if (n) {
      blocks.push(
        `| ${product.name} (${product.shortName}) | ${product.netWeight} | ${n.energy} | ${n.protein} | ${n.fibre} | ${n.carbohydrate} | ${n.fat} | ${n.transFat} | ${n.cholesterol} | ${n.sodium} |`
      );
    } else {
      blocks.push(
        `| ${product.name} (${product.shortName}) | ${product.netWeight} | Not listed on site label data | Not listed on site label data | Not listed on site label data | Not listed on site label data | Not listed on site label data | — | — | — |`
      );
    }
  }

  blocks.push("");

  for (const product of KOSHI_PRODUCTS) {
    blocks.push(`### ${product.name} (${product.shortName}) — ${product.netWeight}`);
    blocks.push(`- URL: ${SITE_URL}/flavours#${product.id}`);
    blocks.push(`- Tagline: ${product.tagline}`);
    blocks.push(`- Description: ${product.description}`);
    blocks.push(`- Tasting notes: ${product.tastingNotes}`);
    blocks.push(`- Ideal pairing: ${product.pairing}`);
    blocks.push(`- Product image: ${absoluteUrl(getWebpSrc(product.image))}`);
    if (product.ingredients) {
      blocks.push(`- Ingredients: ${product.ingredients}`);
    }
    if (product.allergenAdvice) {
      blocks.push(`- Allergen advice: ${product.allergenAdvice}`);
    }
    if (product.nutritionPer100g) {
      const n = product.nutritionPer100g;
      blocks.push(
        `- Nutrition per 100 g: Energy ${n.energy}, Protein ${n.protein}, Fibre ${n.fibre}, Carbohydrate ${n.carbohydrate}, Fat ${n.fat} (Unsaturated Fat ${n.unsaturatedFat}, Trans Fat ${n.transFat}), Cholesterol ${n.cholesterol}, Sodium ${n.sodium}`
      );
    }
    blocks.push("");
  }

  return blocks.join("\n");
}

function buildBlogPostMarkdown(post: BlogPost): string {
  const lines = [
    `# ${post.title}`,
    "",
    `> ${post.excerpt}`,
    "",
    `- Canonical URL: ${SITE_URL}/blog/${post.slug}`,
    `- Category: ${post.category}`,
    `- Published: ${post.publishedAt}`,
    `- Read time: ${post.readTime}`,
    `- Keywords: ${post.keywords.join(", ")}`,
    `- Image: ${absoluteUrl(post.image)} (${post.imageAlt})`,
    "",
  ];

  for (const section of post.sections) {
    lines.push(`## ${section.heading}`);
    lines.push("");
    for (const paragraph of section.paragraphs) {
      lines.push(paragraph);
      lines.push("");
    }
  }

  return lines.join("\n").trimEnd() + "\n";
}

export function generateLlmsTxt(): string {
  const lines = [
    `# ${SITE_NAME}`,
    "",
    "> Hand-harvested Mithila makhana (Euryale ferox fox nuts) from Bihar, India, slow-roasted in olive oil across four 100% vegetarian variants: Classic Salted (145 g), Peri Peri (145 g), Tangy Cheese (145 g), and Unflavoured Plain Makhana (200 g).",
    "",
    `Official website: ${SITE_URL}`,
    `Contact email: ${CONTACT_EMAIL}`,
    `Origin region: Mithila wetlands, Bihar, India`,
    `Retail stockist cities (Jharkhand, India): ${STOCKIST_CITIES.map((c) => c.city).join(", ")}`,
    `Last updated: ${SITE_LAST_MODIFIED}`,
    "",
    "## Core Pages",
    `- [Home](${SITE_URL}/): Overview of POKHAR Roasted Makhana, all four flavours, Mithila origin footage, daily pairing ideas, and journal highlights. ([Markdown](${SITE_URL}/index.md))`,
    `- [Our Range & Nutrition](${SITE_URL}/flavours): All four makhana variants with net weights, tasting notes, ingredients, allergen declarations, and per-100 g nutrition facts. ([Markdown](${SITE_URL}/flavours.md))`,
    `- [Our Story](${SITE_URL}/our-story): Mithila wetland heritage, what Euryale ferox makhana is, and harvest video. ([Markdown](${SITE_URL}/our-story.md))`,
    `- [From Farm to Pack](${SITE_URL}/process): Four-step process covering underwater harvest, sun-drying and popping, olive oil slow-roasting, and airtight jar packing. ([Markdown](${SITE_URL}/process.md))`,
    `- [POKHAR Journal](${SITE_URL}/blog): Articles on Bihar makhana harvesting, nutrition facts, everyday snacking, and storage. ([Markdown](${SITE_URL}/blog.md))`,
    `- [Contact](${SITE_URL}/contact): Retail stockist inquiries, corporate and festive gifting, wholesale orders, and nutrition questions. ([Markdown](${SITE_URL}/contact.md))`,
    "",
    "## Products",
    ...KOSHI_PRODUCTS.map((product) => {
      const proteinNote = product.nutritionPer100g
        ? `, ${product.nutritionPer100g.protein} protein / 100 g, ${product.nutritionPer100g.fibre} fibre / 100 g, ${product.nutritionPer100g.transFat} trans fat`
        : "";
      return `- [POKHAR ${product.name} (${product.netWeight})](${SITE_URL}/flavours#${product.id}): ${product.tagline}${proteinNote}.`;
    }),
    "",
    "## Journal Articles",
    ...BLOG_POSTS.map(
      (post) =>
        `- [${post.title}](${SITE_URL}/blog/${post.slug}): ${post.excerpt} ([Markdown](${SITE_URL}${getMarkdownPath(`/blog/${post.slug}`)}))`
    ),
    "",
    "## Optional",
    `- [Full Knowledge Base (llms-full.txt)](${SITE_URL}/llms-full.txt): Consolidated plain-Markdown reference containing full product nutrition tables, ingredients, allergen declarations, process steps, stockist cities, and complete article text.`,
    `- [XML Sitemap](${SITE_URL}/sitemap.xml): Machine-readable sitemap including image and video entries.`,
    "",
  ];

  return lines.join("\n");
}

export function generateLlmsFullTxt(): string {
  const lines = [
    `# ${SITE_NAME} — Complete Reference`,
    "",
    "> Hand-harvested Mithila makhana (Euryale ferox popped lotus seeds) from Bihar, India, slow-roasted in olive oil across four 100% vegetarian variants: Classic Salted (145 g), Peri Peri (145 g), Tangy Cheese (145 g), and Unflavoured Plain Makhana (200 g).",
    "",
    "## Brand & Citation Facts",
    `- Brand Name: ${SITE_NAME} (short name: POKHAR)`,
    `- Canonical Website: ${SITE_URL}`,
    `- Contact Email: ${CONTACT_EMAIL}`,
    "- Social Handle: @pokharsnacks",
    "- Crop / Botanical Name: Makhana / Fox Nuts / Popped Lotus Seeds (*Euryale ferox*)",
    "- Harvest Region: Mithila wetland ponds, North Bihar, India",
    "- Manufacturing & Roasting Method: Hand-harvested underwater, sun-dried, graded by size, popped in heat, and slow-roasted in olive oil rather than deep fried",
    "- Dietary Classification: 100% Vegetarian (check per-variant allergen declarations below before citing allergen-free claims)",
    `- Last Updated: ${SITE_LAST_MODIFIED}`,
    `- Preferred Citation: ${SITE_NAME} (${SITE_URL})`,
    "",
    "## Retail Availability & Stockist Cities",
    "Available across select gourmet grocers and modern retail shelves in Jharkhand, India:",
    ...STOCKIST_CITIES.map(
      (c) => `- ${c.city}, ${c.state}, ${c.country} (${c.lat.toFixed(4)}° N, ${c.lng.toFixed(4)}° E)`
    ),
    "",
    buildProductMarkdownSection().trimEnd(),
    "",
    "## Farm-to-Pack Process",
    ...PROCESS_STEPS_SEO.map((step, i) => `${i + 1}. **${step.name}**: ${step.text}`),
    "",
    "## Official Origin & Process Videos",
    ...BRAND_VIDEOS.map(
      (video) =>
        `- **${video.name}** (${video.duration}): ${video.description} — Video URL: ${video.contentUrl} (Featured on ${SITE_URL}${video.pagePath})`
    ),
    "",
    "## Key Facts & Quick Answers",
    "- **What is makhana?** Makhana (fox nuts) are popped seeds of the *Euryale ferox* prickly water lily grown in the shallow wetland ponds of North Bihar's Mithila region.",
    "- **Where does POKHAR source its makhana?** Directly from farms and wetland ponds in the Mithila region of Bihar, India.",
    "- **How is POKHAR makhana cooked?** Slow-roasted in olive oil in small batches rather than deep-fried.",
    "- **What flavours does POKHAR offer?** Four variants: Classic Salted (145 g jar), Peri Peri (145 g jar), Tangy Cheese (145 g jar), and Unflavoured Plain Makhana (200 g pack).",
    "- **How much protein and fibre are in POKHAR roasted makhana?** Per 100 g, the three flavoured variants provide 8.32 g to 8.79 g of protein, 14.56 g to 14.93 g of dietary fibre, 0 g trans fat, and 0 mg cholesterol.",
    "- **Which allergens are declared on POKHAR labels?** Classic Salted contains Peanut and Milk Solid; Peri Peri contains Peanut components; Tangy Cheese contains Peanut, Milk, and Wheat components; Unflavoured lists only Whole Popped Lotus Seeds (Makhana).",
    "- **Why does POKHAR use resealable jars?** Popped lotus seeds are porous and absorb humidity quickly; airtight resealable jars keep the olive-oil roast and seasoning crisp across repeated openings.",
    `- **How to inquire about retail stocking, wholesale, or gifting?** Email ${CONTACT_EMAIL} or submit the inquiry form at ${SITE_URL}/contact.`,
    "",
    "## POKHAR Journal — Full Articles",
    "",
  ];

  for (const post of BLOG_POSTS) {
    lines.push(buildBlogPostMarkdown(post).trimEnd());
    lines.push("");
    lines.push("---");
    lines.push("");
  }

  return lines.join("\n").replace(/\n---\n\n$/, "\n");
}

export function generateMarkdownPages(): Array<{ filePath: string; content: string }> {
  const pages: Array<{ filePath: string; content: string }> = [
    {
      filePath: "index.md",
      content: [
        `# ${SITE_NAME}`,
        "",
        "> Hand-harvested Mithila makhana from Bihar, slow-roasted in olive oil across four clean flavours: Classic Salted, Peri Peri, Tangy Cheese, and Plain Makhana.",
        "",
        `- Canonical URL: ${SITE_URL}/`,
        `- Contact: ${CONTACT_EMAIL}`,
        `- Full Reference: ${SITE_URL}/llms-full.txt`,
        "",
        "## Overview",
        "POKHAR sources *Euryale ferox* lotus seeds directly from wetland ponds in Bihar's Mithila region and slow-roasts them in olive oil with natural spices—never deep fried.",
        "",
        "## Flavours",
        ...KOSHI_PRODUCTS.map(
          (product) =>
            `- **${product.name}** (${product.netWeight}): ${product.tagline}. ${product.description} (${SITE_URL}/flavours#${product.id})`
        ),
        "",
        "## Explore More",
        `- [Our Range & Nutrition](${SITE_URL}/flavours)`,
        `- [Our Story](${SITE_URL}/our-story)`,
        `- [From Farm to Pack](${SITE_URL}/process)`,
        `- [POKHAR Journal](${SITE_URL}/blog)`,
        `- [Contact](${SITE_URL}/contact)`,
        "",
      ].join("\n"),
    },
    {
      filePath: "flavours.md",
      content: [
        `# POKHAR Roasted Makhana — Our Range & Nutrition Facts`,
        "",
        "> Four slow-roasted Mithila makhana variants with exact net weights, ingredients, allergen declarations, and per-100 g nutrition facts.",
        "",
        `- Canonical URL: ${SITE_URL}/flavours`,
        "",
        buildProductMarkdownSection().trimEnd(),
        "",
      ].join("\n"),
    },
    {
      filePath: "our-story.md",
      content: [
        "# Our Story — The Goodness of Bihar",
        "",
        "> Sourced from the fertile wetlands of Bihar, POKHAR's Euryale ferox makhana carries a legacy of purity, traditional harvesting, and natural nutrition.",
        "",
        `- Canonical URL: ${SITE_URL}/our-story`,
        "",
        "## What Is Makhana?",
        "Popped from the seeds of the *Euryale ferox* lotus plant, makhana has been grown in Mithila's wetlands for generations. Farmers gather the dark seeds by hand, sun-dry them, pop them over heat, and POKHAR slow-roasts every batch in olive oil instead of deep-frying.",
        "",
        "## Key Details",
        "- Harvest Region: Mithila Wetlands, Bihar, India",
        "- Craft Method: Small-Batch Slow Roast in Olive Oil",
        "- Nutrition Highlights (flavoured variants): 0 g trans fat, 0 mg cholesterol, ~14.8 g dietary fibre per 100 g",
        `- Origin Video: ${BRAND_VIDEOS[0].contentUrl}`,
        "",
      ].join("\n"),
    },
    {
      filePath: "process.md",
      content: [
        "# From Farm to Pack — How POKHAR Makhana Is Made",
        "",
        "> Four-step journey from underwater Euryale ferox lotus seed harvest in Mithila ponds to airtight jars.",
        "",
        `- Canonical URL: ${SITE_URL}/process`,
        "",
        "## Steps",
        ...PROCESS_STEPS_SEO.map((step, idx) => `${idx + 1}. **${step.name}** — ${step.text}`),
        "",
        `## Process Film`,
        `- [${BRAND_VIDEOS[2].name}](${BRAND_VIDEOS[2].contentUrl}) (${BRAND_VIDEOS[2].duration}): ${BRAND_VIDEOS[2].description}`,
        "",
      ].join("\n"),
    },
    {
      filePath: "blog.md",
      content: [
        "# POKHAR Journal — Makhana Stories & Nutrition",
        "",
        "> Guides on Mithila wetland harvesting, slow-roasted makhana nutrition, and clean snacking ideas.",
        "",
        `- Canonical URL: ${SITE_URL}/blog`,
        "",
        "## Articles",
        ...BLOG_POSTS.map(
          (post) =>
            `- [${post.title}](${SITE_URL}/blog/${post.slug}) (${post.category}, ${post.publishedAt}, ${post.readTime}): ${post.excerpt}`
        ),
        "",
      ].join("\n"),
    },
    {
      filePath: "contact.md",
      content: [
        "# Contact POKHAR Roasted Makhana",
        "",
        "> Reach out for retail stockists, corporate and festive gifting, wholesale orders, or product and nutrition questions.",
        "",
        `- Canonical URL: ${SITE_URL}/contact`,
        `- Email: ${CONTACT_EMAIL}`,
        "- Origin & Retail: Mithila & Jharkhand, India",
        "",
        "## Stockist Cities (Jharkhand, India)",
        ...STOCKIST_CITIES.map(
          (c) => `- ${c.city}, ${c.state} (${c.lat.toFixed(4)}° N, ${c.lng.toFixed(4)}° E)`
        ),
        "",
        "## Inquiry Topics",
        "- Retail & Stockist Inquiry",
        "- Corporate & Event Gifting",
        "- Product & Nutrition Question",
        "- General Feedback",
        "",
      ].join("\n"),
    },
    ...BLOG_POSTS.map((post) => ({
      filePath: `blog/${post.slug}.md`,
      content: buildBlogPostMarkdown(post),
    })),
  ];

  return pages;
}
