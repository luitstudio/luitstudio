# Admin dashboard redesign — work in progress

Branch: `feature/admin-dashboard-redesign`, based on SEO commit `a03f520`. The uncommitted SEO verification report and existing local QA files are preserved.

Reference inspected: Studio Admin 2.2.0, upstream commit `46b729b407db3a0535166d336513633595486fa9`, MIT license. The copyright and permission notice is in `STUDIO_ADMIN_LICENSE.txt`. The reference targets Next.js 16 and React 19.3; the existing project remains on Next.js 15.5 and React 19.1. No dependencies or database migrations were added.

## Implemented so far

- An admin-scoped neutral shell with desktop collapse, mobile dialog navigation, breadcrumbs, a light/dark toggle and account/sign-out menu. Existing server-side `getUser` check and sign-out action remain in place.
- A dashboard based on the existing database queries for posts, roles, applications, messages, team, accepted students and certificates, with recent applications, messages and posts. There is a warning when the basic table access checks fail; existing helper functions can also suppress more specific query failures, so an empty result is not yet conclusive evidence of an empty table.
- Studio Admin's card composition adapted for the existing application, with admin-scoped styles. Blog, careers, applications, messages, team, students and certificates have table layouts; blog has search, status filter and pagination; applications, careers and team have search and status filtering; messages have search and pagination. Existing actions and routes remain connected. A route loading skeleton and labels for student and certificate search were added.

## Incomplete

This is not yet the requested full template integration. The upstream shadcn sidebar, theme customization, dialog/dropdown/toast and other primitives have not been fully integrated. Forms, login, skeletons and module-specific interactions have not been redesigned or visually compared. No before/after module screenshots are available. Existing students are accepted applications, not separately editable student records. Read/unread message state is not present in the inspected data model and no such control was added.

## Security and verification limitations

No authentication, security middleware, CSP, server action or database policy was changed. Existing dashboard authorization checks for a signed-in user. Existing migration policies for several tables grant access to the `authenticated` role rather than a separate admin role; verify the production project's actual RLS policies, signup configuration and intended admin membership before release. No security certification is implied. No database records were modified.

TypeScript, lint and the production build passed for this work-in-progress. On the local production server, unauthenticated requests to the seven primary admin routes returned 307 to `/admin/login`; login, homepage, web-development service, robots and sitemap returned 200. This is not a complete security or public-site regression test.

Authenticated UI, CRUD, mobile/dark visual QA and screenshots require a safe test account and isolated test data. Do not use real production records for test writes. Do not deploy this incomplete work.

## Recovery continuation — 5 December 2026

Recovered the preserved working tree without resetting, discarding, merging, deploying, or mutating Supabase. The upstream clone remains at `46b729b407db3a0535166d336513633595486fa9`; its own local modifications were preserved.

### Additional integration

- Restored the missing upstream `input-group` and `textarea` primitives needed by the copied Studio Admin command/search UI.
- Converted Blog, Careers, Career Applications, Messages, Students, and Certificates indexes to the upstream Studio Admin card, table, input, button, and badge primitives.
- Preserved Luit queries, filters, pagination, URLs, edit links, server actions, and destructive-action components. No database schema or CRUD behavior changed.
- Team and existing edit/new/detail form layouts remain on the prior markup and require a final authenticated visual-alignment pass.

### Compatibility results

- `npm run typecheck`: passed.
- `npm run lint`: passed with `--max-warnings=0`.
- `npm run build`: compiled, type-validated, and generated routes successfully (build ID `AFdrk0N830kzIo91WoPa-`).
- Luit production QA server started on port 3008; upstream reference started on port 3009. No production service was changed.

### Visual QA and limitations

- Equal-size 1440px screenshot capture was attempted for both local servers. Chrome's GPU subprocess crashed before PNG output, so no new side-by-side captures are available.
- No authenticated browser profile or isolated Supabase test project was available. Authenticated real-data rendering, mutations, responsive/dark interaction, console checks, and visual parity remain pending.
- Exact visual parity is not claimed. The upstream shell, KPI/chart, and converted list primitives are integrated; final comparison needs a safe authenticated account and working capture environment.

### Files changed in this continuation

- `components/admin/studio-original/ui/input-group.tsx`
- `components/admin/studio-original/ui/textarea.tsx`
- `app/admin/(dashboard)/blog/page.tsx`
- `app/admin/(dashboard)/careers/page.tsx`
- `app/admin/(dashboard)/careers/applications/page.tsx`
- `app/admin/(dashboard)/contact-submissions/page.tsx`
- `app/admin/(dashboard)/students/page.tsx`
- `app/admin/(dashboard)/certificates/page.tsx`

