# Royale Display — Technical Handover
Audit date: 26 December 2026

## Scope and baseline

Reviewed the supplied 219-file ZIP: React/TypeScript source, all component and data files, both stylesheets, HTML and schema metadata, deployment configs, package manifest and lockfiles, environment example, documentation and media inventory. The active import graph was traced from src/main.tsx. Literal local media references and the dynamic monochrome logo path were checked. The original archive was not altered.

The original project installed successfully using npm ci (184 installed packages), passed its TypeScript check, and built using Vite. Browser smoke checks loaded its homepage, one product and one project without page errors. The original homepage hero was captured for comparison.

This is a static frontend, not a full-stack application. No server executable, API integration, database schema, authentication system or functioning CRM exists. The only environment example contained unused placeholders. No real credential was identified in the reviewed files/pattern scan; this is not a guarantee against every possible credential format.

## Findings and changes

| Original finding | Resolution |
| --- | --- |
| 17 disconnected components, including obsolete detail modals, demo sections and duplicate product/project presentations | Removed after import-graph and reference checks. All active sections and existing detail paths retained. |
| Public mock CMS with demo contact and in-memory-only lead records | Removed the mock CMS and its public entry point. Real company statistics remain static catalogue data. No customer records are stored in the browser. A genuine authenticated CMS would be a separate feature. |
| Footer fabricated a callback-success status after an artificial delay | Replaced with validated, URL-encoded WhatsApp handoff; user must send the prepared message in WhatsApp. |
| Download generated a personalized text blob while claiming to be an official 48-page catalogue | Retained the supplied company summary as a genuine downloadable text file, without visitor PII or invented page counts. Catalogue requests use a validated WhatsApp handoff. No unsupported PDF was fabricated. |
| Inconsistent contact numbers, locations and emails in the generated profile and links | Used the existing primary phone and company contact in active data/footer/schema as the consistent contact source; verify these with the client. |
| Privacy Policy / Terms of Supply links led to About, not legal documents | Removed these misleading links; no genuine policy or terms supplied. Publish approved texts separately. |
| Duplicate media directories and unused colour logos | Removed byte-identical copies and unreferenced assets. Every retained JPG/PNG is byte-identical to the input. Dynamic monochrome wall logos remain intact. |
| HEVC videos and unnecessarily large MP4s | Converted selected videos to H.264/AAC, preserved dimensions, duration and original filenames, enabled MP4 fast-start. All original supplied media remains in the untouched archive. |
| Empty video dialogs that only said “coming soon” | Video control is shown only when actual video content is supplied. |
| Unused AI Studio API/backend packages and configuration | Removed Google GenAI, dotenv, Express, motion (alternate animation package), Express types, autoprefixer, esbuild and tsx as unused direct dependencies; transitive requirements remain managed by npm. Consolidated to npm/package-lock. |
| Nonstandard Vite config and AI Studio-specific watch flags | Simplified Vite config, eliminated unused alias and environment-dependent HMR flags. |
| Inconsistent code formatting, excessive obvious JSX comments, unused props/imports | Applied consistent formatting, removed obsolete props and comments, added strict TypeScript and unused-local/parameter checks. Kept the existing component architecture and meaningful license comments. Business reference data was not discarded solely because it is not currently rendered. |
| Hard-coded project category counts | Counts now derive from the actual filter predicates. |
| Route-specific SEO and missing logo metadata path | Added per-detail title, description and canonical metadata, Open Graph image, sitemap and robots.txt. Removed nonexistent logo URL from Organization metadata; unknown routes render not-found content and noindex. SPA pages remain client-rendered. |
| Basic accessibility / loading behavior | Added accessible labels, tab/filter state, native catalogue dialog with Escape/focus restoration, reduced-motion preferences and deferred inline video fetches. Existing galleries, technical drawings and responsive sliders retained. |
| Missing security-related hosting headers | Added basic response header configuration for Vercel/Netlify. Hosting-specific behavior is not yet verified on a live deployment. |

