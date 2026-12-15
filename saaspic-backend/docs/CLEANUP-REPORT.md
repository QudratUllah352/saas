# SaaSpin safe cleanup — 19 October 2026

## Changes and evidence

- Removed `saaspic-frontend/src/app/page.module.css`: unimported Next starter CSS, including its mobile, hover and dark-mode rules. Checked application imports and repository references; CSS Modules require an import to apply these locally scoped selectors.
- Removed `saaspic-frontend/src/components/DealsHeader.jsx`: no imports or references outside its definition. Kept the global deals selectors because other markup can use them.
- Consolidated identical clipboard state, copy handler, failure behavior and two-second reset from `ReviewShare.jsx`, `BlogShare.jsx` and `ComparisonShare.jsx` into `src/lib/useCopyLink.js`. Share URLs, markup, labels and classes are unchanged.
- Removed unused `useRouter` import and hook call from `src/app/reset-password/page.js`. The router value had no reads or navigation calls.
- Removed two diagnostic `console.log` calls from `saaspic-backend/controllers/searchController.js`. Search queries, category lookup, responses and error logging are unchanged.
- Updated `saaspic-frontend/eslint.config.mjs` to exclude the generated `design-review/chrome-layout-profile` tree, which the baseline lint command scanned as JavaScript source. Review scripts remain linted.
- Added read-only `saaspic-frontend/scripts/cleanup-audit.cjs` to reproduce source-size totals and detect exact duplicate declarations within rules. Uses the already installed PostCSS tooling; no packages installed or removed.

## Measurements

Uncompressed bytes of files under frontend `src`, measured from disk. These are source inventory sizes, not network transfer or bundle sizes.

| Inventory | Before | After | Reduction |
| --- | ---: | ---: | ---: |
| CSS source | 560,463 | 557,701 | 2,762 |
| JS/JSX/MJS source | 757,242 | 756,309 | 933 |
| CSS files | 16 | 15 | 1 |

The removed CSS and component were already outside the import graph, so their deletion does not itself reduce downloaded assets. No production CSS, JavaScript bundle, gzip, page-load or Core Web Vitals comparison was obtained. No performance speedup is claimed.

## Audit findings and preserved code

All 16 original frontend CSS files were parsed, including globals, component styles, CSS Modules, public pages, admin styles and detail styles. No identical property/value/importance declarations within individual rules were found. Repeated selectors across different rules are not necessarily redundant.

`globals.css` remains 418,743 bytes with 2,951 rules, 481 important declarations and 656 selector strings occurring more than once. The 600px media condition occurs 36 times and the 700px condition 21 times. These are candidates for deeper review, not proof of dead CSS. Consolidating separated media blocks can change source order and the cascade. Global/public/admin overrides, responsive rules, dynamic state selectors and important declarations were retained without browser evidence that removal is safe.

Reviewed frontend imports and client directives/hooks; ran an additional unused-variable check across frontend source and backend controllers. It identified the unused reset-password router removed above; backend controllers produced no unused-variable findings under that check. Client components using state, routing, browser APIs or event handlers retain their boundaries. Public server rendering, metadata, structured data, data fetching, authentication, routes, affiliate behavior, AI features, schemas and API formats were not changed.

No dependency was removed: this pass did not establish a safe package removal. Sample data files and uncertain exports were retained. No broad CSS purge, client/server conversion or new lazy-loading behavior was introduced.

## Verification

- Baseline and final `npm run build -- --webpack` both stop during Next configuration loading: `Production SITE_URL must use HTTPS and a public hostname, not a local/private address.` Existing configuration validation was preserved; environment files were not edited.
- Baseline application-source ESLint: **10 errors, 26 warnings**. After cleanup: **10 errors, 26 warnings**. Existing errors concern hook immutability and set-state-in-effect; warnings concern hook dependencies and image elements.
- Full final `npm run lint`: **13 errors, 26 warnings**, including three existing `no-assign-module-variable` findings in design-review scripts. Full baseline: **33 errors, 49 warnings**, including the generated Chrome extension profile. The reduction in full-command findings comes from excluding generated browser data, not repairing application issues; the source-only comparison above is the meaningful application comparison.
- Targeted ESLint on all three changed share components, the new hook and reset-password page passes. `git diff --check` passes. Backend search controller passes `node --check`.
- Backend isolated suites: **25 passed, 0 failed** across admin deals, affiliate analytics, AI product, deal dates and deployment tests. They cover controller behavior, authorization, filters, submission moderation, CORS, login limiting and AI draft mapping.
- Initial backend all-suite run: **25 passed, 1 failed**. `authAndTeam.test.js` could not connect to Atlas due to an SRV DNS timeout. That integration script requires an API server and creates test database records; it is not treated as a successful integration check.
- Frontend existing suites: **18 passed, 4 failed**. Blog-layout tests cannot resolve `@/components/Breadcrumbs` in their custom loader; offer-date tests attempt to load nonexistent `api-url.mjs.jsx`. These failures occur in test module resolution; those loaders were not modified. Passing checks include admin deal forms, API/site URL validation and AI product form behavior.

## Remaining verification and opportunities

No live application listeners were found on ports 3000 or 5000 during checking. No browser layout, interaction, route or console-error verification was completed. Exact visual equivalence and runtime behavior remain unverified.

With working production URL settings and a test API/database, build and compare production assets, then check desktop/tablet/mobile homepage, deals listing/details and category filters, reviews listing/details, comparisons listing/details, blogs listing/details, admin dashboard, AI forms and reset-password flow. Exercise clipboard success/failure and the two-second copied indicator, affiliate redirects, navigation, loading/error/empty states, hover and focus. Repair the custom frontend test loaders before relying on those suites for regression coverage.

The largest remaining opportunity is a browser-assisted audit of global CSS and its page/admin overrides. Avoid automatic selector deletion or regrouping media queries until dynamic classes and representative states are covered. Existing React hook lint errors and image loading deserve separate focused changes with behavioral and visual checks.

No changes were committed or pushed.
