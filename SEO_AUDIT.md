# Luit Studio SEO Audit — Phase 1

**Audit date:** 5 December 2026  
**Scope:** Read-only codebase review plus limited live-site and search-result checks. No source, configuration, deployment, tracking, or design changes were made.

## 1. Executive summary

Luit Studio has a sound modern technical base: a Next.js 15 App Router site, server-rendered public marketing pages, canonical metadata, a generated sitemap and robots file, HTTPS canonical-host middleware, JSON-LD, GA4 support, and a clear Guwahati/Assam identity. The rendered home, About, and Contact pages exposed meaningful content to a non-JavaScript web crawler during this audit.

The principal organic-growth limitation is **commercial information architecture**, not an obvious crawl blocker. Eight materially different services are concentrated into one `/services` URL, while every service navigation link resolves to that same page. There are no public, indexable portfolio/case-study URLs and only a small, database-driven blog footprint. Consequently, the site has limited focused landing pages and proof pages for high-intent searches such as website development, web design, software/app development, and UI/UX in Guwahati.

No ranking, traffic, Search Console, Google Business Profile (GBP), citations, backlinks, or Core Web Vitals field data was available. Those items are explicitly marked unverified rather than estimated.

### Internal audit scores

These are implementation-readiness scores, not Google scores or ranking predictions. Each score balances present controls, evidence quality, and material gaps; unavailable field/account data does not receive credit.

| Area | Score | Assessment |
|---|---:|---|
| Technical SEO | 82/100 | Strong crawl/indexation controls and SSR; a few metadata and sitemap QA gaps remain. |
| On-page SEO | 64/100 | Good brand/location language, but service intent is diluted into one URL and lacks detailed proof. |
| Local SEO | 48/100 | Genuine city/state are consistent; public NAP, map, GBP, reviews, and local proof cannot be verified. |
| Content | 54/100 | Blog and FAQ exist, but there are no service-depth or case-study hubs. |
| Performance | 68/100 | Good framework/image/font choices; no current Lighthouse or CrUX evidence, and some large source images warrant measurement. |
| AI search readiness | 73/100 | Clear entity/service claims, Organization/Service schema, crawl access, FAQ, and `llms.txt`; evidence and external entity corroboration are thin. |

## 2. Confirmed architecture and current implementation

| Item | Confirmed evidence |
|---|---|
| Framework | Next.js 15.5.20, React 19.1, TypeScript, App Router (`package.json`, `app/`). |
| Hosting clues | Vercel-oriented middleware comments and production-alias test cases; actual hosting account/configuration was not accessible. |
| Canonical production domain | `https://luitstudio.com` (`config/site.ts`, middleware). |
| Rendering | Public route components are Server Components by default; blog/career data uses server-side Supabase access and `revalidate = 3600` on blog routes. Live crawler output contained core page copy, headings, navigation and FAQ text. |
| Business entity | Luit Studio, a design-and-build studio in Guwahati, Assam, India; founders named as Abhishek Kumar Prasad and Prince Das (`config/studio.ts`, About metadata/content). |
| Declared services | Web/app development, AI automation, UI/UX design, graphic design, digital marketing, social media handling, video editing, motion graphics (`service-data.ts`). |
| Declared service areas | Guwahati, Assam, Northeast India, India; site copy also says international clients. |
| Public routes in source | `/`, `/services`, `/about`, `/career`, `/career/apply`, `/career/apply/[slug]`, `/contact`, `/blog`, `/blog/[slug]`, `/privacy`, `/terms`, `/verify/[id]`; plus generated `/robots.txt`, `/sitemap.xml`, `/manifest.webmanifest`, `/opengraph-image`. Dynamic published job and blog URLs depend on Supabase data. |
| Public work/case studies | No dedicated work/portfolio route is present. Client logos are shown; no public, individually crawlable case-study pages were found. |
| Analytics | GA4 is conditionally loaded only when `NEXT_PUBLIC_GA_MEASUREMENT_ID` is configured. A Google site-verification token is present in metadata. Actual account access/collection cannot be verified. |

## 3. Technical SEO findings

### Finding register

