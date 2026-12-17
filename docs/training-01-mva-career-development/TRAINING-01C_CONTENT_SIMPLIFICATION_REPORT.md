# TRAINING-01C Content Simplification Report

**Scope:** Separate the reusable career development programme from its January 2027 intake and simplify the two existing public cards. No Sanity documents or production resources were changed.

## Changes

- `src/content/careerDevelopment.ts` now separates permanent programme details from an intake list and active intake ID. Permanent details contain the programme title, `$20` fee, four-week duration, description, and exactly six approved inclusions. The January intake stores the Google Forms URL, registration cutoff, start and final session dates, recurring schedule, time zone, and format.
- `src/content/classes.ts` uses only the permanent inclusions for the sixth card, after Team Training. It displays `$20`, `4 weeks`, no badge, and the existing `Register Now` action while registration is open.
- `src/content/upcomingTraining.ts` supplies the existing announcement from the active intake. It shows the full programme title, approved short description, start date, `4 weeks`, `USD 20`, registration close date, recurring schedule, EAT zone, and live online format. Its body no longer includes the six inclusions or individual session dates.
- `src/pages/ClassesPage.tsx` retains the existing card components and styles. The permanent programme switches to **Enquire About Next Intake** at `/contact` when registration closes. The event CTA becomes **Registration Closed** then, and the event is removed at the final session completion time. The announcement date is formatted in East Africa Time.
- `src/lib/cms/siteContent.ts` continues to remove a matching CMS event and use one canonical local fallback, so CMS content cannot restore the old lengthy intake copy or duplicate this event. The permanent tier itself is local fallback content, not CMS-controlled.

## Lifecycle and future intake setup

The January registration cutoff remains `2027-01-29T00:00:00+03:00`, open through 28 January EAT. The CTA click handlers recheck the cutoff, so a stale page cannot open the expired registration destination. The permanent tier does not depend on the intake dates and remains in the training grid after this intake ends.

For a future intake, add an intake record in `careerDevelopmentIntakes` with a unique `id`, registration URL and deadline, start date, final session date, weekly schedule, time zone, and delivery format. Change `activeCareerDevelopmentIntakeId` to that record’s ID. The permanent tier and announcement then resolve the new active registration destination and dates. Close the expired Google Form separately; closing registration on the website does not close the external form.

Sanity uses no new fields or schema. The existing resolver replaces a matching CMS event with the canonical local announcement. No manual Sanity configuration is required for this local fallback implementation, and no live Sanity content was edited.

## Verification and outstanding actions

- `npm run typecheck` — passed.
- `npm run build` — passed.
- Controlled date checks — passed before, exactly at, and after the registration cutoff and final-session completion boundary.
- Source review — the five original tiers and their content, prices, order, payment links, and consultation links have no TRAINING-01C edits. The existing three-column desktop grid, responsive breakpoints, and card styling were not changed.
- Browser visual verification — unavailable: the in-app browser timed out while attaching to the local page. Capture and inspect the desktop and mobile training cards manually before deployment. No screenshots were captured.
- Manual external action — close the January Google Form when registration ends. No form response, analytics event, Sanity change, commit, or deployment was made.

**Readiness:** Source changes pass typecheck and build. Manual visual verification remains outstanding.
