# CLAUDE.md

Personal website of Lorenzo Candioti: a VitePress 1.x static site, deployed to GitHub Pages.

## Commands

- `npm run docs:dev`: local dev server
- `npm run docs:build`: production build into `docs/.vitepress/dist/`. Run it after every change; it is the only check this repo has.
- `npm run docs:preview`: serve the built site
- `npm run sync:publications`: rebuilds the publication list from `../../CVs-and-applications/publications/publications.tex` (LuaLaTeX, web version without the in-review section and phone number) and copies it to `docs/public/files/PublicationList_LGC.pdf`. Local only: commit the PDF afterwards, since the GitHub build can't see the CV repo.

Pushing to `main` deploys: `.github/workflows/deploy.yml` builds and publishes `dist/` to the `gh-pages` branch.

## Layout

- `docs/.vitepress/config.mts`: site config, nav, Google Fonts `<link>`s in `head`.
- `docs/.vitepress/theme/`: custom theme on top of the default one.
  - `Layout.vue`: wraps the default layout and adds the site-wide dark footer (GitHub, LinkedIn, ResearchGate).
  - `Home.vue`: the whole home page. All its styles are scoped inside the component.
  - `style.css`: global palette (`--vp-c-*` overrides), fonts, figure/img defaults.
- `docs/index.md`: `layout: page` and mounts `<Home />`. Its front-matter lists feed the home page: `recent:` the "Releases & notes" section, `publications:` the "Articles & tech" section (everything with a DOI, strictly newest first).
- `docs/projects/`, `docs/blog/`, `docs/contact/`: content pages in Markdown with inline HTML.
- `docs/public/`: static assets, mirrored by section (`home/`, `blog/`, `projects/...`).

## Gotchas

- The site lives under `base: '/MyWebsite/'`. In Markdown, use root paths without `public` (`/blog/foo.png`) and VitePress adds the base. In Vue, wrap every internal link and asset path in `withBase()`.
- Every page uses the same content width: full width up to 1116px (home sections via `.wrap`, content pages via the `.VPDoc` override in `style.css`). The "On this page" outline is off (`aside: false`).
- No page has a sidebar. A new blog post must be added to `docs/blog/index.md` and usually to `recent:` in `docs/index.md`.
- No divider lines between sections: `style.css` removes VitePress's line above `##` and hides `<hr>`. Don't add `---` separators.
- Dark mode is off (`appearance: false`). Leftover `html.dark` rules in `style.css` are inert.
- `style.css` globally sets `img { width: 100%; border-radius: 8px }`, `figure { display: inline-block; margin: 3rem 0 }` and a purple `a:visited`. `Home.vue` overrides these locally; other pages inherit them.
- `docs/api-examples.md` and `docs/markdown-examples.md` are VitePress scaffold pages that nothing links to.

## Design

The current look ("blend") comes from the design canvas *Website face lift – home page* (claude.ai artifact `QeZgq9aob3EJBBorbiPw7P`, artboard "Home – blend"). The canvas also holds the rejected "minimal" and "earthy" variants.

- Colours: ground `#faf8f4`, band `#f1ece4`, ink `#1f1e1c`, body text `#4f4a43`, lines `#e4ded3`, accent (rust) `#8a3a1c`
- Type: Inter only, no serif. Emphasised words in headings (`<em>` inside `.blend`) are Inter Extra Light (200), upright.
- Section eyebrows are numbered: "01 — About", "02 — Work", …
- Plots and simulation figures go in `<figure class="plot">`, which blends their white background into the page (`mix-blend-mode: multiply`). Photos and screenshots stay plain `<figure>`.
- Animations are MP4, not GIF (GIFs are ~10-40x larger). Convert with `ffmpeg -i in.gif -vf "crop=trunc(iw/2)*2:trunc(ih/2)*2,format=yuv420p" -c:v libx264 -crf 22 -preset slow -movflags +faststart -an out.mp4` and embed as `<video autoplay muted loop playsinline controls aria-label="…">`.
- Plot videos in `<figure class="plot">` use `mix-blend-mode: darken` (images use multiply), because compressed video stores white as off-white. Don't encode videos in full colour range (`yuvj420p`, `-color_range pc`): browsers render it wrong.
- Captions: `<figcaption><strong>Figure</strong> …` or `<strong>Movie</strong> …`, no inline styles. The global `figcaption` rule sets the rest in Inter Extra Light (200) and keeps the label bold.
- No periods in headings (h1–h6, Markdown `#` headings). Question marks are fine.
- Headings and page titles in sentence case ("Software development", not "Software Development").
- No inline `style="…"` in Markdown pages: put layout in a class in `style.css` (e.g. `.contact-card`).
- No emoji anywhere on the site, in headings, link text or the Tech/Context/Article detail boxes. Write "at", not "@".
