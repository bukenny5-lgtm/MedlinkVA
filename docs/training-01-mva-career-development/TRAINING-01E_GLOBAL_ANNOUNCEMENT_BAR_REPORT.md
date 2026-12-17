# TRAINING-01E Free Masterclass Registration and Global Announcement Bar

## Scope

Updated the existing 16 January 2027 masterclass with the approved Google Forms URL, added a reusable announcement bar to the shared public layout, and connected the bar and training cards to the existing registration and event lifecycle dates. The six permanent training tiers and the separate four-week programme payment and registration URLs remain as configured.

## Implementation

- `src/content/upcomingTraining.ts` defines the masterclass registration URL, **Free** fee label, 8:00–10:00 PM EAT session, and registration cutoff at its 8:00 PM start. The card is hidden at the end of the session. The separate four-week programme URL and Jan 29 00:00 EAT exclusive cutoff were not changed; its public label still says **Register by 28 January**.
- `src/lib/cms/siteContent.ts` resolves the canonical masterclass and four-week programme records by their unique slugs. It uses the local records for the approved link, fee, and lifecycle configuration, avoiding duplicate or stale CMS records with those slugs. No Sanity schema or production content was changed.
- `src/content/announcements.ts` defines the three current opportunities from the masterclass, existing 9:00–10:00 AM EAT Virtual Medical Assistant group training event, and the current four-week career development intake. Events are ordered by calendar date, then priority, then stable ID. On 16 January the evening masterclass is first, ahead of the separate morning group training event.
- `src/components/layout/AnnouncementBar.tsx` provides the amber bar with automatic rotation (six-second dwell and 300 ms fade), manual previous/next controls, pause/resume, hover/focus pause, tab visibility pause, reduced-motion support, dynamic position count, lifecycle timers, and existing analytics tracking. The message and action transition together. The bar uses a quiet live region to avoid announcing every rotation to assistive technology.
- `src/layouts/SiteLayout.tsx` places the bar immediately below `SiteHeader` and before route content, so all public routes sharing the layout receive it. Existing seasonal components remain in place.
- `src/pages/ClassesPage.tsx` uses lifecycle-boundary timers and visibility refresh to show the free masterclass registration only before 8:00 PM EAT, show **In progress** through the session, and remove the card at 10:00 PM. The four-week programme’s existing closed registration behavior remains tied to its cutoff and start dates.

## Lifecycle

| Opportunity | Registration/action change | Removal |
| --- | --- | --- |
| Free masterclass, 16 Jan 2027 | Register Now until 8:00 PM EAT; then show In progress and remove registration action | 10:00 PM EAT |
| Virtual Medical Assistant group training, 16 Jan 2027 | View Training | 10:00 AM EAT, its configured end |
| Four-week career development programme | Register Now until 00:00 EAT on 29 Jan; then show the closed message and View Programme | 8:00 PM EAT on 30 Jan, programme start |

Lifecycle updates use one scheduled timeout for the next known boundary and refresh when the tab becomes visible. The UI does not poll continuously. Masterclass links are checked again at click time; no live form submission was made.

## Verification

- `npm run typecheck` — passed.
- `npm run build` — passed.
- Browser preview — Vite started on `http://127.0.0.1:5174/classes`; Codex’s in-app browser bridge timed out while attaching, so desktop/mobile visual review and screenshots could not be completed in this session.
- No analytics event was fabricated, no form was submitted, and no production Sanity content, commit, or deployment was changed.

## Readiness

Implementation and build checks are complete. Review the bar and training cards at desktop and mobile widths in a browser before release.
