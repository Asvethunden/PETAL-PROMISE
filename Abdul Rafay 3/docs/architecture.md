# Abdul Rafay 3 — Architecture & Data Contract

## Folder Scope
All files for the Event Customization module live strictly inside `Abdul Rafay 3/`:
- `index.html` — Primary Event Customization page (decor style cards, required customization form, and live JSON summary)
- `pages/dashboard.html` — Unified Planning Dashboard reading shared `events`, `package`, and `custom` keys from `localStorage`
- `css/style.css` — Responsive Petal & Promise stylesheet
- `js/app.js` — Vanilla JavaScript card sync, input validation, and `localStorage` persistence
- `images/` — Local floral SVGs (`floral-crest.svg`, `floral-divider.svg`, `decor-floral.svg`, `decor-minimal.svg`, `decor-traditional.svg`)
- `docs/architecture.md` — Module design & storage documentation
- `README.md` — Module overview, setup, verification results, and session log reference

## Petal & Promise Theme Tokens
Defined as CSS custom properties in `css/style.css`:
- Ivory: `#FFF9F5`
- Blush: `#F3D7DF`
- Rose: `#D49AA8`
- Sage: `#A3AC96`
- Mocha: `#554A45`

## Shared `localStorage` Schema (`custom`)
Data is stored on the same HTTP origin under `localStorage.getItem("custom")` as JSON:

```json
{
  "eventName": "Nikkah",
  "guestCount": 250,
  "decorStyle": "Floral",
  "eventDate": "2027-02-12",
  "selected": ["Fresh Floral Centerpieces", "Custom Stage Backdrop", "Calligraphy Welcome Signage"],
  "venueSetting": "Garden Courtyard (Illustrative)",
  "customNotes": "Ivory and blush roses with sage greenery along the ceremony walkway.",
  "updatedAt": "2026-11-28T15:35:00.000Z"
}
```

### Compatibility & Preservation Rules
- Required fields before saving: `eventName` (`Nikkah`, `Mehndi`, `Baraat`, `Walima`, `Reception`), positive integer `guestCount` (`1`–`50000`), valid calendar date `eventDate` (`YYYY-MM-DD`), and `decorStyle` (`Floral`, `Minimal`, or `Traditional`).
- Checked optional styling accents are stored in the `selected` array.
- `safeWriteCustom()` and the clear handler preserve any non-managed keys already stored under `localStorage.getItem("custom")`.
- Legacy arrays or decor-style string values are normalized gracefully on read.
- `localStorage.getItem("events")` (`Abdul Rafay 1`) and `localStorage.getItem("package")` (`Abdul Rafay 2`) are read in read-only mode without mutating them.

## Relative Links
- From `index.html` to Dashboard subpage: `pages/dashboard.html`
- From `index.html` to sibling modules: `../Abdul%20Rafay%201/index.html`, `../Abdul%20Rafay%202/index.html`, `../Abdul%20Rafay%204/index.html`
- From `pages/dashboard.html` to home: `../index.html`
- From `pages/dashboard.html` to sibling modules: `../../Abdul%20Rafay%201/index.html`, `../../Abdul%20Rafay%202/index.html`, `../../Abdul%20Rafay%204/index.html`

## Accessibility & Keyboard Support
- Skip-to-content link (`#main-content`)
- Semantic landmarks (`<header>`, `<nav>`, `<main>`, `<aside>`, `<footer>`)
- Explicit `<label for="...">` bindings, `<fieldset>` + `<legend>`, `aria-describedby` hints
- Visible `:focus-visible` outlines
- Live feedback regions (`role="alert"`, `role="status"`, `aria-live`)
- `Escape` key closes the mobile navigation drawer and dismisses active status/error banners
- Descriptive `alt` text on informative SVGs and `alt=""` with `aria-hidden="true"` on decorative dividers
