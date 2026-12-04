// JSON-LD values that the visible page text does not contain. node schema-text.mjs <sitemap-url>
// Checks names, headlines, prices, ratings, review counts and phones: markup must describe
// what the page shows (Google structured data policies). Matching is loose; read each finding.
import { decode, fetchPages, readSitemap, report, visibleText } from "./lib.mjs";

const sitemap = process.argv[2];
if (!sitemap) {
  console.error("usage: node schema-text.mjs <sitemap-url>");
  process.exit(2);
}
const TEXT_KEYS = ["headline", "name"];
const NUMBER_KEYS = ["price", "lowPrice", "highPrice", "ratingValue", "reviewCount", "ratingCount", "telephone"];
const SKIP_TYPES = new Set(["WebSite", "WebPage", "ImageObject", "SearchAction", "EntryPoint", "Brand", "Language", "Country"]);

const norm = (s) => s.toLowerCase().replace(/\s+/g, " ").trim();
const digits = (s) => String(s).replace(/[^\d]/g, "");

function* walk(node, type = "") {
  if (Array.isArray(node)) { for (const n of node) yield* walk(n, type); return; }
  if (!node || typeof node !== "object") return;
  const own = [].concat(node["@type"] ?? type)[0] ?? "";
  for (const [k, v] of Object.entries(node)) {
    if (typeof v === "string" || typeof v === "number") yield { type: own, key: k, value: String(v) };
    else yield* walk(v, own);
  }
}

const urls = await readSitemap(sitemap);
const pages = await fetchPages(urls.keys());
const out = [];
for (const [url, p] of pages) {
  if (p.status !== 200) continue;
  const text = norm(visibleText(p.html));
  const textDigits = digits(text);
  for (const [, json] of p.html.matchAll(/<script[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)) {
    let data;
    try { data = JSON.parse(decode(json)); } catch { out.push(`${url}: invalid JSON-LD`); continue; }
    for (const { type, key, value } of walk(data)) {
      if (SKIP_TYPES.has(type)) continue;
      if (TEXT_KEYS.includes(key) && !text.includes(norm(value))) out.push(`${url}: ${type}.${key} not visible: ${value}`);
      if (NUMBER_KEYS.includes(key) && digits(value) && !textDigits.includes(digits(value))) out.push(`${url}: ${type}.${key} not visible: ${value}`);
    }
  }
}
report(out);
