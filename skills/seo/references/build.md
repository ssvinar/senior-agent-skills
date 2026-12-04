# Build checklist

Every item applies to any site. Next.js mechanics follow each block.

## Crawl and index

- Googlebot gets the page with status 200 and the indexable text in the server HTML [src: g-essentials].
- Links are `<a href>` with real URLs; buttons, `onclick` and `#` are not followed. Anchor text or a linked image's alt describes the target [src: g-links-crawlable].
- Pagination and "more" lists are linked pages (`?page=2`), not client-only loading [src: g-lazy-loading].
- `robots.txt` controls crawling, not indexing. To drop a page from results use `noindex` with crawling open; never block and `noindex` one URL [src: g-robots, g-block-indexing].
- Do not block resources needed to render (`/_next/` and alike) [src: g-javascript-seo].
- A `noindex` in the source HTML may stop rendering: never remove it with JavaScript [src: g-javascript-seo].
- A missing item returns 404 or 410; an empty page with 200 is a soft 404 [src: g-http-status].
- Mobile-first: the mobile page holds all content; content loaded only on click, swipe or typing is not seen. Galleries and accordions in the HTML, hidden by CSS, are fine [src: g-mobile-first, g-lazy-loading].
- Same content and no redirect by country, `Accept-Language` or cookie: Googlebot crawls mostly from the US without a language header [src: g-locale-adaptive].
- URLs: words in the audience's language, hyphens, consistent case, no endless parameters; filter combinations with no results return 404 [src: g-url-structure, g-faceted].
- One preferred URL form (protocol, host, trailing slash); the rest redirect permanently. Canonical: absolute, in `<head>`, equal to the sitemap and hreflang URL [src: g-canonical].
- `<head>` holds only `title`, `meta`, `link`, `script`, `style`, `base`, `noscript`, `template`; the first other element ends it for Google [src: g-valid-metadata].
- Sitemap: only canonical URLs with 200; `lastmod` is the last significant content change, else Google ignores it; `priority` and `changefreq` are ignored; 50,000 URLs or 50 MB per file [src: g-sitemaps].
- Redirects: 301 or 308 for permanent moves, kept at least a year; no chains (ideally at most 3); never many old URLs to the home page (soft 404) [src: g-redirects, g-site-move-new-urls].
- IndexNow pings Bing, Yandex and others, not Google [practice].

Next.js: `notFound()` for an unknown slug or empty filter set; `lastmod` and `dateModified` from the content's edit field, never `updatedAt` of the row or the build time; one trailing-slash form; redirect map in one file with a test; bots get metadata in `<head>` (check `htmlLimitedBots` under streaming metadata) [practice].

## Titles, descriptions, dates

- A unique title per page that says what the page is about, in the page's language and script; brand short at the end; no repeated boilerplate; a year only when the content is updated with it [src: g-title-link].
- Width: title up to 600 px (Arial 20), description up to 920 px (Arial 14), checked in code: a unit test on the generator and the same check in every publishing path, including content APIs. Google cuts both to the device width; pixels are its character guidance made exact, since Cyrillic, Thai and other scripts run wider than Latin [src: g-title-link, g-snippet].
- A unique description per page; database pages build it from the page's own data in natural sentences, not keyword lists [src: g-snippet].
- "Read more" deep links need the text visible on load, not behind an expander [src: g-snippet].
- Articles show a labelled date ("Published", "Updated") equal to `datePublished` and `dateModified`; change `dateModified` only on a significant edit; few other dates on the page [src: g-publication-dates].
- Heading count and order do not affect search [src: g-starter-guide].

## Images and video

- Content images as `<img src>` (CSS backgrounds are not indexed), descriptive alt, related text nearby; empty alt only on decoration [src: g-images].
- Image sitemap for images Google cannot find in the HTML [src: g-image-sitemaps].
- Preview image per page (`og:image`, `primaryImageOfPage`): the page's own picture, not the logo, at least 1200 px wide, with `max-image-preview:large` [src: g-discover, g-images].
- `og:image` as JPG 1200x630: many link previews do not render AVIF or WebP [practice].
- A player loaded on click gets `VideoObject` [src: g-video].

## Site identity and experience

- Home page: one `WebSite` node with `name` and `alternateName` (add the lowercase domain); `Organization` with logo, legal name, contacts, `sameAs` [src: g-site-names, g-organization].
- Favicon: square, larger than 48 px, stable URL, crawlable [src: g-favicon].
- Core Web Vitals count from Chrome field data only; a small site may have none, then use lab runs. Targets: `react-performance` [src: g-core-web-vitals].
- No interstitials covering content; a cookie banner at the bottom is fine [src: g-interstitials].

## Content

- People-first, original, first-hand; topics on money, health, law or safety need accuracy that agrees with experts [src: g-helpful-content].
- A visible byline where readers expect one, linking to author details; the markup author equals the visible author; AI-written text is not attributed to a real expert; disclose AI use where readers would ask how a page was made [src: g-helpful-content, g-gen-ai-content].
- A human reviews everything AI produced before publishing: text, titles, descriptions, alt, markup, translations. AI images carry IPTC `DigitalSourceType` `trainedAlgorithmicMedia` [src: g-gen-ai-content].
- Do not move dates or mass-edit pages only to look fresh [src: g-helpful-content].
- One topic, one page; similar pages: [dedup.md](dedup.md) [src: g-ranking-systems].
- Ignore: meta keywords, keywords in the domain, word counts, duplicate-content "penalty" [src: g-starter-guide].
- Third-party SEO tools see no Google data; verify their claims against the docs and Search Console [src: g-third-party-seo].

## AI features

- AI Overviews and AI Mode use the normal index: indexed page plus allowed snippet. No llms.txt, chunking, rewriting for AI or special markup is needed for Google [src: g-ai-optimization].
- Controls: Search Console setting for AI features; `Google-Extended` in `robots.txt` for training and grounding in other Google AI products (not Search); `nosnippet`, `max-snippet`, `data-nosnippet` per page. Google does not read `Content-Signal` [src: g-gen-ai-controls].
- Default robots meta: `max-snippet:-1, max-image-preview:large` unless there is a reason [src: g-robots-meta].

## Links

- Paid and affiliate links `rel="sponsored"`, user links `rel="ugc"` [src: g-qualify-links].
- Partner links in a template on every page risk the link spam policy; editorial links in context are normal [src: g-spam].
- Strong pages link to pages that should rank, with descriptive anchors [src: g-starter-guide].

## Security

- Redirect targets from an allowlist (no open redirects); no executable downloads; third-party scripts and ads from known vendors; servers patched; logs watched [src: g-prevent-malware, g-social-engineering].
- User content: moderation, `noindex` until the author has a reputation, `rel="ugc"`, a challenge on sign-up [src: g-prevent-abuse].
