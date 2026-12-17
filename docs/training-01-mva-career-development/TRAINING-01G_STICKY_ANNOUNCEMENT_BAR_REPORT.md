# TRAINING-01G Sticky Sitewide Announcement Bar

## Change

The shared navigation header was already sticky, while the announcement bar followed it in normal document flow and scrolled away. `src/layouts/SiteLayout.tsx` now wraps `SiteHeader` and `AnnouncementBar` together in a `sticky top-0 z-40` container. `src/components/layout/SiteHeader.tsx` no longer applies its own sticky positioning or stacking level; its existing relative positioning, visual styles, navigation behavior, and Christmas lights remain intact.

The wrapper is within the existing page flow and its ancestors do not clip overflow. The Christmas greetings banner is rendered before the SiteLayout children and remains outside the sticky header-and-announcement group, in its existing location. The announcement bar component itself was not changed, preserving its content, rotation, controls, registration links, analytics, accessibility behavior, and responsive styling.

## Verification

- `npm run typecheck` — passed.
- `npm run build` — passed (491 modules transformed).
- Source review confirmed the sticky wrapper contains both the navigation and announcement bar, preserving their order and stacking level.
- Desktop and mobile browser verification — not completed in this session. The Codex in-app browser bridge previously timed out while opening the local Vite preview. Manually scroll a long public page at desktop and mobile widths; confirm the navigation and announcement bar remain together at the viewport top, the bar stays immediately below navigation, and the seasonal greetings banner remains in its original placement.

No event content, training tiers, seasonal components, announcement behavior, or dependencies were changed. Pre-existing unrelated worktree changes were preserved. No commit or deployment was made.
