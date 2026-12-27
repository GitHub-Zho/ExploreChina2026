# Explore China 2027 — explorechina.ca

Student-led China travel program website for Canada-based university students.
Live at **https://www.explorechina.ca** (EN) with a full Chinese mirror under `/zh/`.

Two routes are open for Summer 2027 (East China and South China), with Yunnan
staged as a bilingual coming-soon itinerary preview. The site's job is conversion: Instagram/YouTube
traffic lands here, reads a trip page, and applies via `/apply`.

## Stack

- **Astro 5** + **Tailwind CSS 3** — fully static output, no backend
- **React 18** — one island only: the apply form (`src/components/ApplyForm.jsx`)
- **Vercel** — auto-deploys from GitHub
  - `test` branch → preview (`explore-china-site-git-test-…vercel.app`)
  - `main` branch → production (`www.explorechina.ca`)
- **Integrations** (no server of our own):
  - Apply form → Google Apps Script → Google Sheet (`GOOGLE_SHEET_URL` in ApplyForm.jsx)
  - Homepage contact form → FormSubmit.co → `hello@explorechina.ca`
    (FormSubmit activation is bound to the exact email string — change it only via `site.email` and re-activate)

## Commands

| Command           | What it does                                                     |
| :---------------- | :--------------------------------------------------------------- |
| `npm install`     | Install dependencies                                              |
| `npm run dev`     | Dev server at `localhost:4321`                                    |
| `npm run quality` | Quality gate only (see below)                                     |
| `npm run check`   | `astro check` — TypeScript over pages, components, and data       |
| `npm run build`   | quality gate → type check → Astro build → entry guide tests |
| `npm run test:entry` | Check both guides in an existing `dist/` and policy review boundaries |
| `npm run preview` | Serve the built `dist/` locally                                   |

## Architecture — single source of truth

Every fact about a trip (price, dates, route, copy, images, FAQ, itinerary)
lives in **exactly one file**. Pages are templates; they never carry trip facts.

```
src/data/
├── types.ts          # All interfaces. Trip carries kind:'trip' — the Offering
│                     # union is the seam for future product families.
├── constants.ts      # Prices + POLICY + combo fee. LEAF module (imports nothing).
│                     # The ONLY file where CAD price digits are allowed —
│                     # the quality gate enforces this.
├── season.ts         # Campaign year, summer URLs and bilingual dates.
├── entry.ts          # Passport guidance + official notices, independent of season.
├── entry-review.mjs  # Verified date, next review, expiry dates + build checks.
├── apply-schedule.ts # Shared server-side projection for both application pages.
├── destinations.ts   # Homepage gallery: edit order, bilingual names/captions,
│                     # local images and optional framing here for both languages.
├── site.ts           # Site-wide config: email, both Instagram accounts,
│                     # WeChat, about-page content. Nothing trip-specific.
├── registry.ts       # Assembles TRIPS from trips/*, exposes getTripById /
│                     # getOpenTrips / getTripByUrl and the derived tripsMeta
│                     # card projection (never hand-edit card data).
└── trips/
    ├── east-china.ts # ONE complete typed Trip object per file:
    ├── south-china.ts# meta, dates, price refs, includes/excludes, FAQ,
    └── yunnan.ts     # videos, itinerary, city guides, page marquee cards,
                      # route-intro prose, price breakdown, card + form + seo.
```

Dependency direction (enforced by convention, checked by `astro check`):

```
constants ← trips/* ← registry ← pages / components
site.ts   ←──────────────────────┘ (site-wide only)
```

**Bundle rule:** the ApplyForm island imports from `constants.ts` only.
Importing the registry there would bundle every trip's prose into client JS
(38KB → 167KB when we tried). Trip data reaches the form as serialized props
computed in `src/data/apply-schedule.ts` for both application pages.

**Bilingual model:** EN pages live in `src/pages/`, ZH mirrors in
`src/pages/zh/`. Both trees read the same data files (flat `*Zh` fields).
Components take a `lang`/`isZh` prop. The quality gate fails the build if an
EN page has no ZH mirror.

## Quality gate (`scripts/quality-gate.mjs`)

Runs before every build; the build fails on any violation:

1. Banned dynamic image endpoint (`source.unsplash.com`)
2. Banned user-facing figma/notion links
3. Unresolved `TBD`/`TODO` markers in pages
4. Every referenced `/images/...` path must exist in `public/`
   (run with `GATE_LIST_UNREFERENCED=1` to list orphan images)
5. Internal `href="/..."` links must resolve to a real route or vercel redirect
6. **Price literals outside `src/data` fail the build** — change prices in
   `constants.ts`, everything else derives
7. EN ↔ ZH route parity (only `sitemap.xml.ts` is exempt)
8. Policy expiry and review reminders (see below)

## Updating visa and travel guidance

The bilingual guide lives at `/china-visa-guide` and `/zh/china-visa-guide`.
Keep them year-independent. Update facts, eligibility, translations and source
URLs in `src/data/entry.ts`. The homepage notice, FAQs, handbook, guide,
structured answers and `llms.txt` reuse these facts. Keep the full registry
out of the React form: pass the localized guide link from the Astro page.

