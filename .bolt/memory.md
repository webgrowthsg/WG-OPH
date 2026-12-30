# Project memory

## Product intent & audience

- Static multi-page website for a piano studio, branded "Odelia Piano House"; audience is prospective students/parents seeking lessons and studio information.
- Six pages, nav labels: Home, About, Studio Life, Piano Lessons, Pedagogy Approach, Testimonials.
- Key features: MP4 intro video on Home; trial-enquiry contact page; map/location info; WhatsApp enquiry links; custom not-found page; shared stylesheet, images, SEO assets.
- Live domain: odeliapianohouse.com — used for WhatsApp sharing and link previews.
- Testimonials is a standalone page with its own nav link; content area blank pending user-supplied testimonials. Contact content (enquiry form, map, WhatsApp) lives on a separate Contact page reachable via the "Trial lesson" button.
- Services page includes pathway, theory, aural, and fees sections; user curates which call-to-action buttons appear there.

## Brand personality & voice

- Classic, elegant branding consistent with a piano studio; brand wordmark set in Cormorant Garamond in a warm brand color matching the existing design.

## Visual design & UX direction

- Vanilla HTML/CSS/JS static site (not a framework app); classic multi-page structure with shared stylesheet and image assets.
- Header and footer pair the logo icon with the wordmark; classic typography, responsive sizing, balanced spacing on desktop and mobile.
- Muted gold is the established accent colour for section headings; applied per-page via scoped page-specific CSS overrides (About headings; Studio Life h2/h3).
- About page value/philosophy section: two columns start at the same vertical top edge; avoid vertical centering that offsets the right column.
- Intro video UX: video card anchored below the brand logo in the header, left edge aligned with logo (incl. mobile), fixed position, very high z-index, sized to fit fully on screen.
- Playback: autoplay attempt with sound at max volume; if blocked, muted with pulsing "Tap for sound" button, unmute on first tap/keypress. Close button; auto-hides when finished. Plays on every homepage load — no "seen" flag.
- Home menu item and brand logo (header + footer) force a fresh reload when already on Home so the MP4 replays.
- All six pages share a common head config; OG/WhatsApp preview image is an absolute URL of the Odelia logo on the live domain.
- Phone number is never displayed; contact points use a brown WhatsApp button (opens WhatsApp link with prepared enquiry message). Footer WhatsApp button is site-wide and must remain untouched.
- Enquiry form conventions: required fields marked with a red "*" next to the label; inline red error message under an invalid field; submit button disabled by default and enabled only once required fields are valid.

## Decisions, constraints & rationale

- GitHub import flattened the repo — fixed by reassembling `scripts/`/`src/`/`public/`. Unused legacy React files exist; the vanilla-JS static site is canonical.
- Build must resolve script/style/image/video paths via proper directory structure for the preview to work.
- External map iframes are unreliable in the Bolt preview; use local map preview + "View nearby MRT on map" button opening Google Maps in a new tab. Avoid re-adding iframes.
- Autoplay history: fixed `.mp4` MIME type; muted-then-unmute-on-tap accepted solution; no session-storage "seen" flag.
- WhatsApp preview fix: absolute-URL logo in shared OG/meta config; WhatsApp caches previews — republish and/or `?v=2` query may be needed.
- Page-specific styling implemented as scoped page-only CSS overrides rather than changing shared layout rules.
- Testimonials/Contact separation: Testimonials has a visible nav item and its own blank static route; Contact is linked only from the "Trial lesson" button for now.
- Services page CTAs (user-driven removals): removed five enquiry buttons (three pathway, theory, aural preparation) and the Fees-section WhatsApp button per user screenshot; footer WhatsApp buttons intentionally kept everywhere. Build and checks pass.
- Enquiry form "Continue via WhatsApp" opens WhatsApp in a new tab with greeting plus labelled form answers (e.g. "Enquirer", "Contact number"); blank fields are omitted. If pop-ups are blocked, WhatsApp opens in the same tab.
- Enquiry form validation (user-specified): Enquirer, Contact number, and Student's age are compulsory with "*"; the WhatsApp button is disabled until all three are filled; age is validated on blur (cursor refocused on the age box with error "Please enter a whole number between 4 and 70" if invalid); empty age doesn't trigger the blur error, it just keeps the button disabled; age input only accepts typed digits; contact number format is still checked on button press. Earlier bug: non-numeric age entries could look "empty" and slip past checks. Fix not yet verified end to end.
- Bolt's small preview is unreliable for audio/video and for form/WhatsApp flows; verify in a real browser tab.

## Open questions & assumptions

- Testimonials page is intentionally blank — awaiting user-supplied testimonial content and desired format (user will reference a similar existing page format when filling it).
- Contact page kept as-is per user's screenshot; confirm later whether Contact should get its own nav entry.
- Enquiry form backend/destination not yet verified; user must confirm the WhatsApp tab opens with the filled-in answers correctly and that the new validation/disabled-button behaviour works (blur age check, "*" markers, button enabling).
- Deployment target beyond Bolt preview not yet known.
- Confirm the local map preview / "nearby MRT" location matches the studio's actual address.
- Verify replay-on-Home-click and below-logo video placement/sound in a real browser tab.
- Confirm WhatsApp link previews show the Odelia logo after republish on all six pages.
- Verify About page column alignment on mobile (stacked layout).