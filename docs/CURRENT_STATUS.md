# Current status — 2026-11-11

The Hire a VMA page now contains one lightweight portrait video presentation using a 576×1024, 28,202-byte WebP poster generated from `source-media/doc_hire.mp4` and a deferred YouTube facade. The approved video is uploaded at YouTube ID `ccRWds4QljE`, and the local production environment is configured with `VITE_HIRE_MVA_YOUTUBE_ID=ccRWds4QljE`. The spoken transcript and SRT remain pending reliable transcription and subtitle verification.

PENDING MANUAL ITEMS:
1. verify the transcript and upload an accurate YouTube subtitle track;
2. perform browser/network playback QA in an environment that provides YouTube's required referrer context;
3. complete GA4 DebugView production verification;
4. deploy only after approval.

## 2026-11-11 — Analytics and campaign-link audit

- Audited the router and documented verified public routes and campaign URLs in `docs/marketing/CTA_LINKS.md`.
- Confirmed successful consultation, contact, and newsletter events fire only after `result.ok`.
- Confirmed training checkout/WhatsApp, event registration click, video, and promotion events already exist; no on-site event-registration success state exists for an `event_registration_submit` event.
- Added dedicated `hire_vma_click` and `consultation_click` signals with non-PII CTA context.
- BrowserRouter preserves UTM query parameters; page-view bootstrap and route-level tracking were left unchanged.

## 2026-11-11 — GA4 manual page-view URL preservation

- Manual `page_view` events now use the complete browser URL for `page_location`, preserving safe campaign parameters such as `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, and `utm_term`.
- `page_path` uses the normalized route path plus the current query string; fragments are excluded.
- Certificate verification query inputs and tokenized verification paths are sanitized before page-view collection to avoid sending user-entered values or tokens.
- No UTM parsing, localStorage attribution, GA4 bootstrap, measurement ID, or `send_page_view` changes were introduced.

## 2026-11-11 — YouTube upload and integration completion

- Confirmed the uploaded official-channel Short is `ccRWds4QljE` at https://youtube.com/shorts/ccRWds4QljE.
- Configured the gitignored local `.env.production` with `VITE_HIRE_MVA_YOUTUBE_ID=ccRWds4QljE`.
- Confirmed the rebuilt facade creates `https://www.youtube-nocookie.com/embed/ccRWds4QljE?autoplay=1&playsinline=1&rel=0&modestbranding=1` only after Play activation.
- Poster, centered Play button, lower Watch label, portrait dimensions, and video analytics remain unchanged.
- Local browser QA reached the iframe but could not verify rendered controls/playback; standalone YouTube testing returned Error 153 because the available browser request lacked a usable HTTP referrer. This remains a manual production QA item, not a confirmed video-embedding restriction.
