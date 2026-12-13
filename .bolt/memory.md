# Project memory

## Product intent & audience

- Static multi-page website for a piano studio, branded "Odelia Piano House"; audience is prospective students/parents seeking lessons and studio information.
- Six pages: Home, About, Studio Life, Piano Lessons, House Rules, Contact (Contact doubles as Trial Enquiry page with enquiry form).
- Key features: MP4 intro video on Home; enquiry form on Contact; map/location info on Contact; custom not-found page; shared stylesheet, images, SEO assets.
- Brand name appears beside the logo icon in both the top navigation and the footer.

## Brand personality & voice

- Classic, elegant branding consistent with a piano studio; brand wordmark set in Cormorant Garamond (classic serif) in a warm brand color matching the existing design.

## Visual design & UX direction

- Vanilla HTML/CSS/JS static site (not a framework app); classic multi-page structure with shared stylesheet and image assets.
- Header and footer both pair the logo icon with the "Odelia Piano House" wordmark; classic typography with responsive sizing and balanced spacing on desktop and mobile.
- Intro video UX (current): video card anchored directly below the brand logo in the header, left edge aligned with the logo (precisely aligned on mobile too), fixed position (stays while scrolling), very high z-index (in front of everything). Tall video sized to fit fully on screen on desktop and phones.
- Video playback behavior: attempts autoplay with sound at max volume; if the browser blocks audible autoplay, plays muted with a pulsing "Tap for sound" button and unmutes to full volume on the first tap/click/keypress anywhere. Has a Close button and auto-hides when finished. Plays on every homepage load/refresh — no "seen" flag is stored.
- Home navigation restart behavior: the Home menu item and the brand logo (header + footer) act as an explicit restart action. From another page they open Home normally; from the homepage they force a fresh page reload so the MP4 replays. Verified working in-browser.
- Bolt's small preview is unreliable for audio/video; opening the site in its own browser tab is the recommended way to verify.

## Decisions, constraints & rationale

- GitHub import flattened the repo — `scripts/`, `src/`, and `public/` folders ended up loose in the project root, breaking script paths and the build. Fixed by reassembling the expected folder structure rather than rewriting paths.
- The repo contains unused legacy React files; the real app is the vanilla-JS static site. React setup can be ignored for this project.
- Build must resolve script/style/image/video paths via proper directory structure for the preview to work.
- External map iframes are unreliable in the Bolt preview browser; resolved via local map preview (Contact page) + "View nearby MRT on map" button opening Google Maps in a new tab. Avoid re-adding external iframe embeds.
- Intro video placement history: full-window overlay was rejected by the user as "very hard to see"; then a top-left floating card; user then explicitly requested the video sit directly below the brand icon only — current placement reflects that.
- Autoplay history: (1) preview server served `.mp4` with wrong MIME type — corrected to `video/mp4`; (2) old fade-out overlay hid the video — removed; (3) "seen" session-storage flag suppressed replays — removed per user request that every refresh replays the video; (4) Home link/logo force a reload when already on Home so navigation restarts the video; (5) browsers always block audible autoplay until first user interaction — cannot be overridden, so the muted-then-unmute-on-tap pattern is the accepted solution (user was frustrated by repeated "video won't play" rounds; root cause was silent playback).
- Contact page "Enquire on WhatsApp" buttons link to the studio's WhatsApp number with a prepared enquiry message; the number is hard-coded in page links (reference only — no credentials involved).

## Open questions & assumptions

- Assumed the flat-imported vanilla-JS site is canonical; React files may be a prior or parallel attempt — confirm.
- Enquiry form backend/destination not yet verified.
- Deployment target beyond Bolt preview not yet known.
- Confirm the local map preview / "nearby MRT" location matches the studio's actual address.
- Verify the replay-on-any-Home-click and below-logo video placement/sound behavior work on the user's end (advise testing in a real browser tab, not the Bolt preview).