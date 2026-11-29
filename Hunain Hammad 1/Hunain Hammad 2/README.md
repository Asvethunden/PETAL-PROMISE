# Petal & Promise — Inspiration Gallery (`Hunain Hammad 2`)

This folder contains **Page 2 (Inspiration Gallery)** of the 15-page **Petal & Promise** wedding planner project, built with pure **HTML5**, **CSS3**, and **vanilla JavaScript** plus local floral SVG artwork.

## Folder Structure

```text
Hunain Hammad 2/
├── index.html                   # Main Inspiration Gallery & Saved Moodboard page
├── css/
│   └── style.css                # Shared Petal & Promise theme + gallery/modal styles
├── js/
│   └── gallery.js               # Multi-filter, sort, preview modal, custom pins & localStorage sync
├── images/                      # 15 local SVG illustrations in the Ivory/Blush/Rose/Sage/Mocha palette
├── pages/
│   └── guide.html               # Moodboard styling guide & 15-page sitemap
├── docs/
│   └── gallery-architecture.md  # Design tokens & cross-page localStorage sync contract
└── README.md                    # Page 2 documentation
```

## Implemented Features

1. **Multi-Dimensional Gallery Explorer (`#gallery-explorer`)**:
   - 12 curated wedding inspiration looks across **Floral Decor**, **Ceremony**, **Venues**, **Palettes & Tableware**, and **Lighting**.
   - Filter by **Category**, **Palette Tone** (`Blush & Rose`, `Ivory Classic`, `Sage Botanical`, `Mocha Warmth`), **Keyword Search**, **Saved Only**, and sort (`Featured Order`, `Saved Looks First`, `Alphabetical`).
2. **Accessible Quick Preview Modal (`#preview-modal`)**:
   - Displays full artwork, palette swatches, styling tips, estimated tier, and Save/Remove toggle with `Escape`, backdrop-click dismissal, and focus restoration.
3. **Saved Moodboard & Custom Inspiration Notes (`#saved-moodboard`)**:
   - Live **Palette Harmony Strip** generated from saved looks.
   - Bidirectional synchronization with Page 1 (`Hunain Hammad 1`) via `petalPromiseGallery`, plus full Page 2 persistence (`petalPromiseGalleryPage2`) and custom moodboard note validation (`#custom-pin-form`).
