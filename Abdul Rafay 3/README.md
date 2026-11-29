# Abdul Rafay 3 — Event Customization (Petal & Promise)

The **Event Customization** module for the 15-page **Petal & Promise** wedding planner project. Built with HTML5, CSS3, and vanilla JavaScript only, following the shared Petal & Promise palette (`#FFF9F5`, `#F3D7DF`, `#D49AA8`, `#A3AC96`, `#554A45`).

## Features
- **Signature Decor Style Cards**: Displays **Floral**, **Minimal**, and **Traditional** cards with local floral SVG illustrations and interactive selection buttons synchronized with the form radio controls.
- **Event Customization Form & Validation**: Provides required inputs for **event** (`Nikkah`, `Mehndi`, `Baraat`, `Walima`, `Reception`), **positive integer guest count** (`1`–`50,000`), **decor style** (`Floral`, `Minimal`, `Traditional`), and **target event date** (`YYYY-MM-DD`), plus optional styling accent checkboxes saved in `selected` and optional venue/notes fields.
- **Persistence under `custom`**: Saves validated JSON to `localStorage` under the `custom` key on the same HTTP origin while preserving any non-managed keys.
- **Live Summary & Planning Dashboard**: Displays a live customization summary with JSON inspection on `index.html`, and links to `pages/dashboard.html` which aggregates `localStorage.events`, `localStorage.package`, and `localStorage.custom`.
- **Relative Navigation**: Links cleanly to `../Abdul%20Rafay%201/index.html`, `../Abdul%20Rafay%202/index.html`, `pages/dashboard.html`, and `../Abdul%20Rafay%204/index.html`.

## Directory Structure
```text
Abdul Rafay 3/
├── index.html
├── README.md
├── css/
│   └── style.css
├── docs/
│   └── architecture.md
├── images/
│   ├── decor-floral.svg
│   ├── decor-minimal.svg
│   ├── decor-traditional.svg
│   ├── floral-crest.svg
│   └── floral-divider.svg
├── js/
│   └── app.js
└── pages/
    └── dashboard.html
```

## Running Locally over HTTP
Serve the `PETAL-PROMISE` root directory over a local HTTP server so relative sibling links and `localStorage` share the same HTTP origin (for example, `http://127.0.0.1:8080/Abdul%20Rafay%203/index.html`).

## Verification & Test Results
Verified via a local PowerShell `TcpListener` static HTTP server and headless Google Chrome (DevTools Protocol) over `http://127.0.0.1:<port>/`:
- **Assets & Links**: All 9 local files in `Abdul Rafay 3/` (`index.html`, `pages/dashboard.html`, `css/style.css`, `js/app.js`, and 5 SVGs in `images/`) plus sibling entry pages (`../Abdul%20Rafay%201/index.html` and `../Abdul%20Rafay%202/index.html`) returned HTTP `200`; all 6 rendered `<img>` elements on `index.html` and 3 `<img>` elements on `pages/dashboard.html` loaded (`complete: true`, `naturalWidth > 0`) with `alt` attributes; relative links to `pages/dashboard.html`, `../Abdul%20Rafay%201/index.html`, `../Abdul%20Rafay%202/index.html`, and `../Abdul%20Rafay%204/index.html` are present (`Abdul Rafay 4/` is not yet present in the repo working tree, so its target page was not HTTP-fetched).
- **Invalid Inputs**: Submitting with missing event marked `#event-name` `aria-invalid="true"`; entering `0` and `12.5` for guest count triggered the positive-integer validation error and marked `#guest-count` `aria-invalid="true"`; submitting with missing date marked `#event-date` `aria-invalid="true"`; submitting without a decor style marked `#decor-fieldset` `aria-invalid="true"` and left `localStorage.custom` untouched (`null`).
- **Valid Inputs & Storage Preservation**: Pre-seeding `localStorage.events`, `localStorage.package`, and `localStorage.custom = { "sharedMeta": "keep-custom-meta", "eventName": "Nikkah", "decorStyle": "Minimal" }`, selecting `Traditional` via `[data-decor-select="Traditional"]`, choosing `Walima`, `320` guests, `2027-04-10`, checking `Fresh Floral Centerpieces` and `Warm Candle & Fairy Lighting`, and submitting saved `eventName: "Walima"`, `guestCount: 320`, `decorStyle: "Traditional"`, `eventDate: "2027-04-10"`, and `selected: ["Fresh Floral Centerpieces", "Warm Candle & Fairy Lighting"]` under `localStorage.custom` while preserving `sharedMeta` as well as `localStorage.events` and `localStorage.package`. Navigating to `pages/dashboard.html` rendered `3 of 3 planner modules saved on this origin` with all three `.dash-card.is-ready` cards. Reloading `index.html` restored all saved values; clicking **Clear Customization** removed managed fields while preserving `sharedMeta`.
- **Mobile Layout & Keyboard**: At `375x812` viewport, `scrollWidth <= innerWidth` (`375 <= 375`), `#nav-toggle` was visible (`flex`), toggled `aria-expanded="true"` on click, and closed cleanly (`aria-expanded="false"`) on `Escape`.

## Antigravity Session Log
- Conversation ID: `8e709463-93dc-4051-a3c0-8c03fe1667e1`
- Retained at the genuine Antigravity conversation log path (`C:\Users\izzaa\.gemini\antigravity-cli\brain\8e709463-93dc-4051-a3c0-8c03fe1667e1\.system_generated\logs\transcript.jsonl`).