| ID | Severity | Affected page/file | Evidence | Impact | Recommended solution | Effort | Priority |
|---|---|---|---|---|---|---:|---|
| T-01 | High | `/services`; footer/service links | Eight distinct services are represented on one URL; service links point back to `/services` rather than focused landing pages. | Weak relevance for commercial service-plus-location queries and limited internal-link anchors. | After approval, create only genuinely supportable, substantial service URLs, beginning with web development/design, AI automation, and UI/UX. Give each distinct copy, FAQs, deliverables, evidence, and relevant internal links. | L | P1 |
| T-02 | Medium | `config/metadata.ts` | `aboutMetadata.openGraph` has no explicit `url`; other page-level metadata objects should also be rendered and verified rather than inferred from root defaults. | Social/canonical entity signals can be inconsistent on page sharing. | Add/verify explicit absolute or metadata-base-resolved `og:url`, image, and Twitter fields per important public route; test rendered output. | S | P1 |
| T-03 | Medium | `app/sitemap.ts` | Sitemap lists core pages, privacy, terms, posts, and indexable jobs. Static URLs have no `lastModified`; no explicit public case-study/service-detail URLs exist because they do not yet exist. | Less useful freshness signalling and incomplete future content coverage if routes are added without sitemap updates. | Retain one sitemap generator, add trustworthy dates where available, and add every approved canonical content URL. Do not invent modification dates. | S | P2 |
| T-04 | Medium | Blog CMS/editor and `app/(site)/blog/[slug]/page.tsx` | Blog cover, author, and rich-content images can come from arbitrary uploaded/external URLs. Image alternative text quality is editorially variable. | Accessibility/image-search and content comprehension quality can vary by post. | Make descriptive cover-image alt text and meaningful inline-image alt text mandatory in the editorial workflow; preserve empty alt only for decorative images. | M | P2 |
| T-05 | Low | `app/sitemap.ts` | Privacy and Terms are deliberately submitted in the XML sitemap. | Not a crawl error, but legal pages consume a small share of sitemap attention and are not acquisition pages. | Decide intentionally whether these should remain indexed; normally leave them indexable but consider excluding purely legal URLs from the sitemap if crawl reporting needs a content-only view. | S | P3 |
| T-06 | Low | Production domain, redirects, links | Middleware implements HTTPS apex and www-to-apex 308 rules plus no-trailing-slash behavior. This audit could not independently retrieve raw production headers/redirect chains from the execution environment. | A deployment or DNS misconfiguration could negate correct source behavior. | Run post-deploy redirect and status checks for HTTP, www, apex, trailing slash, legacy `/internship`, sitemap, robots, favicon, and representative dynamic URLs. | S | P1 release QA |

### Confirmed strengths

- `robots.ts` allows public crawling and disallows `/admin/` and `/api/`; it explicitly names Googlebot, OAI-SearchBot, GPTBot, ChatGPT-User, Claude, Perplexity, Google-Extended, CCBot, and Applebot-Extended. It references the canonical sitemap.
- `sitemap.ts` generates canonical absolute URLs, published blog posts, and only sufficiently substantive job pages. It avoids admin/API routes.
- Metadata includes a root canonical, title template, descriptions, Open Graph, Twitter card, application name, JSON-LD, `lang="en"`, favicon/app icons, and manifest. Page metadata exists for core marketing routes.
- Middleware normalizes public `www` to the apex domain with permanent 308 redirects and normalizes trailing slashes. It also maps legacy `/internship` to `/career`.
- The site has semantic `main` regions, one visible page-level `h1` on inspected core pages, logical `h2`/`h3` section hierarchy, a skip link, and server-rendered navigation/footer links.
- JSON-LD is escaped before output. Breadcrumbs are added on major child pages; Article schema is added to individual posts.
- `next/image` is used for many local illustrations. Google Analytics is deferred with `afterInteractive`, rather than competing with initial rendering.

### Unverified technical checks

The live search crawler could retrieve the home, About, Contact, and Blog content, but direct raw-header fetches were unavailable in this environment. The following require a production crawl or browser/tool access: complete HTTP status inventory, final redirect hop counts, broken internal/external links, actual response headers/HSTS, HTTP-to-HTTPS behavior, rendered canonical/OG tags on every route, sitemap XML validity as served, mobile viewport behavior, and Google’s indexed URL count.

## 4. Page-by-page audit

