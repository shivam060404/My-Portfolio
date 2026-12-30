# Portfolio release report · 30 December 2026

Local build verified. Public release pending. Repository root is shivam-portfolio only. The working tree was clean after verification.

| Area | Evidence |
| --- | --- |
| Core | e761547, 11 pages, 14 passing unit tests, 9 content checks included. See verification/core.log. |
| Final | b8e8b2f0e9d52f9602166eeb8d06a2d8a6bc2745 on main. 13 public pages plus icon, robots and sitemap. See verification/completed.log. |
| Routes | /, /about, /ask, /contact, /experience, /lab, /projects, /research, /resume and /projects/ followed by trust-safety-arena, agentic-mcp-gateway, multi-uav-disaster-response or fincoach. |
| Responses | In-process Next handler returned 16 successful responses. /writing, /writing/missing and /projects/missing returned 404. The two unknown slugs logged Next NoFallbackError while returning 404. Header checks passed. No network server involved. |
| Evidence | Evidence.md records résumé mapping and omitted links. The anonymous reader matched GitHub, FinCoach and UAV from cached pages. Other social, repository and demo actions hidden. No fresh signed-out browser confirmation. Printable HTML replaces the original. No phone, PIN, original PDF, draft slugs or unsupported employer match in scanned public HTML, RSC and JS. |
| Browser | Chrome screenshots of static core home at 360×800, 390×844, 768×1024 and 1440×900, both themes, inspected in session. Responsive review.html recreates the grid from final static markup and source CSS. It is a layout preview with interactions disabled. No exported browser PNGs. |
| Accessibility | Final Chrome axe-core static HTML checks in both themes on home, Arena and Gateway found zero violations. 36, 36 and 31 rules passed per theme respectively. One incomplete contrast rule per homepage on the onboarding figure. Calculated minimum foreground contrast on the solid panels was 7.36 in dark and 5.51 in light. Hydrated states, 200% zoom, keyboard and touch suite still need verification. |
| Interaction | Chrome isolated React replay verified approval, failure, issue #1042, Sheets retry, completion and reset with focus. Rejection and stale callbacks covered by reducer tests. The static Next file alone did not hydrate. Local search returns published excerpts. 20 search tests include unknown questions, scope, injection and mock ranker failure. No authorized live inference, email provider, analytics or Speed Insights. |
| Writing | Two private drafts in drafts outside the repository. No approved article deep link available. Writing remains unpublished. |
| Release | No authorized remote or project linkage, connected account, deployment ID, previous rollback target or verified hosting URLs. The network check escalation was rejected by sandbox policy. No changes on Vercel. See shivam-portfolio/README.md for setup, release, smoke tests and rollback. |

## Verification

From the app root the clean install used a temporary writable copy of the offline npm cache. It was removed after testing. Use npm ci with registry access on a normal machine.

```sh
npm ci --offline --cache ../cache --no-audit
npm run lint
npm run typecheck
npm run content:check
npm run test:unit
npm run build
git diff --check
npm run test:routes
python3 ../crawl.py
npm run test:e2e
node_modules/.bin/playwright test --list
```

389 packages installed. Lint, typecheck, 12 content checks, all 40 tests across five files (including the content checks), build, diff, 19 in-process response checks and a crawl of 13 public pages passed. The private crawl helper now resides at ../verification/crawl.py. Origin behavior was tested with a mock production environment. The unconfigured build remains noindex with no guessed canonical domain.

Playwright discovered 27 cases but ran none. Both release attempts stopped at server startup with listen EPERM on 127.0.0.1:3456. Direct Chromium launch hit macOS process permissions. Matching WebKit and Firefox revisions were unavailable. Lighthouse was absent and no listening server was permitted. Neither release has Lighthouse medians, comparative performance scores or field measurements. GitHub Actions has not run remotely.

## Implementation choices

The offline npm cache supported a strict Next.js and TypeScript build. The pnpm scaffold, Tailwind native tooling and full MDX compiler were unavailable in the chosen offline setup. The app uses one npm lockfile, plain CSS, native controls and trusted Markdown with JSON metadata in .mdx files. Replay is manually stepped and deterministic. No model, hosted demo, financial account or external tool is called.

## Follow-up audit

Current verified commit is `da45080`. The working tree is clean. This audit supersedes test counts and completion status above.

| Phase | Status | Evidence and remaining work |
| --- | --- | --- |
| 0. Evidence | Partial | Résumé-backed content and HTML fallback retained. Anonymous checks could not verify Arena, Gateway or LinkedIn. Fresh signed-out verification remains open. |
| 1. Pipeline | Partial | Lint, types, production build and smoke checks pass on the pinned npm setup. The development listener is blocked locally and CI has not run remotely. |
| 2. Design | Partial | Chrome static visual review at four widths in both themes. Interactive keyboard, resizing and persistence checks still require a served browser. |
| 3. Case studies | Passed locally | Four production project routes return 200. Unknown slugs return 404. Whitespace in the Arena metric column keeps each percentage together on narrow screens. |
| 4. Recruiter journey | Passed locally | Crawl verified all public links across 13 pages, including direct home links to both flagship projects, contact and résumé. |
| 5. Contact and SEO | Partial | Published route set, production-origin fixture, CSP and noindex fallback verified. Contact clipboard fallback has a Playwright case pending browser execution. Chrome print preview could not be confirmed. |
| 6. MCP simulation | Partial | Reducer tests pass. Home and Gateway now render the same ordered fallback for JavaScript-disabled readers. Full keyboard and touch tests await the served browser. |
| 7. Release checks | Partial | Build and static Chrome review passed. Test discovery found 36 E2E cases. The sandbox blocks loopback startup. Lighthouse medians and hydrated accessibility checks remain unavailable. |
| 8. Core Vercel release | Blocked | No linked project or Git remote and Vercel connection still absent. Shell DNS to the Vercel API remains unavailable. |
| 9. Lab | Partial | Seeded search covered in unit tests. Onboarding graph exposes a direct-prerequisites list. Added browser tests for lab interactions. |
| 10. Assistant | Passed locally | Search cards now cite anchored passages and index article body sections. Retrieval tests pass. Authorized inference remains optional and unconfigured. |
| 11. Writing | Passed with publication pending | An isolated production fixture returned 200 for article index and deep link. The citation anchor appeared in the article and search data, and the canonical URL appeared in the sitemap. Private drafts remain outside the app. |
| 12. Handover | Partial | Final build, 13 content checks, 41 unit tests, 19 in-process production responses, 13-page crawl and diff checks passed. Full E2E, performance and deployment verification remain open. |

