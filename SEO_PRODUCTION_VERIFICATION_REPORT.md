# Production SEO verification

## LCP and CLS root-cause investigation at `a03f520`

The three existing comparable local Lighthouse 12.8.2 runs show median LCP 4.37 s and CLS 0.195. The median of the individual LCP phase estimates is: TTFB 471 ms, resource load delay 328 ms, resource load duration 228 ms, and element render delay 3,394 ms. These independent medians need not sum to median LCP. The hero background AVIF is the LCP element and was discovered as a high-priority preload. Its waterfall in one run showed request start about 47 ms and completion about 65 ms on the unthrottled localhost network; Lighthouse's simulated timing differs. Render delay is the dominant measured component, but the trace does not uniquely attribute it to a single script or animation.

A separate Chrome DevTools Protocol run with a 412px viewport, 4× CPU throttling and network throttling recorded a 0.206 layout shift when the heading rewrapped as fonts loaded, moving the hero description, CTA and capability strip upward by approximately 44px. The italic font completed immediately before that event; this is consistent with font-driven reflow, but does not isolate all contributing font metrics. It also recorded a 0.078 shift in which the main content moved upward 64px as the header left document flow. Smaller shifts involved the scroll cue and individual headline characters. These are individual diagnostic events, not directly comparable to the Lighthouse simulated median or necessarily additive under CLS session-window rules. Client logos were listed as possible causes by Lighthouse, but their image dimensions and fixed-height containers exist; the evidence does not establish them as the source of the initial viewport shift. No consent interface was observed in the tested local page.

Two targeted header fallback experiments, including an explicit initial fixed position and no-script fallback, did not remove the 64px shift in the throttled trace. The generated CSS unexpectedly continued to contain the previous header rule during these tests, so build-cache or stylesheet behavior remains unresolved. Both experiments were reverted. The earlier font preload experiment was not repeated. No change to analytics, image compression, animation behavior or production was made. No candidate was retained, and no after-change Lighthouse median is claimed. Further work requires an isolated clean-build investigation of stylesheet generation and a font-metric solution validated across responsive widths; avoid removing animation or changing the hero solely to alter the metric.

## Local performance follow-up

Compared commit `553c89e` with the updated local production build using Lighthouse 12.8.2, the same localhost URL, Chrome headless and Lighthouse mobile simulation, three runs each. The local database did not return the production article inventory; these numbers are not comparable to the earlier production PageSpeed baseline. Per-metric medians:

| Metric | Before | After |
| --- | ---: | ---: |
| Performance | 73 | 73 |
| Accessibility | 96 | 100 |
| Best Practices | 100 | 100 |
| SEO | 100 | 100 |
| FCP | 2.30 s | 2.31 s |
| LCP | 4.37 s | 4.37 s |
| TBT | 72 ms | 92 ms |
| CLS | 0.195 | 0.195 |

Individual performance scores varied from 67 to 91 before and 72 to 73 after. These measurements do not establish a performance gain; LCP and CLS remain above target. The audit's two contrast failures were corrected and passed in all three candidate runs. Best Practices was already 100 locally; the earlier live run reported CSP console errors, and live verification after an approved deployment remains necessary.

The mobile hero AVIF is approximately 63 kB and was already requested with a responsive high-priority preload; it remains unchanged and is not lazy-loaded. The baseline trace points to the hero background as LCP and font loading as a possible contributor to shifts around the hero; it also flags a client logo, although its container and image already have dimensions. A local font preload experiment produced duplicate font requests and worse median performance, so it was reverted. Investigate font metrics, actual shift attribution and background render delay further before changing asset quality or layout. No CLS improvement is claimed.

The hero capability strip now uses a CSS animation instead of a hydrated Framer Motion component, with reduced-motion wrapping and duplicate pills hidden. Next's build reports homepage first-load JS of 156 kB versus 159 kB before (rounded build estimates). The existing Google tag loading and CSP were retained: the advertising endpoint's necessity and consent settings cannot be established without GA4 account access. Confirm those settings and event delivery before modifying the endpoint. The earlier production report's CSP failures remain a post-deployment verification task.

Modified files: `components/sections/hero/HeroCapabilities.tsx`, `app/globals.css`, `components/sections/faq/FAQ.tsx`, `components/sections/footer/DraggablePlayfulCards.tsx`, and this report. The font experiment was not retained. TypeScript, lint and production build passed; production was not changed. The Vercel deployment mismatch and Search Console follow-up recorded below remain unresolved.

## Follow-up: deployment, analytics and Lighthouse

