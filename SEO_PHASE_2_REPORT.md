# SEO Phase 2 implementation report

## Implemented

- Added statically generated, server-rendered service pages for web development, UI/UX design and AI automation. Each has individual metadata, a canonical, social metadata, visible and structured breadcrumbs, a Service entity linked to the existing Organization, a contact link and related-service links.
- Added the pages to the sitemap, the services hub and footer. Existing AI crawler rules and Organization identifiers remain intact. The About Open Graph URL was already correctly configured.
- Reviewed all eight service categories. Graphic design, digital marketing, social media handling, video editing and motion graphics remain on the services hub: the audit does not provide enough distinct, verified delivery details to produce evidence-rich pages for each yet. The new pages avoid unsupported client results and mobile-app claims.

## Keyword mapping

| Intent | Page |
|---|---|
| Luit Studio; Luit Studio Guwahati | `/` and `/about` |
| Web development and website design in Guwahati; web development in Assam | `/services/web-development` |
| UI UX design in Guwahati | `/services/ui-ux-design` |
| AI automation in Guwahati | `/services/ai-automation` |
| App development; software development in Assam | No dedicated target until actual scope and evidence are confirmed; web applications are described on the web development page. |

## Files changed

- `data/service-pages.ts` — service copy and page definitions.
- `app/(site)/services/[slug]/page.tsx` — shared server-rendered page and metadata.
- `app/(site)/services/page.tsx` — service-page links.
- `app/sitemap.ts` — new URLs.
- `data/footer.ts` — direct links to available service pages.
- `SEO_PHASE_2_REPORT.md` — this report.

## Verification and outstanding work

TypeScript, lint and production build passed. The build confirms all three new routes are statically generated. Detailed rendered HTML, JSON-LD validation, sitemap output, all-route link checks, and desktop/mobile visual testing have not yet been completed. No live deployment, rankings or traffic changes are claimed.

Manual work remains: validate genuine business details and GBP eligibility, collect permissioned case studies, verify published blog image alt text, and obtain Lighthouse and real-user performance measurements. Confirm the service descriptions and delivery process with the team, then expand the remaining service pages only with accurate, differentiated information. No LocalBusiness subtype or unverified address, telephone, hours, reviews or ratings were added.

## Verification follow-up — 5 December 2026

Local production-server crawl: 12 HTML pages returned HTTP 200, each with a unique title and description and one H1. The three service pages have self-referencing production canonicals, matching `og:url`, valid JSON-LD syntax, BreadcrumbList and Service entities linked to the shared organization ID. The 11-entry sitemap includes all three; `/robots.txt` and `/llms.txt` returned 200. `/career/apply` correctly has `noindex, follow` and is absent from the sitemap. The crawler found no failed internal page requests on its reachable local route set. The service pages are linked from the services hub and footer and link to contact and one another. No orphan among the three was found. This does not validate external links, hash fragments, redirects on production, accessibility interactions, or dynamic routes absent from the local database. Blog and role inventory was empty locally; verify published production URLs separately.

The crawl identified homepage Open Graph URLs inherited by privacy, terms and application pages. Those pages now define page-specific Open Graph URLs and descriptions; the dynamic application template was corrected as well. TypeScript, lint and the production build passed after this change; a rendered recheck is still required. Existing broad home/service targeting overlaps in topic but the pages serve brand, service hub and specific service intents respectively; actual cannibalization cannot be established without Search Console query/page data. The web and UI/UX pages mention Guwahati and Assam naturally; the AI automation page describes workflows for businesses in Assam. No artificial exact-match phrases were added.

Screenshot attempts used local Chrome on the three service pages at 1440, 768, 390 and 360 pixels. Captures are in `phase2-*.png`; several are browser-error images. A 390px screenshot shows clipping, but headless Chrome's desktop viewport sizing may not represent a real 390px viewport, so this requires device-emulated rechecking before a design fix. The successful desktop AI automation capture shows a readable first viewport. Full-page layout, navigation, overflow, animation, CLS, and accessibility have not been verified at all requested widths. Lighthouse was not installed; no lab results or real-user Core Web Vitals are claimed. Deployment readiness: **pending reliable browser/device testing, post-build rendered validation, and production/account checks**.

## Remaining service content requirements

All suggested URLs and keywords are proposals, not approved claims. Each page should include a specific introduction, scope, process, deliverables, relevant evidence, FAQs and contact CTA.

| Service | Proposed keyword / URL | Existing verified site information | Missing delivery detail and evidence | Questions for the studio |
|---|---|---|---|---|
| Graphic design | Graphic design services Guwahati; `/services/graphic-design` | Logos, layouts and visual identity systems. | Deliverables, formats, process, revisions, permitted identity work. | Which identity and design deliverables do you offer and which projects can be shown? |
| Digital marketing | Digital marketing services Guwahati; `/services/digital-marketing` | Campaigns and positioning. | Channels, scope, reporting, budgets, permitted campaign examples. | Which channels do you manage and what evidence may be published? |
| Social media handling | Social media management Guwahati; `/services/social-media-handling` | Posting, community replies and brand voice. | Platforms, scheduling, approval and reporting, approved examples. | Which platforms and responsibilities are included? Can any work be shown? |
| Video editing | Video editing services Guwahati; `/services/video-editing` | Documentaries, YouTube videos, reels and short films. | Formats, workflow, deliverables, editing tools and permissioned samples. | Which formats do you actively deliver and which samples may be linked? |
| Motion graphics | Motion graphics services Guwahati; `/services/motion-graphics` | Animated graphics and titles. | Animation styles, applications, deliverables, tools and approved examples. | What motion work can be shown and what are the typical deliverables? |