## Continuation — Team index

- The Team index now uses the copied upstream Studio Admin `Card`, `Table`, `Input`, `Button`, `Badge`, and `Avatar` primitives while retaining its existing search, visibility filter, edit route, layout route, and delete action.
- TypeScript and lint pass after this change. A production build was started and compiled successfully; its generated build ID is `xo5ClRXwUzSsSCcr0qj4I`.
- Luit Studio is available for local authenticated, read-only QA at `http://127.0.0.1:3008/admin/login`. The already-running upstream reference is reachable at `http://127.0.0.1:3126/dashboard/default`; a new instance on 3009 could not be started because that working tree already has an active Next development server on port 3126.

## Runtime recovery — Tooltip provider

### Confirmed root cause

The copied Studio Admin sidebar calls the copied Radix tooltip `Root` through `SidebarMenuButton` whenever a tooltip label is supplied. Unlike the upstream root layout, the Luit admin shell did not wrap that tree in the matching `TooltipProvider`. This produced `Tooltip must be used within TooltipProvider` at `components/admin/studio-original/ui/tooltip.tsx:23`, including during the collapsed-sidebar and Quick Create rendering path.

### Fix

- Added `TooltipProvider` from `@/components/admin/studio-original/ui/tooltip` to `AdminShell` around the existing copied `SidebarProvider`.
- No alternate Radix import, dependency update, authentication change, Supabase access, or dashboard redesign was introduced.

### Verification

- Stopped the Luit server processes using the shared generated cache, removed only `luitstudio/.next`, and rebuilt it cleanly.
- `npm run typecheck` and `npm run lint` pass.
- `npm run build` completed successfully with build ID `fymYxxHedcEclZtthQ3Qb`.
- A single clean Luit development server is running at `http://localhost:3000`. Fresh `/admin` compilation completed and an unauthenticated request returns `307` to `/admin/login`; the prior 500/provider error is absent on that path.
- Authenticated rendering, collapsed-sidebar tooltip behavior, Quick Create, and account dropdown remain pending a manual sign-in through the existing local login flow. No credentials were requested or bypassed.

## Authentication V1 continuation

- Replaced the legacy admin-login presentation with an adaptation of upstream Authentication V1's split-screen layout.
- Reused the copied upstream `Button` and `Input` primitives, preserved the existing Supabase password sign-in request, session redirect, error state, validation attributes, loading state, and secure protected-route behavior.
- Added the requested password-visibility control and replaced placeholder branding with the existing official `Logo` component backed by `public/logo/luit-logo.png`.
- Deliberately omitted upstream demo social login, registration, mock submission, placeholder users, and promotional links because they are not configured in Luit Studio.
- TypeScript and lint pass after the login change. Visual/authenticated QA remains pending manual login at `http://localhost:3000/admin/login`.

## Authentication V2 replacement — 6 December 2026

- Replaced the interim V1 adaptation with the cloned upstream Authentication V2 layout structure: full-height two-column grid, left login region, and the V2 rounded desktop branding panel on the right.
- The admin parent layout now imports the existing admin-scoped Studio Admin token stylesheet. This gives `/admin/login` the same `background`, `foreground`, `input`, `button`, and typography variables before a user is authenticated; the public website does not import this stylesheet.
- The V2 branding panel uses the existing official Luit `Logo` asset and the requested copy: **Luit Studio**, **Design. Build. Launch. Repeat.**, **Studio Workspace**, and **Manage your content, team, enquiries and academy from one place.**
- Preserved the upstream V2 form geometry and original copied `Input`/`Button` primitives. The credential form continues to call only the existing Supabase password sign-in flow, retains validation/error/loading behavior, and adds a local password-visibility toggle.
- Removed V1-only presentation, public registration, Google/demo login, mock form submission, promotional content, and dummy branding. No auth users, session handling, authorization checks, database data, or external dependencies changed.
- `npm run typecheck`, `npm run lint`, and a clean `npm run build` all passed after the V2 replacement. The production build finished successfully with the admin login listed as a static route. A single clean dev server is running at `http://localhost:3000`.
- Desktop/mobile screenshot comparison with the upstream V2 route remains pending a compatible local browser capture session. Manual read-only sign-in is available at `http://localhost:3000/admin/login`; no credentials were requested or bypassed.

## Foundational design-system correction — 6 December 2026

### Compatibility findings

