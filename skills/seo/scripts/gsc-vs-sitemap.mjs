// Pages Google shows that the sitemap lacks: old URLs, parameters, or pages someone else created.
// node gsc-vs-sitemap.mjs <pages.csv> <sitemap-url>
// pages.csv: Search Console export (Performance > Pages), first column is the URL.
import { readFileSync } from "node:fs";
import { fetchPages, readSitemap, report } from "./lib.mjs";

const [csv, sitemap] = process.argv.slice(2);
if (!csv || !sitemap) {
  console.error("usage: node gsc-vs-sitemap.mjs <pages.csv> <sitemap-url>");
  process.exit(2);
}
const norm = (u) => u.split("#")[0].replace(/\/$/, "");
const listed = new Set([...(await readSitemap(sitemap)).keys()].map(norm));
const shown = readFileSync(csv, "utf8")
  .split(/\r?\n/)
  .map((l) => l.split(",")[0].replace(/^"|"$/g, ""))
  .filter((u) => /^https?:\/\//.test(u));
const extra = [...new Set(shown.map(norm))].filter((u) => !listed.has(u));
const pages = await fetchPages(extra);
const out = [];
for (const [url, p] of pages) {
  const where = p.location ? ` -> ${p.location}` : "";
  out.push(`${url}: not in sitemap, status ${p.status}${where}`);
}
report(out);