Additional files changed during verification: `app/(site)/privacy/page.tsx`, `app/(site)/terms/page.tsx`, `app/(site)/career/apply/page.tsx`, `app/(site)/career/apply/[slug]/page.tsx`, and `scripts/phase2-audit.mjs`. The local crawl output and screenshots are QA artifacts. No rankings, traffic gains, or deployment are claimed.

## Deployment preparation follow-up

- Replaced the earlier server with one clean local production server and confirmed HTTP readiness. Headless Chrome DevTools device metrics were used for 360, 390, 430, 768 and 1440 CSS pixels on each service page. All 15 tests returned the intended page and document scroll width no greater than viewport width. Screenshots are named `phase2-verified-{service}-{width}.png`.
- The previously reported 390px clipping was a screenshot viewport/crop mismatch: device-emulated output wraps correctly. Decorative footer ticker and circles extend outside their containers by design and do not increase document scroll width. No CSS change was warranted. Screenshot inspection was limited to representative first viewports; full keyboard, animation and device testing remains advisable.
- Local canonical-host redirect tests and SEO validation passed; 11 sitemap entries validated locally. These tests simulate production hosts and do not prove production DNS, HTTPS or CDN behavior.
- Added article-template links for the existing published slugs `website-development-cost-in-guwahati-what-to-expect-in-2026`, `what-is-ai-automation-assam-business`, and `why-we-started-a-design-studio-in-guwahati`, pointing respectively to web development, AI automation and UI/UX. Indexed URLs and database records are unchanged. Published article pages were not retrievable from this environment, so rendered links require verification against the production database after release.
- TypeScript, lint and production build passed after the link changes. Rendered local `og:url` values for privacy, terms and general application now match their canonical paths. The local database did not expose published posts or project records; external link reachability and production-only redirects remain unverified. Lighthouse is not installed; no Lighthouse or field performance score is claimed. Search Console figures supplied by the user (837 impressions, 48 clicks over three months; branded average position 1.36; homepage 87.5% of clicks) are baseline context, not evidence of gains from this release.

**Release blockers for this requested verification:** confirm the three article links on actual published pages and verify real production redirects, external links and rendered social metadata after deployment to a suitable preview. **Optional improvements:** Lighthouse and CrUX baselines, broader accessibility/device testing, and permissioned portfolio evidence. No commit, push or deployment was performed.

## Preview deployment preparation

The user-provided live PageSpeed Insights mobile baseline is Performance 76, Accessibility 96, Best Practices 92, SEO 100 and Agentic Browsing 2/3. These are existing production measurements, not preview measurements or evidence of a change. Vercel preview builds explicitly send `X-Robots-Tag: noindex, nofollow`; canonical metadata continues to point to the configured production domain. Browser profiles, local screenshots and crawl output are excluded from the commit because they are local QA artifacts and can contain browser state. The deployment and preview checks remain to be recorded after the branch is pushed.

### Preview status

Branch `seo/phase-2-local-growth`, source commit `c7163e16e861f7b0ba5df653ec63ce950abf45d8`, was pushed to the existing GitHub origin. GitHub's Vercel status reports **success: deployment completed**, with [deployment dashboard](https://vercel.com/luitdev/luitstudio/G1vYSm5hkWskyAPRZLmZET4HpH1Q). The public preview site URL was not present in GitHub deployment records and the Vercel dashboard could not be accessed with available credentials. Thus the actual preview response header, canonical URLs, sitemap, JSON-LD, service pages, blog links, external links, rendered layouts and hosting redirects remain unverified. Request the deployment's preview URL or access to Vercel before treating this as production-ready. No production database, DNS, production branch, or production deployment was changed.

The preview-status update itself is a local report change after the pushed source commit; it has not been committed or pushed. Local QA profiles, screenshots and crawl artifacts remain excluded from that commit.

## Preview access follow-up

The supplied deployment URL returned HTTP 302 with “Protected by Vercel Authentication” on 5 December 2026. The protection response included `X-Robots-Tag: noindex`; this does not verify the application response behind authentication. Service pages, database content, browser console, network requests, structured data and rendered preview remain unverified. Deployment protection was not changed. Authenticated preview access is needed before release verification.

Independent follow-up adds commercial service copy and metadata, a trends-to-service link, lazy loading for related article thumbnails, an updated keyword map, editorial proposals and a GBP checklist. See `SEO_GSC_OPTIMIZATION_REPORT.md` for baseline, measurements and remaining access and business-verification tasks. No published database records were changed.
