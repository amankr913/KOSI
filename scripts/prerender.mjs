import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { build } from "vite";
import react from "@vitejs/plugin-react";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const distDir = path.join(rootDir, "dist");
const publicDir = path.join(rootDir, "public");
const tempSsrDir = path.join(rootDir, ".prerender-tmp");

const SITE_URL = "https://www.pokhar.in";
const SITE_NAME = "POKHAR Roasted Makhana";

function escapeAttr(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function escapeText(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function absoluteUrl(input) {
  if (/^https?:\/\//i.test(input)) return input;
  return `${SITE_URL}${input.startsWith("/") ? input : `/${input}`}`;
}

function buildHeadBlock(meta) {
  const fullTitle = meta.title.includes("POKHAR")
    ? meta.title
    : `${meta.title} | ${SITE_NAME}`;
  const canonicalUrl = absoluteUrl(meta.path || "/");
  const imageUrl = absoluteUrl(meta.image || "/images/NEW22.jpg");
  const imageAlt =
    meta.imageAlt ||
    "Farmers in Mithila, Bihar harvesting Euryale ferox lotus seeds (makhana) in woven baskets";
  const robots =
    meta.robots ||
    "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";

  const tags = [
    "<!-- SEO:START -->",
    `<title>${escapeText(fullTitle)}</title>`,
    `<meta name="description" content="${escapeAttr(meta.description)}" />`,
    `<meta name="robots" content="${escapeAttr(robots)}" />`,
    `<meta name="googlebot" content="${escapeAttr(robots)}" />`,
    `<meta name="author" content="${escapeAttr(SITE_NAME)}" />`,
  ];

  if (meta.keywords?.length) {
    tags.push(`<meta name="keywords" content="${escapeAttr(meta.keywords.join(", "))}" />`);
  }

  tags.push(
    `<link rel="icon" type="image/svg+xml" href="/favicon.svg" />`,
    `<link rel="manifest" href="/site.webmanifest" />`,
    `<link rel="canonical" href="${escapeAttr(canonicalUrl)}" />`,
    `<link rel="describedby" type="text/plain" title="POKHAR LLM Context" href="${SITE_URL}/llms.txt" />`
  );

  if (meta.markdownPath && !robots.startsWith("noindex")) {
    tags.push(
      `<link rel="alternate" type="text/markdown" title="${escapeAttr(`${fullTitle} (Markdown)`)}" href="${escapeAttr(absoluteUrl(meta.markdownPath))}" />`
    );
  }

  tags.push(
    `<meta property="og:site_name" content="${escapeAttr(SITE_NAME)}" />`,
    `<meta property="og:locale" content="en_IN" />`,
    `<meta property="og:type" content="${escapeAttr(meta.type || "website")}" />`,
    `<meta property="og:title" content="${escapeAttr(fullTitle)}" />`,
    `<meta property="og:description" content="${escapeAttr(meta.description)}" />`,
    `<meta property="og:url" content="${escapeAttr(canonicalUrl)}" />`,
    `<meta property="og:image" content="${escapeAttr(imageUrl)}" />`,
    `<meta property="og:image:alt" content="${escapeAttr(imageAlt)}" />`
  );

  if (meta.imageWidth) {
    tags.push(`<meta property="og:image:width" content="${escapeAttr(meta.imageWidth)}" />`);
  }
  if (meta.imageHeight) {
    tags.push(`<meta property="og:image:height" content="${escapeAttr(meta.imageHeight)}" />`);
  }

  if (meta.type === "article") {
    if (meta.publishedTime) {
      tags.push(
        `<meta property="article:published_time" content="${escapeAttr(meta.publishedTime)}" />`
      );
    }
    if (meta.modifiedTime) {
      tags.push(
        `<meta property="article:modified_time" content="${escapeAttr(meta.modifiedTime)}" />`
      );
    }
    if (meta.section) {
      tags.push(`<meta property="article:section" content="${escapeAttr(meta.section)}" />`);
    }
    for (const tag of meta.tags || []) {
      tags.push(`<meta property="article:tag" content="${escapeAttr(tag)}" />`);
    }
  }

  tags.push(
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeAttr(fullTitle)}" />`,
    `<meta name="twitter:description" content="${escapeAttr(meta.description)}" />`,
    `<meta name="twitter:image" content="${escapeAttr(imageUrl)}" />`,
    `<meta name="twitter:image:alt" content="${escapeAttr(imageAlt)}" />`
  );

  if (meta.jsonLd) {
    const safeJson = JSON.stringify(meta.jsonLd).replace(/</g, "\\u003c");
    tags.push(`<script id="pokhar-json-ld" type="application/ld+json">${safeJson}</script>`);
  }

  tags.push("<!-- SEO:END -->");
  return tags.join("\n    ");
}

function writeFileEnsured(filePath, content) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, content, "utf8");
}

