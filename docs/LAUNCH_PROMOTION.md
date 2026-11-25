# MedLink VA Launch Offer

This frontend display layer does not change Sanity data, base prices, payment URLs, or checkout behavior.

## Preview

Create `.env.local` for a local walkthrough:

```env
VITE_LAUNCH_PROMOTION_ENABLED=false
VITE_LAUNCH_PROMOTION_PERCENT=5
VITE_LAUNCH_PROMOTION_PREVIEW=true
```

Run `npm.cmd run dev`. Preview is opt-in and is not enabled by `.env.example`.

## Scheduled setup

Set `VITE_LAUNCH_PROMOTION_ENABLED=true`, `VITE_LAUNCH_PROMOTION_PREVIEW=false`, and set `VITE_LAUNCH_PROMOTION_START` to an absolute ISO timestamp with timezone offset, such as `2027-01-16T18:00:00+03:00`. Set `VITE_LAUNCH_PROMOTION_END` explicitly, or leave it blank to derive exactly 24 hours after start. Rebuild after changing Vite variables.

The offer is active at or after start and before end. Invalid or incomplete configuration safely displays normal prices. After expiry, one shared timer returns prices and the banner to normal without a reload.

Only positive numeric training/class and product prices are eligible. Free items, missing prices, ranges, custom quotations, hiring/healthcare-practice services, and certificate fees are excluded. One-on-one consultation/WhatsApp flows and checkout actions remain unchanged.

To disable immediately, set both `VITE_LAUNCH_PROMOTION_ENABLED=false` and `VITE_LAUNCH_PROMOTION_PREVIEW=false`, then rebuild.
