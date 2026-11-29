# Petal & Promise — Homepage (`Hunain Hammad 1`)

This folder contains **Page 1 (Homepage)** of the 15-page **Petal & Promise** wedding planner project, built with pure **HTML5**, **CSS3**, and **vanilla JavaScript** plus local floral SVG artwork.

## Folder Structure

```text
Hunain Hammad 1/
├── index.html                   # Main responsive wedding planner homepage
├── css/
│   └── style.css                # Petal & Promise theme & responsive layout rules
├── js/
│   └── app.js                   # Navigation, gallery, directory search/filter, validation & localStorage
├── images/
│   ├── logo-emblem.svg          # Floral crest brand icon
│   ├── hero-floral.svg          # Botanical arch hero illustration
│   ├── floral-divider.svg       # Section floral divider
│   ├── card-budget.svg          # Budget Planning card illustration
│   ├── card-traditions.svg      # Traditions card illustration
│   ├── card-venues.svg          # Venues card illustration
│   ├── decor-rose.svg           # Rose centerpiece gallery artwork
│   └── decor-lily.svg           # Lily stem arrangement gallery artwork
├── pages/
│   └── overview.html            # Local About, Contact, palette & 15-page sitemap
├── docs/
│   └── design-and-storage.md    # Theme tokens, accessibility & localStorage contract
└── README.md                    # Page documentation
```

## Implemented Features

1. **Floral Hero & Calls to Action**:
   - Local botanical SVG artwork (`images/hero-floral.svg`) paired with CTAs to start planning (`#my-wedding`), explore inspiration (`#inspiration-gallery`), jump to core pillars (`#featured-pillars`), visit **`Hunain Hammad 2`** (`../Hunain%20Hammad%202/index.html`), or browse all 15 pages (`#directory`).
   - Live status banner (`#hero-status-pill`) synchronized with `localStorage`.
2. **Signature Pillar Cards**:
   - Dedicated cards with local SVG art linking to **Budget Planning**, **Traditions**, and **Venues**, plus a featured banner linking to **Hunain Hammad 2**.
3. **Curated Inspiration Gallery**:
   - Category filter chips (`Floral decor`, `All Inspiration`, `Ceremony`, `Venues & Lighting`) and local Save/Remove buttons persisted under `petalPromiseGallery`.
4. **Wedding Profile Form & My Wedding Dashboard**:
   - Stores form fields (`coupleNames`, `weddingDate`, `city`, `themeStyle`, `guestEstimate`, `estimatedBudget`, `notes`) alongside a `selected` array for checked planning focus areas under `petalPromiseHomepage`.
   - Includes inline validation, live error clearing on input, live `0 / 300` notes character counter, an illustrative sample loader (`Load Illustrative Sample`), a reset control (`Clear Saved Data`), and a 5-step Checklist Progress tracker (`petalPromiseChecklist`).
5. **15-Page Navigation & Searchable Directory**:
   - Responsive header menu with an accessible **"All 15 Pages"** dropdown (`Escape` and outside-click dismissal).
   - Full 15-page directory (`#directory`) with stage filters (`All 15 Pages`, `Foundations`, `Ceremony & Style`, `Guests & Logistics`, `Reception & Beyond`), live keyword search (`#directory-search`), match counter, and empty-state reset.
