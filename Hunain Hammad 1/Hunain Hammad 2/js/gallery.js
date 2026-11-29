(function (global) {
  "use strict";

  var HOMEPAGE_KEY = "petalPromiseHomepage";
  var SHARED_GALLERY_KEY = "petalPromiseGallery";
  var CHECKLIST_KEY = "petalPromiseChecklist";
  var PAGE2_STORAGE_KEY = "petalPromiseGalleryPage2";

  var SHARED_CORE_IDS = {
    "rose-decor": true,
    "lily-decor": true,
    "peony-arch": true,
    "lantern-aisle": true,
    "garden-pavilion": true
  };

  var CATEGORY_LABELS = {
    "all": "All Inspiration",
    "floral-decor": "Floral Decor",
    "ceremony": "Ceremony",
    "venues": "Venues",
    "attire-palette": "Palettes & Tableware",
    "lighting-tablescape": "Lighting"
  };

  var TONE_LABELS = {
    "all": "All Tones",
    "blush-rose": "Blush & Rose",
    "ivory-classic": "Ivory Classic",
    "sage-botanical": "Sage Botanical",
    "mocha-warmth": "Mocha Warmth"
  };

  var CURATED_CATALOG = {
    "rose-decor": {
      id: "rose-decor",
      title: "Rose decor",
      category: "floral-decor",
      tone: "blush-rose",
      buttonText: "Save Rose",
      image: "images/decor-rose.svg",
      description: "Soft blush garden roses layered with sage leaves for sweetheart tables and ceremony aisles.",
      tip: "Pair low compote bowls with linen runners so guests keep clear sightlines.",
      tier: "$$ · Classic Floral",
      swatches: [
        { name: "Blush", hex: "#F3D7DF" },
        { name: "Rose", hex: "#D49AA8" },
        { name: "Sage", hex: "#A3AC96" }
      ]
    },
    "lily-decor": {
      id: "lily-decor",
      title: "Lily decor",
      category: "floral-decor",
      tone: "ivory-classic",
      buttonText: "Save Lily",
      image: "images/decor-lily.svg",
      description: "Ivory star lilies accented with dusty rose blooms for graceful, fragrant reception centerpieces.",
      tip: "Balance tall lily stems with soft votive candles at eye level.",
      tier: "$$ · Classic Floral",
      swatches: [
        { name: "Ivory", hex: "#FFF9F5" },
        { name: "Blush", hex: "#F3D7DF" },
        { name: "Mocha", hex: "#554A45" }
      ]
    },
    "peony-arch": {
      id: "peony-arch",
      title: "Peony arch",
      category: "floral-decor",
      tone: "blush-rose",
      buttonText: "Save Peony Arch",
      image: "images/decor-peony-arch.svg",
      description: "Lush asymmetric floral arch framing your vows in ivory, blush, rose, and natural sage.",
      tip: "Repurpose the ceremony arch behind the reception sweetheart table after vows.",
      tier: "$$$ · Statement Focal",
      swatches: [
        { name: "Ivory", hex: "#FFF9F5" },
        { name: "Blush", hex: "#F3D7DF" },
        { name: "Rose", hex: "#D49AA8" },
        { name: "Sage", hex: "#A3AC96" }
      ]
    },
    "eucalyptus-garland": {
      id: "eucalyptus-garland",
      title: "Eucalyptus table garland",
      category: "floral-decor",
      tone: "sage-botanical",
      buttonText: "Save Garland",
      image: "images/decor-eucalyptus.svg",
      description: "Trailing silver-dollar eucalyptus runners dotted with ivory taper candles and blush buds.",
      tip: "Works effortlessly on long banquet tables for 120 to 250 guests.",
      tier: "$ · Botanical Value",
      swatches: [
        { name: "Sage", hex: "#A3AC96" },
        { name: "Ivory", hex: "#FFF9F5" },
        { name: "Rose", hex: "#D49AA8" }
      ]
    },
    "lantern-aisle": {
      id: "lantern-aisle",
      title: "Lantern aisle",
      category: "ceremony",
      tone: "mocha-warmth",
      buttonText: "Save Lantern Aisle",
      image: "images/ceremony-lantern.svg",
      description: "Warm mocha-framed lanterns paired with blush rose clusters for twilight ceremony walkways.",
      tip: "Use flameless pillar LEDs inside glass lanterns for breezy outdoor lawns.",
      tier: "$ · Ceremony Accent",
      swatches: [
        { name: "Mocha", hex: "#554A45" },
        { name: "Blush", hex: "#F3D7DF" },
        { name: "Sage", hex: "#A3AC96" }
      ]
    },
    "heritage-canopy": {
      id: "heritage-canopy",
      title: "Heritage ceremony canopy",
      category: "ceremony",
      tone: "blush-rose",
      buttonText: "Save Canopy",
      image: "images/ceremony-canopy.svg",
      description: "Four-pillar draped mandap or nikah canopy adorned with cascading rose garlands and sage greens.",
      tip: "Sheer ivory organza keeps daylight airy while framing ceremonial rituals.",
      tier: "$$$ · Statement Focal",
      swatches: [
        { name: "Blush", hex: "#F3D7DF" },
        { name: "Rose", hex: "#D49AA8" },
        { name: "Mocha", hex: "#554A45" }
      ]
    },
    "meadow-vows": {
      id: "meadow-vows",
      title: "Meadow petal vows",
      category: "ceremony",
      tone: "sage-botanical",
      buttonText: "Save Meadow Vows",
      image: "images/ceremony-meadow.svg",
      description: "Curved wooden guest seating nestled in a sunlit lawn with scattered blush rose petals.",
      tip: "Provide paper petal cones at the entrance for a biodegradable recessional toss.",
      tier: "$ · Natural Outdoor",
      swatches: [
        { name: "Sage", hex: "#A3AC96" },
        { name: "Rose", hex: "#D49AA8" },
        { name: "Ivory", hex: "#FFF9F5" }
      ]
    },
    "garden-pavilion": {
      id: "garden-pavilion",
      title: "Garden pavilion",
      category: "venues",
      tone: "ivory-classic",
      buttonText: "Save Pavilion",
      image: "images/venue-pavilion.svg",
      description: "Open-air courtyard pavilion draped with soft ivory fabric and botanical corner clusters.",
      tip: "Ideal for afternoon ceremonies transitioning straight into golden-hour cocktails.",
      tier: "$$ · Venue Concept",
      swatches: [
        { name: "Ivory", hex: "#FFF9F5" },
        { name: "Blush", hex: "#F3D7DF" },
        { name: "Sage", hex: "#A3AC96" }
      ]
    },
    "glasshouse-conservatory": {
      id: "glasshouse-conservatory",
      title: "Glasshouse conservatory",
      category: "venues",
      tone: "sage-botanical",
      buttonText: "Save Glasshouse",
      image: "images/venue-conservatory.svg",
      description: "Daylight-filled glass conservatory surrounded by potted olive trees and pastel centerpieces.",
      tip: "Provides built-in weather protection with lush garden ambiance year-round.",
      tier: "$$$ · Venue Concept",
      swatches: [
        { name: "Sage", hex: "#A3AC96" },
        { name: "Ivory", hex: "#FFF9F5" },
        { name: "Mocha", hex: "#554A45" }
      ]
    },
    "blush-ivory-palette": {
      id: "blush-ivory-palette",
      title: "Blush & ivory palette",
      category: "attire-palette",
      tone: "blush-rose",
      buttonText: "Save Palette",
      image: "images/palette-blush.svg",
      description: "Cohesive bridesmaid silk, stationery ribbon, and floral tone guide anchored by deep mocha.",
      tip: "Share these exact hex swatches with your stationer, florist, and bakery.",
      tier: "$ · Color Guide",
      swatches: [
        { name: "Ivory", hex: "#FFF9F5" },
        { name: "Blush", hex: "#F3D7DF" },
        { name: "Rose", hex: "#D49AA8" },
        { name: "Sage", hex: "#A3AC96" },
        { name: "Mocha", hex: "#554A45" }
      ]
    },
    "sage-linen-setting": {
      id: "sage-linen-setting",
      title: "Sage linen place setting",
      category: "attire-palette",
      tone: "ivory-classic",
      buttonText: "Save Setting",
      image: "images/palette-tableware.svg",
      description: "Textured sage table linens layered with cream ceramic chargers, rose menus, and sprigs.",
      tip: "Tuck a single rosemary or olive sprig into each folded napkin for instant warmth.",
      tier: "$$ · Tablescape",
      swatches: [
        { name: "Ivory", hex: "#FFF9F5" },
        { name: "Sage", hex: "#A3AC96" },
        { name: "Mocha", hex: "#554A45" }
      ]
    },
    "candlelight-courtyard": {
      id: "candlelight-courtyard",
      title: "Candlelight courtyard",
      category: "lighting-tablescape",
      tone: "mocha-warmth",
      buttonText: "Save Lighting",
      image: "images/lighting-courtyard.svg",
      description: "Warm overhead bistro string lights paired with clustered pillar candles for evening dining.",
      tip: "Request warm 2700K bulbs so blush florals glow softly in evening photography.",
      tier: "$$ · Evening Glow",
      swatches: [
        { name: "Mocha", hex: "#554A45" },
        { name: "Ivory", hex: "#FFF9F5" },
        { name: "Blush", hex: "#F3D7DF" }
      ]
    }
  };

  var SAMPLE_MOODBOARD = {
    savedIds: ["rose-decor", "peony-arch", "garden-pavilion", "blush-ivory-palette"],
    customPins: [
      {
        id: "sample-pin-1",
        title: "Blush silk ribbon bouquet wrap",
        category: "floral-decor",
        tone: "blush-rose",
        note: "Trailing hand-dyed silk ribbons around ivory peonies and garden roses."
      }
    ]
  };

  function safeReadJSON(key, storage) {
    var store = storage || (typeof global.localStorage !== "undefined" ? global.localStorage : null);
    if (!store) {
      return null;
    }
    try {
      var raw = store.getItem(key);
      return raw ? JSON.parse(raw) : null;
    } catch (err) {
      return null;
    }
  }

  function safeWriteJSON(key, value, storage) {
    var store = storage || (typeof global.localStorage !== "undefined" ? global.localStorage : null);
    if (!store) {
      return false;
    }
    try {
      store.setItem(key, JSON.stringify(value));
      return true;
    } catch (err) {
      return false;
    }
  }

  function uniqueValidIds(list) {
    var seen = {};
    var out = [];
    if (!Array.isArray(list)) {
      return out;
    }
    list.forEach(function (id) {
      if (Object.prototype.hasOwnProperty.call(CURATED_CATALOG, id) && !seen[id]) {
        seen[id] = true;
        out.push(id);
      }
    });
    return out;
  }

  function readMoodboardState(storage) {
    var shared = safeReadJSON(SHARED_GALLERY_KEY, storage);
    var page2 = safeReadJSON(PAGE2_STORAGE_KEY, storage);

    var sharedIds = shared && Array.isArray(shared.selected) ? shared.selected : [];
    var page2Ids = page2 && Array.isArray(page2.savedIds) ? page2.savedIds : [];
    var savedIds = uniqueValidIds(page2Ids.concat(sharedIds));

    var customPins = page2 && Array.isArray(page2.customPins)
      ? page2.customPins.filter(function (pin) {
          return pin && typeof pin.title === "string" && typeof pin.note === "string";
        })
      : [];

    var activeCategory = page2 && Object.prototype.hasOwnProperty.call(CATEGORY_LABELS, page2.activeCategory)
      ? page2.activeCategory
      : "all";
    var activeTone = page2 && Object.prototype.hasOwnProperty.call(TONE_LABELS, page2.activeTone)
      ? page2.activeTone
      : "all";

    return {
      savedIds: savedIds,
      customPins: customPins,
      activeCategory: activeCategory,
      activeTone: activeTone
    };
  }

  function writeMoodboardState(state, storage) {
    var savedIds = uniqueValidIds(state.savedIds);
    var existingShared = safeReadJSON(SHARED_GALLERY_KEY, storage) || {};
    var sharedCoreSelected = savedIds.filter(function (id) {
      return Boolean(SHARED_CORE_IDS[id]);
    });

    safeWriteJSON(SHARED_GALLERY_KEY, {
      activeFilter: existingShared.activeFilter || "floral-decor",
      selected: sharedCoreSelected
    }, storage);

    return safeWriteJSON(PAGE2_STORAGE_KEY, {
      savedIds: savedIds,
      customPins: Array.isArray(state.customPins) ? state.customPins.slice() : [],
      activeCategory: state.activeCategory || "all",
      activeTone: state.activeTone || "all",
      updatedAt: new Date().toISOString()
    }, storage);
  }

  function validateCustomPin(input) {
    var errors = {};
    var title = typeof input.title === "string" ? input.title.trim() : "";
    var category = typeof input.category === "string" ? input.category.trim() : "";
    var tone = typeof input.tone === "string" ? input.tone.trim() : "";
    var note = typeof input.note === "string" ? input.note.trim() : "";

    if (title.length < 3 || title.length > 60) {
      errors.title = "Enter a title between 3 and 60 characters.";
    }
    if (!Object.prototype.hasOwnProperty.call(CATEGORY_LABELS, category) || category === "all") {
      errors.category = "Select a valid category.";
    }
    if (!Object.prototype.hasOwnProperty.call(TONE_LABELS, tone) || tone === "all") {
      errors.tone = "Select a palette tone.";
    }
    if (note.length < 5 || note.length > 200) {
      errors.note = "Enter a styling note between 5 and 200 characters.";
    }

    return {
      valid: Object.keys(errors).length === 0,
      errors: errors,
      data: {
        id: "pin-" + Date.now(),
        title: title,
        category: category,
        tone: tone,
        note: note
      }
    };
  }

  function initNavigation() {
    var mobileToggle = document.getElementById("mobile-nav-toggle");
    var primaryNav = document.getElementById("primary-nav");
    var allPagesToggle = document.getElementById("all-pages-toggle");
    var allPagesPanel = document.getElementById("all-pages-panel");

    if (mobileToggle && primaryNav) {
      mobileToggle.addEventListener("click", function () {
        var expanded = mobileToggle.getAttribute("aria-expanded") === "true";
        mobileToggle.setAttribute("aria-expanded", String(!expanded));
        primaryNav.classList.toggle("is-open", !expanded);
      });
    }

    function closeAllPagesPanel() {
      if (!allPagesToggle || !allPagesPanel) {
        return;
      }
      allPagesToggle.setAttribute("aria-expanded", "false");
      allPagesPanel.hidden = true;
    }

    if (allPagesToggle && allPagesPanel) {
      allPagesToggle.addEventListener("click", function (event) {
        event.stopPropagation();
        var isOpen = allPagesToggle.getAttribute("aria-expanded") === "true";
        allPagesToggle.setAttribute("aria-expanded", String(!isOpen));
        allPagesPanel.hidden = isOpen;
      });

      document.addEventListener("click", function (event) {
        if (!allPagesPanel.hidden && !allPagesPanel.contains(event.target) && event.target !== allPagesToggle) {
          closeAllPagesPanel();
        }
      });
    }

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        if (allPagesPanel && !allPagesPanel.hidden) {
          closeAllPagesPanel();
          if (allPagesToggle) {
            allPagesToggle.focus();
          }
        }
        if (primaryNav && primaryNav.classList.contains("is-open") && mobileToggle) {
          primaryNav.classList.remove("is-open");
          mobileToggle.setAttribute("aria-expanded", "false");
          mobileToggle.focus();
        }
      }
    });
  }

  function initGalleryPage() {
    var state = readMoodboardState();

    var gridEl = document.getElementById("gallery-grid");
    var cards = Array.prototype.slice.call(document.querySelectorAll("#gallery-grid .inspiration-card"));
    var categoryButtons = document.querySelectorAll("[data-category-filter]");
    var toneButtons = document.querySelectorAll("[data-tone-filter]");
    var searchInput = document.getElementById("gallery-search");
    var sortSelect = document.getElementById("gallery-sort");
    var savedOnlyCheckbox = document.getElementById("saved-only-checkbox");
    var resultsStatus = document.getElementById("gallery-results-status");
    var emptyState = document.getElementById("gallery-empty");
    var resetFiltersBtn = document.getElementById("reset-gallery-filters-btn");

    var syncedProfileText = document.getElementById("synced-profile-text");
    var statSavedCount = document.getElementById("stat-saved-count");
    var statCustomCount = document.getElementById("stat-custom-count");
    var heroMoodboardCount = document.getElementById("hero-moodboard-count");
    var trayCount = document.getElementById("tray-count");
    var customPinCount = document.getElementById("custom-pin-count");

    var harmonyStrip = document.getElementById("harmony-strip");
    var harmonyNote = document.getElementById("harmony-note");
    var savedMoodboardList = document.getElementById("saved-moodboard-list");
    var customPinsList = document.getElementById("custom-pins-list");
    var loadSampleBtn = document.getElementById("load-sample-moodboard-btn");
    var clearMoodboardBtn = document.getElementById("clear-moodboard-btn");

    // Modal elements
    var modal = document.getElementById("preview-modal");
    var modalCloseBtn = document.getElementById("modal-close-btn");
    var modalCloseSecondary = document.getElementById("modal-close-secondary");
    var modalImage = document.getElementById("modal-image");
    var modalCategoryTag = document.getElementById("modal-category-tag");
    var modalTitle = document.getElementById("modal-title");
    var modalDescription = document.getElementById("modal-description");
    var modalTone = document.getElementById("modal-tone");
    var modalTip = document.getElementById("modal-tip");
    var modalTier = document.getElementById("modal-tier");
    var modalSwatches = document.getElementById("modal-swatches");
    var modalSaveBtn = document.getElementById("modal-save-btn");

    // Custom pin form elements
    var pinForm = document.getElementById("custom-pin-form");
    var pinFields = {
      title: document.getElementById("pin-title"),
      category: document.getElementById("pin-category"),
      tone: document.getElementById("pin-tone"),
      note: document.getElementById("pin-note")
    };
    var pinErrors = {
      title: document.getElementById("pin-title-error"),
      category: document.getElementById("pin-category-error"),
      tone: document.getElementById("pin-tone-error"),
      note: document.getElementById("pin-note-error")
    };
    var pinNoteCounter = document.getElementById("pin-note-count");
    var pinFeedback = document.getElementById("pin-form-feedback");
    var resetPinFormBtn = document.getElementById("reset-pin-form-btn");

    var activeModalId = null;
    var lastTriggerBtn = null;

    function updateHeaderAndStats() {
      var savedTotal = state.savedIds.length;
      var customTotal = state.customPins.length;
      var profile = safeReadJSON(HOMEPAGE_KEY);
      var checklist = safeReadJSON(CHECKLIST_KEY);
      var checklistCount = checklist && Array.isArray(checklist.selected) ? checklist.selected.length : 0;

      if (statSavedCount) {
        statSavedCount.textContent = String(savedTotal);
      }
      if (statCustomCount) {
        statCustomCount.textContent = String(customTotal);
      }
      if (heroMoodboardCount) {
        heroMoodboardCount.textContent = String(savedTotal + customTotal);
      }
      if (trayCount) {
        trayCount.textContent = String(savedTotal);
      }
      if (customPinCount) {
        customPinCount.textContent = String(customTotal);
      }
      if (syncedProfileText) {
        if (profile && profile.coupleNames) {
          syncedProfileText.textContent =
            "Synced with " + profile.coupleNames + " (" + (profile.city || "Wedding Plan") + ") · " +
            savedTotal + " saved looks · " + checklistCount + "/5 checklist tasks done.";
        } else {
          syncedProfileText.textContent =
            savedTotal + " saved inspiration " + (savedTotal === 1 ? "look" : "looks") +
            " · " + customTotal + " custom " + (customTotal === 1 ? "note" : "notes") +
            " · Synced with Home.";
        }
      }
    }

    function createSwatchPill(swatch) {
      var pill = document.createElement("span");
      pill.className = "harmony-swatch";
      var dot = document.createElement("span");
      dot.className = "harmony-swatch-dot";
      dot.style.backgroundColor = swatch.hex;
      var text = document.createElement("span");
      text.textContent = swatch.name;
      pill.appendChild(dot);
      pill.appendChild(text);
      return pill;
    }

    function renderHarmonyStrip() {
      if (!harmonyStrip) {
        return;
      }
      harmonyStrip.innerHTML = "";
      var seenHex = {};
      var paletteSwatches = [];

      state.savedIds.forEach(function (id) {
        var item = CURATED_CATALOG[id];
        if (!item) {
          return;
        }
        item.swatches.forEach(function (sw) {
          if (!seenHex[sw.hex]) {
            seenHex[sw.hex] = true;
            paletteSwatches.push(sw);
          }
        });
      });

      if (paletteSwatches.length === 0) {
        var placeholder = document.createElement("span");
        placeholder.className = "moodboard-empty";
        placeholder.textContent = "Ivory, Blush, Rose, Sage, and Mocha swatches appear here as you save looks.";
        harmonyStrip.appendChild(placeholder);
        if (harmonyNote) {
          harmonyNote.textContent = "Save looks to build your palette";
        }
        return;
      }

      paletteSwatches.forEach(function (sw) {
        harmonyStrip.appendChild(createSwatchPill(sw));
      });
      if (harmonyNote) {
        harmonyNote.textContent = paletteSwatches.length + " active tones in your moodboard";
      }
    }

    function renderCardSaveButtons() {
      var savedSet = new Set(state.savedIds);
      var saveButtons = document.querySelectorAll(".gallery-save-btn");

      saveButtons.forEach(function (btn) {
        var id = btn.getAttribute("data-inspiration-id");
        var meta = CURATED_CATALOG[id];
        if (!meta) {
          return;
        }
        var isSaved = savedSet.has(id);
        btn.classList.toggle("is-saved", isSaved);
        btn.setAttribute("aria-pressed", String(isSaved));
        btn.textContent = isSaved ? "Saved ✓" : meta.buttonText;
      });

      if (activeModalId && modalSaveBtn) {
        var modalSaved = savedSet.has(activeModalId);
        modalSaveBtn.textContent = modalSaved ? "Remove from Moodboard" : "Save to Moodboard";
        modalSaveBtn.classList.toggle("btn-secondary", modalSaved);
        modalSaveBtn.classList.toggle("btn-primary", !modalSaved);
      }
    }

    function renderSavedLists() {
      if (savedMoodboardList) {
        savedMoodboardList.innerHTML = "";
        if (state.savedIds.length === 0) {
          var emptyLi = document.createElement("li");
          emptyLi.className = "moodboard-empty";
          emptyLi.textContent = "No looks saved yet. Click a Save button in the gallery above.";
          savedMoodboardList.appendChild(emptyLi);
        } else {
          state.savedIds.forEach(function (id) {
            var item = CURATED_CATALOG[id];
            if (!item) {
              return;
            }
            var li = document.createElement("li");
            li.className = "saved-moodboard-item";

            var info = document.createElement("div");
            info.className = "saved-item-info";
            var titleEl = document.createElement("strong");
            titleEl.textContent = item.title;
            var metaEl = document.createElement("span");
            metaEl.textContent =
              CATEGORY_LABELS[item.category] + " · " + TONE_LABELS[item.tone] +
              (SHARED_CORE_IDS[id] ? " · Synced with Page 1" : "");
            info.appendChild(titleEl);
            info.appendChild(metaEl);

            var removeBtn = document.createElement("button");
            removeBtn.type = "button";
            removeBtn.className = "remove-saved-btn";
            removeBtn.setAttribute("aria-label", "Remove " + item.title + " from moodboard");
            removeBtn.textContent = "Remove";
            removeBtn.addEventListener("click", function () {
              toggleSavedLook(id);
            });

            li.appendChild(info);
            li.appendChild(removeBtn);
            savedMoodboardList.appendChild(li);
          });
        }
      }

      if (customPinsList) {
        customPinsList.innerHTML = "";
        if (state.customPins.length === 0) {
          var emptyPinLi = document.createElement("li");
          emptyPinLi.className = "moodboard-empty";
          emptyPinLi.textContent = "No custom inspiration notes added yet.";
          customPinsList.appendChild(emptyPinLi);
        } else {
          state.customPins.forEach(function (pin) {
            var li = document.createElement("li");
            li.className = "custom-pin-item";

            var info = document.createElement("div");
            info.className = "saved-item-info";
            var titleEl = document.createElement("strong");
            titleEl.textContent = pin.title;
            var metaEl = document.createElement("span");
            metaEl.textContent =
              (CATEGORY_LABELS[pin.category] || pin.category) + " · " +
              (TONE_LABELS[pin.tone] || pin.tone);
            var noteEl = document.createElement("p");
            noteEl.textContent = pin.note;
            info.appendChild(titleEl);
            info.appendChild(metaEl);
            info.appendChild(noteEl);

            var removeBtn = document.createElement("button");
            removeBtn.type = "button";
            removeBtn.className = "remove-saved-btn";
            removeBtn.setAttribute("aria-label", "Delete custom note " + pin.title);
            removeBtn.textContent = "Delete";
            removeBtn.addEventListener("click", function () {
              state.customPins = state.customPins.filter(function (entry) {
                return entry.id !== pin.id;
              });
              writeMoodboardState(state);
              syncAllViews();
            });

            li.appendChild(info);
            li.appendChild(removeBtn);
            customPinsList.appendChild(li);
          });
        }
      }

      if (clearMoodboardBtn) {
        clearMoodboardBtn.hidden = state.savedIds.length === 0 && state.customPins.length === 0;
      }
    }

    function applyGalleryFiltersAndSort() {
      var query = searchInput ? searchInput.value.trim().toLowerCase() : "";
      var savedOnly = savedOnlyCheckbox ? savedOnlyCheckbox.checked : false;
      var sortMode = sortSelect ? sortSelect.value : "featured";
      var savedSet = new Set(state.savedIds);

      categoryButtons.forEach(function (btn) {
        var match = btn.getAttribute("data-category-filter") === state.activeCategory;
        btn.classList.toggle("is-selected", match);
        btn.setAttribute("aria-pressed", String(match));
      });

      toneButtons.forEach(function (btn) {
        var match = btn.getAttribute("data-tone-filter") === state.activeTone;
        btn.classList.toggle("is-selected", match);
        btn.setAttribute("aria-pressed", String(match));
      });

      var orderedCards = cards.slice().sort(function (a, b) {
        if (sortMode === "alpha") {
          return (a.getAttribute("data-title") || "").localeCompare(b.getAttribute("data-title") || "");
        }
        if (sortMode === "saved-first") {
          var aSaved = savedSet.has(a.getAttribute("data-id")) ? 0 : 1;
          var bSaved = savedSet.has(b.getAttribute("data-id")) ? 0 : 1;
          if (aSaved !== bSaved) {
            return aSaved - bSaved;
          }
        }
        return Number(a.getAttribute("data-order")) - Number(b.getAttribute("data-order"));
      });

      var visibleCount = 0;
      orderedCards.forEach(function (card) {
        var id = card.getAttribute("data-id");
        var cat = card.getAttribute("data-category");
        var tone = card.getAttribute("data-tone");
        var matchesCat = state.activeCategory === "all" || cat === state.activeCategory;
        var matchesTone = state.activeTone === "all" || tone === state.activeTone;
        var matchesSaved = !savedOnly || savedSet.has(id);
        var matchesQuery = !query || card.textContent.toLowerCase().indexOf(query) !== -1;
        var show = matchesCat && matchesTone && matchesSaved && matchesQuery;

        card.hidden = !show;
        if (show) {
          visibleCount += 1;
        }
        if (gridEl) {
          gridEl.appendChild(card);
        }
      });

      if (emptyState) {
        emptyState.hidden = visibleCount > 0;
      }
      if (resultsStatus) {
        resultsStatus.textContent =
          "Showing " + visibleCount + " of " + cards.length + " curated looks" +
          " (" + CATEGORY_LABELS[state.activeCategory] + " · " + TONE_LABELS[state.activeTone] + ").";
      }
    }

    function syncAllViews() {
      renderCardSaveButtons();
      renderSavedLists();
      renderHarmonyStrip();
      updateHeaderAndStats();
      applyGalleryFiltersAndSort();
    }

    function toggleSavedLook(id) {
      if (!Object.prototype.hasOwnProperty.call(CURATED_CATALOG, id)) {
        return;
      }
      if (state.savedIds.indexOf(id) !== -1) {
        state.savedIds = state.savedIds.filter(function (entry) {
          return entry !== id;
        });
      } else {
        state.savedIds.push(id);
      }
      writeMoodboardState(state);
      syncAllViews();
    }

    function openPreviewModal(id, triggerBtn) {
      var item = CURATED_CATALOG[id];
      if (!item || !modal) {
        return;
      }
      activeModalId = id;
      lastTriggerBtn = triggerBtn || null;

      modalImage.src = item.image;
      modalImage.alt = item.title;
      modalCategoryTag.textContent = CATEGORY_LABELS[item.category];
      modalTitle.textContent = item.title;
      modalDescription.textContent = item.description;
      modalTone.textContent = TONE_LABELS[item.tone];
      modalTip.textContent = item.tip;
      modalTier.textContent = item.tier;

      modalSwatches.innerHTML = "";
      item.swatches.forEach(function (sw) {
        modalSwatches.appendChild(createSwatchPill(sw));
      });

      renderCardSaveButtons();
      modal.hidden = false;
      if (modalCloseBtn) {
        modalCloseBtn.focus();
      }
    }

    function closePreviewModal() {
      if (!modal || modal.hidden) {
        return;
      }
      modal.hidden = true;
      activeModalId = null;
      if (lastTriggerBtn && typeof lastTriggerBtn.focus === "function") {
        lastTriggerBtn.focus();
      }
      lastTriggerBtn = null;
    }

    // Filter listeners
    categoryButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.activeCategory = btn.getAttribute("data-category-filter") || "all";
        writeMoodboardState(state);
        applyGalleryFiltersAndSort();
      });
    });

    toneButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.activeTone = btn.getAttribute("data-tone-filter") || "all";
        writeMoodboardState(state);
        applyGalleryFiltersAndSort();
      });
    });

    if (searchInput) {
      searchInput.addEventListener("input", applyGalleryFiltersAndSort);
    }
    if (sortSelect) {
      sortSelect.addEventListener("change", applyGalleryFiltersAndSort);
    }
    if (savedOnlyCheckbox) {
      savedOnlyCheckbox.addEventListener("change", applyGalleryFiltersAndSort);
    }

    if (resetFiltersBtn) {
      resetFiltersBtn.addEventListener("click", function () {
        state.activeCategory = "all";
        state.activeTone = "all";
        if (searchInput) {
          searchInput.value = "";
        }
        if (savedOnlyCheckbox) {
          savedOnlyCheckbox.checked = false;
        }
        if (sortSelect) {
          sortSelect.value = "featured";
        }
        writeMoodboardState(state);
        applyGalleryFiltersAndSort();
      });
    }

    // Card Save & Preview listeners
    document.querySelectorAll(".gallery-save-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        toggleSavedLook(btn.getAttribute("data-inspiration-id"));
      });
    });

    document.querySelectorAll(".preview-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        openPreviewModal(btn.getAttribute("data-preview-id"), btn);
      });
    });

    if (modalSaveBtn) {
      modalSaveBtn.addEventListener("click", function () {
        if (activeModalId) {
          toggleSavedLook(activeModalId);
        }
      });
    }
    if (modalCloseBtn) {
      modalCloseBtn.addEventListener("click", closePreviewModal);
    }
    if (modalCloseSecondary) {
      modalCloseSecondary.addEventListener("click", closePreviewModal);
    }
    if (modal) {
      modal.addEventListener("click", function (event) {
        if (event.target === modal) {
          closePreviewModal();
        }
      });
    }
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && modal && !modal.hidden) {
        closePreviewModal();
      }
    });

    // Moodboard sample & clear
    if (loadSampleBtn) {
      loadSampleBtn.addEventListener("click", function () {
        state.savedIds = SAMPLE_MOODBOARD.savedIds.slice();
        state.customPins = SAMPLE_MOODBOARD.customPins.slice();
        writeMoodboardState(state);
        syncAllViews();
      });
    }

    if (clearMoodboardBtn) {
      clearMoodboardBtn.addEventListener("click", function () {
        state.savedIds = [];
        state.customPins = [];
        writeMoodboardState(state);
        syncAllViews();
      });
    }

    // Custom pin form
    function updateNoteCounter() {
      if (pinNoteCounter && pinFields.note) {
        pinNoteCounter.textContent = pinFields.note.value.length + " / 200";
      }
    }

    function clearPinErrors() {
      Object.keys(pinFields).forEach(function (key) {
        if (pinFields[key]) {
          pinFields[key].removeAttribute("aria-invalid");
        }
        if (pinErrors[key]) {
          pinErrors[key].textContent = "";
          pinErrors[key].hidden = true;
        }
      });
    }

    function setPinFeedback(message, isSuccess) {
      if (!pinFeedback) {
        return;
      }
      pinFeedback.textContent = message;
      pinFeedback.hidden = false;
      pinFeedback.classList.toggle("is-success", Boolean(isSuccess));
      pinFeedback.classList.toggle("is-error", !isSuccess);
    }

    Object.keys(pinFields).forEach(function (key) {
      if (!pinFields[key]) {
        return;
      }
      var evt = pinFields[key].tagName === "SELECT" ? "change" : "input";
      pinFields[key].addEventListener(evt, function () {
        pinFields[key].removeAttribute("aria-invalid");
        if (pinErrors[key]) {
          pinErrors[key].textContent = "";
          pinErrors[key].hidden = true;
        }
        if (key === "note") {
          updateNoteCounter();
        }
      });
    });

    if (pinForm) {
      pinForm.addEventListener("submit", function (event) {
        event.preventDefault();
        clearPinErrors();

        var validation = validateCustomPin({
          title: pinFields.title.value,
          category: pinFields.category.value,
          tone: pinFields.tone.value,
          note: pinFields.note.value
        });

        if (!validation.valid) {
          var firstInvalid = null;
          Object.keys(validation.errors).forEach(function (key) {
            if (pinErrors[key]) {
              pinErrors[key].textContent = validation.errors[key];
              pinErrors[key].hidden = false;
            }
            if (pinFields[key]) {
              pinFields[key].setAttribute("aria-invalid", "true");
              if (!firstInvalid) {
                firstInvalid = pinFields[key];
              }
            }
          });
          if (firstInvalid) {
            firstInvalid.focus();
          }
          setPinFeedback("Please complete the highlighted fields before adding.", false);
          return;
        }

        state.customPins.push(validation.data);
        writeMoodboardState(state);
        pinForm.reset();
        updateNoteCounter();
        syncAllViews();
        setPinFeedback('Added "' + validation.data.title + '" to your Saved Moodboard.', true);
      });
    }

    if (resetPinFormBtn && pinForm) {
      resetPinFormBtn.addEventListener("click", function () {
        clearPinErrors();
        pinForm.reset();
        updateNoteCounter();
        if (pinFeedback) {
          pinFeedback.hidden = true;
        }
      });
    }

    updateNoteCounter();
    syncAllViews();
  }

  function init() {
    initNavigation();
    if (document.getElementById("gallery-grid")) {
      initGalleryPage();
    }
  }

  if (typeof document !== "undefined") {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", init);
    } else {
      init();
    }
  }

  var exported = {
    SHARED_GALLERY_KEY: SHARED_GALLERY_KEY,
    PAGE2_STORAGE_KEY: PAGE2_STORAGE_KEY,
    CURATED_CATALOG: CURATED_CATALOG,
    readMoodboardState: readMoodboardState,
    writeMoodboardState: writeMoodboardState,
    validateCustomPin: validateCustomPin
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = exported;
  } else {
    global.PetalPromiseGalleryPage = exported;
  }
})(typeof window !== "undefined" ? window : globalThis);
