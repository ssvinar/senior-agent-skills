---
name: seo
description: "Search visibility built on Google's own documentation - planning a new site by its topic, auditing an existing site, titles and snippets, structured data, hreflang, sitemaps and robots, duplicates, Search Console monitoring and traffic drops, site moves. Use when building or auditing a site for search, planning SEO fixes, or reading a Google change."
---

# seo

Rules come from Google's documentation. Each rule carries a tag:

| Tag | Meaning |
|---|---|
| `[src: id]` | Google document; the id is a row in `SOURCES.md` |
| `[practice]` | our measured practice, not a Google rule |
| `[hypothesis]` | unproven; never presented as a rule |

A topic, feature or question not covered here: read the live Google document first (the `.md.txt` form of a `developers.google.com/search/docs` URL), never answer from memory. New rules enter with a source id.

## Modes

| Request | Mode |
|---|---|
| New site, new page type, new section | Build |
| Audit, "why no traffic", fix plan | Audit: [audit.md](references/audit.md) |
| Traffic change, Search Console data | [monitoring.md](references/monitoring.md) |
| Hosting, CDN, proxy or domain change | [site-move.md](references/site-move.md) |

## Build

1. Name the site's topic and its page types (list, item, article, local business page). Take the matching rows of [topics.md](references/topics.md): what Google shows for the topic, what it requires, what it forbids.
2. Build by [build.md](references/build.md); markup by [structured-data.md](references/structured-data.md); languages by [i18n.md](references/i18n.md); page templates by [dedup.md](references/dedup.md).
3. Before launch, run the scripts below on the staging sitemap; fix every finding.
4. Set up [monitoring.md](references/monitoring.md) on launch day.

## Scripts

Node 20+, no dependencies; each prints findings and exits 1 if any.

| Script | Checks |
|---|---|
| [hreflang-check.mjs](scripts/hreflang-check.mjs) `<sitemap>` | self link, reciprocity, canonical and indexable targets, codes, `x-default`, language links to versions the page lacks |
| [serp-width.mjs](scripts/serp-width.mjs) `<sitemap> <font.ttf>` | title and description width in pixels |
| [schema-text.mjs](scripts/schema-text.mjs) `<sitemap>` | JSON-LD values missing from the visible text |
| [gsc-vs-sitemap.mjs](scripts/gsc-vs-sitemap.mjs) `<pages.csv> <sitemap>` | URLs Google shows that the sitemap lacks |

## Owners elsewhere

Core Web Vitals targets and speed fixes: `react-performance`. Heading order: `accessibility` (no search effect, [build.md](references/build.md)). llms.txt, Markdown for agents, MCP: `landing-standard`. Long-form writing: `article-writing`.

## Severity

| Level | Findings |
|---|---|
| Critical | key pages not crawlable or indexable; markup against Google policy (manual action); hacked pages, malware, deceptive content |
| High | duplicate or template-only page clusters; wrong canonicals or hreflang; missing visible dates or previews on key types; broken redirects |
| Medium | titles or descriptions over the width; weak alt and anchors; orphan pages |

The levels are practice, ranked by what Google removes from results first.

## Finding format

```text
[SEVERITY] Title
Location: path/to/file.tsx:42 or URL
Google: what the document says [src: id]
Issue: what is wrong here, with the measurement
Fix: the exact change
```
