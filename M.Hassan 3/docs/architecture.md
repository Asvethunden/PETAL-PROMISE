# M.Hassan 3 — Architecture & Shared Contract Notes

## 1. Design Palette (Petal & Promise)
Defined in `css/style.css` using CSS custom properties:
- **Ivory**: `#FFF9F5` (`--ivory`) — page canvas and form control backgrounds
- **Blush**: `#F3D7DF` (`--blush`) — soft accents, category tags, secondary buttons
- **Rose**: `#D49AA8` (`--rose`) — borders, dividers, and floral highlights
- **Sage**: `#A3AC96` (`--sage`) — selected card borders, success banners, and clear action
- **Mocha**: `#554A45` (`--mocha`) — primary body copy, headings, focus rings, primary buttons

## 2. Folder Structure
- `index.html` — Venue and Service Selection page (`M.Hassan 3`)
- `css/style.css` — Responsive Petal & Promise stylesheet with `:focus-visible`, error, and selected card states
- `js/app.js` — Vanilla JS renderer for 3 venues and 5 services, prior `services` reader, validation, and JSON `localStorage` persistence
- `images/` — Local floral crest, botanical divider, 3 venue SVGs, and 5 service SVGs
- `pages/summary.html` — Subpage displaying the saved `selection` snapshot and read-only sibling module context
- `docs/` — Architecture notes and genuine Antigravity CLI session log (`docs/session-log.md`, `docs/transcript.jsonl`)
- `README.md` — Module documentation and observed verification results

## 3. Shared `localStorage` JSON Format
Stored under key `selection` on the same HTTP origin using ordinary form fields plus a `selected` array for checked services:

```json
{
  "venue": "Garden Pavilion",
  "guestCount": "200",
  "eventDate": "2026-12-20",
  "selectionNotes": "Evening floral arch with acoustic dinner set",
  "selected": ["Catering", "Photography", "Decoration"]
}
```

- **Read-Only Sibling Key Integration:**
  - Reads `localStorage["services"]` (from `M.Hassan 2`) on initial load when `localStorage["selection"]` is not yet saved (and via the **Load Prior Services** button), without ever modifying `services`.
  - Reads `localStorage["petalPromise_mHassan1_venues"]` and `localStorage["wedding"]` strictly read-only for context display.
- **Validation Rules:**
  - Exactly one sample venue (`Garden Pavilion`, `Rose Banquet`, or `Ivory Hall`) must be selected.
  - At least one of the five sample services (`Catering`, `Photography`, `Decoration`, `Makeup`, or `Music`) must be checked.
  - Optional `guestCount` must be a positive whole integer (`>= 1`) and not exceed the selected venue's capacity.
  - Optional `eventDate` must match `YYYY-MM-DD` when provided.

## 4. Relative Sibling & Dashboard Links
- `index.html` links to `../index.html` (Planner Dashboard), `../M.Hassan%201/index.html`, `../M.Hassan%202/index.html`, and `pages/summary.html`.
- `pages/summary.html` links to `../../index.html` (Planner Dashboard), `../../M.Hassan%201/index.html`, `../../M.Hassan%202/index.html`, and `../index.html`.
