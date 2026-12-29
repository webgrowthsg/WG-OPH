# Project memory

## Product intent & audience

- Static multi-page website for a piano studio, branded "Odelia Piano House"; audience is prospective students/parents seeking lessons and studio information.
- Six pages, nav labels: Home, About, Studio Life, Piano Lessons, Pedagogy Approach, Testimonials. Pages/content may still need to align with these labels (e.g., enquiry form/map placement vs. Testimonials).
- Key features: MP4 intro video on Home; enquiry form; map/location info; WhatsApp enquiry links; custom not-found page; shared stylesheet, images, SEO assets.
- Live domain: odeliapianohouse.com — used for WhatsApp sharing and link previews.

## Brand personality & voice

- Classic, elegant branding consistent with a piano studio; brand wordmark set in Cormorant Garamond in a warm brand color matching the existing design.

## Visual design & UX direction

- Vanilla HTML/CSS/JS static site (not a framework app); classic multi-page structure with shared stylesheet and image assets.
- Header and footer pair the logo icon with the wordmark; classic typography, responsive sizing, balanced spacing on desktop and mobile.
- Muted gold is the established accent colour for section headings; applied per-page via scoped page-specific CSS overrides (so far: About page headings, and Studio Life page h2/h3 headings — "Studio life", "Annual Group Interactive Lesson and recital", "Frequently asked questions", "Studio recordings & updates"). User prefers section headings in muted gold over the shared soft-section colour.
- About page value/philosophy section: two columns must start at the same vertical top edge, with headings and paragraphs aligned; avoid vertical centering that offsets the right column.
- Intro video UX: video card anchored below the brand logo in the header, left edge aligned with logo (incl. mobile), fixed position, very high z-index, sized to fit fully on screen.
- Playback: autoplay attempt with sound at max volume; if blocked, plays muted with pulsing "Tap for sound" button and unmutes on first tap/keypress. Close button; auto-hides when finished. Plays on every homepage load — no "seen" flag.
- Home menu item and brand logo (header + footer) force a fresh reload when already on Home so the MP4 replays.
- All six pages share a common head config; OG/WhatsApp preview image is an absolute URL of the Odelia logo on the live domain.
- Phone number is never displayed; contact points use a brown WhatsApp button (opens the studio's WhatsApp link with a prepared enquiry message). Button used in footer and contact details.

## Decisions, constraints & rationale

- GitHub import flattened the repo — fixed by reassembling `scripts/`/`src/`/`public/` structure. Unused legacy React files exist; the vanilla-JS static site is canonical. Ignore the React setup.
- Build must resolve script/style/image/video paths via proper directory structure for the preview to work.
- External map iframes are unreliable in the Bolt preview; use local map preview + "View nearby MRT on map" button opening Google Maps in a new tab. Avoid re-adding external iframe embeds.
- Autoplay history: fixed `.mp4` MIME type; removed fade-out overlay and session-storage "seen" flag; muted-then-unmute-on-tap is the accepted solution for browser autoplay policy.
- WhatsApp preview fix: absolute-URL logo in shared OG/meta config (one head change covers all pages). WhatsApp caches previews — republishing and/or `?v=2` query may be needed to bust cache.
- User replaced displayed phone number with the brown WhatsApp button in footer and contact details (build verified passing). WhatsApp number is hard-coded in links only, never displayed as text.
- Page-specific styling (About column alignment, muted-gold headings) implemented as scoped page-only CSS overrides rather than changing shared layout rules; headings restored to muted-gold accent. Build and checks verified passing.
- Bolt's small preview is unreliable for audio/video; verify in a real browser tab.

## Open questions & assumptions

- Confirm the renamed pages' content matches new labels — especially "Testimonials": does it still contain the enquiry form/trial enquiry content, or is new testimonial content needed?
- Enquiry form backend/destination not yet verified.
- Deployment target beyond Bolt preview not yet known.
- Confirm the local map preview / "nearby MRT" location matches the studio's actual address.
- Verify replay-on-Home-click and below-logo video placement/sound in a real browser tab.
- Confirm WhatsApp link previews show the Odelia logo after republish on all six pages.
- Verify the About page column alignment looks right on mobile (stacked layout).