async function main() {
  const templatePath = path.join(distDir, "index.html");
  if (!fs.existsSync(templatePath)) {
    throw new Error("dist/index.html not found. Run `vite build` before prerendering.");
  }
  const template = fs.readFileSync(templatePath, "utf8");

  if (!template.includes("<!-- SEO:START -->") || !template.includes("<!-- SEO:END -->")) {
    throw new Error("Missing <!-- SEO:START --> / <!-- SEO:END --> markers in dist/index.html");
  }

  try {
    await build({
      root: rootDir,
      configFile: false,
      plugins: [react()],
      logLevel: "warn",
      resolve: {
        alias: [
          {
            find: "@/lib/firebase",
            replacement: path.join(rootDir, "src/lib/firebase.server.ts"),
          },
          {
            find: "@",
            replacement: path.join(rootDir, "src"),
          },
        ],
      },
      build: {
        ssr: path.join(rootDir, "src/entry-prerender.tsx"),
        outDir: tempSsrDir,
        emptyOutDir: true,
        rollupOptions: {
          output: {
            entryFileNames: "entry-prerender.mjs",
          },
        },
      },
    });

    const entryUrl = pathToFileURL(path.join(tempSsrDir, "entry-prerender.mjs")).href;
    const mod = await import(entryUrl);

    const routes = mod.getPrerenderRoutes();
    for (const route of routes) {
      const meta = mod.getRouteSeo(route);
      const renderedHtml = mod.renderRoute(route);
      const headBlock = buildHeadBlock(meta);

      const pageHtml = template
        .replace(/<!-- SEO:START -->[\s\S]*?<!-- SEO:END -->/, headBlock)
        .replace('<div id="root"></div>', `<div id="root">${renderedHtml}</div>`);

      const outPath =
        route === "/"
          ? path.join(distDir, "index.html")
          : path.join(distDir, route.replace(/^\/+/, ""), "index.html");

      writeFileEnsured(outPath, pageHtml);
      console.log(`Prerendered ${route} -> ${path.relative(rootDir, outPath)}`);
    }

    const robotsTxt = mod.generateRobotsTxt();
    const sitemapXml = mod.generateSitemapXml();
    const llmsTxt = mod.generateLlmsTxt();
    const llmsFullTxt = mod.generateLlmsFullTxt();

    for (const dir of [distDir, publicDir]) {
      writeFileEnsured(path.join(dir, "robots.txt"), robotsTxt);
      writeFileEnsured(path.join(dir, "sitemap.xml"), sitemapXml);
      writeFileEnsured(path.join(dir, "llms.txt"), llmsTxt);
      writeFileEnsured(path.join(dir, "llms-full.txt"), llmsFullTxt);
    }

    const markdownPages = mod.generateMarkdownPages();
    for (const page of markdownPages) {
      writeFileEnsured(path.join(distDir, page.filePath), page.content);
      writeFileEnsured(path.join(publicDir, page.filePath), page.content);
    }

    console.log(
      `Generated robots.txt, sitemap.xml, llms.txt, llms-full.txt, and ${markdownPages.length} markdown mirrors.`
    );
  } finally {
    fs.rmSync(tempSsrDir, { recursive: true, force: true });
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