On a subsequent production recheck, the web and AI metadata and new regional copy remained absent. Those pages returned Vercel cache HITs (age approximately 956 seconds); the trends article returned a cache MISS while still lacking the contextual link and the `loading="lazy"` attribute on its related image. The served version therefore does not demonstrate commit `9be9ac8`. The Vercel project is not linked locally and authenticated deployment/alias configuration is unavailable, so the precise deployment or caching cause cannot be established. Ask the deployment owner to inspect the production domain's alias, deployment commit and cache, and retest; no protection or production settings were altered.

The current production CSP's `connect-src` blocked observed `/g/collect` requests to `analytics.google.com`, `www.google.com` and `stats.g.doubleclick.net`. The existing tag loads after interaction, disables automatic page views, emits its own page-view event and delegates tracked clicks; the browser observed attempted collection, not confirmed GA4 ingestion. The branch change adds exactly those three HTTPS origins to `connect-src` and leaves other directives unchanged. `stats.g.doubleclick.net` supports an advertising-related analytics feature; verify the studio's GA4 settings and consent choices before production rollout. Google documents separate CSP requirements for analytics and advertising features: https://developers.google.com/tag-platform/security/guides/csp. A local production response includes the three exact hosts; actual event receipt and the final policy must be verified in GA4 DebugView after an approved deployment. No wildcard was added.

Lighthouse 12.8.2, local headless Chrome, simulated mobile, production homepage, 5 December 2026: Performance 72, Accessibility 96, Best Practices 93, SEO 100; FCP 1.7 s, LCP 4.0 s, TBT 410 ms, CLS 0.118, Speed Index 3.2 s. The user-provided earlier PageSpeed baseline was 76/96/92/100; a single local run uses different conditions and cannot establish a change. The tested production page did not show the intended latest commit. LCP was the mobile hero background image, with 1.11 s load delay and 1.52 s render delay. Lighthouse reported 77 KiB potentially unused Google tag JavaScript, 5.7 s main-thread work, and contrast failures on the FAQ label and footer prompt. It also recorded the CSP errors above. Inter Tight Latin extended font transfer was approximately 90 kB; assess actual character coverage before changing subsets. Investigate hero discovery/priority, layout shifts and script cost with a repeat trace before altering design or functionality. No optimization or score improvement is claimed.

TypeScript, lint and the production build passed for the CSP branch change. The existing sitemap and indexable URLs remain as recorded below; recheck the intended live version and request indexing only once it is actually served. The local Lighthouse report contains diagnostic and analytics request details and is excluded from the commit.

Checked 5 December 2026 against `https://luitstudio.com`. No production changes, submissions, or database writes were made. The user identifies commit `9be9ac8` as the intended deployment; the public responses do not establish that this commit is currently served.

## Deployment finding — action required

The three service pages are live, but the latest commit's distinctive changes are absent. `/services/web-development` returns the earlier title “Website Development in Guwahati, Assam | Luit Studio”, earlier description “Luit Studio designs and builds websites and web applications for businesses in Guwahati, Assam and beyond”, and lacks the new Northeast India paragraph. `/services/ai-automation` returns its earlier “Explore practical AI automation and workflow support…” description. The new web-trends article-to-service contextual link is absent. Both a `no-cache` request and a query-string request returned the old content with `x-vercel-cache: HIT`; this does not establish whether the underlying cause is alias assignment, deployment selection, or caching. Verify the production domain's assigned deployment and commit in Vercel, then retest. Do not request indexing of the new revision until the desired content is actually served.

## SEO and links

- All 17 URLs listed in the live sitemap returned HTTP 200, including five published articles, three service pages and one job. This is not a complete inventory of every indexed URL.
- Home, services, three service pages, About, Contact, Blog and four target articles returned titles, descriptions, H1s and matching production canonicals; no `X-Robots-Tag` or robots meta noindex was observed on those responses. Indexing itself requires Search Console confirmation.
- Service pages have parseable Organization graph, Service and BreadcrumbList JSON-LD. Articles have parseable Article and BreadcrumbList JSON-LD. Syntax and type presence were checked, not Google's rich-result eligibility or all schema properties.
- `robots.txt` and `sitemap.xml` return 200. Robots allows public crawling, disallows admin and API paths and lists the production sitemap. AI crawler rules are present.
- `http://luitstudio.com/` → HTTPS apex 308; `http://www.luitstudio.com/` → HTTPS www 308 → HTTPS apex 308. HTTPS www → apex 308.
- The services hub and footer contain the three service links. The cost, automation and studio-origin article bodies contain their respective contextual links. The trends article has no contextual service link in its body. The four checked Instagram, X, LinkedIn and GitHub destinations returned 200; authentication walls and actual account ownership were not validated. This is not an exhaustive external-link audit.
- Published projects: homepage client logos are visible, but individual database-backed project records and their destinations were not independently verified. No claim is made about complete project inventory or every internal link.