- Luit Studio uses Next.js `15.5.20`, React `19.1.1`, Tailwind `4.1.14`, and PostCSS `8.5.10`. Upstream uses Next.js `16.5.0`, React `19.3.1`, Tailwind `4.1.5`, and the same Radix/Recharts/Tailwind-v4 model. A public-site framework upgrade is not required for the copied admin primitives.
- Both repositories use the same Tailwind PostCSS plugin. The issue was integration, not Tailwind scanning or a missing package.

### Confirmed styling root cause and correction

- The initial scoped token file omitted upstream `--border`, `--muted`, complete chart tokens, and sidebar-primary token mappings. It also changed a data attribute without applying the upstream `.dark` ancestor required by all `dark:` utility variants.
- Restored the upstream token contract for the admin scope: semantic `border`, `muted`, chart, primary, input, ring, and sidebar variables now feed the Tailwind utility aliases. The dashboard shell adds/removes `.dark` together with the persisted admin theme choice; the login V2 route starts in the dark appearance required by the reference.
- This work remains isolated to `app/admin`; public global theme values and public-site CSS were not changed.

### Current verification

- `npm run typecheck` and `npm run lint` pass after the foundation correction.
- The running development server recompiled `/admin` and `/admin/login` successfully with no new server error output.
- Pixel-level computed-style comparison and the requested side-by-side screenshots remain pending an authenticated browser capture session. No claim of visual parity is made until those captures are available.

## Layout and chart root-cause correction — 6 December 2026

### Confirmed cause

- `SidebarInset` was a flex sibling of the sidebar spacer while being forced to `w-full`. That makes it claim the viewport width in addition to the sidebar width, which is the direct document-level horizontal-overflow mechanism.
- The outer admin main then used `overflow-x-clip`, concealing that structural error rather than resolving it.

### Structural fixes

- Replaced `SidebarInset`'s `w-full` with `min-w-0 flex-1`, and removed the main wrapper's horizontal clipping. Header, main, cards, table card, and chart card now carry appropriate `min-w-0` boundaries.
- KPI grid now uses one column on mobile, two from `md`, and four from `xl`, with shrinkable grid/card tracks.
- Kept table overflow responsibility inside the copied upstream table primitive rather than clipping the complete document.
- Activity chart now uses responsive shrinkable containers, Y-axis floor `0`, and Recharts `monotone` interpolation to prevent the prior `natural` spline overshoot below non-negative source counts.

### Verification status

- TypeScript and lint pass; the running development server hot-recompiled the affected admin module without runtime error output.
- Authenticated browser measurements (`document.scrollWidth === document.clientWidth`) and the requested viewport screenshot matrix require the active authorized admin session. These remain explicitly pending; no visual acceptance claim is made.

## Dark palette correction — 6 December 2026

### Confirmed styling mechanism

- Copied components correctly use Tailwind semantic utility aliases (`border`, `ring-foreground/10`, `bg-card`, `bg-muted`, `border-input`), not literal `border-white` classes.
- Luit's public stylesheet supplies its own `--color-*` aliases. The admin's semantic variables alone therefore did not reliably control the emitted utilities across the nested admin stylesheet and portal content.

### Scoped correction

- Defined resolved Studio Admin `--color-*` utility aliases on `.studio-original`, isolated to admin only. Dark values are: background `#09090b`, sidebar `#141414`, card/popover `#181818`, card border `#262626`, input `#383838`, primary text `#fafafa`, secondary text `#a1a1aa`, muted surface `#18181b`, and icon/active surface `#242424`.
- Light aliases remain defined under the existing admin light preference selector. No public site CSS or global `!important` override was added.
- This makes card rings (`foreground / 10`), table `border-b`, input borders, outline buttons, sidebar dividers, chart grid utilities, and portal content resolve through the same central palette.

### Verification

- TypeScript and lint pass after the palette correction.
- A different local process already owns port 3000; it was intentionally not terminated. Browser computed-style values and screenshot paths therefore still require an active authenticated browser verification, and are not claimed here without measurement.

## Direct overview-card correction — 6 December 2026

- The visible bright outline was traced to the copied shared Card's default `ring-1 ring-foreground/10` composition. This is a ring, not the normal border utility.
- Actual overview metric card elements now carry `ring-0`, `border-[#262626]`, the requested `#171717` to `#212121` gradient, `text-[#fafafa]`, and `shadow-none`.
- Actual chart and recent-enquiries card elements now carry `ring-0`, `border-[#262626]`, `bg-[#181818]`, `text-[#fafafa]`, and `shadow-none`.
- Actual metric icon containers now use `bg-[#242424]`, `border-[#353535]`, and `text-[#a1a1aa]`; metric labels/descriptions use `#a1a1aa`; values use `#fafafa`.
- Chart grid lines and axis labels are directly set to `#222222` and `#a1a1aa`, respectively.
- TypeScript and lint pass. The actual port-3000 server remains active. Browser computed-style capture and screenshots still require the authenticated dashboard browser session; no unmeasured screenshot path or computed CSS value is claimed.

