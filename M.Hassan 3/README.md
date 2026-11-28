# M.Hassan 3 — Venue and Service Selection (Petal & Promise)

A standalone, accessible HTML5, CSS3, and vanilla JavaScript implementation of the **Venue and Service Selection** page (`M.Hassan 3`) for the 15-page **Petal & Promise** wedding planner project.

> **Illustrative Data Notice:** All venue capacities, service descriptions, and PKR estimates on this page are illustrative sample data only.

## Folder Structure

```text
M.Hassan 3/
├── index.html                        # Main Venue & Service Selection page
├── css/
│   └── style.css                     # Shared Petal & Promise responsive stylesheet
├── js/
│   └── app.js                        # Vanilla JS renderer, prior services reader, validation, localStorage state
├── images/
│   ├── floral-crest.svg              # Brand emblem (local floral SVG)
│   ├── floral-divider.svg            # Decorative botanical divider (local floral SVG)
│   ├── venue-garden.svg              # Garden Pavilion illustration (local SVG)
│   ├── venue-banquet.svg             # Rose Banquet illustration (local SVG)
│   ├── venue-ivory.svg               # Ivory Hall illustration (local SVG)
│   ├── service-catering.svg          # Catering illustration (local SVG)
│   ├── service-photography.svg       # Photography illustration (local SVG)
│   ├── service-decoration.svg        # Decoration illustration (local SVG)
│   ├── service-makeup.svg            # Makeup illustration (local SVG)
│   └── service-music.svg             # Music illustration (local SVG)
├── pages/
│   └── summary.html                  # Subpage displaying saved selection & read-only sibling context
├── docs/
│   ├── architecture.md               # Palette, JSON storage contract, and sibling/dashboard links
│   ├── session-log.md                # Markdown export generated from genuine Antigravity transcript.jsonl
│   └── transcript.jsonl              # Genuine Antigravity CLI session log copy
└── README.md                         # This file
```

## Theme Palette

- Ivory: `#FFF9F5`
- Blush: `#F3D7DF`
- Rose: `#D49AA8`
- Sage: `#A3AC96`
- Mocha: `#554A45`

## Sample Data Offered

### 3 Sample Venues (Single-Choice Radio Selection)

| Venue | Capacity | Ambience | Illustrative Estimate |
| --- | --- | --- | --- |
| Garden Pavilion | 250 guests | Outdoor Garden | PKR 250,000 |
| Rose Banquet | 500 guests | Grand Banquet Hall | PKR 400,000 |
| Ivory Hall | 150 guests | Intimate Heritage Hall | PKR 180,000 |

### 5 Sample Services (Multi-Choice Checkbox Selection)

| Service | Category | Illustrative Estimate |
| --- | --- | --- |
| Catering | Culinary | PKR 320,000 |
| Photography | Visuals | PKR 160,000 |
| Decoration | Floral & Stage | PKR 210,000 |
| Makeup | Bridal Studio | PKR 85,000 |
| Music | Sound & Stage | PKR 95,000 |

## Features & Controls

- **Reads Prior Service Selections:** Reads `localStorage["services"]` on the same HTTP origin (supporting `{ selected: [...] }` and plain array formats) to display detected prior selections and pre-check services when `localStorage["selection"]` is not yet saved. Also provides a **Load Prior Services** button and displays read-only `M.Hassan 1` venue/date/guest context if present.
- **Validation:**
  - Submitting without choosing one of the 3 sample venues marks `#venue-fieldset` with `aria-invalid="true"` and displays `#venue-error` (`role="alert"`).
  - Submitting with 0 services checked marks `#services-fieldset` with `aria-invalid="true"` and displays `#services-error` (`role="alert"`).
  - Entering `0`, negative numbers, decimals, non-numeric strings, or a guest count exceeding the chosen venue's capacity marks `#guest-count` with `aria-invalid="true"` and displays `#guest-error`.
