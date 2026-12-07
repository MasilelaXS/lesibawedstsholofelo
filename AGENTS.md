# Lesiba & Tsholofelo wedding invitation

## Requirements and reference
- Create a new independent invitation, not a change to `MasilelaXS/mandlawedspenny` (reference: opening interaction, editorial layout, two events, countdown and photo gallery).
- Names: Lesiba and Tsholofelo. Bride's celebration: 24 April, Mashashane, Ga Matlapa. Groom's celebration: 25 April, Mashashane, Segwahleng. RSVP: Kahle 0764953972; Lebogang 0734138608.
- **Unconfirmed assumption:** 2027 is the next April after the request date. Confirm before publishing; update the year, weekday labels, metadata and JS countdown together if needed. The countdown targets the start of 24 April in SAST, not a ceremony time.
- Event times, house coordinates, dress code and soundtrack were not provided; do not invent them. Maps links are locality search links only, not verified pins. No attendance database or form is implied; RSVP uses direct telephone links.
- Use only the five supplied original photos. Do not change faces, body shapes, clothes or colours. Preserve composition with contain fitting.

## Architecture and design
- Static HTML/CSS/JS, no framework, no CDN, no build step, no tracking or external dependencies. Separate presentation, markup and behavior. Semantic landmarks, native dialogs, keyboard navigation, visible focus, reduced motion support and responsive layouts.
- Redesign: warm ivory, ink-black and champagne; high-contrast editorial serif headings, sculptural photographic layers, oversized dates, alternating photo-led sections. Preserve original photography and contain fitting. CSS variables remain the single source of design tokens.
- Motion: animated opening seal and curtain transition, staggered hero typography and image entrance, one-time scroll reveals, slow decorative ribbon and photo-viewer transitions. Respect reduced motion; never hide content permanently if animation is unavailable. No audio or additional dependencies.
- The user explicitly authorized the separate GitHub repository and subsequent design revisions. Preserve all confirmed content. Deployment remains separate; invitation contains personal photos and contact details. Noindex is a request to crawlers, not access control.

## Validation
- Run `node --check script.js`; open locally or via `python -m http.server 8000` and inspect at 360px, 390px, tablet and desktop widths. Verify modal, navigation, countdown, all assets, gallery, call destinations and reduced motion. Check no horizontal overflow or console errors.
- Before public release, confirm the year, location spelling, exact venues/pins, any event times, and permission to publish personal details. Add absolute social preview URL/image only when deployment URL is known.