## Floating-surface correction — 6 December 2026

- Quick Create uses the existing Radix `DropdownMenu` portal. The screenshot's navigation overlap was caused by the transparent floating surface, revealing sidebar content beneath it.
- The actual Quick Create portal content now has an opaque `#1c1c1c` background, `#303030` border, 12px radius, 6px padding, 220px minimum width, 8px trigger offset, high local z-index, and restrained elevated shadow.
- The actual Quick Create items and account-menu items now use 36px minimum height, 10px horizontal / 8px vertical padding, `#e4e4e7` text, `#2a2a2a` focus/keyboard-hover surface, and 6px item radius. Existing Radix focus, Escape, and outside-dismiss mechanics are unchanged.
- Quick Create trigger, mail button, and account dropdown now use the scoped dark interactive palette and suppress the shared bright ring only on those elements.
- TypeScript and lint pass. Open-state browser screenshots and computed styles remain pending direct authenticated verification; no screenshot path is claimed without a capture.

## Central admin component-system correction (6 December 2026)

### Confirmed root cause

- Copied Studio Admin primitives emit Tailwind v4 semantic utilities such as `bg-card`, `border-input`, `ring-foreground/10`, and `bg-popover`. These resolve from the semantic variables (`--card`, `--border`, `--input`, and `--foreground`) declared by `@theme inline`.
- The prior integration added parallel `--color-*` aliases but left the semantic variables themselves with upstream translucent-white values, including `--border: oklch(1 0 0 / 10%)`. Copied rings and borders could therefore still render bright in dark mode. Legacy Luit forms also use public aliases (`bg-white`, `bg-surface`, `text-ink`, `text-body`), creating a second inconsistent component system.

### Correction

- Added `app/admin/(dashboard)/admin-design-system.css`, imported only by `app/admin/layout.tsx`. It defines one palette below `.studio-original`; the public website does not inherit it.
- Updated the real semantic admin variables: page `#0c0c0c`, card `#181818`, popover `#1c1c1c`, border `#262626`, input `#353535`, primary `#fafafa`, secondary `#a1a1aa`, muted `#71717a`, and focus `#52525b`.
- The scoped system now covers cards, legacy form surfaces, inputs, textareas, selects, buttons, tables, badges, editor surfaces, dropdowns, select menus, popovers, dialogs, sheets, and command palette content. Existing corrected overview metric/chart card classes were left unchanged.
- Dialog and Popover portals now mount in `.studio-original`, matching Dropdown, Select, Sheet, and Tooltip portal containment.
- The existing Tiptap editor now uses reusable `admin-editor` and `admin-editor-toolbar` surfaces for its wrapper, toolbar, active states, content, code, table, and link styling.

### Verification

- GPU-disabled Chromium capture: `artifacts/admin-ui-audit/login-1440-after.png`. It confirms the local V2 login has opaque dark form surfaces, subtle input borders, a visible white primary button, and readable monochrome branding.
- `npm run typecheck` and `npm run lint` pass. A temporary Chrome profile accidentally created under `artifacts` was removed before the final lint run; screenshot PNGs remain.
- Unauthenticated `GET /admin` returns `307 /admin/login`; `GET /admin/login` returns `200`. Authentication behavior was not changed.
- Authenticated route-by-route screenshots, computed CSS readings, responsive checks, and a production build remain pending a manual authorized session. They are not claimed as complete.

## Dark-only admin enforcement (6 December 2026)

- Removed the admin `useState`/`useEffect` theme preference flow, local-storage key (`luit-admin-theme`), Sun/Moon imports, and the header theme-toggle button from `components/admin/AdminShell.tsx`.
- The admin shell now renders `.studio-original.dark` with the static `data-studio-theme="dark"` value from its first render. Saved browser preferences, system preferences, and route navigation cannot select a light admin appearance.
- Rebuilt `studio-original-tokens.css` as a single dark semantic token contract. The previous light selector and its light token set were removed; the CSS now maps the actual Tailwind-v4 semantic inputs (`--border`, `--input`, `--card`, `--popover`, etc.) to the dark system.
- The login root uses the same static dark token marker. The Authentication V2 branding panel is explicitly retained as an intentional fixed light panel (`#f4f4f5`) and is not a theme option.
- Browser verification: [login-dark-only-1440-final.png](artifacts/admin-ui-audit/login-dark-only-1440-final.png) confirms the dark-only login form, dark page background, subtle input borders, visible white primary action, and retained light branding panel.
- `npm run typecheck` and `npm run lint` pass after removal. Authenticated route coverage, responsive captures, and the production build remain pending an authorized manual session and are not claimed as complete.