| URL/template | Intent and coverage | Current status | Primary opportunity |
|---|---|---|---|
| `/` | Brand + broad commercial/local discovery | Strong SSR copy identifies Guwahati/Assam, services, process, price starting points, FAQ, client logos, and recent posts. | Keep it the brand/general hub; link out to focused service and case-study pages rather than trying to rank it for every service. |
| `/services` | Multi-service commercial hub | Good service inventory and local title, but one generic URL carries eight service intents. | Convert into hub and add distinct, differentiated service URLs where Luit has credible delivery capability. |
| `/about` | Brand/entity trust | Founder names, Guwahati origin, founding month/year, client-logo context, and global-service language are useful. | Add a small factual leadership/credentials section and links to real work only after facts/assets are approved. Verify its `og:url`. |
| `/contact` | Conversion/local trust | Email and Guwahati, Assam shown; JS-disabled alternative email exists. | Add a public telephone number, postal/service-area explanation, business hours, and map/directions only if true and approved. Do not invent an address. |
| `/blog` and `/blog/[slug]` | Informational acquisition/E-E-A-T | Indexable listing, article metadata, author data path, Article schema, related posts, and breadcrumbs are present. | Publish consistently around client questions and attach author bios, update dates, first-hand examples, and service CTAs. |
| `/career` and valid `/career/apply/[slug]` | Recruitment | Valid jobs can be indexed; thin/draft-like jobs are excluded. | Keep recruitment terms separate from core commercial navigation; add `JobPosting` schema only for real, open roles with complete factual data. |
| `/privacy`, `/terms` | Legal | Canonical metadata present. | Retain for trust/legal purposes; not keyword-target pages. |
| `/verify/[id]` | Verification utility | Public dynamic route exists; indexability/source behavior was not confirmed. | Verify it returns appropriate indexing directives and is omitted from sitemap unless it is intended to rank. |

## 5. Keyword and intent audit

No keyword volumes, difficulty, rankings, traffic, or SERP ownership are claimed. The live search check was conducted on **5 December 2026** without a logged-in/localized Google results session, so it establishes only examples of visible competitors—not a complete ranking report.

### Keyword-to-page map

| Candidate keyword | Intent | Service validation | Recommended canonical page | Current coverage | Decision |
|---|---|---|---|---|---|
| Luit Studio | Navigational | Valid | `/` | Strong brand/title/schema coverage | Maintain; strengthen external entity consistency. |
| Luit Studio Guwahati / Assam | Navigational-local | Valid | `/about` and `/` | Good city/state coverage | Maintain, with consistent NAP where applicable. |
| Web development company in Guwahati | Commercial-local | Valid: web/app development | New `/web-development-guwahati` or a neutral service URL linked from local copy | Partial, mainly `/services` and home FAQ | High-priority dedicated page if real work/process can be documented. |
| Website design company in Guwahati | Commercial-local | Valid: UI/UX + web/app development | New website-design/development page | Partial | High-priority dedicated page; distinguish design from build clearly. |
| Website developer in Guwahati | Commercial-local | Valid | Same website development page | Partial | Cover naturally, not as a separate doorway page. |
| Web development company in Assam / website development services Assam | Commercial-regional | Valid | Same web-development page plus a genuinely useful Assam section | Partial | Do not create a near-duplicate Assam doorway page. |
| App development company in Guwahati | Commercial-local | Partially validated: site says web apps, not native mobile apps | Only an app-development page if the team actually delivers the app types claimed | Ambiguous | Do not target "mobile app" or broad app claims until service scope/portfolio prove them. |
| Software development company in Guwahati | Commercial-local | Not clearly validated; code says websites and web apps | A web-app/custom-software page only if accurate | Weak | Treat as a research/positioning decision, not an immediate target. |
| UI UX design agency Guwahati | Commercial-local | Valid: UI/UX design | New UI/UX service page | Partial | High-priority service page after web development. |
| Creative agency in Guwahati | Commercial-local | Broadly valid: design/build/content | `/` or an approved creative/brand-service page | Partial | Secondary phrase; do not dilute development landing pages. |
| Next.js development company India | Commercial-national | Framework is used by this website, but client delivery expertise/case evidence is not documented | New technical-capability page only if it reflects actual client work | Unsupported | Do not target yet. Build evidence first. |

### Content gaps and long-tail opportunities

Prioritize client-decision questions where Luit can answer from direct experience, for example:

- What should a small business in Guwahati prepare before commissioning a website?
- Website development cost in Guwahati: scope factors, not fabricated universal price lists.
- When does a business need a web app rather than a marketing site?
- How AI automation can reduce enquiry-follow-up work for Assam businesses.
- UI/UX audit checklist for an existing business website.
- A real project teardown/case study describing challenge, scope, approach, delivered work, and permitted outcome evidence.

Avoid city-per-keyword pages, copied service prose, unverified “best” claims, or articles written solely to repeat terms. There is no confirmed current keyword cannibalization beyond broad overlap caused by placing many services on the same `/services` page.

## 6. Local SEO audit

### Confirmed local signals

