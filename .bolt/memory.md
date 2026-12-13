# Project memory

## Product intent & audience

- Static multi-page website for a piano studio, branded "Odelia Piano House"; audience is prospective students/parents seeking lessons and studio information.
- Six pages: Home, About, Studio Life, Piano Lessons, House Rules, Contact (Contact doubles as Trial Enquiry page with enquiry form).
- Key features: MP4 intro video on first visit to Home (stored in `public/video`); enquiry form on Contact; map/location info on Contact; custom not-found page; shared stylesheet, images, SEO assets.
- Brand name appears beside the logo icon in both the top navigation and the footer.

## Brand personality & voice

- Classic, elegant branding consistent with a piano studio; brand wordmark set in Cormorant Garamond (classic serif) in a warm brand color matching the existing design.

## Visual design & UX direction

- Vanilla HTML/CSS/JS static site (not a framework app); classic multi-page structure with shared stylesheet and image assets.
- Header and footer both pair the logo icon with the "Odelia Piano House" wordmark; classic typography with responsive sizing and balanced spacing on desktop and mobile.
- Contact page uses a local, self-contained map preview plus a "View nearby MRT on map" button that opens Google Maps in a separate tab; external iframe embeds were blocked in the preview environment.
- Intro video UX: full overlay that plays once on first visit, closes on video end or via a skip control; if autoplay is blocked or delayed, a visible "Play introduction" button appears and starts playback on click instead of the overlay silently failing.

## Decisions, constraints & rationale

- GitHub import flattened the repo — `scripts/`, `src/`, and `public/` folders ended up loose in the project root, breaking script paths and the build. Fixed by reassembling the expected folder structure rather than rewriting paths.
- The repo contains unused legacy React files; the real app is the vanilla-JS static site. React setup can be ignored for this project.
- Build must resolve script/style/image/video paths via proper directory structure for the preview to work.
- External map iframes are unreliable in the Bolt preview browser; resolved via local map preview + external map link. Avoid re-adding external iframe embeds for this project.
- Intro video playback required multiple fixes: (1) the preview server initially served `.mp4` with a generic binary MIME type — now corrected to serve `video/mp4` so the browser recognizes and starts the file; (2) the old 2.3-second fade-out overlay was hiding the MP4 before it could play — overlay now persists for the video duration; (3) the "seen" flag was previously set before playback, so a failed attempt suppressed future intros — the flag is now recorded only on completion and is versioned so testing rollouts and updated intros show once per visitor.
- Autoplay is blocked in headless/preview Chromium; design assumes muted autoplay when allowed, with the manual play button as guaranteed fallback.
- Contact page "Enquire on WhatsApp" buttons link to the studio's WhatsApp number with a prepared enquiry message; the number is hard-coded in page links (reference only — no credentials involved).

## Open questions & assumptions

- Assumed the flat-imported vanilla-JS site is the canonical version; the React files may be a prior or parallel attempt — confirm with the user.
- Enquiry form backend/destination (where submissions go) not yet verified.
- Deployment target beyond Bolt preview not yet known.
- Confirm the local map preview / "nearby MRT" location matches the studio's actual address.
- Confirm intro video content/duration and skip behavior match the user's expectations; user reported the video still not playing before the MIME-type and flag-timing fixes — verify playback now works on their end.