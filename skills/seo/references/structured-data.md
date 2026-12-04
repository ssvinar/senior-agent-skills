# Structured data

Which types fit a topic: [topics.md](topics.md). Rules for any type:

- Mark up only what the page shows; nothing hidden, foreign or unrelated. Passing the Rich Results Test does not make markup correct [src: g-sd-policies].
- A violation brings a manual action: the site loses rich results, rankings stay [src: g-sd-policies].
- Required properties complete; fewer recommended ones that are accurate beat many guessed ones; the most specific type [src: g-sd-policies].
- Nodes of one page linked by `@id`; the page's main entity is in the markup [src: g-sd-intro].
- JSON-LD in the server HTML, built from the same data as the visible text; product markup added by JavaScript is checked less often [src: g-sd-js].
- Ratings and reviews: about one specific item, visible on the page, written by the site's users. Never ratings collected from other sites; never reviews of the business on its own `LocalBusiness` or `Organization`, embedded Google Business reviews included; never on categories or lists [src: g-review-snippet].
- `Product` only on a single-product page [src: g-product-snippet].
- `Article`: `author` equals the visible byline, dates equal the visible dates [src: g-article, g-publication-dates].
- `BreadcrumbList` equals the visible trail [src: g-breadcrumb].
- `VideoObject`: `name`, `thumbnailUrl`, `uploadDate`, plus `embedUrl` or `contentUrl` [src: g-video-sd].
- Limited types: `Dataset`, `QAPage`, `VacationRental`, `Event`, carousel `ItemList` only where [topics.md](topics.md) says [src: g-sd-gallery].
- Generative AI search needs no special markup [src: g-ai-optimization]. Markup "for AI understanding" beyond Google's features: no evidence [hypothesis].

## Check

- Rich Results Test on one URL per page type; Search Console enhancement reports after deploy [src: g-sd-intro].
- After every deploy, compare markup values with the visible text on every sitemap URL: [schema-text.mjs](../scripts/schema-text.mjs) [practice].
- Measure the effect before and after by `searchAppearance` in the Search Console API [practice].
