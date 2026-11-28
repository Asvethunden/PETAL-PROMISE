# Abdul Rafay 2 — Architecture & Data Contract

## Folder Scope
All files for the Wedding Packages module live strictly inside `Abdul Rafay 2/`:
- `index.html` — Primary Wedding Packages page (Essential, Classic, Premium comparison cards, side-by-side matrix, selection form, and live JSON summary)
- `pages/package-inclusions.html` — Package inclusions & budget breakdown subpage reading shared `package` and `events` storage
- `css/style.css` — Responsive Petal & Promise stylesheet
- `js/app.js` — Vanilla JavaScript card/table sync, validation, and `localStorage` persistence
- `images/` — Local floral SVGs (`floral-crest.svg`, `floral-divider.svg`, `essential-bouquet.svg`, `classic-garland.svg`, `premium-arch.svg`)
- `docs/architecture.md` — Module design & storage documentation
- `README.md` — Module overview, setup, verification results, and session log reference

## Petal & Promise Theme Tokens
Defined as CSS custom properties in `css/style.css`:
- Ivory: `#FFF9F5`
- Blush: `#F3D7DF`
- Rose: `#D49AA8`
- Sage: `#A3AC96`
- Mocha: `#554A45`

## Shared `localStorage` Schema (`package`)
Data is stored on the same HTTP origin under `localStorage.getItem("package")` as JSON:

```json
{
  "packageTier": "Classic",
  "packagePricePkr": 500000,
  "priceLabel": "PKR 500,000 (Illustrative)",
  "selected": ["Floral Stage Upgrade", "Extended Photography", "Custom Nikahnama & Stationery"],
  "coupleContact": "Amina & Zaid (Illustrative)",
  "eventCoverage": "Two Celebrations",
  "guestEstimate": "250",
  "budgetCapPkr": "600000",
  "packageNotes": "Ivory and blush floral backdrop with sage greenery and extended portrait session.",
  "updatedAt": "2026-11-28T14:45:00.000Z"
}
```

### Compatibility & Preservation Rules
- One sample package tier (`Essential`, `Classic`, or `Premium`) is required before saving.
- Checked optional priorities/add-ons are saved in the `selected` array (`Floral Stage Upgrade`, `Bridal Lounge Hospitality`, `Extended Photography`, `Custom Nikahnama & Stationery`, `Guest Welcome Favors`).
- `safeWritePackage()` and the clear handler preserve any non-managed keys already stored under `localStorage.getItem("package")`.
- Legacy string values (e.g. `"Classic"`) or plain arrays are normalized gracefully on read.
- `localStorage.getItem("events")` from Module 1 (`Abdul Rafay 1`) is read in read-only mode to display linked event context without mutating `events`.

## Relative Links
- From `index.html` to subpage: `pages/package-inclusions.html`
- From `index.html` to Module 1: `../Abdul%20Rafay%201/index.html`
- From `index.html` to Module 3: `../Abdul%20Rafay%203/index.html`
- From `pages/package-inclusions.html` to home: `../index.html`
- From `pages/package-inclusions.html` to Module 1: `../../Abdul%20Rafay%201/index.html`
- From `pages/package-inclusions.html` to Module 3: `../../Abdul%20Rafay%203/index.html`

## Accessibility & Keyboard Support
- Skip-to-content link (`#main-content`)
- Semantic landmarks (`<header>`, `<nav>`, `<main>`, `<aside>`, `<footer>`)
- Explicit `<label for="...">` bindings, `<fieldset>` + `<legend>`, `aria-describedby` hints, and `<th scope="col|row">` table headers
- Visible `:focus-visible` outlines
- Live feedback regions (`role="alert"`, `role="status"`, `aria-live`)
- `Escape` key closes the mobile navigation drawer and dismisses active status/error banners
- Descriptive `alt` text on informative SVGs and `alt=""` with `aria-hidden="true"` on decorative dividers
