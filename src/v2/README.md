# Redesign preview (`/v2`)

The redesign of the site, staged next to the current one. Anyone with the link
can open `/v2`. Search engines must not list it.

## What is here

- `src/app/v2/` holds the routes (home, `comprendre`, `comprendre/[slug]`,
  `atlas`, `sciences-participatives`, `soutenir`, `agenda`) and their layout,
  which brings its own header, footer and fonts.
- `articles/` holds the Comprendre articles: one folder per article, the kit
  they are built with, and the registry that lists them and the reading paths.
  [`articles/README.md`](./articles/README.md) is the writing guide. After a
  build, `npm run report:style` measures the rhythm of each article against
  the guide's style targets.
- `nav.ts` defines the four tabs, the secondary navigation and every link
  target. `ROUTES` are the preview pages. `SITE` lists the pages of the current
  site the preview still leads to.
- `lib/` is what the pages read at build time: CMS events and news, the number
  of mapped inventory sites, the annual PM2.5 means at Passy. A source that
  can't be read hides its block instead of showing a made-up value.
- `v2.module.css` holds every style, scoped under `.site`. Class names go
  through `cx()`, which throws on a name the stylesheet doesn't define.
- Labels (`.lab`) copy the social posts. In a stack, the second label lies
  under its neighbours. A label whose text wraps gets a background that hugs
  each line, centred, drawn by `lib/fit-labels.ts`. CSS alone keeps a wrapped
  label in one box at its full width. The layout inlines that function as a
  script after the page content, so labels are shaped before the first paint,
  and `components/FitLabels.tsx` reshapes them when fonts load, the window
  resizes or labels are added. The function must stay self-contained.
- `/v2/atlas` mounts the existing atlas (`src/atlas`) unchanged, under layer
  shortcuts that write the same `layers` URL parameter as its checkboxes.

The current site is untouched. Its header and footer moved from the root layout
to `src/app/(front)/layout.tsx` so the preview can have its own.

## Keeping it out of search engines

`npm run check:seo` verifies all of this on the exported files:

1. `src/app/v2/layout.tsx` sets `robots: noindex, nofollow` and drops the
   canonical and social tags inherited from the root layout.
2. `public/_headers` sends `X-Robots-Tag: noindex, nofollow` for `/v2`, `/v2/*`
   and `/v2.txt` (the router's payload for the page).
3. `sitemap.xml` doesn't list the preview.
4. No public page links to it.

`robots.txt` must not disallow `/v2`. A crawler that can't fetch a page never
reads its `noindex`, and the bare URL can then be listed from an outside link.

## Known limits

- L'Institut, Actualités, the news and project pages, `/carte` and the legal
  pages are the current site's: following them leaves the preview.
- An article in `relecture` shows a draft banner: the Institut has not reviewed
  it yet. One marked `a-venir` is announced on Comprendre without a link.
- Articles are written in code, not in the CMS, because of their interactive
  figures and quizzes.
- Everything is computed at build time, including what the agenda counts as
  upcoming. An event stays under "À venir" until the first build after its day.
- A poster reads its kind and title from the CMS title convention
  (`Conférence : titre`) and its series from a mention of the Mardis de
  l'Institut.
- The two recurring rows of the agenda and the contribution statuses in
  `lib/contributions.ts` are written in code, not in the CMS.
- The root layout still preloads Inter on the preview pages, which don't use it.

## Going live

When the redesign replaces the current site:

1. Move the routes out of `src/app/v2/` and update `ROUTES` and `SITE` in
   `nav.ts`.
2. Remove the `robots`, `alternates`, `openGraph` and `twitter` overrides from
   the layout and give each page its canonical.
3. Delete the `/v2` rules from `public/_headers` and the preview contract from
   `scripts/check-exported-seo.mjs`.
4. Add the pages to `src/app/sitemap.ts`.
5. Redirect `/v2/*` to the new addresses in `public/_redirects`.
