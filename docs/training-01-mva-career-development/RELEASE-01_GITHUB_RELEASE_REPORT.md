# RELEASE-01 GitHub Release Report

**Date:** 2026-12-17
**Branch:** `main` tracking `origin/main`
**Previous HEAD:** `bace0458d8f4c1fd3be4d7df0b3274e9502fee8b`

## Scope reviewed

Release 01 consolidates the sixth MVA career development tier, the separate intake and free masterclass registration details, sitewide rotating announcements, removal of the featured event popup mount, and the shared sticky navigation and announcement layout. The release retains the seasonal theme components needed by the active site layout.

## Files included

- Training content and lifecycle: `src/content/careerDevelopment.ts`, `src/content/classes.ts`, `src/content/upcomingTraining.ts`, `src/lib/cms/siteContent.ts`, `src/pages/ClassesPage.tsx`, and `src/pages/OfficialLaunchPage.tsx`.
- Site announcements and popup removal: `src/content/announcements.ts`, `src/components/layout/AnnouncementBar.tsx`, `src/layouts/SiteLayout.tsx`, and `src/pages/HomePage.tsx`.
- Shared site and seasonal dependencies: `src/components/layout/SiteHeader.tsx`, `src/components/layout/SiteFooter.tsx`, `src/components/home/HeroSection.tsx`, `src/components/seasonal/`, `src/config/seasonalTheme.ts`, and `docs/CHRISTMAS_THEME.md`.
- Phase documentation: `ANNOUNCEMENT_MANAGEMENT_GUIDE.md` and the TRAINING-01B through TRAINING-01G implementation reports in this directory.

The release keeps the existing five training tiers and their payment destinations in the training content source. It does not publish content to Sanity or change Sanity schemas.

## Files intentionally excluded

- `.env.example`, `docs/LAUNCH_PROMOTION.md`, `src/lib/launchPromotion.tsx`, and `src/lib/launchPromotionSchedule.ts`: unrelated launch-promotion changes.
- `src/components/home/HomepagePromotion.tsx`: unused popup component changes; the homepage no longer mounts it.
- `sanity/.sanity/runtime/app.js`: generated Sanity runtime change.
- `docs/system-audit-2026-12-16/` and `docs/visual-design-audit-2026-12-17/`: audit artifacts not needed for implementation or release.
- `source-media/` and `src/assets/optimized/team/public_relations_officer.jpg`: unrelated local media.
- Any local environment files, build output, credentials, and other unrelated changes.

Excluded local work was preserved in place.

## Verification

- `git diff --cached --check`: passed after removing trailing whitespace from the staged 01B report.
- `npm.cmd run typecheck`: passed.
- `npm.cmd run build`: passed.
- An isolated temporary worktree was created from the previous HEAD with only the staged patch applied. `npm.cmd run typecheck` and `npm.cmd run build` both passed there as well. The isolated build warned that `VITE_GA_MEASUREMENT_ID` was not defined in the local environment; the build completed successfully. This environment-only warning did not expose or require a credential.
- No test script is configured in `package.json`; no automated test suite was available to run. No Sanity source or schema files are included, so Sanity checks and publication are not required.
- Registration URLs and source content were checked against the provided release specification; no registration forms were submitted and no analytics or emails were sent.
- No secret patterns were found in the proposed registration, announcement, seasonal, or phase documentation files. The staged inventory contains no environment files, generated build output, or participant data.
- Browser visual verification of the local site remains outstanding. Previous in-app browser bridge attempts timed out. Do not treat desktop/mobile layout, rotation, scrolling, or popup absence as visually confirmed by this report.

## Deployment and outstanding release gate

The repository configures Cloudflare Pages to build the Vite `dist` output. No GitHub Actions deployment workflow or repository setting in the checkout identifies the Cloudflare production branch. `main` is the configured upstream branch, but its Cloudflare production status must be checked in the Cloudflare dashboard. No Wrangler deployment command was run.

Because TRAINING-01G visual confirmation remains outstanding and a push to `main` may trigger production deployment, the GitHub push is held for explicit release approval after manual visual confirmation. After approval, push the verified local commit to `origin main`, then verify the deployment in Cloudflare. No Sanity publication is needed.

## Commit and rollback reference

- Previous commit / rollback anchor: `bace0458d8f4c1fd3be4d7df0b3274e9502fee8b`.
- This report is included in the local release commit; its hash is recorded in Git history and the final execution report. To roll back a pushed release safely, review and use `git revert <release-commit-hash>`; do not rewrite branch history. If Cloudflare has deployed it, verify the rollback deployment in the dashboard.
