# Second Take

A film review site built with **Next.js 16**, **React 19**, **TypeScript** and **Payload CMS 3**. All content comes from the CMS: films, reviews, critics, genres and the homepage layout. An edit in the admin panel shows up on the site straight away.

- **Live preview:** https://second-take-lemonhive.vercel.app
- **Admin:** `/admin`

## Run it locally

Requirements: **Node.js 22.23.5+ / 24.22.3+ / 26.13.1+** (required by Payload 3.94). No database server is needed. Local development uses a SQLite file.

```bash
npm install
cp .env.example .env      # then set PAYLOAD_SECRET to any long random string
npm run seed              # creates an admin user, 18 films, reviews and the homepage
npm run dev
```

- Site: http://localhost:3000
- Admin: http://localhost:3000/admin, signed in as **admin@secondtake.dev** / **secondtake**

`npm run seed` is safe to re-run. It clears the content and creates it again.

### Try a CMS edit

1. In the admin, open **Pages → Home → Film directory** and switch **Layout** between _List_, _Grid cards_ and _Slider cards_. Save, then refresh the homepage.
2. Change a film's title or synopsis, or a review's overall score. The film's average rating is recalculated and its page is revalidated.
3. Change **Header** navigation items under Globals.

## Stack

| Concern | Choice |
| --- | --- |
| Framework | Next.js 16 (App Router, Server Components) |
| CMS | Payload 3, running in the same Next.js app (`/admin`, REST and GraphQL) |
| Database | SQLite locally, PostgreSQL in production. The adapter is chosen from `DATABASE_URL` |
| Media | Local `./media` folder, or Vercel Blob when `BLOB_READ_WRITE_TOKEN` is set |
| Styling | Tailwind CSS v4 with design tokens taken from the Figma file |
| Fonts | Instrument Serif and Geist, served with `next/font` |
| Slider | Embla Carousel and its autoplay plugin |
| Menus | Radix Dropdown Menu, in the shadcn/ui pattern |

## Content model

```
Genres ──< Movies ──< Reviews >── Critics
              │
            Media
Pages (blocks: Featured hero, Film directory)
Header (global)
```

- **Movies:** title, slug, release year, genre, runtime, synopsis, still and editor's note. `averageRating` and `scoredReviewCount` are read-only fields kept up to date by a hook on **Reviews**.
- **Reviews:** a critic, a headline, a rich-text body, optional rich-text spoilers and scores out of 5 (overall, story, performances, visuals). A review without an overall score is "unscored". A film with no scored reviews shows as **Unrated**.
- **Pages:** built from reusable blocks.
  - **Featured hero:** the film to feature, an eyebrow label and a button label.
  - **Film directory:** a heading, a layout (`list`, `grid` or `slider`), page size and whether to show filters.

## How it works

- **Data fetching.** Pages are Server Components and query Payload through its Local API (`src/lib/queries.ts`), with no HTTP round trip.
- **Filters and pagination live in the URL** (`/?genre=drama&year=2025&sort=newest&page=2`). The server queries the database from the URL, so results are shareable, survive a refresh and work with the browser's back button.
- **Sorting by rating.** Sorting uses a hidden `ratingSort` field, set to `-1` when a film is unrated. Unrated films sort last on both SQLite and Postgres, which disagree on where `NULL` goes.
- **Revalidation.** Film pages are pre-rendered at build time with `generateStaticParams`. Collection hooks call `revalidatePath` for the affected routes (`src/hooks/revalidate.ts`), so a CMS edit replaces the cached page. The seed script turns this off through `req.context`.
- **Accessibility.**
  - Semantic landmarks, and star ratings exposed as `role="img"` with a label such as "Rated 3.75 out of 5 stars".
  - The spoiler toggle uses `aria-expanded`, and pagination uses `aria-current`.
  - The slider can be driven from the keyboard, pauses on hover and focus, and does not autoplay when the user prefers reduced motion.

## Interactions implemented from Figma

- Editor's-pick hero, desktop and mobile layouts.
- Film directory in the three Figma variants:
  - **List**
  - **Grid cards:** notched "ticket" cards with an accent hover/focus state, a ⋮ menu showing the editor's note, *Read review* and *Copy link*, and numbered pagination.
  - **Slider cards:** auto-looping, pauses on hover, prev/next arrows, clickable slide indicators, and the current slide highlighted.
- Genre, release year and sort filters.
- Film detail page: aggregate rating, per-criterion scores with partial stars, several reviews per film, and a *Show spoilers* toggle.

## Project structure

```
src/
  app/(frontend)/        site routes: home, /films/[slug], not-found
  app/(payload)/         Payload admin and API (generated)
  blocks/<Block>/        block schema (config.ts) and its React component (Component.tsx)
  collections/           Payload collections
  globals/               Payload globals
  components/            UI components (cards, slider, filters, ratings…)
  hooks/                 Payload hooks: revalidation, rating aggregation
  lib/                   queries, filter parsing, helpers
  seed/                  seed script, content and images
```

## Deployment (Vercel + Neon)

1. Create a Postgres database (for example on Neon) and a Vercel Blob store.
2. Set the environment variables in Vercel:
   - `DATABASE_URL`
   - `PAYLOAD_SECRET`
   - `NEXT_PUBLIC_SERVER_URL`
   - `BLOB_READ_WRITE_TOKEN` (added automatically when Blob is connected)
3. Deploy, then seed the production database once with `DATABASE_URL=<postgres url> npm run seed` from your machine.

## Notes and trade-offs

- The Figma file has only six film stills, so the 18 seeded films reuse them. Any still can be replaced from the admin.
- Desktop (1440px) and mobile (390px) match the Figma frames. In-between widths use sensible breakpoints, because the file has no tablet frame.
- Card "active" styling follows the Figma frames. In the grid it is the hover/focus state. In the slider it marks the current slide.

## What took time and what's next

**What took time**

- **Image uploads to Vercel Blob.** While seeding, only the first image reached Blob. Every seed operation shared one request context object, and the storage plugin sets a skip flag on it after an upload. That flag carried over and made the later uploads skip Blob. Each operation now gets a fresh context.
- **Matching Figma.** The notched "ticket" cards and the slider's active-slide state took the most time to match the Figma frames.
- **Sorting unrated films last.** SQLite and Postgres put `NULL` in different places, so sorting uses a hidden `ratingSort` field.

**Not done yet / would add next**

- Automated tests (unit tests for the filters and rating maths, Playwright for the main flows).
- A tablet-specific layout. The Figma file has no tablet frame.
- Draft previews in the CMS.
- Search.
