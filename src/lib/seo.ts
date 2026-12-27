import { useEffect } from "react";
import {
  DEFAULT_OG_IMAGE,
  DEFAULT_OG_IMAGE_ALT,
  SITE_NAME,
  absoluteUrl,
  getMarkdownPath,
  type PageSeoMeta,
} from "@/lib/seoData";

export type SeoOptions = PageSeoMeta;

function upsertMeta(attr: "name" | "property", key: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function removeMeta(attr: "name" | "property", key: string) {
  const el = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (el) el.remove();
}

function removeAllMeta(attr: "name" | "property", key: string) {
  document.querySelectorAll<HTMLMetaElement>(`meta[${attr}="${key}"]`).forEach((el) => el.remove());
}

function upsertLink(rel: string, href: string, extra?: Record<string, string>) {
  const selector = extra?.type
    ? `link[rel="${rel}"][type="${extra.type}"]`
    : `link[rel="${rel}"]`;
  let el = document.querySelector<HTMLLinkElement>(selector);
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", rel);
    if (extra) {
      for (const [k, v] of Object.entries(extra)) {
        el.setAttribute(k, v);
      }
    }
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

export function useSeo({
  title,
  description,
  path = "/",
  markdownPath,
  image = DEFAULT_OG_IMAGE,
  imageWidth,
  imageHeight,
  imageAlt = DEFAULT_OG_IMAGE_ALT,
  type = "website",
  robots = "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
  keywords,
  publishedTime,
  modifiedTime,
  section,
  tags,
  jsonLd,
}: SeoOptions) {
  const serializedJsonLd = jsonLd ? JSON.stringify(jsonLd) : "";
  const serializedKeywords = keywords?.join(", ") ?? "";
  const serializedTags = tags?.join("|") ?? "";

  useEffect(() => {
    const fullTitle = title.includes("POKHAR") ? title : `${title} | ${SITE_NAME}`;
    const canonicalUrl = absoluteUrl(path);
    const imageUrl = absoluteUrl(image);
    const resolvedMarkdownPath = markdownPath ?? (robots.startsWith("noindex") ? undefined : getMarkdownPath(path));

    document.title = fullTitle;
    upsertMeta("name", "description", description);
    upsertMeta("name", "robots", robots);
    upsertMeta("name", "googlebot", robots);
    upsertMeta("name", "author", SITE_NAME);

    if (serializedKeywords) {
      upsertMeta("name", "keywords", serializedKeywords);
    } else {
      removeMeta("name", "keywords");
    }

    // Open Graph
    upsertMeta("property", "og:site_name", SITE_NAME);
    upsertMeta("property", "og:locale", "en_IN");
    upsertMeta("property", "og:title", fullTitle);
    upsertMeta("property", "og:description", description);
    upsertMeta("property", "og:type", type);
    upsertMeta("property", "og:url", canonicalUrl);
    upsertMeta("property", "og:image", imageUrl);
    upsertMeta("property", "og:image:alt", imageAlt);
    if (imageWidth) {
      upsertMeta("property", "og:image:width", String(imageWidth));
    } else {
      removeMeta("property", "og:image:width");
    }
    if (imageHeight) {
      upsertMeta("property", "og:image:height", String(imageHeight));
    } else {
      removeMeta("property", "og:image:height");
    }

    // Twitter Cards
    upsertMeta("name", "twitter:card", "summary_large_image");
    upsertMeta("name", "twitter:title", fullTitle);
    upsertMeta("name", "twitter:description", description);
    upsertMeta("name", "twitter:image", imageUrl);
    upsertMeta("name", "twitter:image:alt", imageAlt);

    // Article meta tags
    removeAllMeta("property", "article:tag");
    if (type === "article") {
      if (publishedTime) upsertMeta("property", "article:published_time", publishedTime);
      else removeMeta("property", "article:published_time");
      if (modifiedTime) upsertMeta("property", "article:modified_time", modifiedTime);
      else removeMeta("property", "article:modified_time");
      if (section) upsertMeta("property", "article:section", section);
      else removeMeta("property", "article:section");
      if (serializedTags) {
        for (const tag of serializedTags.split("|").filter(Boolean)) {
          const el = document.createElement("meta");
          el.setAttribute("property", "article:tag");
          el.setAttribute("content", tag);
          document.head.appendChild(el);
        }
      }
    } else {
      removeMeta("property", "article:published_time");
      removeMeta("property", "article:modified_time");
      removeMeta("property", "article:section");
    }

    // Canonical & alternate markdown mirror
    upsertLink("canonical", canonicalUrl);
    if (resolvedMarkdownPath) {
      upsertLink("alternate", absoluteUrl(resolvedMarkdownPath), {
        type: "text/markdown",
        title: `${fullTitle} (Markdown)`,
      });
    } else {
      document.querySelector('link[rel="alternate"][type="text/markdown"]')?.remove();
    }

    // JSON-LD structured data
    const scriptId = "pokhar-json-ld";
    const existingScript = document.getElementById(scriptId);
    if (serializedJsonLd) {
      const script = existingScript || document.createElement("script");
      script.id = scriptId;
      script.setAttribute("type", "application/ld+json");
      script.textContent = serializedJsonLd;
      if (!existingScript) {
        document.head.appendChild(script);
      }
    } else if (existingScript) {
      existingScript.remove();
    }
  }, [
    title,
    description,
    path,
    markdownPath,
    image,
    imageWidth,
    imageHeight,
    imageAlt,
    type,
    robots,
    serializedKeywords,
    publishedTime,
    modifiedTime,
    section,
    serializedTags,
    serializedJsonLd,
  ]);
}
