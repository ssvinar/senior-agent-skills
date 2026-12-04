// Shared helpers for the seo scripts: sitemap reading, polite fetching, HTML text.
export const UA =
  "Mozilla/5.0 (Linux; Android 6.0.1; Nexus 5X Build/MMB29P) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)";

const ENT = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " " };
export const decode = (s) =>
  s
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&([a-z]+);/gi, (m, n) => ENT[n.toLowerCase()] ?? m);

// Every <loc> of a sitemap or sitemap index, plus xhtml:link alternates per URL.
export async function readSitemap(url) {
  const urls = new Map();
  const queue = [url];
  while (queue.length) {
    const xml = await (await fetch(queue.shift(), { headers: { "user-agent": UA } })).text();
    if (/<sitemapindex/i.test(xml)) {
      for (const m of xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)) queue.push(decode(m[1]));
      continue;
    }
    for (const [, block] of xml.matchAll(/<url>([\s\S]*?)<\/url>/g)) {
      const loc = decode(block.match(/<loc>\s*([^<\s]+)\s*<\/loc>/)[1]);
      const alts = {};
      for (const [tag] of block.matchAll(/<xhtml:link[^>]*>/g)) {
        const lang = tag.match(/hreflang="([^"]+)"/i)?.[1];
        const href = tag.match(/href="([^"]+)"/i)?.[1];
        if (lang && href) alts[lang] = decode(href);
      }
      urls.set(loc, alts);
    }
  }
  return urls;
}

// Fetch URLs with a small pool; returns Map url -> { status, location, html }.
export async function fetchPages(urls, { concurrency = 4 } = {}) {
  const out = new Map();
  const list = [...urls];
  let next = 0;
  async function worker() {
    while (next < list.length) {
      const u = list[next++];
      try {
        const r = await fetch(u, { headers: { "user-agent": UA }, redirect: "manual" });
        out.set(u, { status: r.status, location: r.headers.get("location"), html: r.status === 200 ? await r.text() : "" });
      } catch (e) {
        out.set(u, { status: 0, error: String(e), html: "" });
      }
    }
  }
  await Promise.all(Array.from({ length: concurrency }, worker));
  return out;
}

export const head = (html) => html.split(/<\/head>/i)[0];
export const attr = (tag, name) => tag.match(new RegExp(`\\b${name}="([^"]*)"`, "i"))?.[1];
export const tags = (html, name) => [...html.matchAll(new RegExp(`<${name}\\b[^>]*>`, "gi"))].map((m) => m[0]);
export const canonicalOf = (html) => {
  const t = tags(head(html), "link").find((l) => /rel="canonical"/i.test(l));
  return t ? decode(attr(t, "href")) : null;
};
export const robotsOf = (html) => {
  const t = tags(head(html), "meta").find((m) => /name="robots"/i.test(m));
  return t ? attr(t, "content") ?? "" : "";
};

// Visible text of the body: scripts, styles and tags removed, whitespace collapsed.
export const visibleText = (html) =>
  decode(
    (html.split(/<\/head>/i)[1] ?? html)
      .replace(/<(script|style|noscript|template)\b[\s\S]*?<\/\1>/gi, " ")
      .replace(/<[^>]+>/g, " "),
  )
    .replace(/\s+/g, " ")
    .trim();

export function report(findings) {
  for (const f of findings) console.log(f);
  console.log(`${findings.length} finding(s)`);
  process.exitCode = findings.length ? 1 : 0;
}
