# TRAINING-01B Sixth Tier Implementation Report

**Date:** 2026-12-17
**Scope:** Task B from the requested visual audit and targeted training update. No Sanity documents or production resources were changed.

## Initial implementation state

`src/content/classes.ts` contained five local training tiers. No TRAINING-01 implementation documentation or career programme was found. The existing classes page renders the tiers in a responsive two-column `md` / three-column `xl` grid and uses an inline flex card. Its upcoming “training & webinars” section resolves Sanity classes and appends local fallback class data. A pre-existing dirty-worktree edit adds an anchor to Foundations; that edit remains intact.

The existing five tier objects were left unchanged: Foundations `$15` / 8 weeks; Guided Path `$25` / 10 weeks; Full VMA Bootcamp `$50` / 12 weeks; Career Launchpad `$100` / 14–16 weeks; Team Training `$300 – $500` / scope and duration by agreement. Existing descriptions, delivery lists, badges, order, payment links and consultation behavior remain in place.

## Implementation

- Added the short card title `How to Land Remote Roles as an MVA` after Team Training using the existing tier-card markup; the upcoming training card uses the programme title `How to Land Remote Roles as a Medical Virtual Assistant`. Neither card has a badge or image. The tier keeps the existing grid, border, radius, padding, price/duration row, flexible list, CTA styles and hover/focus behavior.
- The new price is displayed as **USD 20** and is excluded from the existing launch discount rendering so the requested fee remains exact. Duration is **4 weeks**; content lists the approved career guidance, live-online format, weekly two-hour Saturday sessions, Africa/Kampala UTC+3 time zone, total eight hours, registration deadline and all four session dates. No trainer, certification or employment guarantee was added.
- Added one upcoming class fallback to the existing Upcoming training & webinars section. Its resolver removes a matching CMS record by the programme slug/title and uses the local canonical record instead, preventing duplicate cards and preventing an older matching CMS deadline from taking precedence. Other CMS classes and the existing generic training fallback remain in the list.
- The event card uses the existing `UpcomingCard`, including its normal border/surface and button styles. No artwork was found for this programme, so no image was added.
- Both active registration destinations use the approved [Google Forms URL](https://docs.google.com/forms/d/e/1FAIpQLSdaidlozmWw1ZFNpRqxs9B15JgROR5g_7WFh4_figzDEwmKrg/viewform?usp=publish-editor) and open in a new tab. The registration deadline is represented by the exclusive cutoff `2027-01-29T00:00:00+03:00`; it remains open through 28 January EAT. The tier and event-card labels become **Registration Closed** after cutoff. The click handler rechecks the cutoff to prevent a stale open page from navigating after closure.
- No payment or consultation URL for the original tiers was changed. No `UPCOMING CLASS` badge or replacement badge appears on the new tier.

## Files changed for Task B

- `src/content/careerDevelopment.ts` — shared programme details, registration URL, cutoff and date-check helper.
- `src/content/classes.ts` — typed tier list and sixth programme entry; the five existing tier entries are unchanged.
- `src/content/upcomingTraining.ts` — added one canonical upcoming class fallback, preserving the existing generic fallback.
- `src/lib/cms/siteContent.ts` — match/deduplicate the career programme and use its canonical local fallback.
- `src/pages/ClassesPage.tsx` — use the existing card pattern, display programme schedule details, and enforce deadline state on the tier/card registration CTAs.

The new audit documentation is under `docs/visual-design-audit-2026-12-17/`. Existing user modifications and untracked files listed in that audit’s executive summary were preserved. No Sanity schema, environment variable, dependency, backend, database, external form, production credential, commit, or deployment was modified.

## CMS publication requirements

No CMS publication is required for this implementation: both the new tier and the upcoming card are supplied by local fallback content. A matching published CMS class will be replaced by this programme’s canonical local record in the frontend until the fallback is intentionally revised. No CMS record was created or published. If the client wants this record managed in Sanity later, use the existing `class` schema, copy the canonical programme details/URL/cutoff, and update the resolver policy before relying on that record as the source of truth.

## Verification

- `npm run typecheck` — **passed**.
- `npm run build` — **passed**; Vite generated the production bundle.
- Controlled cutoff checks on the implemented helper — **passed** immediately before cutoff (`2027-01-28T23:59:59.999+03:00` open), at cutoff (`2027-01-29T00:00:00+03:00` closed), and immediately after (`2027-01-29T00:00:00.001+03:00` closed).
- Sanity checks — not run; no Sanity files were modified and no live dataset was accessed.
- Original five tiers, their display order and stored URLs — checked against the pre-change local source diff; unchanged.
- Duplicate programme handling — source resolver matches slug/title and appends a single canonical fallback; no duplicate class is added when a matching CMS record exists.
- Browser layout, card heights, hover/focus states, responsive breakpoints and screenshots — **not runtime-verified** because the available browser renderer did not attach. The training card source uses the unchanged `md:grid-cols-2 xl:grid-cols-3` grid and existing styles.
- No real Google Form response was submitted.

## Outstanding issues and readiness

No source or build issue remains. Browser-level visual regression and live Sanity content state could not be checked. The site has a self-contained local implementation and does not await CMS publication, but follow-up rendering should confirm desktop/tablet/mobile visual balance and the closed state.

**TRAINING-01B PARTIALLY COMPLETE — ADDITIONAL WORK REQUIRED** for rendered visual verification. Source implementation, cutoff behavior, typecheck and production build are complete. Do not deploy based on this report as proof of production appearance; no deployment was performed.
