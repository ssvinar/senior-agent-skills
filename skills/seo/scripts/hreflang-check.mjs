// hreflang across a whole site. node hreflang-check.mjs <sitemap-url>
// Checks: self link, absolute https URLs, valid codes, x-default, reciprocity, targets are
// canonical, 200 and indexable, sitemap alternates equal the HTML, language links in the body
// (<a hreflang>) only to versions the page declares.
import { attr, canonicalOf, decode, fetchPages, head, readSitemap, report, robotsOf, tags } from "./lib.mjs";

const sitemap = process.argv[2];
if (!sitemap) {
  console.error("usage: node hreflang-check.mjs <sitemap-url>");
  process.exit(2);
}
const CODE = /^([a-z]{2})(-[A-Za-z]{4})?(-[A-Z]{2})?$/i;
const BAD_REGION = /-(UK|EU|UN|419)$/i;
const norm = (u) => u.replace(/\/$/, "");

const listed = await readSitemap(sitemap);
const pages = await fetchPages(listed.keys());
const alternates = new Map();
for (const [url, p] of pages) {
  const alts = {};
  for (const t of tags(head(p.html), "link").filter((l) => /rel="alternate"/i.test(l) && /hreflang=/i.test(l))) {
    alts[attr(t, "hreflang")] = norm(decode(attr(t, "href")));
  }
  alternates.set(norm(url), alts);
}

const out = [];
const sameSet = (a, b) => JSON.stringify(Object.entries(a).sort()) === JSON.stringify(Object.entries(b).sort());
const pageOf = new Map([...pages].map(([u, p]) => [norm(u), p]));
const sitemapOf = new Map([...listed].map(([u, a]) => [norm(u), Object.fromEntries(Object.entries(a).map(([k, v]) => [k, norm(v)]))]));
for (const [url, alts] of alternates) {
  const p = pageOf.get(url);
  if (p.status !== 200) { out.push(`${url}: status ${p.status}`); continue; }
  const codes = Object.keys(alts);
  if (!codes.length) continue;
  if (!Object.values(alts).includes(url)) out.push(`${url}: does not list itself`);
  if (!alts["x-default"]) out.push(`${url}: no x-default`);
  for (const [code, target] of Object.entries(alts)) {
    if (!/^https:\/\//.test(target)) out.push(`${url}: ${code} not absolute https: ${target}`);
    if (code !== "x-default" && (!CODE.test(code) || BAD_REGION.test(code))) out.push(`${url}: invalid code ${code}`);
    if (code === "x-default" || target === url) continue;
    const back = alternates.get(target);
    if (!back) { out.push(`${url}: ${code} target not in sitemap: ${target}`); continue; }
    if (!Object.values(back).includes(url)) out.push(`${url}: ${code} target has no return link: ${target}`);
    const tp = pageOf.get(target);
    if (tp.status !== 200) out.push(`${url}: ${code} target status ${tp.status}: ${target}`);
    else {
      if (norm(canonicalOf(tp.html) ?? "") !== target) out.push(`${url}: ${code} target is not canonical: ${target}`);
      if (/noindex/i.test(robotsOf(tp.html))) out.push(`${url}: ${code} target is noindex: ${target}`);
    }
  }
  const sm = sitemapOf.get(url);
  if (Object.keys(sm).length && !sameSet(sm, alts)) out.push(`${url}: sitemap alternates differ from HTML`);
  const declared = new Set(Object.values(alts));
  const body = p.html.split(/<\/head>/i)[1] ?? "";
  for (const a of tags(body, "a").filter((t) => /hreflang=/i.test(t))) {
    const href = norm(new URL(decode(attr(a, "href") ?? ""), `${url}/`).href);
    if (!declared.has(href)) out.push(`${url}: language link to a version the page lacks: ${href}`);
  }
}
report(out);