- The name **Luit Studio**, city **Guwahati**, state **Assam**, and country **India** are consistently represented in site configuration, footer/contact details, About page, metadata, and Organization schema.
- Live crawler output confirms Guwahati/Assam language on the home, About, and Contact pages.
- The About page provides a genuine local origin narrative; this is useful differentiated local context.
- Client logos are present, but named project detail, locality, permission status, outcomes, and client testimonial provenance are not published as case studies.

### Gaps and safe recommendations

| Severity | Evidence | Impact | Recommendation | Effort | Priority |
|---|---|---|---|---:|---|
| High | Only email and city/state are public; no public phone, street address, hours, map, or service-area explanation beyond prose. | Lower local trust and weaker eligibility/supporting data for a GBP if one is appropriate. | Confirm the real operating model. If customers can visit a staffed location during stated hours, publish only the genuine address/phone/hours and use an eligible GBP. If the studio is service-area based and does not receive customers, follow GBP’s service-area rules and do not expose a residential address. | M | P1 |
| High | GBP existence, ownership, category, verification, reviews, and Maps URL are inaccessible/unverified. | Maps visibility cannot be assessed. | Manually audit GBP: ownership, primary category, service areas, accurate NAP, business description, services, appointment link, photos, review-response process, and UTM-tagged website URL. | M | P1 |
| Medium | No crawlable local project case studies or testimonials were found; the code intentionally removed unpermissioned testimonials. | Fewer local experience/trust signals. | Publish only permissioned, factual local work stories and genuine client quotes with clear attribution/consent. | L | P2 |
| Medium | Citations/local backlinks are not represented in the repository and no backlink dataset was supplied. | Authority/local prominence unverified. | Build a factual citation audit from GBP data, then seek relevant local chambers, startup/community, supplier/client, and event/partnership mentions—never paid link schemes. | M | P2 |

**GBP eligibility:** Cannot be determined from code. A GBP is appropriate only for a business that meets Google’s eligibility guidelines. This report does not recommend virtual offices, fake addresses, review solicitation that violates policy, or location doorway pages.

## 7. Structured-data audit

### Present

- A global `Organization` entity with stable `@id` (`/#organization`), name, URL, logo/image, email, city/state/country, served areas, and configured social `sameAs` URLs.
- A `WebSite` entity linked to that Organization through `publisher`.
- A `Service` entity for each declared service, linked to the Organization and served areas.
- `BreadcrumbList` on major child pages, `Article` on blog posts, and `FAQPage` on the home FAQ.

### Recommendations

| Severity | Evidence | Recommendation | Effort |
|---|---|---|---:|
| Medium | Organization schema intentionally omits phone, street address, geo, hours, ratings, founding date, and LocalBusiness subtype. | Keep omissions until facts are verified. Once the genuine operating model is confirmed, use the most accurate eligible type (possibly `ProfessionalService`/`LocalBusiness`) with a stable `@id`; do not manufacture reviews, ratings, address, or geo data. | M |
| Medium | Blog Article schema has headline, description, dates, author/publisher and optional image, but may lack a stable article `@id`, `dateModified`, absolute main entity ID normalization, and complete author entity linkage. | Improve article entities after verifying author profiles and dates; link author `Person` entities to existing organization/person IDs when applicable. | M |
| Low | Services are graph entities but lack dedicated service URLs because dedicated pages do not exist. | When pages exist, add `url`/`mainEntityOfPage` relationships and page-specific service markup; avoid duplicating eight full service entities on unrelated pages if it becomes noisy. | S |
| Low | Case-study/portfolio markup is absent because case-study URLs are absent. | Use `CreativeWork` only for real, permissioned case studies with accurate authorship/client relationships. | M |

## 8. AI search / GEO readiness

The site is comparatively well prepared for basic AI-system comprehension: clear prose states what Luit is, where it is based, what it does, where it serves, and who founded it; structured data supports the same entity; public crawlers are allowed; FAQ content is factual; and `/llms.txt` is a concise supplemental summary.

Limitations are evidence-related: there are few externally corroborated mentions, no public detailed work evidence, uncertain current author/team detail, and no verified third-party profiles/citations in this audit. `llms.txt` can help systems discover a compact description, but is not a guaranteed ranking, citation, or inclusion factor and should stay synchronized with public facts.

Recommended sequence: confirm public facts and official profiles; publish first-hand service/process/case evidence; use named authors with real bios; maintain consistent Organization IDs and NAP; earn genuine mentions from clients/local ecosystem sources; and monitor branded prompts manually in ChatGPT, Gemini, Perplexity, and Google AI results. Do not create hidden AI-only pages or fabricated citations.

## 9. Performance and Core Web Vitals

### Confirmed implementation observations