The follow-up ran `npm run lint`, `npm run typecheck`, `npm run content:check`, `npm run test:unit`, `npm run build`, `npm run test:routes`, `git diff --check`, the static crawl, Playwright discovery and `npm run test:e2e`. See verification/follow-up.log. The isolated writing fixture used a synthetic production origin and content in a temporary directory. Its 20 response checks passed. The actual public build contains neither the fixture nor the private drafts.

## Terminal browser verification

The user ran `npm run test:e2e` from Terminal against the production build. All 36 cases passed in 2.4 minutes across Chromium, Firefox and WebKit. Playwright’s last-run record confirms passed with no failed tests. The verified changes are committed as `679365a`.

This closes the browser-execution blocker for local release checks. The suite exercised keyboard and mobile navigation, both themes, responsive layouts, axe checks, workflow replay, clipboard fallback, Lab controls, search citations and direct route responses. The three `NoFallbackError` log entries are consistent with running the deliberate missing-project URL assertion once in each browser. The assertion verified HTTP 404 in each case.

Lighthouse, Vercel preview and public production verification remain outstanding.

## Reviewer accessibility audit

Commit `d8b11bf` adds a homepage HTML résumé link alongside the PDF download, a focusable skip destination, correct project and experience heading levels, larger header controls and descriptive dialog triggers.

- Final local production build, lint, TypeScript, 60 unit tests and 20 production request-handler checks passed. The PDF responded with HTTP 200, application/pdf and bytes identical to the owner-approved source. A built HTML crawl checked 425 link and fragment references across all 13 public pages.
- Chrome ran axe WCAG 2.2 AA-tagged checks on 26 static snapshots across all 13 pages at 320 px dark and 1440 px light. Zero violations or horizontal overflows were detected. Six incomplete contrast checks all concerned the onboarding diagram’s decorative arrows. Their foreground and panel colors measured 12.75:1 in dark mode and 5.51:1 in light mode.
- The updated Playwright suite discovers 78 checks across Chromium, Firefox and WebKit, including keyboard focus, interactive axe checks and the résumé download. An attempted run stopped before execution because this workspace cannot bind the server port. The earlier 36-test Terminal pass predates the current changes.
- The original PDF contains selectable text and lacks structural tags, language metadata and a document title. Three embedded link targets are placeholders. The original is still byte-for-byte intact, and the homepage offers the printable HTML résumé as another reading option.
- No Vercel deployment or live reviewer access was verified.

### Cross-browser follow-up

The full Terminal run at `d8b11bf` passed 76 of 78 checks. All three résumé view and download tests passed. The remaining failures were Firefox’s axe injection under CSP and WebKit’s page setup timeout. Commit `fd02ecc` loads axe before navigation, gives the route audit a timeout that applies during fixture setup, and closes manually opened test pages. The user reran the keyboard and Gateway accessibility checks across all three browsers. All 6 passed in 6.1 seconds, including both prior failures. No full 78-case rerun has been recorded after this test-only change.

## Sarvam assistant production check

Commit `5fafc4e` contains structured span selection through Sarvam V2, validation against published evidence, tab-scoped follow-up memory and the existing atomic Upstash rate and daily counters. In the available local configuration the server fails closed to local retrieval. A separate production build with synthetic preview credentials exercised two cited turns through the actual Next.js request handler with both providers mocked. It verified the default Sarvam control, quota reservation before model selection and no credentials in HTML or client JavaScript. Lint, types, all 75 unit tests, build and 20 route checks passed. The local build was checked against the real configured Sarvam key and did not expose it in browser assets.

Upstash and Vercel are unconnected. The Upstash REST URL and token are missing. Outbound DNS and a local listener are unavailable in the workspace, so no cloud resource, environment change, live inference or hosted deployment was verified. Once the app is configured and served, run the assistant smoke command documented in the README. It fails if either turn falls back or its evidence links do not resolve.

## Vercel deployment preparation

Commit `4352b64` pins Next.js 16.5.3, includes the Next.js Vercel preset with a frozen npm install, and excludes local environment files and test outputs from CLI uploads. An isolated install from the lockfile passed lint, typecheck, 13 content checks, 75 unit tests, a production build, and 20 production response checks. The tracked deployment inputs include the owner-approved public résumé PDF and exclude the raw workspace inputs. See verification/vercel-preflight.log.

Vercel’s dashboard returned a sign-in page. No Vercel project or Git remote is linked, and the shell cannot resolve Vercel’s API. The offline CLI attempt also lacked a cached dependency. No preview, deployment ID or production URL has been verified. The CLI and Git deployment sequence is in the app README. The app works with local-only search until optional provider credentials are configured.
