# Stylesheet sources

Edit these source files, then run `npm run build:css`. Commit both the sources and the generated root `styles.css`. `npm test` checks that the bundle is current.

`manifest.json` defines the cascade order. Its entries are contiguous sections of the stylesheet before v23.13, not CSS cascade layers. Their order is intentional: later sections override earlier declarations. Keep each rule, media query and comment intact when moving boundaries.

| Source | Main contents |
| --- | --- |
| 01-foundation.css | Initial effects, document foundations and shared controls |
| 02-room-foundations.css | Initial E/M/P/A/T/H room and archive styles |
| 03-effects-and-accessibility.css | Effects, breathing, display modes and accessibility |
| 04-page-and-art-direction.css | Separate room pages, homepage and cinematic art direction |
| 05-editorial-and-microdetails.css | Editorial overrides, interaction styling and microdetails |
| 06-concept-and-art-overrides.css | Concept experience, content rhythm and art overrides |
| 07-responsive-and-layout.css | Mobile/in-app viewport, accessibility and layout overrides |
| 08-room-and-community-refinements.css | Later room refinements, community safety and calendar |
| 09-home.css | Consolidated homepage: navigation, hero, check-in, entrances and footer |
| 10-room-reading.css | M reading/writing stage and H introduction, route and seven-day view |
| 11-h-archive.css | H annual calendar, private archive and future letters |
| 12-e-writing.css | E writing controls and room layout |
| 13-e-reading.css | E public feed and drift-letter reading |
| 14-t-writing.css | T introduction, writing controls and Echo Pulse explanation |
| 15-t-reading.css | T public messages, resonance controls and pagination |
| 16-p-writing.css | P introduction and submission controls |
| 17-p-reading.css | P vessel, progress, public shards and pagination |
| 18-a-room.css | A introduction, writing, anonymous witness and sand reading |

The browser continues to request only `styles.css`; source files are not linked or precached individually. Concatenation adds no separators and performs no minification, URL rewriting or reordering. Relative asset URLs remain relative to root `styles.css`.

Future semantic regrouping must be reviewed separately because it can change precedence. The v23.13 extraction reproduces the previous deployed stylesheet byte for byte.

Homepage components carry `.home-surface`. Legacy shared controls exclude that subtree with a zero-specificity `:where()` guard, preserving their behavior in rooms and dialogs. Homepage-only rules were removed from earlier sources; edit `09-home.css` for this surface instead of adding overrides.

M and H use `.reading-surface` on the selected sections and `.reading-room` on their root. Earlier shared styles exclude those surfaces; dedicated rules are consolidated in `10-room-reading.css`. H annual and long-term sections use the same reading surface with consolidated rules in `11-h-archive.css`. All six room headers reuse the navigation in `09-home.css`; their tokens are scoped to `nav.room-navigation`.

All seven footers and the fixed utility dock reuse `09-home.css`. Prior footer/button declarations are retired, not overridden. The dock retains the existing scroll thresholds and safe viewport offsets; fortune cooldown presentation is normalized without changing its timer. Dialog contents retain their original styles.

E writing controls use `.e-writing-surface.reading-surface` and `12-e-writing.css`. Crisis support remains outside that wrapper. E public feed and drift reading controls are consolidated in `13-e-reading.css`. Safety actions are deliberately outside `.reading-surface`; presentation code marks only text/image content and data states. The left column groups composition and drift reading; the right groups the public feed and its expand button so full messages are never clipped.

T introduction and `.t-writing-column` use reading surfaces in `14-t-writing.css`. T public reading uses `15-t-reading.css`; legacy panel rules are retired. Presentation code marks only message text, resonance controls, pagination and data states. Safety actions retain their original subtree/styles, outside reading surfaces. Return-echo presentation removes only its generated inline decoration and leading ornamental star, preserving the backend notification text and count.

P introduction and `.p-writing-surface` use `16-p-writing.css`. Shared step rules exclude the writing surface. The vessel, progress, public shards and pagination use `17-p-reading.css`. Only content and reading controls receive `.reading-surface`; the panel and shard containers exclude safety actions from that typography. The canvas renderer, shard model, reaction handlers and safety subtrees are unchanged.

A uses `18-a-room.css` for its introduction, composition controls, anonymous witness and sand content/timers. The consent gate, crisis support and per-message safety actions retain their original HTML and dedicated rules. Sand rendering, expiry filtering and sensor/data handlers are unchanged. Only content and data states receive reading typography.