- Next.js production build completed successfully in this audit, after clean typecheck and lint.
- The site uses self-hosted font packages, Next image components in several visual sections, responsive illustration variants (AVIF/WebP/PNG), deferred GA4, and server-rendered core content.
- Some source assets are large, including `about-hero-landscape.png` (~2.22 MB) and `about-guwahati-riverside.png` (~2.01 MB). Their existence alone is not transfer-size evidence because responsive/optimized delivery may be used; it is a measurement priority.
- Framer Motion, Cal.com, analytics, dynamic blog content, and image delivery are likely performance contributors that should be measured on a mobile network rather than assumed harmful.

No current Lighthouse lab run or Chrome UX Report/GA4 real-user data was available; therefore **LCP, INP, CLS, TTFB, and FCP are unverified**. Do not treat the internal performance score as a CWV pass/fail result.

### Measurement plan

1. Run Lighthouse mobile and desktop against production home, services, About, contact, and a representative blog post from an Indian test region where possible.
2. Inspect PageSpeed Insights/CrUX for field data once sufficient traffic exists; record device split and 28-day period.
3. Capture LCP element, unused JavaScript, image transfer sizes, font timing, third-party impact, and layout shifts before changes.
4. Test responsive breakpoints and keyboard navigation on real mobile hardware.

## 10. Competitor observation (verified limited search)

On 5 December 2026, broad web searches for “web development company in Guwahati”, “website design company in Guwahati”, “app development company in Guwahati”, and “UI UX design agency Guwahati” surfaced examples including Softnue, Smart Web Labs, Web Infotech, NIRRVIAN, EooT, and Egfrog. This is an observation of search-result visibility, not a rank-position study.

The visible competitors commonly present dedicated service language, public contact/location information, selected work, founder/company details, reviews/testimonials, and sometimes local-industry evidence. Luit’s differentiator should not be copying their claims; it should be publishing verified project/process evidence and focused service pages while retaining the current premium studio voice. Backlink profiles, GBP status, review counts, exact rankings, and traffic were not audited.

## 11. Analytics, indexing, and manual-account checklist

| Item | Code evidence | Manual verification required |
|---|---|---|
| Google Search Console | Google verification token present. | Verify property ownership, canonical-domain property, sitemap submission, Pages report, URL Inspection, enhancements, and manual actions/security issues. |
| GA4 | Conditional GA4 component and click-event implementation present; active measurement ID was not exposed/reported. | Confirm real-time events, page views, consent approach, lead events, referral exclusions, cross-domain Cal.com behavior, and conversion definitions. |
| Bing Webmaster Tools | No evidence in source. | Verify site, submit sitemap, review crawl/index reports. |
| Sitemap submission | Generator exists. | Confirm submission/last fetch status in GSC and Bing. |
| Conversion/contact tracking | Email, WhatsApp, and other CTA data attributes exist; contact form behavior exists. | Confirm each primary conversion, successful form submission, booked call, email/WhatsApp click, and UTM attribution in GA4. |
| GBP | No integration or profile evidence confirmed. | Verify eligibility, ownership, category, NAP, links, photos, reviews, insights, and service areas. |

## 12. Prioritized implementation roadmap (after approval)

| Phase | Work | Outcome |
|---|---|---|
| P1 — foundations and commercial architecture | Confirm business facts/GBP eligibility; QA production redirects and rendered metadata; create the first two or three factually supported service landing pages; add explicit page-level social metadata. | Stronger commercial targeting without deceptive local tactics. |
| P2 — proof and content | Publish permissioned case studies; introduce an editorial standard for author bios, image alt text, update dates, and internal links; publish useful local/client-decision guides. | More topical depth, trust, and AI-citable evidence. |
| P3 — local prominence and schema | Complete factual GBP/citation work, pursue genuine local mentions, add approved local business/service schema, and connect real work pages to service hubs. | Better local entity confidence and Maps eligibility support. |
| P4 — measure and iterate | Establish Search Console/GA4/Bing baselines; run Lighthouse and field-data checks; quarterly crawl/metadata/schema reviews; track branded and non-branded query groups. | Decisions based on observed data rather than assumptions. |

## 13. Audit limitations and evidence standard

Confirmed findings above are based on repository source, a successful local optimized build, and limited live crawler/search results. The audit did not access private third-party accounts, Google Maps/GBP ownership, Search Console, GA4, server/CDN dashboards, backlink tools, or keyword databases. It does not claim current rankings, traffic, review counts, search volumes, backlink counts, technical response headers, or real-user performance metrics. Recommendations should be implemented only after business facts, service scope, permissioned proof, and deployment access are approved.
