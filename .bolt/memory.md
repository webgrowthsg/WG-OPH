# Project memory

## Product intent & audience

- Static multi-page website for a piano studio; audience is prospective students/parents seeking lessons and studio information.
- Six pages: Home, About, Studio Life, Piano Lessons, House Rules, Contact.
- Key features: intro animation on Home; enquiry form on Contact; custom not-found page for unknown routes; includes stylesheet, images, and SEO files (sitemap/robots-type assets).

## Brand personality & voice

- Warm, welcoming studio tone implied by content (studio life, house rules, lessons) — family/student-facing rather than corporate.

## Visual design & UX direction

- Vanilla HTML/CSS/JS static site (not a framework app); classic multi-page structure with shared stylesheet and image assets.

## Decisions, constraints & rationale

- GitHub import flattened the repo — `scripts/`, `src/`, and `public/` folders ended up loose in the project root, breaking script paths and the build. Fixed by reassembling the expected folder structure rather than rewriting paths.
- The repo contains unused legacy React files; the real app is the vanilla-JS static site. React setup can be ignored for this project.
- Build must resolve script/style/image paths via proper directory structure for the preview to work.

## Open questions & assumptions

- Assumed the flat-imported vanilla-JS site is the canonical version; the React files may be a prior or parallel attempt — confirm with the user if they want the React version instead.
- Enquiry form backend/destination (where submissions go) not yet verified.
- Deployment target beyond Bolt preview not yet known.