# Site moves

Turning on a proxy or CDN is a hosting change too [practice].

## Same URLs, new hosting

- Copy the site to the new server behind a temporary hostname with `noindex` sent by the server [src: g-site-move-same-urls].
- Move media and the database that live outside git separately; compare counts [practice].
- Allow Googlebot and AI crawlers in the new bot protection (WAF, CrowdSec, proxy bot rules) before the switch; verify Googlebot by reverse DNS or published ranges, not user agent [src: g-verify-googlebot].
- Lower the DNS TTL to a few hours well before the switch [src: g-site-move-same-urls]. Issue the certificate and keep Search Console verification by DNS, in advance [practice].
- At the switch, remove the copy's `noindex`; watch both servers' logs for Googlebot, 4xx, 5xx and 429 [src: g-site-move-same-urls].
- A dip in crawl rate for the first days is normal [src: g-site-move-same-urls].
- Shut the old server down when its logs show no traffic [src: g-site-move-same-urls], after a backup [practice].

## New URLs or domain

- A map from every old URL to its new one, permanent redirects in one hop, kept at least a year; never mass redirects to the home page [src: g-site-move-new-urls, g-redirects].
- Update canonicals, hreflang, sitemaps and internal links to the new URLs; submit the new sitemap; use the Change of Address tool for a domain move [src: g-site-move-new-urls].
- Move domain variants (with and without `www`, `http`) too [src: g-updates].
