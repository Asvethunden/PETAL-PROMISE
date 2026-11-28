# Petal & Promise — Design Tokens & Storage Contract (`Hunain Hammad 1`)

## 1. Visual Theme Palette

| Token | Hex | Usage |
| :--- | :--- | :--- |
| `--color-ivory` | `#FFF9F5` | Primary page canvas & input surface |
| `--color-blush` | `#F3D7DF` | Active navigation highlights, badges, secondary buttons |
| `--color-rose` | `#D49AA8` | Borders, dividers, saved inspiration accents |
| `--color-sage` | `#A3AC96` | Progress fills, status pills, current-page highlights |
| `--color-mocha` | `#554A45` | Primary text, primary buttons, footer surface |
| `--color-mocha-deep` | `#3E3531` | Headings and high-contrast interactive states |

## 2. Accessibility & Layout Rules

- **Skip link**: `<a class="skip-link" href="#main-content">` at top of `<body>`.
- **Keyboard navigation**: All interactive controls support visible `:focus-visible` outlines (`3px solid #554A45`), `Escape` closes the mobile menu and `All 15 Pages` dropdown panel, and filter buttons manage `aria-pressed`.
- **Live regions**: `#hero-status-pill`, `#gallery-active-filter`, `#gallery-status`, `#form-feedback`, `#notes-char-count`, and `#directory-filter-status` announce updates politely; field errors use `role="alert"` and `aria-invalid="true"`.
- **Responsive breakpoints**: Mobile single-column base, `640px` 2-column grids, `900px` 3-column directory/gallery/pillar grids and horizontal pipe-separated header navigation.
- **Reduced motion**: `@media (prefers-reduced-motion: reduce)` disables smooth scroll and hover/progress transitions.

## 3. JSON `localStorage` Contract

All keys are stored on the shared origin:

1. **`petalPromiseHomepage`**:
   ```json
   {
     "coupleNames": "Amina & Zain",
     "weddingDate": "2027-05-15",
     "city": "Lahore",
     "themeStyle": "garden-romantic",
     "guestEstimate": 180,
     "estimatedBudget": 28000,
     "selected": ["budget-planning", "traditions", "venues"],
     "notes": "Afternoon garden nikah...",
     "updatedAt": "2026-11-28T14:00:00.000Z"
   }
   ```
2. **`petalPromiseGallery`**:
   ```json
   {
     "activeFilter": "floral-decor",
     "selected": ["rose-decor", "peony-arch"]
   }
   ```
3. **`petalPromiseChecklist`**:
   ```json
   {
     "selected": ["set-budget", "shortlist-venues"]
   }
   ```
