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
- Intro video UX (current): prominent floating video card at the top-left of the homepage (border + shadow for visibility), not a centered full-screen overlay. Playback starts on every homepage load/refresh — no "seen" flag is stored. If autoplay is blocked, a visible fallback play button appears; playback assumes muted autoplay when allowed.
- Home navigation restart behavior: the Home menu item and the brand logo (header + footer) act as an explicit restart action. From another page they open Home normally; from the homepage they force a fresh page reload so the MP4 replays. Verified working in-browser.

## Decisions, constraints & rationale

- GitHub import flattened the repo — `scripts/`, `src/`, and `public/` folders ended up loose in the project root, breaking script paths and the build. Fixed by reassembling the expected folder structure rather than rewriting paths.
- The repo contains unused legacy React files; the real app is the vanilla-JS static site. React setup can be ignored for this project.
- Build must resolve script/style/image/video paths via proper directory structure for the preview to work.
- External map iframes are unreliable in the Bolt preview browser; resolved via local map preview (Contact page) + "View nearby MRT on map" button opening Google Maps in a new tab. Avoid re-adding external iframe embeds.
- Intro video playback history of fixes: (1) preview server initially served `.mp4` with a generic binary MIME type — corrected to `video/mp4`; (2) old 2.3s fade-out overlay hid the MP4 — replaced; (3) "seen" session-storage flag suppressed replays — removed entirely per user request that every refresh replays the video; (4) Home link/logo now force a reload when already on Home so navigation also restarts the video. Top-left floating card chosen after user found the full-window overlay "very hard to see."
- Autoplay is blocked in headless/preview Chromium; the manual play button remains the guaranteed fallback.
- Contact page "Enquire on WhatsApp" buttons link to the studio's WhatsApp number with a prepared enquiry message; the number is hard-coded in page links (reference only — no credentials involved).

## Open questions & assumptions

- User mentioned an attached option to "embed on this top part" — the top-left floating card was chosen; confirm placement or whether they want inline embedding in the hero instead.
- Assumed the flat-imported vanilla-JS site is canonical; React files may be a prior or parallel attempt — confirm.
- Enquiry form backend/destination not yet verified.
- Deployment target beyond Bolt preview not yet known.
- Confirm the local map preview / "nearby MRT" location matches the studio's actual address.
- Verify the replay-on-any-Home-click behavior works on the user's end too.