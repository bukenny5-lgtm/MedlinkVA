# Test log

## 2026-11-11 — Hire a VMA video facade

## 2026-11-11 — Hire a VMA video layout refinement

- Reduced desktop video sizing while preserving the 9:16 aspect ratio and responsive mobile behavior.
- Validation planned/passed: `npm.cmd run typecheck`, `npm.cmd run build`, and `git diff --check`.

## 2026-11-11 — Featured event countdown

- Countdown source verified: resolved Official Launch `startDateTime`, `2026-11-28T17:00:00+03:00`.
- Timezone test verified the target epoch is identical under Africa/Kampala, America/New_York, America/Los_Angeles, Europe/London, and Asia/Dubai.
- Countdown derives each tick from `Date.now()`, zero-pads hours/minutes/seconds, clamps at zero, and clears its interval at expiry/unmount.
- Existing popup title, image, description, actions, focus trap, dismissal storage, and promotion analytics remain unchanged.
- Mobile countdown uses a four-column compact row that remains within the popup width.

- Planned validation: `npm.cmd run typecheck`, `npm.cmd run build`, and `git diff --check`.
- No lint script is defined in `package.json`.
- Poster verified at `public/images/video/hire-mva-benefits-poster.webp`: 576×1024, 28,202 bytes, WebP.
- Source review sampled the portrait video at multiple timestamps; lower-third burned-in captions are visible and should be considered in YouTube safe-area review.
- Facade review: no initial iframe or YouTube Player API, empty-ID state is graceful, play is a real button, iframe title is meaningful, and the 9:16 aspect ratio is reserved.
- Analytics review: impression is IntersectionObserver-gated and deduplicated by ref; play is guarded against duplicate activation; CTA parameters contain only fixed non-PII values.
- Manual checks remaining: desktop/mobile browser layout, keyboard activation in production build, and production network inspection.

## 2026-11-11 — Analytics and campaign-link audit

- Audited all public routes in `src/routes/AppRoutes.tsx`, CTA destinations, existing event names, and form success paths.
- Verified `consultation_submit`, `contact_submit`, and `newsletter_signup` are inside successful `result.ok` branches; validation failures and API errors do not emit them.
- Verified training checkout, training WhatsApp, event registration click, video, and promotion events remain present.
- Checked for duplicate custom-event handlers in the audited conversion paths; the new `hire_vma_click` and `consultation_click` calls are each attached once per intended CTA action.
- Confirmed no PII or form values are sent by the added events.
- Confirmed `BrowserRouter` leaves UTM query parameters intact and no page-view/bootstrap code was changed.
- Validation to run after documentation and code changes: `npm.cmd run typecheck`, `npm.cmd run build`, and `git diff --check`.

## 2026-11-11 — GA4 manual page-view URL preservation

- Code-level URL checks cover:
  - `/hire-an-mva?utm_source=linkedin&utm_medium=social&utm_campaign=hire_vma_awareness`
  - `/book-consultation?utm_source=facebook&utm_medium=social&utm_campaign=consultation`
  - `/contact`
- Expected behavior: safe query strings remain in both `page_location` and `page_path`; normal URLs remain valid without artificial query parameters; fragments are omitted.
- Privacy check: certificate `number`/`certificate` query values and `/verify/:token` path values are excluded or normalized before manual page-view collection.
- Duplicate check: `AnalyticsTracker` still calls `trackPageView` once per pathname change, and no second page-view mechanism was added.
- GA4 bootstrap, measurement ID handling, `send_page_view: false`, routes, and business events remain unchanged.

## 2026-11-11 — Uploaded Hire a VMA YouTube integration

- Confirmed `.env.production` uses the existing `VITE_HIRE_MVA_YOUTUBE_ID` variable with value `ccRWds4QljE`; no second configuration mechanism was added.
- Confirmed the rebuilt production bundle contains `ccRWds4QljE` and the normal `youtube-nocookie.com/embed/ccRWds4QljE` source format.
- Local preview checks passed for poster-first rendering, enabled centered Play button, bottom Watch label, no iframe before interaction, iframe creation after interaction, correct video ID, and preserved 9:16 frame structure.
- The iframe `src` was verified as `https://www.youtube-nocookie.com/embed/ccRWds4QljE?autoplay=1&playsinline=1&rel=0&modestbranding=1`; the Shorts URL was not used.
- Actual controls/audio/video playback could not be confirmed in the available browser environment. Direct embed inspection returned YouTube Error 153, and the local iframe exposed no controls; this indicates missing browser referrer context for this QA environment rather than a confirmed upload restriction.
- Analytics source review confirms `video_impression` remains IntersectionObserver-gated/deduplicated, `video_play` remains activation-only, and `video_cta_click` remains unchanged.
- Regression source checks confirm the event countdown, consultation analytics, and UTM-preserving `page_location` implementation remain present.

## 2026-11-11 — YouTube referrer-policy verification

- Repository audit found no `<meta name="referrer">`, `_headers` file, Cloudflare/Wrangler header rule, middleware, or response-header code that sets `no-referrer` or otherwise suppresses cross-origin referrers.
- The YouTube iframe explicitly uses `referrerPolicy="strict-origin-when-cross-origin"`.
- Local preview response headers contain no `Referrer-Policy` override; browser defaults therefore remain applicable outside the iframe-level policy.
- No code or configuration change was required. Error 153 is likely environment-specific and should be re-tested on the deployed HTTPS domain.
