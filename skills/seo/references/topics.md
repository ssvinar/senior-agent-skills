# What Google offers by site topic

Pick every row that matches the site. A topic not listed: open Google's feature gallery [src: g-sd-gallery] and the appearance docs, then add the row with its sources.

## Every site

- Site name in results: one `WebSite` node on the home page with `name` and `alternateName` [src: g-site-names].
- Favicon, breadcrumbs, organization details [src: g-favicon, g-breadcrumb, g-organization].
- Business data for maps and local results comes from the Business Profile and Merchant Center, not from the website [src: g-business-details].

## Topics

| Topic | Google shows | Mark up | Limits and bans |
|---|---|---|---|
| Local business, services, agency, clinic | local results, knowledge panel | most specific `LocalBusiness` subtype: address, geo, hours, phone [src: g-local-business] | no review stars from reviews about the business itself, including embedded Google Business reviews [src: g-review-snippet] |
| Real estate for sale, projects, listings | product snippet (price, stock) on the item page, images | `Product` + `Offer` on a single object or project page [src: g-product-snippet] | list, area and home pages are not products [src: g-product-snippet]; ratings only for that object from the site's own users [src: g-review-snippet] |
| Short-stay rentals | Google Vacation Rentals; beta list carousel in the EEA, Türkiye, South Africa | `VacationRental` only after partner onboarding: listing feed, nightly prices and availability, landing URL with dates, 5+ photos without watermarks [src: g-vacation-rental, g-vr-onboarding]; carousel `ItemList` on list pages after the interest form [src: g-carousels-beta] | not available by markup alone; long-term rentals follow the real-estate row |
| Shop with on-site checkout | merchant listings, Shopping | `Product` + `Offer` with shipping and returns, Merchant Center feed [src: g-merchant-listing] | without checkout: product snippet only [src: g-product-snippet] |
| Articles, guides, blog | title, date, image; Discover | `Article` with author and dates matching the page [src: g-article] | visible date and byline [src: g-publication-dates]; preview image at least 1200 px wide with `max-image-preview:large` [src: g-discover] |
| News publisher | Top stories, Google News | `NewsArticle`; news sitemap with the last two days [src: g-news-sitemap] | news sitemap only for news publishing |
| Product or place reviews | review snippet; reviews ranking system | `Review` of a specific item [src: g-review-snippet] | first-hand evidence: own photos, measurements, pros and cons [src: g-reviews-system] |
| Events | event results | `Event` [src: g-event] | open to the general public, with name, date and place; packages, discounts, coupons and opening hours are not events [src: g-event] |
| Jobs | job results | `JobPosting` [src: g-job-posting] | only on a page with a single job, not on job lists [src: g-job-posting] |
| Video | video results, key moments | `VideoObject`: `name`, `thumbnailUrl`, `uploadDate`, `embedUrl` or `contentUrl` [src: g-video-sd] | a click-to-load player needs this markup or Google finds no video [src: g-video] |
| Courses | course list (English) | `Course` + `ItemList` [src: g-course, g-carousel] | |
| Recipes, restaurants, films | host carousel | `ItemList` plus the item type [src: g-carousel] | carousel only for course, movie, recipe, restaurant [src: g-carousel] |
| Forums, user Q&A | discussions and forums | `DiscussionForumPosting`; `QAPage` [src: g-discussion-forum, g-qapage] | `QAPage` only where users answer [src: g-qapage]; moderation and `rel="ugc"` [src: g-prevent-abuse] |
| Software | app details | `SoftwareApplication` [src: g-software-app] | |
| Paywalled content | normal results | paywall markup [src: g-paywalled] | without it, text hidden from users but shown to Google can look like cloaking [src: g-paywalled] |
| Data publishing | Dataset Search | `Dataset` [src: g-dataset] | real datasets only; a table in an article is not one [src: g-dataset] |

## Retired

- FAQ rich results: no longer shown (deprecated May 2026, docs removed June 2026) [src: g-updates]. HowTo is absent from the gallery [src: g-sd-gallery]. Existing markup does no harm; do not add it for Google.
