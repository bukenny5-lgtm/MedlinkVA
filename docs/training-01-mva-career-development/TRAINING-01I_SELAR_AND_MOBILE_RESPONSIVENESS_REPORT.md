# TRAINING-01I Selar and Mobile Announcement Responsiveness

## Payment destination and programme actions

The January 2027 paid career development intake now uses `https://selar.com/17l7417995` in its canonical intake configuration. The permanent training tier, upcoming programme card, and active announcement resolve that shared destination and use **Enrol & Pay**; the announcement uses **Enrol** on mobile and retains an accessible name that describes enrolment and payment. The intake cutoff remains `2027-01-29T00:00:00+03:00`, and existing closed-intake behaviour remains in place. Programme fee, dates, schedule, duration, six inclusions, and lifecycle were not changed.

The free Masterclass Webinar retains its original Google Forms registration URL and **Register Now** action. The separate Virtual Medical Assistant Training destination is unchanged. Programme click analytics continue to record an outbound click, with `destination_type: external_checkout`; no event represents a confirmed payment or completed enrolment.

The clean Selar URL returned HTTP 200 to a read-only request. The response did not provide a usable page title in this check, so product identity, displayed price, and intake availability at checkout were not independently verified. No order or payment was initiated.

## Mobile announcement layout

The existing mobile layout allowed the action and rotation controls to wrap as separate flex items, so a wider CTA could leave the pause control on another line. The shared component now groups previous, next, and pause/play controls in one non-wrapping, non-shrinking flex group. The group can wrap as a whole when a narrow container cannot fit it beside the action. Desktop breakpoint styles and the announcement message layout were retained.

Typed `mobileActionLabel` configuration supports an explicit compact label. Common actions have concise defaults (including **Register**, **View**, **Enrol**, **Details**, and **Book**); unknown actions use **Open** instead of clipping or arbitrary truncation. Full action labels remain visible at desktop sizes and descriptive accessible names remain on action links. Dynamic announcement titles and messages retain natural wrapping and no fixed-height clipping was added.

The shared sticky container, rotation timing and state, lifecycle rules, seasonal components, and Featured Event popup state were not changed.

## Files changed for TRAINING-01I

- `src/content/careerDevelopment.ts` — canonical paid intake Selar URL.
- `src/content/classes.ts` — paid permanent tier label.
- `src/content/upcomingTraining.ts` — paid upcoming-card fallback URL and label.
- `src/content/announcements.ts` — paid announcement label and compact mobile label; free webinar configuration remains unchanged.
- `src/components/layout/AnnouncementBar.tsx` — compact action labels, paid-intake cutoff guard and checkout click metadata, and grouped mobile rotation controls.
- `src/pages/ClassesPage.tsx` — paid upcoming-card click metadata uses the existing external-checkout destination convention.
- `docs/training-01-mva-career-development/ANNOUNCEMENT_MANAGEMENT_GUIDE.md` — documents mobile CTA configuration and current paid/free destinations.

## Verification

- `npm.cmd run typecheck` — passed.
- `npm.cmd run build` — passed; Vite transformed 491 modules.
- `git diff --check` — passed. Git printed line-ending normalization notices for existing CRLF/LF differences; no whitespace errors were reported.
- Source search confirmed the old paid Google Forms URL is no longer referenced by active source configuration. The free Masterclass Webinar Google Forms URL remains configured.
- Actual responsive viewport screenshots and interaction checks — not completed. The in-app browser could not attach to or navigate the local preview tab. The 320–1920px viewport matrix, synthetic announcements, zoom, touch, keyboard, and scroll checks remain manual verification work.
- Desktop visual comparison — not completed; desktop styles were checked in source only.

## Repository and deployment state

The repository was on branch `main` at `1a2b352`, one commit ahead of `origin/main`. The 01H implementation files were already modified in the worktree, so 01H was not committed in this local checkout; production deployment status was not established. Other pre-existing worktree changes were preserved. No commit, push, or deployment was made.

## Deployment readiness

Code checks pass and the requested source changes are complete. Complete the responsive visual checks and confirm the Selar product details before deployment.
