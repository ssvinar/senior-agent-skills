// Title and meta description width in pixels for every sitemap URL.
// node serp-width.mjs <sitemap-url> <font.ttf> [fallback.ttf ...] [--title 600] [--desc 920]
// Font: Arial (arial.ttf) or its metric twin Liberation Sans; pass a fallback font for scripts
// Arial lacks (Thai, CJK). Widths use advance widths only, no kerning: a close estimate.
import { readFileSync } from "node:fs";
import { decode, fetchPages, head, readSitemap, report, tags, attr } from "./lib.mjs";

const args = process.argv.slice(2);
const opt = (name, dflt) => {
  const i = args.indexOf(`--${name}`);
  return i < 0 ? dflt : Number(args.splice(i, 2)[1]);
};
const LIMIT = { title: opt("title", 600), desc: opt("desc", 920) };
const [sitemap, ...fontFiles] = args;
if (!sitemap || !fontFiles.length) {
  console.error("usage: node serp-width.mjs <sitemap-url> <font.ttf> [fallback.ttf ...] [--title 600] [--desc 920]");
  process.exit(2);
}

// Minimal TrueType reader: unitsPerEm, cmap (formats 4 and 12), hmtx advances.
function loadFont(file) {
  const b = readFileSync(file);
  const table = {};
  for (let i = 0, n = b.readUInt16BE(4); i < n; i++) {
    const r = 12 + i * 16;
    table[b.toString("latin1", r, r + 4)] = b.readUInt32BE(r + 8);
  }
  const upem = b.readUInt16BE(table.head + 18);
  const nMetrics = b.readUInt16BE(table.hhea + 34);
  const advance = (g) => b.readUInt16BE(table.hmtx + 4 * Math.min(g, nMetrics - 1));
  const map = new Map();
  const cmap = table.cmap;
  const subs = [];
  for (let i = 0, n = b.readUInt16BE(cmap + 2); i < n; i++) subs.push(cmap + b.readUInt32BE(cmap + 8 + i * 8));
  for (const s of subs) {
    const format = b.readUInt16BE(s);
    if (format === 4) {
      const segX2 = b.readUInt16BE(s + 6);
      const ends = s + 14, starts = ends + segX2 + 2, deltas = starts + segX2, offs = deltas + segX2;
      for (let k = 0; k < segX2 / 2; k++) {
        const end = b.readUInt16BE(ends + 2 * k), start = b.readUInt16BE(starts + 2 * k);
        const delta = b.readInt16BE(deltas + 2 * k), ro = b.readUInt16BE(offs + 2 * k);
        for (let c = start; c <= end && c !== 0xffff; c++) {
          let g = ro ? b.readUInt16BE(offs + 2 * k + ro + 2 * (c - start)) : c;
          if (g) g = (g + (ro ? 0 : delta) + (ro ? delta : 0)) & 0xffff;
          if (g && !map.has(c)) map.set(c, g);
        }
      }
    } else if (format === 12) {
      for (let k = 0, n = b.readUInt32BE(s + 12); k < n; k++) {
        const r = s + 16 + k * 12;
        const start = b.readUInt32BE(r), end = b.readUInt32BE(r + 4), g0 = b.readUInt32BE(r + 8);
        for (let c = start; c <= end; c++) if (!map.has(c)) map.set(c, g0 + c - start);
      }
    }
  }
  return { upem, glyph: (cp) => map.get(cp), advance };
}

const fonts = fontFiles.map(loadFont);
const width = (text, size) => {
  let w = 0;
  for (const ch of text) {
    const cp = ch.codePointAt(0);
    const f = fonts.find((x) => x.glyph(cp)) ?? fonts[0];
    const g = f.glyph(cp) ?? 0;
    w += (f.advance(g) / f.upem) * size;
  }
  return Math.round(w);
};

const urls = await readSitemap(sitemap);
const pages = await fetchPages(urls.keys());
const out = [];
for (const [url, p] of pages) {
  if (p.status !== 200) continue;
  const h = head(p.html);
  const title = decode(h.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? "").trim();
  const meta = tags(h, "meta").find((m) => /name="description"/i.test(m));
  const desc = meta ? decode(attr(meta, "content") ?? "").trim() : "";
  const tw = width(title, 20), dw = width(desc, 14);
  if (!title) out.push(`${url}: no title`);
  else if (tw > LIMIT.title) out.push(`${url}: title ${tw} px > ${LIMIT.title}: ${title}`);
  if (!desc) out.push(`${url}: no description`);
  else if (dw > LIMIT.desc) out.push(`${url}: description ${dw} px > ${LIMIT.desc}`);
}
report(out);
