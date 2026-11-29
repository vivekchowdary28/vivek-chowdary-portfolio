# Vivek Chowdary — Student Developer Portfolio

A cinematic single-page portfolio presenting Vivek as a B.Tech Data Science and
Artificial Intelligence student at IIT Bhilai. Pure HTML/CSS/JS — no build
step, no framework lock-in, deployable anywhere static files are served.

## Architecture

```
vivek-portfolio/
├── index.html          # All sections + SEO/OG/JSON-LD meta
├── 404.html            # Styled not-found page (GitHub Pages friendly)
├── favicon.svg
├── robots.txt
├── sitemap.xml
├── css/
│   └── style.css       # Full design system (tokens at the top)
├── js/
│   ├── data.js         # ← ALL editable content lives here
│   └── main.js         # Rendering, nav, reveals, micro-interactions
└── assets/
    ├── portrait-hero.jpg    # Homepage cinematic portrait
    ├── portrait-about.jpg   # About section (crossed arms)
    └── portrait-candid.jpg  # Beyond Technology section
```

Most portfolio content is maintained in `js/data.js`: academics, project cards,
grouped skills, current learning areas, mentorship, links and the marquee.
Section structure and hand-written case study content remain in `index.html`.

## Editing guide (`js/data.js`)

| Key          | What it controls                                              |
|--------------|---------------------------------------------------------------|
| `SITE`       | Name, email, social links, marquee phrases, resume URL        |
| `ACADEMICS`  | Academic entries; `featured: true` marks the current programme |
| `FEATURED`   | Project cards under “Things I’ve Built” (below Rank2Seat)     |
| `PROJECTS`   | Cards in “The Full Archive” section                           |
| `SKILL_GROUPS` | Technical skills with honest learning/practice labels       |
| `LEARNING`   | Editable current learning focus areas                         |
| `EXPERIENCE` | Mentorship and other verified learning activities             |

Status values: `"live"`, `"experimental"`, `"archived"` — each renders with a
distinct pill so visitors can tell finished work from experiments.

## Resume

There is intentionally **no resume download button** — no finalized resume
exists yet. To enable one later: drop the PDF into `assets/` (e.g.
`assets/resume.pdf`) and set `resumeUrl` in `js/data.js`. The nav/footer
will not show a broken button while it stays `null`.

## Run locally

No dependencies. Either:

```bash
# Option 1 — just open the file
open index.html

# Option 2 — serve it (recommended, matches deployment)
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Deploy

| Platform      | Steps                                                                 |
|---------------|-----------------------------------------------------------------------|
| GitHub Pages  | Push this folder to a repo → Settings → Pages → deploy from `main` / root |
| Vercel        | `vercel` in this folder (framework: “Other”, no build command)      |
| Netlify       | Drag-and-drop the folder at app.netlify.com/drop                      |
| Cloudflare Pages | New project → upload folder → no build step                        |

## Notes on factual accuracy

- No CGPA, graduation year, internships, awards or testimonials are shown —
  nothing was invented.
- The JEE Advanced entry describes the **Preparatory Course Rank List**
  (rank 126) exactly as it is, not as a general CRL rank.
- Rank2Seat marketing claims from the live site (user counts, testimonials)
  are deliberately not repeated; only implemented product features are listed.
- The rank2seat GitHub repository is currently private, so the case study
  links to the live site only.

## Accessibility & performance

- Semantic landmarks, skip link, `aria` states on the mobile menu
- Full `prefers-reduced-motion` support (animations disabled)
- Lazy-loaded images, preconnected fonts, zero JavaScript dependencies
- No horizontal overflow; responsive from ~320px to ultrawide
