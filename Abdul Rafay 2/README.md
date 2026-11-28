# Abdul Rafay 2 — Wedding Packages (Petal & Promise)

The **Wedding Packages** module for the 15-page **Petal & Promise** wedding planner project. Built with HTML5, CSS3, and vanilla JavaScript only, following the shared Petal & Promise palette (`#FFF9F5`, `#F3D7DF`, `#D49AA8`, `#A3AC96`, `#554A45`).

## Features
- **Illustrative Package Comparison Cards & Matrix**: Compares **Essential (PKR 250,000)**, **Classic (PKR 500,000)**, and **Premium (PKR 900,000)** sample packages with local floral SVG illustrations, clearly labeled illustrative prices, and a side-by-side comparison table.
- **Interactive Selection & Form Persistence**: Synchronizes package card selection buttons with radio controls, optional priority add-ons (`selected` array), and planning fields (`coupleContact`, `eventCoverage`, `guestEstimate`, `budgetCapPkr`, `packageNotes`), saving JSON to `localStorage` under the `package` key on the same HTTP origin while preserving any non-managed keys.
- **Module 1 Context Continuity**: Reads `localStorage.events` (read-only) to display previously saved ceremonies without modifying Module 1 data.
- **Validation & Illustrative Example**: Requires choosing a package tier before saving and validates optional numeric inputs (`guestEstimate` 1–50,000; `budgetCapPkr` 50,000–50,000,000). Includes a one-click **Load Illustrative Example** action.
- **Package Inclusions Subpage**: `pages/package-inclusions.html` reads `localStorage.package` and `localStorage.events` and highlights the saved package tier.
- **Relative Navigation**: Links cleanly to `../Abdul%20Rafay%201/index.html`, `pages/package-inclusions.html`, and `../Abdul%20Rafay%203/index.html`.

## Directory Structure
```text
Abdul Rafay 2/
├── index.html
├── README.md
├── css/
│   └── style.css
├── docs/
│   └── architecture.md
├── images/
│   ├── classic-garland.svg
│   ├── essential-bouquet.svg
│   ├── floral-crest.svg
│   ├── floral-divider.svg
│   └── premium-arch.svg
├── js/
│   └── app.js
└── pages/
    └── package-inclusions.html
```

## Running Locally over HTTP
Serve the `PETAL-PROMISE` root directory over a local HTTP server so relative sibling links and `localStorage` share the same HTTP origin (for example, `http://127.0.0.1:8080/Abdul%20Rafay%202/index.html`).

## Verification & Test Results
Pending verification.

## Antigravity Session Log
- Conversation ID: `8e709463-93dc-4051-a3c0-8c03fe1667e1`
- Retained at the genuine Antigravity conversation log path (`C:\Users\izzaa\.gemini\antigravity-cli\brain\8e709463-93dc-4051-a3c0-8c03fe1667e1\.system_generated\logs\transcript.jsonl`).