- **JSON `localStorage` Persistence (`selection`):** Saves ordinary form fields (`venue`, `guestCount`, `eventDate`, `selectionNotes`) plus a `selected` array of checked service names (e.g. `["Catering", "Photography", "Decoration"]`) under `localStorage["selection"]`. Preserves `services`, `petalPromise_mHassan1_venues`, and `wedding` untouched.
- **Live Summary & Companion Subpage:** Updates the on-page **Venue & Service Selection Summary** with selected venue, service count, combined PKR estimate, and save status, and renders the full snapshot on `pages/summary.html`.
- **Keyboard & Accessibility:** Skip link, semantic HTML5 landmarks (`header`, `nav`, `main`, `section`, `aside`, `footer`), explicit `<label>` associations, `aria-live="polite"` status updates, `Escape` to clear `#guest-count` or close the mobile menu, and `:focus-visible` outlines.
- **Relative Navigation & Dashboard Link:** Links to `../index.html` (**Planner Dashboard**), `../M.Hassan%201/index.html`, `../M.Hassan%202/index.html`, and `pages/summary.html`.

## Observed Verification Results

Tested over a local HTTP server (`127.0.0.1:18793`) using headless Microsoft Edge (`msedge.exe` via Chrome DevTools Protocol):

- **HTTP Assets:** All 15 tested `M.Hassan 3` files (`index.html`, `css/style.css`, `js/app.js`, 10 SVGs, `pages/summary.html`, `docs/architecture.md`) plus sibling `M.Hassan 1/index.html` and `M.Hassan 2/index.html` returned HTTP `200`.
- **Initial Render, SVGs & Theme:** Rendered all 3 sample venues (`Garden Pavilion`, `Rose Banquet`, `Ivory Hall`) and all 5 sample services (`Catering`, `Photography`, `Decoration`, `Makeup`, `Music`); all 11 `<img>` elements reported `complete: true`, non-zero `naturalWidth`, and `alt` attributes (`brokenImgs: []`). `document.body` computed `backgroundColor` was `rgb(255, 249, 245)` (`#FFF9F5`) and `color` was `rgb(85, 74, 69)` (`#554A45`).
- **Prior Service Selections:** Pre-seeding `localStorage["services"]` with `["Catering", "Photography"]`, `localStorage["petalPromise_mHassan1_venues"]`, and `localStorage["wedding"]` automatically pre-checked `Catering` and `Photography` and populated the prior-context panel on load.
- **Invalid Inputs:**
  - Submitting with no venue selected set `aria-invalid="true"` on `#venue-fieldset` and displayed `#venue-error`.
  - Submitting with `Ivory Hall` selected and 0 services checked set `aria-invalid="true"` on `#services-fieldset` and displayed `#services-error`.
  - Entering `0`, `-10`, `12.5`, `abc`, and `300` (exceeding `Ivory Hall` capacity of `150`) in `#guest-count` each set `aria-invalid="true"` and displayed `#guest-error`; pressing `Escape` cleared the field and error.
- **Valid Selection, Persistence & Sibling Preservation:** Selecting `Garden Pavilion`, checking `Catering`, `Photography`, and `Decoration`, entering `guestCount: "200"`, `eventDate: "2026-12-20"`, and `selectionNotes: "Evening floral arch and acoustic set"`, and clicking `#save-selection-btn` saved valid JSON under `localStorage["selection"]`, displayed `PKR 940,000` (`PKR 250,000` venue + `PKR 690,000` services), preserved `localStorage["services"]` and `localStorage["wedding"]` untouched, restored all selections across `Page.reload`, and rendered cleanly on `pages/summary.html`.
- **Clear Saved Data:** Clicking `#clear-storage-btn` removed `localStorage["selection"]` (`null`) while leaving `localStorage["services"]` and `localStorage["wedding"]` intact.
- **Responsive Mobile Layout (`375x812`):** `scrollWidth` equaled `innerWidth` (`375px`, zero horizontal overflow); `#nav-toggle` became visible (`display: flex`), toggled `#primary-nav` open (`aria-expanded="true"`), and closed on `Escape` (`aria-expanded="false"`).
- **Relative Links Scope:** All navigation, summary, dashboard, and footer links resolved to expected same-origin URLs (`../index.html`, `../M.Hassan%201/index.html`, `../M.Hassan%202/index.html`, `pages/summary.html`, `README.md`); `M.Hassan 1/index.html` and `M.Hassan 2/index.html` returned HTTP `200`, while `../index.html` (Planner Dashboard) targets a root dashboard page that does not exist in this branch yet.

## Genuine Antigravity Session Log

Preserved inside `docs/`:
- `docs/transcript.jsonl` (genuine raw Antigravity CLI session transcript)
- `docs/session-log.md` (Markdown export generated from `transcript.jsonl`)
