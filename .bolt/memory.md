# Project memory

## Product intent & audience

- Static multi-page website for a piano studio; audience is prospective students/parents seeking lessons and studio information.
- Six pages: Home, About, Studio Life, Piano Lessons, House Rules, Contact (Contact doubles as Trial Enquiry page with enquiry form).
- Key features: intro animation on Home; enquiry form on Contact; map/location info on Contact; custom not-found page for unknown routes; shared stylesheet, images, SEO assets (sitemap/robots-type).

## Brand personality & voice

## Visual design & UX direction

- Vanilla HTML/CSS/JS static site (not a framework app); classic multi-page structure with shared stylesheet and image assets.
- Contact page now uses a local, self-contained map preview (cannot be blocked by preview browser) plus a "View nearby MRT on map" button that opens Google Maps in a separate tab; external iframe embeds (Google and OpenStreetMap) were both blocked/refused in the preview environment.

## Decisions, constraints & rationale

- GitHub import flattened the repo — `scripts/`, `src/`, and `public/` folders ended up loose in the project root, breaking script paths and the build. Fixed by reassembling the expected folder structure rather than rewriting paths.
- The repo contains unused legacy React files; the real app is the vanilla-JS static site. React setup can be ignored for this project.
- Build must resolve script/style/image paths via proper directory structure for the preview to work.
- External map iframes are unreliable in the Bolt preview browser (both Google and OpenStreetMap embeds showed "refused to connect"); resolved by removing the embed entirely in favor of a local map preview + external map link. Avoid re-adding external iframe embeds for this project.
- Contact page "Enquire on WhatsApp" buttons link to the studio's WhatsApp number with a prepared enquiry message; the number is hard-coded in page links (reference only — no credentials involved).

## Open questions & assumptions

- Assumed the flat-imported vanilla-JS site is the canonical version; the React files may be a prior or parallel attempt — confirm with the user if they want the React version instead.
- Enquiry form backend/destination (where submissions go) not yet verified.
- Deployment target beyond Bolt preview not yet known.
- Confirm the local map preview / "nearby MRT" location matches the studio's actual address.