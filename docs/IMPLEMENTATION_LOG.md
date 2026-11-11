# Implementation log

## 2026-11-11 — Hire a VMA video facade

## 2026-11-11 — Hire a VMA video layout refinement

- Capped the desktop portrait video wrapper at 320px wide, with 340px tablet and 360px mobile maximums.
- Preserved the full 9:16 aspect ratio and responsive mobile width behavior.
- Centered the existing play control within the poster while retaining its accessibility and interaction behavior.

## 2026-11-11 — Featured event countdown

- Confirmed the Hire a VMA play control remains centered without changing the poster, size, ratio, analytics, or YouTube loading behavior.
- Added a compact live countdown to the existing featured-event popup using the resolved event `startDateTime` as its single source of truth.
- Countdown target is `2026-11-28T17:00:00+03:00` (`2026-11-28T14:00:00Z`), calculated with `targetTimestamp - Date.now()`.
- The component-local interval updates once per second, cleans up on unmount, and hides the popup when the event begins without changing dismissal analytics or storage behavior.

- Added one employer-facing video section to `/hire-an-mva` after the support roles section and before the hiring workflow.
- Added `LiteYouTubeVideo`, a native React facade that reserves a 9:16 portrait frame, renders a local poster first, and creates a `youtube-nocookie.com` iframe only after an explicit play action.
- Added the documented `VITE_HIRE_MVA_YOUTUBE_ID` placeholder to `.env.example` and `src/env.d.ts`.
- Added `public/images/video/hire-mva-benefits-poster.webp`, generated from a 576×1024 source-video frame and optimized to 28,202 bytes.
- Added a partial verified on-screen-text inventory; the spoken transcript and SRT remain pending reliable transcription.
- Reviewed sampled safe areas: burned-in keyword captions occupy the lower third and may compete with the website play overlay or YouTube mobile/Shorts controls.
- Added a YouTube publishing package under `docs/media/` and recorded that the final YouTube ID remains pending.
- Added viewport-gated `video_impression`, user-initiated `video_play`, and `video_cta_click` events without loading the YouTube Player API.

## 2026-11-11 — Analytics and campaign-link audit

- Reused the existing analytics utility and preserved the GA4 bootstrap, measurement ID handling, and route-level `page_view` tracking.
- Added `hire_vma_click` for employer conversion-path CTAs, replacing the prior helper's non-standard `hire_mva_cta_click` event without adding a second event to the same click.
- Added `consultation_click` to shared page-hero/page-CTA consultation actions and the homepage consultation CTAs.
- Confirmed `consultation_submit`, `contact_submit`, and `newsletter_signup` are emitted only after successful lead responses.
- Created `docs/marketing/CTA_LINKS.md` with verified direct routes and lowercase UTM examples for LinkedIn, Facebook, TikTok, WhatsApp, and email.
- Documented that event registration completion is external and therefore only the outbound `event_registration_click` can be confirmed by this site.

## 2026-11-11 — GA4 manual page-view URL preservation

- Updated only the manual `page_view` payload construction in `src/lib/analytics.ts`.
- `page_location` now uses the current browser URL with the hash removed, preserving safe UTM query parameters without parsing or storing them.
- `page_path` now contains the normalized route path plus the current query string.
- Sanitized certificate verification inputs and tokenized verification paths before collection because those URLs can contain user-entered lookup values or tokens.
- Left GA4 bootstrap, `send_page_view: false`, measurement ID handling, route tracking, and all business events unchanged.

## 2026-11-11 — Uploaded Hire a VMA YouTube integration

- Configured the existing `VITE_HIRE_MVA_YOUTUBE_ID` mechanism with the uploaded video ID `ccRWds4QljE` in the gitignored local `.env.production` file.
- Confirmed the facade continues to use the privacy-enhanced normal embed endpoint after explicit interaction and never uses the Shorts page URL as an iframe source.
- Verified the production build contains the configured ID and the local preview creates the iframe only after Play activation.
- Preserved the poster, 9:16 presentation, centered control, lower label, lazy loading, and `video_impression`, `video_play`, and `video_cta_click` events.
- Browser playback QA remains inconclusive in the available environment: the iframe source was correct, but YouTube controls/video rendering were unavailable and a standalone embed showed Error 153 due to missing referrer context.
- Captions/subtitles remain pending manual transcript verification and upload.
