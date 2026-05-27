---
name: homepage-lms
description: >-
  Builds and updates the AI Skills 4 You LMS landing/home page in React.
  Covers hero, stats, popular courses, offers, external data feed, responsive
  layout, Bootstrap grid, Red Noir UI, and PRD sections C1–C3. Use when
  creating, editing, or reviewing the home page, landing page, or Home.jsx.
---

# LMS Home Page Skill

## Scope

Apply this skill when working on the LMS **home/landing page** only. Other routes (Courses, dashboards, auth) are out of scope unless the user explicitly asks to link from home.

## Mandatory Rules (from project rules)

- Home page must be **React** inside a **Single Page Application (SPA)**.
- Layout must be **responsive**; use **Bootstrap** grid/utilities where helpful alongside Tailwind.
- Scaffold new React apps with **`npx`** (this project uses Vite + React).
- Follow **Red Noir** design in `.cursor/rules/UIDesign.mdc` — see **UIDesign skill**.
- Satisfy PRD home requirements in `.cursor/rules/PRD` section 4.2.

## PRD Home Sections (required)

| Section | Requirement | Project implementation |
|---------|-------------|------------------------|
| Popular Courses | Featured tracks C1, C2, C3 from course API | `PopularCourses.jsx` → `courseApi.getFeatured()` |
| Course Offers | Promotional offers grid | `CourseOffers.jsx` → courses with `offer` field |
| External Data | Axios REST consumer UI | `ExternalDataCard.jsx` → JSONPlaceholder + fallback |

## File Map

```
src/pages/Home.jsx                          # Page composition & section order
src/components/home/PopularCourses.jsx      # 3-col product grid + Quick Add hover
src/components/home/CourseOffers.jsx        # Offer cards
src/components/home/ExternalDataCard.jsx    # External API feed
src/components/ui/StaggeredText.jsx         # Hero letter animation
src/components/ui/FloatingImage.jsx         # Parallax float images
src/components/ui/Reveal.jsx                # Scroll reveal wrapper
src/components/ui/SectionDivider.jsx        # Olive section ribbon headings
src/services/api.js                         # courseApi, externalApi mocks
src/index.css                               # .heading-hero, .product-card, tokens
```

## Home Page Section Order

Build top-to-bottom in this order:

1. **Hero** — full viewport, gradient `heading-hero`, status badge, CTAs on black with `NoirBackground`.
2. **Stats** — 4 metrics in logo-strip band, responsive 2→4 column grid.
3. **Popular Courses** — `SectionDivider` + `PopularCourses` 3-column grid.
4. **Current Offers** — divider + `bg-zinc-950/30`, `CourseOffers`.
5. **Industry Data** — divider + `ExternalDataCard`.

## Design Checklist (Red Noir — UIDesign skill)

- [ ] Colors: Black `#000`, Accent `#ef233c`, White/zinc text, `border-white/10`
- [ ] Typography: **Manrope** display, **Inter** body (`.font-display`, `.heading-hero`)
- [ ] Labels/buttons: `.label-upper`, `.btn-forest-primary` / `.btn-forest-secondary`
- [ ] Section blocks: `.section-block` with subtle top border
- [ ] Cards: `card-noir`, product cards with red hover overlay
- [ ] Layout: `NoirBackground` + pill nav from Layout shell
- [ ] No Forest/Sage/Olive/Cream legacy palette

## Responsive Rules

- Mobile-first: stack hero CTAs, stats 2-col, product grid 1-col → `md:grid-cols-3`.
- Use Bootstrap `container` / `row` / `col-*` **or** Tailwind grid — stay consistent within a section.
- Hide non-essential floating images on small screens (`hidden sm:block` pattern).
- Account for fixed header padding (`pt-24` on hero).

## Workflow

1. Read `src/pages/Home.jsx` and affected `src/components/home/*` files before editing.
2. Keep data fetching in child components or `services/api.js`; do not hardcode C1–C3 in JSX.
3. Wrap new sections in `Reveal` for scroll animation.
4. Reuse `Button`, `Card`, `SectionDivider` — do not invent one-off button styles.
5. After changes, run:

```bash
npm run build
npm run dev
```

6. Verify: hero renders, three PRD blocks load data, layout works at mobile + desktop widths.

## Do Not

- Remove Popular Courses, Offers, or External Data sections without user approval.
- Replace SPA routing with multi-page navigation.
- Use `@apply` with custom Tailwind tokens in CSS (use plain CSS classes in `index.css`).
- Introduce sharp corners on primary containers (minimum generous radius per UIDesign).

## Examples

See [examples.md](examples.md) for copy-paste section snippets.
