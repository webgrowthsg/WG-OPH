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
- Intro video UX (current): rendered as a prominent floating video card at the top-left of the homepage (border + shadow for visibility) rather than a centered full-screen overlay. Playback starts on every homepage load/refresh — no "seen" flag is stored. If autoplay is blocked, a visible fallback play button appears; playback assumes muted autoplay when allowed.
- Contact page uses a local, self-contained map preview plus a "View nearby MRT on map" button that opens Google Maps in a separate tab; external iframe embeds were blocked in the preview environment.

## Decisions, constraints & rationale

- GitHub import flattened the repo — `scripts/`, `src/`, and `public/` folders ended up loose in the project root, breaking script paths and the build. Fixed by reassembling the expected folder structure rather than rewriting paths.
- The repo contains unused legacy React files; the real app is the vanilla-JS static site. React setup can be ignored for this project.
- Build must resolve script/style/image/video paths via proper directory structure for the preview to work.
- External map iframes are unreliable in the Bolt preview browser; resolved via local map preview + external map link. Avoid re-adding external iframe embeds for this project.
- Intro video playback history of fixes: (1) preview server initially served `.mp4` with a generic binary MIME type — corrected to serve `video/mp4`; (2) the old 2.3s fade-out overlay hid the MP4 — replaced; (3) the "seen" session-storage flag suppressed replays and could kill future intros after a failed attempt — removed entirely per user request that every refresh replays the video. Current design favors visibility (top-left floating card) over the earlier full-window overlay after the user found the video "very hard to see."
- Autoplay is blocked in headless/preview Chromium; the manual play button remains the guaranteed fallback.
- Contact page "Enquire on WhatsApp" buttons link to the studio's WhatsApp number with a prepared enquiry message; the number is hard-coded in page links (reference only — no credentials involved).

## Open questions & assumptions

- User mentioned an attached option to "embed on this top part" — the top-left floating card was chosen; confirm it matches their preferred placement or whether they want inline embedding in the hero section instead.
- Assumed the flat-imported vanilla-JS site is the canonical version; the React files may be a prior or parallel attempt — confirm with the user.
- Enquiry form backend/destination (where submissions go) not yet verified.
- Deployment target beyond Bolt preview not yet known.
- Confirm the local map preview / "nearby MRT" location matches the studio's actual address.
- User previously reported the video not playing before MIME-type and flag-timing fixes — verify the new top-left, replay-on-refresh behavior works on their end.