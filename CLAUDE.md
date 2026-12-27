# CLAUDE.md — Aarif-Mushtaq-Portfolio

Personal portfolio of Aarif Mushtaq (B.Tech AI & Data Science, University of Kashmir).
A polished, animated, fast static site generated with Python. Hosted on Netlify.
This is a long-lived site: Aarif updates it every few months (next: March 2027) by editing YAML only.

## 1. Content rules (highest priority — never break these)
- `content/*.yaml` is the ONLY source of text. Templates render it verbatim (only straight quotes become curly, `curl_quotes()` in `build.py`). Never rephrase, add adjectives, add claims or "improve" copy in templates.
- If a page needs text that isn't in the YAML, STOP and ask Aarif. Never invent metrics, users, results, dates, testimonials, logos or skills.
- Empty lists (`screenshots: []`, `photos: []`) and `TODO` comments mean "not available yet" → render nothing, never a placeholder.
- Forbidden on the site, always:
  - The CampusHub AI Event Assistant (not working yet) — no mention at all.
  - Any results, accuracy numbers, charts or conclusions for the Agent Diversity research. Results exist (frozen 19 Dec 2026) but are unpublished: add them only after Aarif approves the exact text in `content/research.yaml`. The vote explainer is a made-up example and must keep its note saying so.
  - Lines-of-code counts. Skill bars, percentages, star ratings or level meters.
  - Chatbots, AI widgets, analytics, trackers, cookie banners. Phone number.
  - The phrases "vector database" or "semantic search" for CampusHub.
  - Buzzwords: passionate, innovative, cutting-edge, leverage, synergy, seamless, robust, world-class, ninja, guru, rockstar.
- Private repos: show "Code available on request (private repository)" as plain text, never a link.
- `build.py` enforces the checkable parts of these rules (see §4) and must fail the build on a violation.

## 2. Stack
- **Python 3.11 + Jinja2 + PyYAML** → static HTML. `build.py` renders `templates/` with `content/*.yaml` into `dist/` and copies `static/` into `dist/` (except `originals/` folders and `diagrams/`, which are inlined into pages).
- Front end: hand-written HTML, CSS and vanilla JavaScript. No React, Vue, Tailwind, jQuery, GSAP or any CDN. No npm.
- Fonts: self-hosted WOFF2 in `static/fonts/` — Mona Sans (variable width and weight) for everything. Latin subset only, `font-display: swap`, keep the font licence files. Preload only the body font.
- `dist/` is generated: never edit it by hand, never commit it.

```
content/      site.yaml research.yaml projects.yaml skills.yaml education.yaml leadership.yaml journey.yaml resume.yaml
templates/    base.html  index.html  case_study.html  agent-diversity.html  rag-review.html  resume.html  404.html
              view-transitions.css  (rendered into dist/css/)
              og.html, resume_pdf.html   (dev-only: drawn into og.jpg and the resume PDF)
              partials/*.html       (incl. macros.html)
static/       css/  js/  fonts/  diagrams/ (inlined, not copied)
              img/   (originals/ git-ignored)     docs/  (originals/ git-ignored)
              favicon.ico  favicon-16.png  favicon-32.png  apple-touch-icon.png
scripts/      make_icons.py  make_og.py  make_resume_pdf.py   (maintenance; need requirements-dev.txt)
build.py  requirements.txt  requirements-dev.txt  netlify.toml  .gitattributes
README.md  CLAUDE.md  BUILD_STEPS.md
dist/         ← generated output (git-ignored); Netlify publishes this
```
Local run: `python build.py` then `python -m http.server 8000 --directory dist`.

