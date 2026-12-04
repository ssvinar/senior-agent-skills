# Audit

Go block by block in Google's order; a finding outside the current block is recorded with its block number and handled there. Per point: what Google says, why, how the site is, status. Rules themselves live in [build.md](build.md), [structured-data.md](structured-data.md), [i18n.md](i18n.md), [dedup.md](dedup.md), [monitoring.md](monitoring.md).

Method [practice]:
- Save the HTML of every sitemap URL once, fetched as the mobile Googlebot, and run every check on that set; no samples.
- A conclusion needs a measurement; reasoning alone produced false findings (scripts without word spaces, such as Thai, are measured in characters).
- Report in Google's structure, document by document, never regrouped.

| Block | Read | Checks that worked |
|---|---|---|
| 1. Essentials, spam | [src: g-essentials, g-spam] | status, `noindex`, canonical and title per URL; the same text for Googlebot, Chrome and a phone from Google (cloaking); doorway pages by pairwise comparison of list pages; outbound links by host and `rel`; index status of every URL by the URL Inspection API |
| 2. Fundamentals | [src: g-how-search-works, g-helpful-content, g-starter-guide, g-third-party-seo] | indexed with no impressions means a serving problem, not a technical one; visible byline against markup author; empty alt on content images; generic anchors; `dateModified` against real edits |
| 3. Generative AI | [src: g-ai-optimization, g-gen-ai-controls, g-gen-ai-content] | robots meta and `X-Robots-Tag` on every URL; AI content and translations reviewed by a person; topic duplicates by titles plus impressions |
| 4. Crawling | [src: g-robots, g-robots-spec, g-links-crawlable, g-url-structure, g-sitemaps, g-googlebot] | internal links from every page: orphans, empty anchors, links to redirects or to URLs outside the sitemap; URL variants (case, slash, `utm`) to their status; HTTP/2, compression, `ETag` and 304; `lastmod` spread by date |
| 5. Indexing | [src: g-canonical, g-canonicalization, g-mobile-first, g-javascript-seo, g-valid-metadata, g-redirects, g-http-status] | `googleCanonical` against declared canonical; URLs with impressions outside the sitemap followed to their final status; image-sitemap images present in the HTML; canonical and robots in `<head>` for bots and browsers; [dedup.md](dedup.md) |
| 6. Ranking | [src: g-ranking-systems, g-core-updates, g-reviews-system] | daily Search Console data around each update window; spikes split by page, query, country, device; link equity spread by internal links per page type |
| 7. Appearance | [src: g-title-link, g-snippet, g-publication-dates, g-images, g-discover, g-video, g-site-names, g-favicon, g-core-web-vitals] | title, description (pixel width), h1, `og:*`, `<time>`, images, video embeds from the saved HTML; Search Console by search type and `searchAppearance`; lab speed per page type, two runs |
| 8. Structured data | [src: g-sd-policies, g-sd-gallery, g-review-snippet, g-product-snippet] | every value of the markup present in the visible text; types against [topics.md](topics.md); value of each rich result by `searchAppearance` before deciding |
| 9. International | [src: g-international, g-hreflang, g-locale-adaptive] | [hreflang-check.mjs](../scripts/hreflang-check.mjs); script of the visible text against the URL language; responses for other `Accept-Language` and cookies |
| 10. Monitoring, security | [src: g-traffic-drops, g-ga-gsc, g-identify-traffic, g-prevent-malware, g-prevent-abuse] | 16-month daily series; clicks against analytics sessions; rank-tracker noise; redirects keep parameters; Safe Browsing of the domain and linked domains; Search Console pages against the sitemap |

Manual actions, security issues, crawl stats and the AI features setting are visible only in the Search Console interface: list them for the site owner [practice].
