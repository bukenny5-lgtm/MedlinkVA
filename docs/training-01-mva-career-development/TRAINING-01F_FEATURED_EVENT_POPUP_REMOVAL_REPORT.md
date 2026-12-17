# TRAINING-01F Featured Event Popup Removal Report

## Original popup architecture

`src/pages/HomePage.tsx` mounted `HomepagePromotion` between the services overview and homepage credibility sections. The component in `src/components/home/HomepagePromotion.tsx` selected an eligible event from the shared CMS event bundle, waited 1.4 seconds before opening, and displayed a modal with a dimming overlay and a one-second countdown interval up to the event start. While open, it trapped keyboard focus and handled Escape. It read and wrote the sessionStorage key `medlink-va-promotion-dismissed` and emitted `promotion_view`, `promotion_click`, and `promotion_dismiss` analytics events.

The component did not lock page scrolling. Its countdown, activation timeout, focus handling, storage access, and promotion analytics were scoped to the mounted popup. The event resolver and event records are shared with other site features and remain in place.

## Change made

- Removed the `HomepagePromotion` import and its JSX mount from `src/pages/HomePage.tsx`. This prevents automatic activation on the homepage and means the popup component's effects do not run. The unmounted source component is retained to keep the change focused; no other module imports it.
- Created this report. No other source file was modified for TRAINING-01F.

The global announcement bar in `src/layouts/SiteLayout.tsx` remains mounted below the navigation and continues to use the shared event and training data. The three announcements, registration links and deadlines, six training tiers, Upcoming Training & Webinars cards, and Christmas seasonal components were not changed.

## Verification

- `npm run typecheck` — passed.
- `npm run build` — passed (491 modules transformed).
- Static source review — the homepage no longer imports or mounts `HomepagePromotion`; the announcement bar and seasonal theme remain mounted in `SiteLayout`. No other source module imports `HomepagePromotion`.
- Production bundle inspection — the built assets contain no `promotion_view`, `promotion_dismiss`, or `medlink-va-promotion-dismissed` markers, confirming the unmounted popup module is excluded from the active bundle.
- Browser runtime verification — not completed. A fresh local preview attempt also timed out while the in-app browser bridge navigated to the page. A desktop/mobile visual review remains manual.

## Manual browser verification

In a fresh browser profile, open the homepage and confirm the page is usable immediately with no dialog or dimming overlay. Refresh, open a new session, and clear site storage before a further load; the popup should remain absent. Scroll the page and navigate directly to `/classes` and another public route. Confirm the announcement bar remains below the navigation, rotates, and its previous/next and pause/resume controls work. Check the training cards, registration links, six tiers, and seasonal presentation. Do not submit the Google Forms links during this check.

## Readiness

The popup is removed from active rendering. Complete the listed browser checks before deployment; no production deployment was performed.