## 3. Design system: pine and saffron (redesigned 27 Dec 2026)
- Idea: Kashmir (pine green, saffron) plus Aarif's research (the 56 three-agent teams, drawn as triangles). The row of 56 triangles under the hero is the site's signature.
- Colour: CSS custom properties in `site.css` §2–3 only. Pine background `#0d1f1a`, raised `#14302a`, saffron accent `#f4b63f`, crocus violet `#b8abff`. `--m0`–`--m5` are the six models and mean nothing else. Dark by default, follows the system, with a light theme for the whole page, hero included. Text contrast ≥ 4.5:1. Solid saffron only for: the sun, main buttons, the team's vote result, Contact, the one marked bar in a chart and the 404 number. Lines, dots and table marks use text or border colours.
- Type: Mona Sans only (one variable file). Wide (`font-stretch` 108–122%) for headings, normal for text, narrow only on the VERITAS posters.
- Headings say something ("Things I've built"), text is sentence case. On laptops and desktops the hero and the vote demo fill one window, and CampusHub fits in one (`.screen`, `site.css` §14). On phones "Who can do what" is a list, and a table that scrolls fades at its cut edge (`tables.js`). Every other part is as tall as its content. Check 1280×640 and 1366×650 after a layout change. No small labels above headings, no numbered sections, no card grids: sections are separated by space, a rule or the raised background.
- The opening photo is a cut-out in front of a saffron circle; never alter the face. Photos and icons come from `scripts/make_icons.py`; the originals stay git-ignored. Screenshots in `static/img/shots/` show demo data only (1440×900).

## 4. Motion
1. **Opening, once:** sun and photo rise, name rises, the 56-team border is revealed left to right. Everything ends within 1 second, delays included, and the hero buttons are fully visible within 0.6 seconds.
2. **Answers to the visitor:** vote slider (`vote.js`), team filter (`teams.js`), CampusHub tour tabs (`tour.js`), `<details>` (`fold.js` closes "Also in the app" on phones), theme toggle, mobile menu.
3. **Diagram draw-in** and the header turning solid use CSS scroll timelines.
4. **Page transitions** between home and case studies (View Transitions).
Rules: 150–600 ms (single parts of the opening up to 850 ms), nothing loops, no fade-in on every section, no scroll-jacking, no custom cursor. All of it is off under `prefers-reduced-motion`, and the page is complete without JavaScript.

## 5. Accessibility (WCAG 2.1 AA)
Semantic landmarks, `lang="en"`, one `<h1>` per page, ordered headings, skip link, visible focus styles (`:focus-visible`), full keyboard use, theme toggle is a `<button>` with `aria-pressed`, meaningful `alt` text from YAML, link text says where it goes, no information by colour alone.

## 6. Performance budget (mobile)
- Lighthouse ≥ 95 in Performance, Accessibility, Best Practices, SEO.
- JS ≤ 30 KB total (uncompressed), CSS ≤ 56 KB, fonts ≤ 150 KB total, each image ≤ 150 KB `.webp` with `width`/`height`, `loading="lazy"` below the fold. JPEG is allowed only for `og.jpg` (link previews) and PNG only for the favicons/apple-touch icon (`.ico`/`.png`), where `.webp` isn't widely supported.
- No layout shift (CLS < 0.05). Scripts loaded with `defer`. The only blocking script allowed is a tiny theme script in `<head>` to avoid a colour flash.
- Content Security Policy in `netlify.toml` allows only `'self'` — so no inline `<script>` or inline `style=""` attributes; put everything in files.

## 7. build.py requirements
- Load every `content/*.yaml`; render with `jinja2.StrictUndefined` (a missing key must crash the build); autoescape on; a small markdown-ish filter for `*italic*` only.
- Output: `dist/index.html`, `dist/<slug>.html` per project (from `case_study.html`) and per study (`templates/<slug>.html`; design only, no results until the paper is finished and approved), `dist/404.html`; copy `static/` into `dist/`.
- Fail the build (non-zero exit, clear message) if the rendered HTML contains: the forbidden phrases in §1, the word "TODO", a phone number pattern, or a local link/image/`src` that doesn't exist in `dist/`.
- Print a short summary: pages built, total size of HTML/CSS/JS/fonts vs the §6 budget.
- Plain, readable Python with type hints and docstrings — Aarif must be able to explain every function.

## 8. How to work with Aarif
- Follow `BUILD_STEPS.md`. Do only the current step; then stop and list what changed and what Aarif should check.
- Explain each change in 2–3 plain lines, and name any concept he may not know (e.g. view timeline, CSS custom properties, StrictUndefined) with a one-line explanation.
- Never commit or push. Suggest a Conventional Commits message (`feat:`, `fix:`, `style:`, `docs:`, `build:`).
- Before finishing a step: run `python build.py`, make sure it passes, and re-check the changed pages against §1.
