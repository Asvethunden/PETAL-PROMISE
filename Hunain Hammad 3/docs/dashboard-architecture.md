# My Wedding Dashboard — Design & Storage Contract (`Hunain Hammad 3`)

## 1. Visual Theme Palette

Matches Page 1 (`Hunain Hammad 1`) and Page 2 (`Hunain Hammad 2`):
- `--color-ivory: #FFF9F5`
- `--color-blush: #F3D7DF`
- `--color-rose: #D49AA8`
- `--color-sage: #A3AC96`
- `--color-mocha: #554A45`
- `--color-mocha-deep: #3E3531`

## 2. Cross-Page `localStorage` Synchronization

1. **`petalPromiseHomepage`** (bidirectional with Page 1):
   - Reads and updates couple profile (`coupleNames`, `weddingDate`, `city`, `themeStyle`, `guestEstimate`, `estimatedBudget`, `selected`, `notes`, `updatedAt`).
2. **`petalPromiseChecklist`** (bidirectional with Page 1):
   - Synchronizes the 5 core planning steps (`set-budget`, `pick-traditions`, `shortlist-venues`, `save-florals`, `draft-guests`).
3. **`petalPromiseGallery` & `petalPromiseGalleryPage2`** (bidirectional with Pages 1 & 2):
   - Displays combined saved looks, palette swatches, and custom note counts, and supports removing looks directly from the dashboard.
4. **`petalPromiseDashboard`** (Page 3 state):
   ```json
   {
     "tasks": [
       {
         "id": "task-1700000000000",
         "title": "Confirm blush peony arch & rose centerpieces",
         "category": "florals",
         "timeframe": "6-8 Months Out",
         "done": false
       }
     ],
     "budgetSpent": {
       "venue-catering": 10500,
       "floral-decor": 3200,
       "attire-beauty": 2100,
       "photo-music": 2400,
       "traditions-invites": 1150,
       "contingency": 600
     },
     "vendors": [
       {
         "id": "vendor-1700000000000",
         "name": "Rosewater Conservatory",
         "role": "Venue",
         "status": "Booked",
         "quote": 8500
       }
     ],
     "updatedAt": "2026-11-28T16:45:00.000Z"
   }
   ```
