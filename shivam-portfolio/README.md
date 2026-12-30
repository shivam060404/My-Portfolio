# Shivam Kumar · Portfolio

This is a standalone Next.js 16 App Router project. Use Node 22.23.1 and npm 10.9.8. The repository uses one npm lockfile with a project-level legacy peer resolution setting. The UI uses CSS, system fonts, Lucide icons, next-themes and native dialogs.

## Local development

Run `npm ci` then `npm run dev`. No account or environment variables are required. Run the following release checks in order.

```sh
npm run lint
npm run typecheck
npm run content:check
npm run test:unit
npm run build
npm run test:routes
npx playwright install --with-deps
npm run test:e2e
git diff --check
```

`npm start` serves the production build. Playwright starts its own server on port 3456. It saves snapshots and failure traces under test-results. The route smoke script uses Next's internal mock request utilities in process. Recheck compatibility after upgrading Next. Run mobile Lighthouse three times on home, Arena and Gateway on the served release and compare medians before promoting.

## Publishing content

- Update verified profile, education, employment and awards in src/data/profile.ts. The printable HTML résumé, home and contact pages reuse these facts. Verify the printed output and email link after edits. The owner-approved PDF in public/resume.pdf is served at /resume.pdf. Review what the full PDF exposes before replacing it. Keep private notes and any other original documents outside this repository.
- Project files in src/content/projects use JSON metadata followed by a line containing three hyphens and the Markdown subset of MDX. See arena.mdx. Only trusted reviewed files are allowed. Marked renders Markdown and raw HTML, with no JSX execution. Use unique slugs and order values, HTTPS links and reviewed local assets. Update the curated four-project layout, the search text and the contract tests together for any collection change. Keep evaluation descriptions consistent with the metric table.
- Store private drafts outside Git. Only move approved articles into src/content/writing. Supply slug, title, summary, tags, related project slug in related, status published and an ISO date in date. Optional updated must be on or after date. Use fenced code and HTML figure with figcaption for diagrams. Use media for the reviewed local image path. Draft status excludes entries from public listings. Publishing the first article enables writing routes, search summaries and sitemap entries. Update the empty-catalog assertion in tests/seo.test.ts on first publication.
- Rebuild to regenerate static paths, search passages in src/lib/passages.ts, command entries and SEO. Ask Shivam always supports local keyword matching and can use optional Sarvam inference. The portfolio stores no prompts on the server. Replay uses a fixed redacted fixture with manual steps. Lab graph and coverage are illustrative. Live tool calls, financial accounts, email delivery and analytics are disabled.
- Artwork in public is checked in. scripts/field.mjs regenerates the particle surface using sharp from the Next installation. The social image is a separate reviewed asset.

## Deploy to Vercel

Deploy from the `shivam-portfolio` directory. It contains `vercel.json`, the npm lockfile and the public assets. Check that the Vercel project uses Next.js, Node.js 22, `npm ci` and `npm run build`. The owner-approved résumé PDF is intentionally public. The upload excludes local environment files and test artifacts.

For the CLI path, authenticate with your personal Vercel account and link this directory to the intended project. Use the preview to verify the site before publishing it. The CLI returns a real URL only after the deployment is created.

```sh
npx vercel login
npx vercel link
npx vercel deploy
```

Open the preview and verify the homepage, four case studies, the résumé download, contact, a missing project URL and local assistant search. If the preview requires Vercel authentication, leave that protection in place. After checking the preview, publish the tested revision.

```sh
npx vercel deploy --prod
```

Open the production URL signed out and test the same journeys. Use the production domain shown in the project’s Domains list as the shareable URL. Set `SITE_ORIGIN` to that verified HTTPS origin without a trailing slash, then redeploy to enable production canonicals, sitemap and indexing. Without `SITE_ORIGIN`, the site is still usable by direct link and stays out of search indexing.

If using Git integration instead, import only this application repository and set the intended production branch in Vercel. Use a preview branch for the smoke check, then release the tested change through the production branch. Use one deployment path for each release.

If a deployment regresses, restore the previous verified deployment in Vercel and repeat the signed-out smoke checks. Sarvam credentials are optional for initial publication. Add them in Vercel only if you also configure the shared Redis budget.

## Ask Shivam with Sarvam AI

Ask Shivam works locally with the published content index and needs no credentials for search. A conversation stays in its tab. Each answer can use up to three earlier questions to resolve follow-ups.

To enable model responses, set `AI_ASSISTANT_ENABLED=true`, `SARVAM_MODEL=sarvam-105b-conversations`, and a real `SARVAM_API_KEY` in Vercel’s server environment or an ignored `.env.local`. Also set `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` for a shared inference budget. Use separate credentials for preview and production. The placeholder `your_api_key` leaves local mode active. Keep each key out of Git and browser variables.

`PORTFOLIO_RAG_MINUTE_LIMIT` and `PORTFOLIO_RAG_DAILY_LIMIT` default to 8 and 50 calls. They apply across site instances and reset on fixed minute and UTC day boundaries. The budget reserves an attempt before inference, including attempts that later fail. Redis stores only counters. If Redis or Sarvam is unavailable, the interface uses local results.

With Sarvam enabled, submission sends the question, up to three earlier questions, and retrieved public passages to Sarvam. Visitors can turn Sarvam off in the interface. The app keeps no server-side transcript. Sarvam constructs an extractive answer by selecting and ordering sentence ranges from retrieved passages. The route verifies every range, shows the original text and source URL, and keeps the full passage together for reported numerical results. It never renders model-authored claims, URLs, or HTML. Passage selection may still be imperfect, so the original sources remain a click away.


### Provisioning and live verification

Create or select an Upstash Redis database with REST enabled. Select Free when your account offers it and place the database near the Vercel function region where practical. Copy the REST URL and write-capable REST token directly into the server environment along with the Sarvam key, model and enable flag. If you connect Upstash through Vercel Marketplace, its automatically provisioned `KV_REST_API_URL` and `KV_REST_API_TOKEN` also work. The app prefers a complete explicit Upstash pair and never combines values from the two pairs. A read-only Redis token cannot reserve quota. Keep production credentials separate from preview credentials. The app uses Redis for atomic counters only. It has no model or cache dependency for public pages.

For Vercel, set the variables under the intended project and environment, then redeploy the same commit. The /ask page reads configuration when it builds, and /api/ask checks it at runtime. The route uses the Node.js runtime with a 15-second maximum function duration and an 8-second upstream deadline. To disable model calls, turn off the enable flag and redeploy.

From the project root, run `npm run test:assistant:live` against a local production server on port 3000 or `npm run test:assistant:live -- https://your-verified-site` against a deployed origin. The smoke test verifies that the UI advertises Sarvam and that two requests return grounded responses with live published citation links. It consumes two requests from the configured budget if both succeed. A local fallback, disabled configuration, invalid structured output or dead citation fails the check. The script reads no secrets and prints no provider responses.
