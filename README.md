# PETAL & PROMISE

A website where people can go and plan their weddings.

---

## Module: Cultural Weddings, Traditions & Cultural Preferences

**Course:** CL1000 — Introduction to Information & Communication Technologies (Fall 2026)  
**Student:** Jaweria Junejo  
**Roll Number:** 26i-3206  
**Section:** SE-D  
**Branch:** `Jaweria-Junejo-26i-3206`

### Pages Implemented

| # | Page | File | Purpose |
|---|---|---|---|
| 0 | Portal Home | `index.html` | Landing page linking all 3 module pages |
| 1 | Cultural Weddings | `pages/cultural-weddings.html` | Heritage overview and interactive cultural customs accordion |
| 2 | Wedding Traditions | `pages/wedding-traditions.html` | Dynamic rituals catalog with live search, culture filters, and symbolism table |
| 3 | Cultural Preferences | `pages/cultural-preferences.html` | Bespoke wedding planner form, live blueprint sidebar, budget calculator, and modal |

### Feature Breakdown (Rubric Categories)

| Rubric Category | Implementation Details |
|---|---|
| **Data & Display** | `culturalTraditionsData` array in `js/script.js` dynamically renders tradition cards into `#dynamicTraditionsGrid` with category badges and search results. |
| **Forms & Input** | Multi-section customizer form (`#culturalPreferencesForm`) with real-time and submit-time validation for name, email, and phone number. |
| **State & Memory** | `localStorage` persistence (`petalPromiseCulturalPrefs_v1`) automatically saves and restores form fields, chips, checkboxes, and selections across reloads. |
| **Interaction** | Mobile hamburger navigation drawer, FAQ/customs accordion (`toggleAccordion`), culture filter chips, music/heritage choice chips, and confirmation modal. |
| **Logic & Calculation** | Real-time estimated USD package calculator (`calculateEstimatedBudget`) combining culture base cost, selected rituals, guest count, and seasonal multiplier. |
| **Responsive & Accessible** | Mobile-first responsive CSS Grid & Flexbox (`css/style.css`) with 1024px / 768px / 480px breakpoints, `aria-expanded` nav state, `focus-visible` outlines, and `Escape` / backdrop modal closing. |

### Contribution Table

| Team Member | Roll Number | Module / Contribution |
|---|---|---|
| Jaweria Junejo | 26i-3206 | Cultural Weddings, Wedding Traditions & Cultural Preferences (`index.html`, `pages/*.html`, `css/style.css`, `js/script.js`, `README.md`) |

| Abdul Rafay | 26i-3161 | Wedding Events, Packages, Event Customization | Event selection form, package selection form, customization form, saved choices, planning dashboard, expandable sections, mobile menu |

## Feature Table

| Feature | Category | Page | Member |
|---------|----------|------|--------|
| Event selection with at least one event required and guest count validation | Forms & Input | Wedding Events | Abdul Rafay |
| Package selection (Essential, Classic, Premium) with add-ons, guest count and budget cap validation | Forms & Input | Packages | Abdul Rafay |
| Customization form with event, guest count, decor style and date validation | Forms & Input | Event Customization | Abdul Rafay |
| Choices saved in the browser and restored after reload | State & Memory | Wedding Events, Packages, Event Customization | Abdul Rafay |
| Saved events and package carried across pages | State & Memory | Packages, Event Customization | Abdul Rafay |
| Planning dashboard built by JavaScript from saved data | Data & Display | Event Customization (Dashboard) | Abdul Rafay |
| Expandable sections | Interaction | Wedding Events, Packages, Event Customization | Abdul Rafay |
| Mobile menu with expand and collapse | Responsive & Accessible | Wedding Events, Packages, Event Customization | Abdul Rafay |
| Accessible forms with labels, error alerts and focus on errors | Responsive & Accessible | Wedding Events, Packages, Event Customization | Abdul Rafay |
