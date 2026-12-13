# Project memory

## Product intent & audience

- Responsive six-page React website for an independent piano teacher.
- Target audience: prospective students and parents exploring piano lessons.
- SEO optimization is an explicit goal.
- Centralized content tokens used so labels, alt text, and credit lines live in one shareable content file.

## Brand personality & voice

- Classical music editorial tone — elegant, refined, artistic.
- Placeholder artwork described as "designed" rather than "missing," reinforcing a polished production feel.

## Visual design & UX direction

- Six image slots across the site: pianist portrait, hands at keyboard, teacher with student, inside of a grand piano, stage performance, decorative piano emblem.
- Illustrations drawn in the site's own colour palette for cohesion.
- Placeholders labelled "placeholder art — not a photograph" to avoid implying real people.
- Images organized in a dedicated images folder; swapping is a file-replacement job with metadata already centralized.
- Fully responsive layout.

## Decisions, constraints & rationale

- Pexels photo search returned server errors repeatedly; real stock photos could not be fetched.
- Chose custom SVG illustrations over grey boxes so the site looks finished in the interim.
- Placeholder art is intentionally labelled to never pose as real photos of the teacher or students.
- Build passes cleanly after illustration integration.
- Framework: vite-react; UI per global template instructions (Tailwind, Lucide React, `@/` alias) — see `.bolt/prompt`.

## Open questions & assumptions

- Pexels availability is unreliable; retry when service recovers or replace with teacher's own licensed photos.
- No real photos of the teacher or students yet — assumed not available until provided.
- Preferred photography style (when sourced) should match the classical editorial aesthetic already established by the illustrations.