## Sidebar/header separator regression (6 December 2026)

- Root cause: the copied sidebar desktop container used `border-r` / `border-l` with no accompanying border-colour utility; the admin header likewise used unqualified `border-b`. In Tailwind these borders inherit `currentColor`, which is the white admin foreground, rather than `--sidebar-border` / `--border`.
- Fixed the actual rendered elements: desktop sidebar uses `border-sidebar-border`, mobile Sheet sidebar uses the same token, and the header uses `border-b border-border`. The dark token contract resolves both `--sidebar-border` and `--border` to `#262626` (`rgb(38, 38, 38)`).
- Added `scripts/verify-admin-ui-tokens.mjs` and `npm run test:admin-ui`. It asserts the semantic token values, explicit desktop/mobile sidebar separator bindings, explicit header binding, opaque floating surface rule, and readable form-label rule.
- `npm run test:admin-ui`, `npm run typecheck`, and `npm run lint` pass. Authenticated browser screenshot/computed-style confirmation remains pending manual sign-in; it is not claimed as complete.

## Sidebar rail removal follow-up (6 December 2026)

- The remaining vertical line was traced in source to the rendered desktop `sidebar-container` branch in `components/admin/studio-original/ui/sidebar.tsx`: it emitted `group-data-[side=left]:border-r` / `group-data-[side=right]:border-l`. An unqualified Tailwind side-border uses `currentColor`, explaining why the line stayed white even after dark token changes.
- Removed those side-border utilities entirely. `SidebarRail` was checked but is not mounted by `AdminShell`, so its `::after` hover decoration is not involved.
- Added a narrow admin-scoped safety rule for only `[data-slot="sidebar-container"]` and the mobile `[data-slot="sidebar"][data-mobile="true"]`: `border-inline: 0; box-shadow: none;`. Cards, forms, tables, menus, typography, and header styling are untouched.
- Updated the regression script to assert that side-border utilities are absent and the desktop/mobile sidebar suppression rule remains present. `npm run test:admin-ui`, `npm run typecheck`, and `npm run lint` pass. Authenticated visual confirmation remains pending and is not claimed.

## Final sidebar and command-palette polish (6 December 2026)

- Sidebar token is now the requested `#171717`; main workspace remains `#0c0c0c`. The removed sidebar rail separator is not reintroduced.
- Quick Create is now the intentional primary exception from the dark palette: `#e5e5e5` background, `#171717` text/icon, no border, 40px minimum height, and 10px radius. The adjacent Messages control remains its dark `#181818`/`#303030` treatment.
- Route-aware sidebar navigation uses 40px default rows, muted `#d4d4d4` inactive text, `#262626` active surface, `#222` hover surface, and `#a1a1aa` group labels. Existing routes and collapse behavior are unchanged.
- Search remains the same command functionality/shortcut, but now attaches a dedicated `admin-command-dialog`/`admin-command-surface` treatment: 520px maximum desktop width, opaque `#171717` panel, `#303030` border, `#212121` input, 40px result rows, and `#262626` selected state.
- Expanded regression coverage checks the sidebar charcoal token, Quick Create intentional light action, command-panel opacity, and command dialog wiring. `npm run test:admin-ui`, `npm run typecheck`, and `npm run lint` pass. Authenticated screenshots and browser computed-style readings are still pending a manual session and are not claimed.

## Command-palette state correction (6 December 2026)

- The actual `cmdk` container now has the `admin-command` class. Native `[cmdk-item]` rows are explicitly transparent by default with `#e5e5e5` text, muted icons, no border, 10px radius, and 40px minimum height. Only `:hover`, `[data-selected="true"]`, or `[aria-selected="true"]` use the `#262626` selected surface.
- The command input’s `InputGroup` is now the sole visual search wrapper (`#212121`, `#2d2d2d`, 10px radius, 40px height). The nested command input explicitly has transparent background, no border, no outline, and no box shadow; wrapper `:focus-within` supplies the accessible focus indication.
- Results-list scrollbar styling is scoped to `[cmdk-list]` with a transparent track and `#404040` thumb. Its maximum height preserves scrolling only when results exceed the available area.
- `npm run test:admin-ui`, `npm run typecheck`, and `npm run lint` pass. Browser computed-style inspection and screenshots remain pending an authenticated local browser session and are not claimed.
