# Redesign preview (`/v2`)

The redesign of the site, staged next to the current one. Anyone with the link
can open `/v2`. Search engines must not list it.

## What is here

- `src/app/v2/` holds the routes and their layout, which brings its own
  header, footer and fonts. New pages: home, `comprendre`, `comprendre/[slug]`,
  `comprendre/glossaire`, `sciences-participatives`, `soutenir`, `agenda`.
  Pages that replace one of the current site keep its address under `/v2`:
  `atlas`, `carte`, `a-propos`, `actualites`, `actualites/[slug]` (news and
  events), `projets`, `projets/[slug]`, `mentions-legales`,
  `politique-de-confidentialite`.
- `articles/` holds the Comprendre articles: one folder per article, the kit
  they are built with, the registry that lists them and the reading paths, and
  the glossary (`glossary.ts`) that every `<Term id>` reads its definition from.
  The glossary page finds the articles that use a word by reading their
  sources at build time (`glossary-usage.ts`).
  [`articles/README.md`](./articles/README.md) is the writing guide. After a
  build, `npm run report:style` measures the rhythm of each article against
  the guide's style targets.
- `nav.ts` defines the four tabs, the secondary navigation and every link
  target. `ROUTES` are the preview pages, `postHref` and `projectHref` build
  the address of a CMS document, and `PAGES` names the documents and files the
  navigation points to. A tab's `sections` are other pages that highlight it:
  projects under Sciences participatives, the inventory map under Cartes et
  données. Event pages live under `actualites/` but highlight Agenda: the
  layout passes their addresses to the header. `CURRENT_SITE` is the footer's
  only link out of the preview.
- In the header, hovering a tab opens its panel. The keyboard opens it with
  the toggle next to the tab, and the panel follows that toggle in the page,
  so Tab moves into it. Escape closes it and returns focus to the toggle. A
  skip link leads to `main#contenu`, which every page sets.
- `lib/` is what the pages read at build time. `content.ts`: CMS events and
  news for the lists, the number of mapped inventory sites, the annual PM2.5
  means at Passy. `cms.ts`: the CMS documents shown as pages (a news item or
  an event, a project, the Institut's story, the legal pages), with their
  Markdown turned into HTML. `colleges.ts`: the seven colleges and what each
  does. `recurring.ts`: the weekly permanence and the Mardis de l’Institut.
  A source that can't be read hides its block instead of showing a made-up
  value.
- `PHOTOS` in `components/ui.tsx` lists the photos. A topic has its own
  (`themePhoto`), and a page hero can pick another with `photo`, so sections
  don't all open on the same mountain.
- `v2.module.css` holds every style, scoped under `.site`. Class names go
  through `cx()`, which throws on a name the stylesheet doesn't define.
- Labels (`.lab`) copy the social posts. In a stack, the second label lies
  under its neighbours. A label whose text wraps gets a background that hugs
  each line, centred, drawn by `lib/fit-labels.ts`. CSS alone keeps a wrapped
  label in one box at its full width. The layout inlines that function as a
  script after the page content, so labels are shaped before the first paint,
  and `components/FitLabels.tsx` reshapes them when fonts load, the window
  resizes or labels are added. The function must stay self-contained. Since
  the script writes the labels' style before React hydrates, every label
  spreads `labelProps()` (from `components/ui.tsx`), which sets its tilt and
  tells React not to check its attributes. A label without it brings back a
  hydration warning on every page.
- `/v2/atlas` mounts the existing atlas (`src/atlas`) unchanged, under layer
  shortcuts that write the same `layers` URL parameter as its checkboxes.
  `/v2/carte` mounts the inventory map of `/carte` the same way.
- Pages read from the CMS open with `DocHero` (what the page is, its title,
  its date or place) and render the CMS text with `Prose`, which styles every
  element the editor can produce.

The current site is untouched, except that the `/carte` map keeps the address
of the page it is on when it writes its filters to the URL. Its header and
footer moved from the root layout to `src/app/(front)/layout.tsx` so the
preview can have its own.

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

- The news, event, project and legal pages show the CMS text as written. A
  leading `# Titre` is dropped, since the hero already shows the title.
- The page of a news item or an event leaves out its structured data
  (`NewsArticle`, `Event`), which only matters once search engines can list it.
- An article in `relecture` shows a draft banner: the Institut has not reviewed
  it yet. One marked `a-venir` is announced on Comprendre without a link.
- Articles are written in code, not in the CMS, because of their interactive
  figures and quizzes.
- Everything is computed at build time, including what the agenda counts as
  upcoming. An event stays under "À venir" until the first build after its day.
  From that build on, its poster is greyed and dated in the past tense, its
  page says "Événement passé", and it no longer leads the home page: the
  permanence does when no dated event is coming up.
- A poster reads its kind and title from the CMS title convention
  (`Conférence : titre`) and its series from a mention of the Mardis de
  l'Institut.
- The recurring meetings in `lib/recurring.ts` and the contribution statuses
  in `lib/contributions.ts` are written in code, not in the CMS.
- The root layout still preloads Inter on the preview pages, which don't use it.

## Going live

When the redesign replaces the current site:

1. Move the routes out of `src/app/v2/`, replacing the current site's pages of
   the same address, and drop the `/v2` prefix from `ROUTES` in `nav.ts`.
2. Bring back the structured data of the news, event and project pages from
   the current site's routes.
3. Remove the `robots`, `alternates`, `openGraph` and `twitter` overrides from
   the layout and give each page its canonical.
4. Delete the `/v2` rules from `public/_headers` and the preview contract from
   `scripts/check-exported-seo.mjs`.
5. Add the new pages to `src/app/sitemap.ts`.
6. Redirect `/v2/*` to the new addresses in `public/_redirects`.