## Browser and performance

Headless Chrome on Windows, unthrottled, with device metrics emulation: homepage document scroll width did not exceed viewport at 390, 768 or 1440 CSS pixels. All three service pages and Contact had no horizontal document overflow at 390px. These are viewport and initial-load checks, not full visual, keyboard or real-device tests. A contact form rendered; no enquiry was submitted and submission, booking and complete navigation interactions were not tested.

One cold mobile homepage observation: FCP 1,112 ms, observed LCP 1,112 ms, accumulated layout shifts 0.077 over six seconds; approximately 182 kB script transfer and 158 kB CSS-initiated transfers were reported, with Inter Tight and Instrument Serif font faces loaded. These are single unthrottled browser observations, not Lighthouse scores or field Core Web Vitals. The desktop observation recorded layout shifts of 0.384 over six seconds and needs a trace to identify causes; it is not a formal CLS audit. TBT, animation cost, image efficiency and accessibility failures were not measured. Do not compare these samples directly to the prior PageSpeed results.

The PageSpeed Insights API returned HTTP 429 quota exceeded, so no new Performance, Accessibility, Best Practices, SEO or Agentic Browsing scores are available. Earlier user-supplied baseline: 76, 96, 92, 100 and 2/3 respectively. Chrome logged content security policy blocks for requests to `analytics.google.com`, `stats.g.doubleclick.net` and `www.google.com` collection endpoints. This may affect analytics features; verify GA4 DebugView and intended consent/configuration before adjusting CSP. It does not prove all analytics collection is failing.

## Article review and editorial proposals

All four target articles were read from their live public HTML. Each currently attributes the article to Luit Studio rather than a named person. Preserve URLs and confirm author identity before changing attribution.

- Cost: already explains scope, maintenance and the studio's published starting prices. Update the earlier proposal: retain prices only after the studio confirms they are current; clarify what's included, recurring hosting/domain costs, ownership and quote comparison. Avoid implying a universal market price.
- AI: already provides lead routing and other examples, distinguishes workflow logic from AI and advises starting small. Improve it with input/data permissions, exception handling, human review and a concrete evaluation checklist; qualify the suggestion that frequent repetitive tasks are usually automatable.
- Studio origin: already provides founders, April 2026 origin, local rationale and a personal narrative. Verify first-hand details and temper unsupported broad claims about the local market; a named founder can be attributed only with confirmation.
- Trends: the live body repeats the title as another H1 and makes broad claims about AI expectations, rankings and conversions. Remove the duplicate heading in the CMS after approval, qualify outcomes, explain tradeoffs, and link to web development. The earlier proposal is supported by the current article.

No editorial revisions were applied to the database.

## Search Console preparation

Submit sitemap `https://luitstudio.com/sitemap.xml`. After confirming the intended deployment is live, inspect these exact canonical URLs and request indexing if appropriate:

- https://luitstudio.com/services/web-development
- https://luitstudio.com/services/ui-ux-design
- https://luitstudio.com/services/ai-automation
- https://luitstudio.com/blog/website-development-cost-in-guwahati-what-to-expect-in-2026
- https://luitstudio.com/blog/what-is-ai-automation-assam-business
- https://luitstudio.com/blog/why-we-started-a-design-studio-in-guwahati
- https://luitstudio.com/blog/the-future-of-web-development-in-2026-trends-every-business-should-know

No robots or noindex blocker was seen for these tested pages. The actual indexing status, chosen canonical, crawl history and sitemap processing remain unverified in Search Console.

## Priorities

1. Confirm which deployment serves the production domain and resolve the missing `9be9ac8` content; repeat live checks after the change is approved and made.
2. Inspect blocked analytics endpoints and confirm real-time event delivery and consent requirements before proposing a narrowly scoped CSP change.
3. Run PageSpeed Insights mobile with available quota, inspect LCP element, layout-shift sources, long tasks, image delivery, accessibility and Best Practices; compare with the recorded baseline under comparable conditions.
4. Review and approve article edits with verified authors and current prices. Confirm GBP details and permissioned project evidence.
5. Complete interactive mobile navigation, booking and contact-form validation without creating unwanted enquiries; verify database-backed project inventory and remaining links.
