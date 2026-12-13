# Project memory

## Product intent & audience

- Static multi-page website for a piano studio, branded "Odelia Piano House"; audience is prospective students/parents seeking lessons and studio information.
- Six pages: Home, About, Studio Life, Piano Lessons, House Rules, Contact (Contact doubles as Trial Enquiry page with enquiry form).
- Key features: MP4 intro video on Home; enquiry form on Contact; map/location info on Contact; custom not-found page; shared stylesheet, images, SEO assets.
- Live domain: odeliapianohouse.com — used for WhatsApp sharing and link previews.

## Brand personality & voice

- Classic, elegant branding consistent with a piano studio; brand wordmark set in Cormorant Garamond (classic serif) in a warm brand color matching the existing design.

## Visual design & UX direction

- Vanilla HTML/CSS/JS static site (not a framework app); classic multi-page structure with shared stylesheet and image assets.
- Header and footer both pair the logo icon with the "Odelia Piano House" wordmark; classic typography with responsive sizing and balanced spacing on desktop and mobile.
- Intro video UX: video card anchored directly below the brand logo in the header, left edge aligned with the logo (incl. mobile), fixed position, very high z-index, sized to fit fully on screen on desktop and phones.
- Video playback: autoplay attempt with sound at max volume; if blocked, plays muted with a pulsing "Tap for sound" button and unmutes on first tap/keypress. Close button; auto-hides when finished. Plays on every homepage load/refresh — no "seen" flag stored.
- Home navigation restart: Home menu item and brand logo (header + footer) force a fresh page reload when already on Home so the MP4 replays. Verified working.
- Social/OG: all six pages share a common head configuration; WhatsApp link preview image now points to an absolute URL of the Odelia logo on the live domain (replaced the default Bolt image). Logo size is suitable for WhatsApp previews.
- Bolt's small preview is unreliable for audio/video; verify in a real browser tab.

## Decisions, constraints & rationale

- GitHub import flattened the repo — `scripts/`, `src/`, and `public/` folders ended up loose in the project root, breaking paths and the build. Fixed by reassembling the expected folder structure.
- Unused legacy React files exist; the real app is the vanilla-JS static site. Ignore the React setup.
- Build must resolve script/style/image/video paths via proper directory structure for the preview to work.
- External map iframes are unreliable in the Bolt preview; resolved via local map preview (Contact page) + "View nearby MRT on map" button opening Google Maps in a new tab. Avoid re-adding external iframe embeds.
- Intro video placement history: full-window overlay rejected as "very hard to see"; then a top-left floating card; user explicitly requested the video sit directly below the brand icon — current placement reflects that.
- Autoplay history: fixed wrong `.mp4` MIME type; removed an old fade-out overlay; removed the "seen" session-storage flag so every refresh replays; Home/logo force reload for replay; browsers block audible autoplay until first interaction — muted-then-unmute-on-tap is the accepted solution.
- WhatsApp share preview fix: WhatsApp showed a bolt.net image for shared URLs; replaced with absolute-URL logo image in the pages' OG/meta configuration (one shared head change covers all pages). Note: WhatsApp caches previews — old shared links may keep the old image; republishing is required and appending `?v=2` can bust the cache. Bolt image no longer appears anywhere on the site.
- Contact page "Enquire on WhatsApp" buttons link to the studio's WhatsApp number with a prepared enquiry message; the number is hard-coded in page links (reference only — no credentials involved).

## Open questions & assumptions

- Assumed the flat-imported vanilla-JS site is canonical; React files may be a prior or parallel attempt — confirm.
- Enquiry form backend/destination not yet verified.
- Deployment target beyond Bolt preview not yet known.
- Confirm the local map preview / "nearby MRT" location matches the studio's actual address.
- Verify the replay-on-any-Home-click and below-logo video placement/sound behavior work on the user's end (test in a real browser tab, not the Bolt preview).
- Confirm WhatsApp link previews show the Odelia logo after republish; check on all six pages.
`