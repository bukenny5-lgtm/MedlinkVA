# MedLink VA Christmas theme

The seasonal layer decorates the existing shared layout and homepage hero. It does not change routes, offers, programme content, payments, forms, CMS content, analytics, or the original logo asset.

## Architecture and schedule

- `src/config/seasonalTheme.ts` owns the master switch, schedule, animation values, announcement copy, and feature switches.
- `src/components/seasonal/ChristmasTheme.tsx` evaluates the date window and provides the active state. It schedules a timeout at the next boundary and rechecks when a hidden tab becomes visible.
- The existing layout integration points are `src/layouts/SiteLayout.tsx`, `src/components/layout/SiteHeader.tsx`, `src/components/home/HeroSection.tsx`, and `src/components/layout/SiteFooter.tsx`.
- Seasonal elements are local CSS and inline SVG. No package or remote asset is required.

The configured interval is `2026-12-02T00:00:00+03:00` through (exclusive) `2027-01-07T00:00:00+03:00`. Runtime activation is `start <= now < end`; invalid dates, non-finite values, or an end at/before the start fail closed. After expiry, the seasonal elements unmount. The optional logo accessory remains disabled.

## Visual implementation

### Header bulbs

The previous light string used 7×9px colored circles, a low-contrast wire, and a faint six-second pulse. Its bulbs read as dots and its lighting barely changed. The updated string has 17 13×21px bulb elements (11×15px colored bodies), dark-green sockets, translucent highlights, colored glow, and a curved 3px wire. A reserved 36px top pad in the header keeps the wire and bulbs clear of the logo, navigation, and consultation button. Narrow screens show 10 bulbs.

Bulbs use staggered CSS-only glow groups at 2.8, 3.5, and 4.2 seconds. `prefers-reduced-motion` leaves them steadily illuminated. No JavaScript animation loop is used.

### Homepage pine and snow

The two hero-corner pine compositions are original inline SVG with layered green needles, red and gold shaded baubles, stars, and warm-white accents. They sit above the hero background and stay in the outer corners; the hero copy, CTAs, and existing professional image remain in their original layout.

The previous snowfall rendered only 18 small, pale 3–5px dots (CSS hid particles beyond 10 on desktop and 6 on mobile). More significantly, its keyframe used `translateY(108%)`; percentage translation is relative to each flake’s own height, so the flakes moved only a few pixels. The snow layer also sat under the hero content. The current implementation renders 28 particles, with 4–10px circular snow and five recognizable 10–12px flakes. It uses white, ice blue (`#A8D5F2`), and soft silver (`#CBD5E1`) with a contrasting edge/shadow. Negative staggered delays and 6–14 second durations make snow present at load. The keyframe now travels 78vh with gentle horizontal drift, and the pointer-transparent snow layer is above the hero content; small, contrasting particles keep text legible. Mobile CSS shows 10 particles. Snow is confined and clipped to the homepage hero.

### Announcement and footer

The announcement copy and session dismissal behavior are unchanged. Typography is slightly stronger, with gold stars and colored ornaments on the existing deep-green strip. The footer keeps its existing background, links, and seasonal thank-you copy, with a balanced inline-SVG garland of layered boughs, bulbs, stars, and red/gold ornaments.

## Accessibility and responsive behavior

All decorative SVG, bulbs, and particles are `aria-hidden` and pointer-transparent. The announcement dismissal remains a labelled keyboard-operable button with a visible focus outline. The header reserves room for its light string while active. Reduced-motion rules stop bulb and snow animation while keeping bulbs illuminated and snow static. Hidden tabs pause seasonal animations. Mobile CSS caps header bulbs and snow and reduces pine and garland sizes.

Desktop preview was visually inspected at 1250×714. The header string stays clear of branding and navigation; the two CTAs and training route remain accessible. Repeated browser captures separated by more than one glow cycle showed alternating bulb brightness and moving snow. The footer garland was inspected at its top boundary. A mobile-sized browser viewport and a live reduced-motion preference toggle were unavailable in this preview, so those two states were checked in CSS but not visually exercised.

## Performance

All seasonal artwork is inline SVG and CSS: 0 bytes of standalone decorative image assets. The production CSS is 61.70 kB (11.32 kB gzip) and entry JavaScript is 313.39 kB (96.04 kB gzip). Against the pre-refinement build, CSS increased about 2.43 kB raw / 0.56 kB gzip and entry JavaScript about 5.20 kB raw / 2.00 kB gzip. The total compressed entry CSS+JS increase is about 2.56 kB, well below 50 kB. There are no dependencies, remote requests, canvas, or per-frame React updates.

## Feature switches and content edits

All switches are in `christmasTheme.features`:

- Disable the full theme with `enabled: false`.
- Independently disable `snowfall`, `headerLights`, `announcement`, `homepageDecorations`, or `footerDecorations`.
- `logoAccessory` is currently false and intentionally does not render an accessory.

Change announcement copy in the same configuration. For another season, update only `start` and `end` with ISO timestamps and explicit offsets. The runtime window expires automatically; the site owner can also set the master switch false outside the season.

## Validation

Run the repository checks from PowerShell:

```powershell
npm.cmd run typecheck
npm.cmd run build
npm.cmd run sanity:typecheck
git diff --check
```

The 2026–27 schedule boundary checks passed immediately before start, at start, immediately before end, and at end; UTC-equivalent start checks, disabled and invalid configurations, and the expired launch-promotion schedule were also checked. The launch offer remains inactive and no seasonal discount was added. The local Pages preview uses the existing `npm.cmd run dev:pages` command on port 8788.
