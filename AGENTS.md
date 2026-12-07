# Lesiba & Tsholofelo wedding invitation

## Requirements and reference
- Create a new independent invitation, not a change to `MasilelaXS/mandlawedspenny` (reference: opening interaction, editorial layout, two events, countdown and photo gallery).
- Names: Lesiba and Tsholofelo. Bride's celebration: 24 April, Mashashane, Ga Matlapa. Groom's celebration: 25 April, Mashashane, Segwahleng. RSVP: Kahle 0764953972; Lebogang 0734138608.
- **Unconfirmed assumption:** 2027 is the next April after the request date. Confirm before publishing; update the year, weekday labels, metadata and JS countdown together if needed. The countdown targets the start of 24 April in SAST, not a ceremony time.
- Event times, house coordinates, dress code and soundtrack were not provided; do not invent them. Maps links are locality search links only, not verified pins. No attendance database or form is implied; RSVP uses direct telephone links.
- Use only the five supplied original photos. Do not change faces, body shapes, clothes or colours. Preserve composition with contain fitting.

## Architecture and design
- Static HTML/CSS/JS, no framework, no CDN, no build step, no tracking or external dependencies. Separate presentation, markup and behavior. Semantic landmarks, native dialogs, keyboard navigation, visible focus, reduced motion support and responsive layouts.
- Edition 3: wine burgundy, warm ivory, blush and champagne; photo-first hero, full-height split on desktop, compact stacked mobile layout. Animated envelope, wax seal, rising invitation card, staggered photo and typography reveal, scroll-linked photo drift and gallery transitions. Keep original photo colours and full composition. Use CSS custom properties for design tokens.
- Edition 4: subtle champagne sparkles across the full viewport and native dialogs. Gold silhouettes and light centres must remain visible on white and burgundy; decorative only, no pointer interception, no layout changes, static under reduced motion.
- Social sharing: static Open Graph and Twitter Card metadata in the HTML head, canonical deployment URL, dedicated 1200 × 630 JPEG preview using the original portrait and approved palette. Keep the image publicly fetchable over HTTPS and use a new filename when replacing it. Retain noindex for this personal invitation unless search-engine indexing is explicitly authorized. Sharing metadata must not expose additional personal information.
- Footer attribution: retain “Made with ❤️ by CTP Photography” below the sharing controls, using existing footer typography.
- Bump both CSS and JavaScript query versions together when releasing updates to prevent mixed cached assets.
- The user authorized the separate GitHub repository and design revisions. Noindex is a request to crawlers, not access control.

## Validation
- Run `node --check script.js`; open locally or via `python -m http.server 8000` and inspect at 360px, 390px, tablet and desktop widths. Verify modal, navigation, countdown, all assets, gallery, call destinations and reduced motion. Check no horizontal overflow or console errors.
- Before public release, confirm the year, location spelling, exact venues/pins, any event times, and permission to publish personal details. Verify the deployed Open Graph image URL, MIME type and dimensions, and test WhatsApp preview generation on a device.
