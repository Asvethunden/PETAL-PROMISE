# Petal & Promise — My Wedding Dashboard (`Hunain Hammad 3`)

This folder contains **Page 3 (My Wedding Dashboard)** of the 15-page **Petal & Promise** wedding planner project, built with pure **HTML5**, **CSS3**, and **vanilla JavaScript** plus local floral SVG artwork.

## Folder Structure

```text
Hunain Hammad 3/
├── index.html                      # Main My Wedding Dashboard command center
├── css/
│   └── style.css                   # Petal & Promise theme, KPI, task, budget & print styles
├── js/
│   └── dashboard.js                # Cross-page localStorage sync, validation, tasks, budget & vendors
├── images/                         # Local floral SVG artwork (hero-dashboard.svg + shared moodboard SVGs)
├── pages/
│   └── guide.html                  # Dashboard guide & 15-page sibling sitemap
├── docs/
│   └── dashboard-architecture.md   # Design tokens & localStorage synchronization contract
└── README.md                       # Page 3 documentation
```

## Implemented Features

1. **Live KPI Hero & Readiness Pulse (`#dashboard-hero`)**:
   - Displays live **Days Until Wedding**, **Overall Readiness %**, **Budget Committed**, and **Saved Moodboard** count.
   - Includes **Load Sample Dashboard**, **Export JSON Plan**, **Print Summary**, and **Reset Dashboard** actions.
2. **Synced Couple Profile & Inline Editor (`#overview-hub`)**:
   - Reads and writes `petalPromiseHomepage` bidirectionally with Page 1 (`Hunain Hammad 1`).
   - Inline editor validates couple names, target calendar date, city, theme, guest count, budget, focus areas, and notes (`0 / 300`).
3. **4-Pillar Readiness Breakdown**:
   - Computes readiness across Profile & Vision, Checklist & Milestones, Budget & Vendor Readiness, and Curated Moodboard, plus dynamic **Recommended Next Steps**.
4. **Checklist & Milestone Task Manager (`#milestones-hub`)**:
   - Keeps the 5-step homepage checklist synchronized via `petalPromiseChecklist`.
   - Adds a filterable custom milestone task tracker (`All`, `Upcoming`, `Completed`, plus category filter) stored in `petalPromiseDashboard`.
5. **Budget Pulse & Vendor Shortlist (`#budget-vendors-hub`)**:
   - Tracks 6 wedding budget categories against target allocations and manages shortlisted/booked vendors and venues.
6. **Synced Floral Moodboard (`#moodboard-sync`) & 15-Page Hub (`#planner-hub`)**:
   - Pulls saved looks and palette harmony swatches from `petalPromiseGallery` and `petalPromiseGalleryPage2`.
   - Provides searchable, stage-filterable navigation across all 15 Petal & Promise pages.
