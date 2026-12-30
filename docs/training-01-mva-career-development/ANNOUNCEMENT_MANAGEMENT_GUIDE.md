# Announcement Management Guide

The shared announcement bar is configured in `src/content/announcements.ts`. Its entries reference the canonical training and intake definitions instead of duplicating dates and registration URLs. Add or update opportunities there, and keep the copy grounded in approved project content.

## Add or update an announcement

1. Update the source record first: masterclass details in `src/content/upcomingTraining.ts`, group-training events in `src/content/trainingEvents.ts`, or intake details in `src/content/careerDevelopment.ts`.
2. Add or edit the corresponding entry in `learningAnnouncements` in `src/content/announcements.ts`. Set a stable unique `id`, `category`, concise `title` and `message`, numeric `priority`, `enabled`, `startsAt`, and `expiresAt`. Use `publishFrom` if it should appear only from a later date.
3. For an action, set `actionLabel`, `actionUrl`, and `actionType`; add `mobileActionLabel` when the mobile label should differ. Otherwise the bar uses a concise label for common actions and `Open` as a fallback. Use `registrationClosesAt`, `removeActionAtStart` with a clear `progressMessage`, or `closedMessage` and the `closedAction*` fields to control lifecycle-specific actions.
4. Include `relatedEventId` when applicable so analytics events identify the source opportunity. Stable IDs should not be recycled for different announcements.
5. Verify sort order. The bar sorts by start calendar date, then lower numeric priority, then stable ID. Same-day priorities decide which item appears first.
6. Run `npm run typecheck` and `npm run build`, then inspect the shared bar at desktop and mobile widths. Check the registration cutoff, start, end, and tab-resume states against the configured time zone.

## Existing entries and boundaries

- **Masterclass:** uses `masterclassWebinar` and ends at 10:00 PM EAT on 16 January 2027. Its registration closes at 8:00 PM EAT when the session starts.
- **Virtual Medical Assistant group training:** uses the event with ID `virtual-medical-assistant-training-2027-01-16`; it is the separate 9:00–10:00 AM EAT event. Its existing event page remains the destination.
- **Career Development Programme:** uses the active intake. Registration ends at the existing exclusive cutoff, `2027-01-29T00:00:00+03:00`, which is publicly described as **Register by 28 January**. After the cutoff the announcement changes to a closed message with a programme link, then disappears when the programme starts at 8:00 PM EAT on 30 January.

The paid four-week career development intake uses its canonical Selar checkout URL from `src/content/careerDevelopment.ts`; its active enrolment CTAs use **Enrol & Pay** and close at the configured cutoff. The free masterclass retains its separate Google Forms URL. Do not place secrets in frontend configuration. No custom CMS or backend is involved; the planned CMS is Sanity, and this implementation requires no schema change.

## Bar behavior

The shared component lives in `src/components/layout/AnnouncementBar.tsx` and is mounted in `src/layouts/SiteLayout.tsx` below the header. It rotates every six seconds with a 300 ms fade, pauses on hover or keyboard focus, respects document visibility, and offers previous/next plus pause/resume controls. With reduced motion enabled it does not auto-rotate and removes transitions. It schedules known lifecycle boundaries and refreshes on tab visibility changes rather than polling. Analytics uses `announcement_view` and `announcement_click` through the existing `trackEvent` helper.

When adding dates, specify an offset or timezone-aware ISO timestamp. Existing EAT dates use `+03:00`; display copy uses `Africa/Kampala`. Check both the local start and expiration boundaries before release.