The original marketing copy, company claims, testimonials, product specifications and project data are retained except where misleading demo functionality or contradictory contact details were corrected. This audit does not independently substantiate external testimonial endorsements, certification, technical capacity, brand claims or project facts.

## Size and dependencies

- Original project: 193,443,390 bytes uncompressed (193.4 MB).
- Cleaned project source, assets and documentation: approximately 83.6 MB uncompressed before final verification evidence, about 57% smaller.
- 77 original files removed; 26.8 MB removed through redundant files and unused assets alone.
- Three original videos optimized; all six retained videos use H.264 and the original frame dimensions, durations and filenames. FFmpeg verified that a midpoint frame decodes in each clip; all six clips played in the final Chromium production preview (video currentTime advanced over 0.5 seconds). 102 retained images were verified as valid and byte-identical.
- Direct package declarations reduced from 20 to 12; original npm ci installed 184 packages, clean install installed 47 on the audit platform (optional dependency counts vary per OS).
- Raw compiled CSS: 88.84 KB → 68.46 KB; compiled JS: 492.89 KB → 481.75 KB. These are Vite size output, not a measured page-load speed claim.

## Files removed

See removal-manifest.json for every exact path, size and reason. The original archive remains the recovery source. No active product gallery photographs, technical drawings, monochrome logos, project routes, or supplied videos were deleted.

## Validation

- Original npm ci, TypeScript and Vite build: passed.
- Clean npm ci, strict TypeScript, unused-local/parameter checks and Vite production build: passed.
- Node asset and sitemap integrity tests: passed.
- npm audit (both production-only and complete dependency tree): 0 reported vulnerabilities at audit time. Registry audit is a point-in-time dependency check, not a full penetration test.
- Browser testing: local production preview in headless Chromium; desktop viewport 1440 × 900, mobile viewport 390 × 844. 39/39 main automated browser checks passed, including all 21 product routes, all seven project routes, desktop homepage and media loading, filters, intro skip, invalid/valid contact and catalogue forms, WhatsApp URL construction (intercepted; no actual message sent), download, galleries and keyboard navigation, drawing controls, dimensions, video modal/clip selection, mobile menu, touch carousel scroll, unknown paths, no page errors and no failed local HTTP requests.
- Additional mobile sweep: all 29 valid routes (homepage + 21 products + 7 projects) passed the one-H1/no horizontal document overflow check at 390 px, with automatic intro dismissal also passing.
- Homepage hero visual comparison: original versus cleaned desktop capture had mean absolute RGB difference about 0.002 on a 0–255 scale (0.006% of pixels changed by more than 20 levels). No intentional visual redesign.
- External fonts, WhatsApp and other third-party network requests were isolated during automated browser tests. No external messages were sent. Live recipient ownership, external link availability, content accuracy, hosting redirects and cross-browser Safari/Firefox compatibility are not verified.
- See tests/assets.test.mjs for repeatable dependency-free local integrity checks, and verification-results.json for the recorded browser, mobile and media checks.

## Before public launch

1. Confirm the intended production domain, primary WhatsApp phone, contact email, office address, product specifications, certification, claims and testimonials with Royale Display. The selected contact was already present in the supplied site's primary business data, not independently verified.
2. Provide an approved full PDF catalogue; only the supplied text summary exists in the project.
3. Provide approved privacy policy and terms; review privacy disclosure for the WhatsApp contact flow.
4. If a real CRM is required, implement a server-side lead form with delivery/storage, input validation, abuse protection, proper access control and privacy/retention decisions. The current implementation deliberately uses a direct WhatsApp handoff, not simulated data capture.
5. Verify live hosting headers, HTTPS, external links and real mobile devices on the final domain. For server-rendered social previews or fully crawlable unique metadata, consider a prerender/SSR strategy later; this handover retains the existing SPA architecture.

No paid service was introduced. No unverified backend was invented.
