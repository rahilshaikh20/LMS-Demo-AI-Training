---
name: ui-design-red-noir-lms
description: >-
  Applies the AI Skills 4 You LMS Red Noir design system from UIDesign.mdc.
  Covers black/red palette, Manrope + Inter typography, pill navigation,
  card-noir surfaces, shiny CTAs, grid backgrounds, and responsive layout.
  Use when creating or reviewing any LMS UI, index.css, Layout, Header, or
  shared components.
---

# LMS UI Design Skill (Red Noir)

## Scope

Apply to **all LMS UI** — pages, dashboards, forms, tables, charts, and shared components.

Reference implementation: `.cursor/rules/UIDesign.mdc` (Superdesign AI red noir HTML).

## Design System Summary

| Token | Value | Usage |
|-------|-------|--------|
| Background | `#000000` | Page base, `bg-black` |
| Gradient wash | `#1a0505` → black | `NoirBackground` hero wash |
| Accent red | `#ef233c` | CTAs, badges, links, chart Published bars |
| Primary text | `#fafafa` / white | Headings, table body |
| Muted text | `#a1a1aa` (zinc-400) | Descriptions, labels |
| Borders | `rgba(255,255,255,0.1)` | Cards, inputs, nav pill |
| Surface | `zinc-900/40` | Cards, forms, sections |
| Selection | red bg, white text | `::selection` in `index.css` |

## Typography

| Role | Font | Classes |
|------|------|---------|
| Display | **Manrope** 600–800 | `.font-display`, `.heading-hero`, `.heading-section` |
| Body | **Inter** 300–600 | `.font-body`, `.label-upper` |
| Hero | Gradient white text | `.heading-hero` with `bg-clip-text` |
| Section titles | White + red accent word | `SectionDivider` pattern |

Load fonts in `index.html`:
`family=Inter:wght@300;400;500;600&family=Manrope:wght@200;400;600;700;800`

## Layout Shell

```
Layout.jsx
├── NoirBackground          # grid + red glow
├── gradient-blur-header    # top fade blur
├── Header                  # fixed pill nav
├── <main> pages
└── Footer                  # black, red accent labels
```

## Component Patterns

### Navigation (pill)

- Fixed top, `rounded-full`, `bg-black/60`, `border-white/10`, `backdrop-blur-xl`
- Brand: red diamond + Manrope bold
- Links: `nav-link-forest` → zinc-400, white on hover/active
- Primary CTA: `btn-forest-primary` (red)

### Buttons

| Class | Style |
|-------|--------|
| `btn-forest-primary` | Red fill, white text, pill |
| `btn-forest-secondary` | `bg-white/5`, white/10 border |
| `shiny-cta` | Animated conic red border (hero optional) |

### Cards

- `card-noir` — gradient zinc/black, `border-white/10`, `rounded-xl`
- `Card` component wraps `card-noir` + optional hover scale

### Forms

- `input-forest` — dark fill, pill or rounded-xl, red focus ring
- Labels: `.label-upper text-zinc-400`

### Tables

- Bootstrap `Table responsive` + `table-dark-noir`
- Transparent bg, white text, subtle borders

### Charts (Admin)

- Bar colors: Published `#ef233c`, Draft `#71717a`, Archived `#52525b`
- Grid/ticks: zinc tones on dark card

## Page Background Rules

- Default: transparent over `NoirBackground` (Layout handles black base)
- Section alternation: `bg-zinc-950/30`, `section-block` top border
- **Do not** use Forest/Sage/Olive/Cream palette (legacy)

## Responsive Rules

- Mobile-first; pill nav collapses to Offcanvas
- Hero stacks CTAs vertically on small screens
- Tables use `responsive` wrapper
- Stats grid: 2 cols mobile → 4 desktop

## File Map

```
index.html                 # Manrope + Inter
src/index.css              # tokens, btn-forest, input-forest, card-noir
src/components/layout/NoirBackground.jsx
src/components/layout/Layout.jsx
src/components/layout/Header.jsx
src/components/layout/Footer.jsx
src/components/ui/Button.jsx
src/components/ui/Card.jsx
src/components/ui/Input.jsx
src/components/ui/PageHeader.jsx
src/components/ui/SectionDivider.jsx
```

## Workflow

1. Read `UIDesign.mdc` before any UI change.
2. Use existing noir classes — do not introduce new color palettes without approval.
3. Keep Bootstrap grid; pair with Tailwind utilities.
4. Run `npm run build` after visual changes.
5. Verify at 375px and 1280px widths.

## Do Not

- Reintroduce Forest & Sage greens (`#01472e`, `#ccd5ae`, etc.).
- Use pure white backgrounds for page sections.
- Use Anton or Kinetic Orange brutalist styles (superseded by Red Noir).
- Sharp 2.5rem card radius on primary surfaces (use `rounded-xl` / pill).
- Skip dark-theme contrast on form inputs and tables.

## Examples

See [examples.md](examples.md) for hero, nav, card, and form snippets.
