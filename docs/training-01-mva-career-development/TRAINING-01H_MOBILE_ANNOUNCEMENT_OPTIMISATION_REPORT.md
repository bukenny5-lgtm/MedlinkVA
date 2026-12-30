# TRAINING-01H Mobile Announcement Bar Optimisation

## Scope and root cause

The mobile grid placed the announcement label and message in two side-by-side columns, then put the registration and rotation controls on a separate row. The label reduced the message width, causing avoidable wrapping; large desktop-sized controls and padding added height. The change is limited to the existing announcement component and its derived display data.

## Changes

- `src/components/layout/AnnouncementBar.tsx` now places the label and compact controls on the mobile top row and gives the mobile announcement title and supporting message the full width below. The message can wrap naturally without a fixed height. Mobile type is 10px for the label, 13px for the title, and 12px for supporting copy; mobile padding, gaps and CTA padding are reduced.
- Mobile registration links show a short label while keeping an explicit full accessible name. Previous/next controls retain their 44px targets and descriptive names. Pause/resume uses inline pause/play icons at mobile sizes, with the existing text retained at desktop sizes. Keyboard focus, hover behavior and reduced-motion behavior remain on the same component.
- `src/content/announcements.ts` derives concise mobile messages from the existing canonical event, intake, fee, time and deadline records. Registration deadlines continue to display the correct last calendar day for the existing exclusive cutoff. The full desktop messages are unchanged.
- Desktop grid placements, typography, colors, control labels and dimensions are retained at the existing `md` and larger breakpoints. No header, layout, seasonal, event lifecycle, analytics, registration URL or rotation timing changes were made.

## Sticky positioning and visual review

`SiteLayout.tsx` and its shared sticky wrapper were not modified. In the local in-app browser preview, the navigation and announcement ribbon remained together at the top while scrolling. The seasonal greeting and lights remained visible in their existing locations.

The available in-app browser did not expose a viewport-size override. Visual inspection was therefore limited to its approximately 720px-wide view. All three announcements were observed, including the concise mobile messages; manual next navigation and pause/resume accessible-name changes were also observed. Automatic rotation advanced during the preview. The ribbon measured approximately 96px high in that view. No before screenshot or baseline height was available, so a percentage height reduction is not claimed. Exact-width checks at 320, 360, 390, 414 and 430px, desktop visual comparison at 768px and above, zoom/reflow, and a saved before/after screenshot remain outstanding.

## Source and verification notes

- The current local source is commit `1a2b352` (`feat(training): add career programmes and sticky sitewide announcements`), one commit ahead of `origin/main` at `bace045`. The release report identifies `origin/main` as the last pushed state; production deployment status was not checked.
- `npm.cmd run typecheck` — passed.
- `npm.cmd run build` — passed (491 modules transformed).
- `git diff --check` — passed.
- The checkout initially had an empty `node_modules`; `npm ci` restored packages from the existing lockfile. No package or lockfile changes were made.
- No commits, pushes, deployments, or external form submissions were made. Existing unrelated working-tree changes were preserved.

## Deployment readiness

The implementation and code checks are complete. Complete the listed narrow-mobile and desktop visual checks before deployment. No production deployment was performed.
