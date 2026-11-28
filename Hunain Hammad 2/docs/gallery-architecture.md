# Inspiration Gallery — Design & Storage Contract (`Hunain Hammad 2`)

## 1. Visual System

Matches Page 1 (`Hunain Hammad 1`) tokens:
- `--color-ivory: #FFF9F5`
- `--color-blush: #F3D7DF`
- `--color-rose: #D49AA8`
- `--color-sage: #A3AC96`
- `--color-mocha: #554A45`

## 2. Cross-Page `localStorage` Synchronization

1. **Reads `petalPromiseHomepage` & `petalPromiseChecklist`**:
   - Displays the saved couple name, city, and checklist progress count in `#synced-profile-banner`.
2. **Bidirectional sync with `petalPromiseGallery`**:
   - The 5 core homepage items (`rose-decor`, `lily-decor`, `peony-arch`, `lantern-aisle`, `garden-pavilion`) are kept synchronized in `petalPromiseGallery.selected` so saves or removals on either Page 1 or Page 2 stay consistent.
3. **Full Page 2 moodboard state in `petalPromiseGalleryPage2`**:
   ```json
   {
     "savedIds": ["rose-decor", "peony-arch", "blush-ivory-palette"],
     "customPins": [
       {
         "id": "pin-1700000000000",
         "title": "Blush silk ribbon bouquet wrap",
         "category": "floral-decor",
         "tone": "blush-rose",
         "note": "Trailing hand-dyed silk ribbons around ivory peonies."
       }
     ],
     "activeCategory": "all",
     "activeTone": "all",
     "updatedAt": "2026-11-28T16:30:00.000Z"
   }
   ```