1. Read the issuing authority's notice, not just a search snippet. Check
   passport type, purpose, dates and route. Distinguish mainland entry,
   transit, Hong Kong admission and any return to the mainland. Do not
   convert a draft regulation into a requirement.
2. In `src/data/entry-review.mjs`, change only the affected expiry dates.
   After checking all sources, record `checked` and `nextReview` in ISO
   format. Recheck cabin baggage rules and official notices before departure.
3. `npm run quality` warns on the review date and within 60 days of expiry.
   Expired notices block new builds after their last valid UTC date. This
   runs at build time only: no scheduled monitoring or automatic live updates.
4. Run `npm run build`. Check the official links and both languages on preview;
   automated tests check generated pages, not the accuracy of external notices.

## Rolling over to a new summer

1. Set `SEASON_YEAR` in `src/data/season.ts`. Review the default deadline
   and each route’s `summerSchedule('MM-DD', 'MM-DD')`, price and open status.
   Keep form schedule IDs stable. Check the WhatsApp invite separately.
2. The `[year]` templates generate only the current season. Add the outgoing
   EN/ZH itinerary URLs to `vercel.json` and point **all** past redirects
   directly to the new matching route. Update campaign examples in the docs.
3. Verify entry rules against the official notices linked in `entry.ts`;
   never roll policy expiry, publication dates or historical applications forward.
4. Run `npm run build`. Check both languages, canonical and alternate links,
   sitemap, `llms.txt`, application summaries and old URLs on Vercel preview.

## How to add a new trip (e.g. launching Yunnan)

1. **Data** — `src/data/trips/yunnan.ts` already has draft content and localized photos; before making a route bookable, confirm the schedule and costs with Jo:
   add `YUNNAN_PRICE_CAD` to `constants.ts`, set `priceCad`, `dates`,
   `includes/excludes`, `faq/faqZh`, `itinerary`, `cityGuides`,
   `highlightStrip`, `routeIntro`, `priceBreakdown`, `seo`, and a `form`
   entry (pick a stable `scheduleId` for selection and combo logic; never
   rename it afterwards). Flip `status` to `'open'`.
   For a brand-new trip: copy an existing trip file as the template and
   register it in `registry.ts` (`TRIPS` array — one import + one entry).
2. **Pages** — Yunnan already uses the shared bilingual `TripPreviewDetail.astro` and thin EN/ZH route files. While price and dates are unconfirmed, keep `status: coming-soon`, `form: null`, noindex and no paid/booking CTA. To create a bookable route, reuse the active components and the existing trip detail page pattern; for example, consult the south-china page pair
   (`src/pages/trips/south-china-[year]-summer.astro` and its `zh/` mirror),
   re-export the new trip in `registry.ts` and import it as `trip` in both pages.
   Everything else renders from the trip object.
3. **Done automatically** — listing cards (homepage + /trips) derive whether a preview detail exists separately from open status. Sitemap and apply form options remain open-only until the owner confirms launch.
4. `npm run build` — the gate verifies images exist, links resolve, parity
   holds, and no price literal leaked into a page.

## How to add a new product family (e.g. consulting services)

The trip model is one *offering kind*. To add services:

1. Define a `Service` interface in `types.ts` with `kind: 'service'` and
   extend the union: `export type Offering = Trip | Service;`
2. Put service data files in `src/data/services/`, assemble them in the
   registry (a `SERVICES` array next to `TRIPS`).
3. Render by `kind` where offerings mix (cards, nav); give services their
   own routes + ZH mirrors (the parity check will hold you to it).
4. Do **not** widen `Trip` with service-ish optional fields — new kind,
   new interface.

## Git workflow (mandatory)

1. Work on `test`, push → verify on the Vercel preview URL
2. Only after approval: merge `test` → `main` → production deploy
3. Website code and shared project guidance (`AGENTS.md`, `CLAUDE.md`, `PROJECT_REVIEW.md`) belong in this repo. Private agent state, machine-specific hooks, credentials and workspace configuration do not.

```bash
git checkout test
# ...changes...
git push origin test    # preview: explore-china-site-git-test-…vercel.app
# after approval
git checkout main && git merge test --no-edit && git push origin main
```

## Engineering playbook

**[docs/WEB-ENGINEERING-PLAYBOOK.md](docs/WEB-ENGINEERING-PLAYBOOK.md)** (中文)
is the standing guide for any model/developer doing work like this — data
architecture principles, the baseline-diff refactoring methodology, quality-gate
design, and the full SEO + GEO checklists, all with worked examples from this
repo. Read it before large changes here; copy it as the starting point for
new website projects.

## Content debt / known intentional quirks

- ApplyForm is English-only (also at `/zh/apply`); translating its ~900
  strings is an open task
- Handbook EN and ZH pages are structurally different (content divergence,
  not a bug); reconcile when content is rewritten
- ZH homepage is deliberately simpler than EN (no story animation)
- ZH trip-page highlight marquees are static by design; EN rows animate
- South China EN and ZH highlight strips intentionally show different
  card sets (`highlightStrip.en` ≠ `.zh`)
- 10 unreferenced `hk-*`/`hongkong-*` images are kept as spares for future
  Hong Kong content
