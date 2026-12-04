# Monitoring and traffic drops

- Search Console: verify the domain property, submit the sitemap, forward its messages to a watched inbox; review monthly and after notable releases [src: g-search-console].
- Manual actions and security issues are visible only in the Search Console interface, not the API [practice].
- Search Console keeps 16 months: archive daily data by page and query through the API from day one [src: g-traffic-drops].
- Read a drop by its shape: 16 months, previous period and previous year, split by query, page, country, device, search type and appearance [src: g-traffic-drops].
- Small position moves (2 to 4) need no action; a large site-wide drop needs a whole-site quality review, effects show after weeks or the next core update [src: g-traffic-drops, g-core-updates].
- After an algorithm update: wait for completion on the status dashboard plus a week, compare the week after with the week before [src: g-core-updates, g-ranking-updates].
- Rule out own releases and anomalies on the same dates before blaming an update [practice].
- Search Console is not clean: rank trackers create impressions without clicks (desktop, daily, several countries, flat volume), and click spikes can come with no visits. Cross-check clicks with analytics (`google / organic`) and server logs; read mobile separately [practice].
- Analytics and Search Console never match in numbers (consent, time zone PT, canonical URLs, images and Discover); trends must match [src: g-ga-gsc].
- In logs, Google Search sends `Referer` with the host only (`https://www.google.*/`); links from AI features in the UK carry `googsrc=ai-uk`; redirects must keep query parameters [src: g-identify-traffic].
- `site:` is incomplete; to find foreign pages compare Search Console's page list with the sitemap ([gsc-vs-sitemap.mjs](../scripts/gsc-vs-sitemap.mjs)) [src: g-site-operator].
- Safe Browsing status of the domain and of every linked domain; a hacked site loses traffic first [src: g-prevent-malware].
- Seasonality and demand: Google Trends, per country [src: g-trends].
- Automated queries to Google results are against the spam policies; positions come from the Search Console API [src: g-spam].
