# Duplicates and similar pages

- Google groups similar pages into a cluster and shows one; the rest stay out of the index ("crawled, not indexed", "discovered") or out of results. Not a penalty, but impressions split and crawling is wasted [src: g-canonicalization, g-ranking-systems].
- A cluster splits only when pages differ clearly and substantially; template pages that change only price and size count as duplicates [src: g-canonicalization].
- canonical, redirects and sitemaps are hints of falling strength; they add up [src: g-canonical].
- Usually at most two results per site for one query: two pages on one topic compete for those slots [src: g-ranking-systems].
- Translated main text is not a duplicate; a translated template around untranslated text is [src: g-canonicalization].

Do: every generated page carries content of its own (data, description, photos, plan, price in context); nothing to add means merge the pages or canonical to the main one; one topic, one page, with guide and news on one query linked and differentiated [src: g-canonicalization, g-ranking-systems].

Measure [practice]:
- Main text (`<main>`) of every page pair within a page type, 5-word shingles, against a baseline type with real text; a type far above the baseline is a duplicate cluster.
- `googleCanonical` against the declared canonical for every URL (URL Inspection API).
- Index status grouped by page type.
- Before release, a test or script on the shared-text ratio of template pages; never generate a page the database has no own content for.
