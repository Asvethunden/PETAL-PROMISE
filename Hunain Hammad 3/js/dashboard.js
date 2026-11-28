(function (global) {
  "use strict";

  var HOMEPAGE_KEY = "petalPromiseHomepage";
  var SHARED_GALLERY_KEY = "petalPromiseGallery";
  var PAGE2_GALLERY_KEY = "petalPromiseGalleryPage2";
  var CHECKLIST_KEY = "petalPromiseChecklist";
  var DASHBOARD_KEY = "petalPromiseDashboard";

  var DEFAULT_BUDGET_BENCHMARK = 28000;

  var THEME_LABELS = {
    "garden-romantic": "Garden Romantic (Blush & Sage)",
    "classic-ivory": "Classic Ivory & Rose",
    "heritage-cultural": "Heritage Cultural Celebration",
    "intimate-sage": "Intimate Courtyard Sage"
  };

  var PRIORITY_LABELS = {
    "budget-planning": "Budget Planning",
    "traditions": "Traditions & Rituals",
    "venues": "Venues & Spaces",
    "guest-list": "Guest List & RSVPs",
    "floral-decor": "Floral & Decor",
    "catering-menu": "Catering & Menu"
  };

  var CORE_CHECKLIST_IDS = [
    "set-budget",
    "pick-traditions",
    "shortlist-venues",
    "save-florals",
    "draft-guests"
  ];

  var BUDGET_CATEGORIES = [
    { id: "venue-catering", label: "Venue & Catering", targetShare: 0.45 },
    { id: "floral-decor", label: "Floral & Decor", targetShare: 0.16 },
    { id: "attire-beauty", label: "Attire & Beauty", targetShare: 0.12 },
    { id: "photo-music", label: "Photography & Music", targetShare: 0.14 },
    { id: "traditions-invites", label: "Traditions & Stationery", targetShare: 0.08 },
    { id: "contingency", label: "Reserve & Gifts", targetShare: 0.05 }
  ];

  var TASK_CATEGORY_LABELS = {
    venues: "Venues",
    budget: "Budget",
    traditions: "Traditions",
    florals: "Florals & Decor",
    guests: "Guests & RSVPs",
    vendors: "Vendors"
  };

  var CURATED_LOOKS = {
    "rose-decor": {
      id: "rose-decor",
      title: "Rose decor",
      categoryLabel: "Floral Decor",
      image: "images/decor-rose.svg",
      description: "Soft blush garden roses layered with sage leaves for sweetheart tables.",
      swatches: [{ name: "Blush", hex: "#F3D7DF" }, { name: "Rose", hex: "#D49AA8" }, { name: "Sage", hex: "#A3AC96" }]
    },
    "lily-decor": {
      id: "lily-decor",
      title: "Lily decor",
      categoryLabel: "Floral Decor",
      image: "images/decor-lily.svg",
      description: "Ivory star lilies accented with dusty rose blooms for reception centerpieces.",
      swatches: [{ name: "Ivory", hex: "#FFF9F5" }, { name: "Blush", hex: "#F3D7DF" }, { name: "Mocha", hex: "#554A45" }]
    },
    "peony-arch": {
      id: "peony-arch",
      title: "Peony arch",
      categoryLabel: "Floral Decor",
      image: "images/decor-peony-arch.svg",
      description: "Asymmetric floral arch framing vows in ivory, blush, rose, and sage.",
      swatches: [{ name: "Ivory", hex: "#FFF9F5" }, { name: "Rose", hex: "#D49AA8" }, { name: "Sage", hex: "#A3AC96" }]
    },
    "eucalyptus-garland": {
      id: "eucalyptus-garland",
      title: "Eucalyptus table garland",
      categoryLabel: "Floral Decor",
      image: "images/decor-eucalyptus.svg",
      description: "Trailing silver-dollar eucalyptus runners with taper candles and blush buds.",
      swatches: [{ name: "Sage", hex: "#A3AC96" }, { name: "Ivory", hex: "#FFF9F5" }]
    },
    "lantern-aisle": {
      id: "lantern-aisle",
      title: "Lantern aisle",
      categoryLabel: "Ceremony",
      image: "images/ceremony-lantern.svg",
      description: "Warm mocha-framed lanterns paired with blush rose clusters.",
      swatches: [{ name: "Mocha", hex: "#554A45" }, { name: "Blush", hex: "#F3D7DF" }]
    },
    "heritage-canopy": {
      id: "heritage-canopy",
      title: "Heritage ceremony canopy",
      categoryLabel: "Ceremony",
      image: "images/ceremony-canopy.svg",
      description: "Four-pillar draped canopy adorned with cascading rose garlands.",
      swatches: [{ name: "Blush", hex: "#F3D7DF" }, { name: "Rose", hex: "#D49AA8" }]
    },
    "meadow-vows": {
      id: "meadow-vows",
      title: "Meadow petal vows",
      categoryLabel: "Ceremony",
      image: "images/ceremony-meadow.svg",
      description: "Curved lawn seating with scattered blush rose petals.",
      swatches: [{ name: "Sage", hex: "#A3AC96" }, { name: "Rose", hex: "#D49AA8" }]
    },
    "garden-pavilion": {
      id: "garden-pavilion",
      title: "Garden pavilion",
      categoryLabel: "Venues",
      image: "images/venue-pavilion.svg",
      description: "Open-air courtyard pavilion draped with soft ivory fabric.",
      swatches: [{ name: "Ivory", hex: "#FFF9F5" }, { name: "Sage", hex: "#A3AC96" }]
    },
    "glasshouse-conservatory": {
      id: "glasshouse-conservatory",
      title: "Glasshouse conservatory",
      categoryLabel: "Venues",
      image: "images/venue-conservatory.svg",
      description: "Daylight-filled conservatory surrounded by potted olive trees.",
      swatches: [{ name: "Sage", hex: "#A3AC96" }, { name: "Mocha", hex: "#554A45" }]
    },
    "blush-ivory-palette": {
      id: "blush-ivory-palette",
      title: "Blush & ivory palette",
      categoryLabel: "Palettes & Tableware",
      image: "images/palette-blush.svg",
      description: "Cohesive silk, stationery, and floral tone guide anchored by mocha.",
      swatches: [{ name: "Ivory", hex: "#FFF9F5" }, { name: "Blush", hex: "#F3D7DF" }, { name: "Rose", hex: "#D49AA8" }, { name: "Sage", hex: "#A3AC96" }, { name: "Mocha", hex: "#554A45" }]
    },
    "sage-linen-setting": {
      id: "sage-linen-setting",
      title: "Sage linen place setting",
      categoryLabel: "Palettes & Tableware",
      image: "images/palette-tableware.svg",
      description: "Textured sage table linens layered with cream ceramic chargers.",
      swatches: [{ name: "Ivory", hex: "#FFF9F5" }, { name: "Sage", hex: "#A3AC96" }]
    },
    "candlelight-courtyard": {
      id: "candlelight-courtyard",
      title: "Candlelight courtyard",
      categoryLabel: "Lighting",
      image: "images/lighting-courtyard.svg",
      description: "Warm overhead string lights paired with clustered pillar candles.",
      swatches: [{ name: "Mocha", hex: "#554A45" }, { name: "Blush", hex: "#F3D7DF" }]
    }
  };

  var SHARED_CORE_LOOK_IDS = {
    "rose-decor": true,
    "lily-decor": true,
    "peony-arch": true,
    "lantern-aisle": true,
    "garden-pavilion": true
  };

  var SAMPLE_PROFILE = {
    coupleNames: "Amina & Zain",
    weddingDate: "2027-05-15",
    city: "Lahore",
    themeStyle: "garden-romantic",
    guestEstimate: 180,
    estimatedBudget: 28000,
    selected: ["budget-planning", "traditions", "venues"],
    notes: "Afternoon garden nikah with blush peonies followed by a candlelight courtyard dinner."
  };

  var SAMPLE_DASHBOARD = {
    tasks: [
      { id: "task-sample-1", title: "Book conservatory garden venue & rain backup", category: "venues", timeframe: "9-12 Months Out", done: true },
      { id: "task-sample-2", title: "Confirm blush peony arch & rose centerpieces", category: "florals", timeframe: "6-8 Months Out", done: true },
      { id: "task-sample-3", title: "Finalize family mehndi & nikah ritual order", category: "traditions", timeframe: "3-5 Months Out", done: false },
      { id: "task-sample-4", title: "Send digital RSVP cards & meal preference tracker", category: "guests", timeframe: "3-5 Months Out", done: false }
    ],
    budgetSpent: {
      "venue-catering": 10500,
      "floral-decor": 3200,
      "attire-beauty": 2100,
      "photo-music": 2400,
      "traditions-invites": 1150,
      "contingency": 600
    },
    vendors: [
      { id: "vendor-sample-1", name: "Rosewater Conservatory", role: "Venue", status: "Booked", quote: 8500 },
      { id: "vendor-sample-2", name: "Petal & Stem Atelier", role: "Florist & Decor", status: "Booked", quote: 3200 },
      { id: "vendor-sample-3", name: "Saffron & Sage Kitchen", role: "Catering", status: "Shortlisted", quote: 6200 },
      { id: "vendor-sample-4", name: "Lumiere Courtyard Films", role: "Photography", status: "Researching", quote: 2400 }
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

  function getTodayISO(referenceDate) {
    var now = referenceDate ? new Date(referenceDate) : new Date();
    var year = now.getFullYear();
    var month = String(now.getMonth() + 1).padStart(2, "0");
    var day = String(now.getDate()).padStart(2, "0");
    return year + "-" + month + "-" + day;
  }

  function formatCurrency(amount) {
    return "$" + Math.round(Number(amount) || 0).toLocaleString("en-US", { maximumFractionDigits: 0 });
  }

  function computeDaysRemaining(weddingDateISO, referenceDate) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(weddingDateISO || "")) {
      return null;
    }
    var todayStr = getTodayISO(referenceDate);
    var start = new Date(todayStr + "T00:00:00Z");
    var target = new Date(weddingDateISO + "T00:00:00Z");
    if (Number.isNaN(target.getTime())) {
      return null;
    }
    return Math.round((target.getTime() - start.getTime()) / 86400000);
  }

  function validateProfileInput(input, referenceDate) {
    var errors = {};
    var coupleNames = typeof input.coupleNames === "string" ? input.coupleNames.trim() : "";
    var weddingDate = typeof input.weddingDate === "string" ? input.weddingDate.trim() : "";
    var city = typeof input.city === "string" ? input.city.trim() : "";
    var themeStyle = typeof input.themeStyle === "string" ? input.themeStyle.trim() : "";
    var notes = typeof input.notes === "string" ? input.notes.trim() : "";
    var guestEstimate = Number(input.guestEstimate);
    var estimatedBudget = Number(input.estimatedBudget);
    var selected = Array.isArray(input.selected)
      ? input.selected.filter(function (item) {
          return Object.prototype.hasOwnProperty.call(PRIORITY_LABELS, item);
        })
      : [];

    if (coupleNames.length < 2 || coupleNames.length > 80) {
      errors.coupleNames = "Please enter couple names between 2 and 80 characters.";
    }

    var todayISO = getTodayISO(referenceDate);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(weddingDate)) {
      errors.weddingDate = "Please choose a valid wedding date.";
    } else {
      var parsed = new Date(weddingDate + "T00:00:00Z");
      var parts = weddingDate.split("-");
      var isValidCal =
        !Number.isNaN(parsed.getTime()) &&
        parsed.getUTCFullYear() === Number(parts[0]) &&
        parsed.getUTCMonth() + 1 === Number(parts[1]) &&
        parsed.getUTCDate() === Number(parts[2]);

      if (!isValidCal) {
        errors.weddingDate = "Please enter a valid calendar date.";
      } else if (weddingDate < todayISO) {
        errors.weddingDate = "Wedding date must be today (" + todayISO + ") or in the future.";
      } else if (Number(parts[0]) > 2100) {
        errors.weddingDate = "Please choose a year of 2100 or earlier.";
      }
    }

    if (city.length < 2 || city.length > 60) {
      errors.city = "Please enter a celebration city between 2 and 60 characters.";
    }

    if (!Object.prototype.hasOwnProperty.call(THEME_LABELS, themeStyle)) {
      errors.themeStyle = "Please select a floral aesthetic.";
    }

    if (!Number.isInteger(guestEstimate) || guestEstimate < 10 || guestEstimate > 2000) {
      errors.guestEstimate = "Estimated guest count must be a whole number from 10 to 2,000.";
    }

    if (!Number.isFinite(estimatedBudget) || estimatedBudget < 500 || estimatedBudget > 5000000) {
      errors.estimatedBudget = "Estimated budget must be between $500 and $5,000,000.";
    }

    if (selected.length === 0) {
      errors.selected = "Select at least one planning focus area.";
    }

    if (notes.length > 300) {
      errors.notes = "Celebration notes must be 300 characters or fewer.";
    }

    return {
      valid: Object.keys(errors).length === 0,
      errors: errors,
      data: {
        coupleNames: coupleNames,
        weddingDate: weddingDate,
        city: city,
        themeStyle: themeStyle,
        guestEstimate: guestEstimate,
        estimatedBudget: estimatedBudget,
        selected: selected,
        notes: notes
      }
    };
  }

  function createEmptyDashboardState() {
    var budgetSpent = {};
    BUDGET_CATEGORIES.forEach(function (cat) {
      budgetSpent[cat.id] = 0;
    });
    return {
      tasks: [],
      budgetSpent: budgetSpent,
      vendors: [],
      updatedAt: null
    };
  }

  function readDashboardState(storage) {
    var raw = safeReadJSON(DASHBOARD_KEY, storage);
    var base = createEmptyDashboardState();
    if (!raw || typeof raw !== "object") {
      return base;
    }
    if (Array.isArray(raw.tasks)) {
      base.tasks = raw.tasks.filter(function (t) {
        return t && typeof t.title === "string" && t.title.trim().length > 0;
      });
    }
    if (raw.budgetSpent && typeof raw.budgetSpent === "object") {
      BUDGET_CATEGORIES.forEach(function (cat) {
        var val = Number(raw.budgetSpent[cat.id]);
        base.budgetSpent[cat.id] = Number.isFinite(val) && val >= 0 ? val : 0;
      });
    }
    if (Array.isArray(raw.vendors)) {
      base.vendors = raw.vendors.filter(function (v) {
        return v && typeof v.name === "string" && v.name.trim().length > 0;
      });
    }
    base.updatedAt = raw.updatedAt || null;
    return base;
  }

  function writeDashboardState(state, storage) {
    var payload = {
      tasks: Array.isArray(state.tasks) ? state.tasks : [],
      budgetSpent: state.budgetSpent || createEmptyDashboardState().budgetSpent,
      vendors: Array.isArray(state.vendors) ? state.vendors : [],
      updatedAt: new Date().toISOString()
    };
    return safeWriteJSON(DASHBOARD_KEY, payload, storage) ? payload : false;
  }

  function readMoodboardIds(storage) {
    var shared = safeReadJSON(SHARED_GALLERY_KEY, storage);
    var page2 = safeReadJSON(PAGE2_GALLERY_KEY, storage);
    var sharedIds = shared && Array.isArray(shared.selected) ? shared.selected : [];
    var page2Ids = page2 && Array.isArray(page2.savedIds) ? page2.savedIds : [];
    var seen = {};
    var combined = [];

    page2Ids.concat(sharedIds).forEach(function (id) {
      if (Object.prototype.hasOwnProperty.call(CURATED_LOOKS, id) && !seen[id]) {
        seen[id] = true;
        combined.push(id);
      }
    });

    var customPins = page2 && Array.isArray(page2.customPins) ? page2.customPins : [];
    return { savedIds: combined, customPins: customPins };
  }

  function removeLookFromMoodboard(id, storage) {
    var shared = safeReadJSON(SHARED_GALLERY_KEY, storage) || { activeFilter: "floral-decor", selected: [] };
    var page2 = safeReadJSON(PAGE2_GALLERY_KEY, storage);

    if (Array.isArray(shared.selected)) {
      shared.selected = shared.selected.filter(function (item) {
        return item !== id;
      });
      safeWriteJSON(SHARED_GALLERY_KEY, shared, storage);
    }

    if (page2 && Array.isArray(page2.savedIds)) {
      page2.savedIds = page2.savedIds.filter(function (item) {
        return item !== id;
      });
      page2.updatedAt = new Date().toISOString();
      safeWriteJSON(PAGE2_GALLERY_KEY, page2, storage);
    }
  }

  function readChecklistIds(storage) {
    var raw = safeReadJSON(CHECKLIST_KEY, storage);
    if (!raw || !Array.isArray(raw.selected)) {
      return [];
    }
    return raw.selected.filter(function (id) {
      return CORE_CHECKLIST_IDS.indexOf(id) !== -1;
    });
  }

  function writeChecklistIds(ids, storage) {
    return safeWriteJSON(CHECKLIST_KEY, { selected: ids.slice() }, storage);
  }

  function computeReadinessMetrics(profile, checklistIds, dashboardState, moodboard) {
    var profileScore = 0;
    if (profile && profile.coupleNames) {
      profileScore = 100;
    }

    var totalTasks = CORE_CHECKLIST_IDS.length + dashboardState.tasks.length;
    var doneCustom = dashboardState.tasks.filter(function (t) {
      return Boolean(t.done);
    }).length;
    var doneTasks = checklistIds.length + doneCustom;
    var tasksScore = totalTasks > 0 ? Math.round((doneTasks / totalTasks) * 100) : 0;

    var totalCommitted = BUDGET_CATEGORIES.reduce(function (sum, cat) {
      return sum + (Number(dashboardState.budgetSpent[cat.id]) || 0);
    }, 0);
    var bookedVendors = dashboardState.vendors.filter(function (v) {
      return v.status === "Booked";
    }).length;
    var budgetScore = 0;
    if (totalCommitted > 0) {
      budgetScore += 50;
    }
    if (dashboardState.vendors.length > 0) {
      budgetScore += 25;
    }
    if (bookedVendors > 0) {
      budgetScore += 25;
    }

    var totalMoodboard = moodboard.savedIds.length + moodboard.customPins.length;
    var moodboardScore = Math.min(100, Math.round((totalMoodboard / 4) * 100));

    var overall = Math.round((profileScore + tasksScore + budgetScore + moodboardScore) / 4);
    var stageLabel = "Getting Started";
    if (overall >= 80) {
      stageLabel = "Celebration Ready";
    } else if (overall >= 50) {
      stageLabel = "On Track";
    } else if (overall >= 25) {
      stageLabel = "Momentum Building";
    }

    return {
      profileScore: profileScore,
      tasksScore: tasksScore,
      budgetScore: budgetScore,
      moodboardScore: moodboardScore,
      overall: overall,
      stageLabel: stageLabel,
      totalCommitted: totalCommitted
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

    function closePanel() {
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
          closePanel();
        }
      });
    }

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        closePanel();
        if (mobileToggle && primaryNav && primaryNav.classList.contains("is-open")) {
          mobileToggle.setAttribute("aria-expanded", "false");
          primaryNav.classList.remove("is-open");
        }
      }
    });
  }

  function initDirectoryFilters() {
    var grid = document.getElementById("directory-grid");
    if (!grid) {
      return;
    }
    var cards = Array.prototype.slice.call(grid.querySelectorAll(".directory-card"));
    var buttons = Array.prototype.slice.call(document.querySelectorAll("[data-dir-filter]"));
    var searchInput = document.getElementById("directory-search");
    var statusEl = document.getElementById("directory-filter-status");
    var emptyEl = document.getElementById("directory-empty");
    var resetBtn = document.getElementById("reset-directory-btn");
    var activeStage = "all";

    function applyDirectoryFilter() {
      var query = searchInput ? searchInput.value.trim().toLowerCase() : "";
      var visible = 0;

      cards.forEach(function (card) {
        var cat = card.getAttribute("data-category");
        var stageOk = activeStage === "all" || cat === activeStage;
        var queryOk = !query || card.textContent.toLowerCase().indexOf(query) !== -1;
        var show = stageOk && queryOk;
        card.hidden = !show;
        if (show) {
          visible += 1;
        }
      });

      if (emptyEl) {
        emptyEl.hidden = visible > 0;
      }
      if (statusEl) {
        statusEl.textContent = "Showing " + visible + " of " + cards.length + " planner pages.";
      }
    }

    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        activeStage = btn.getAttribute("data-dir-filter") || "all";
        buttons.forEach(function (item) {
          var selected = item === btn;
          item.classList.toggle("is-selected", selected);
          item.setAttribute("aria-pressed", String(selected));
        });
        applyDirectoryFilter();
      });
    });

    if (searchInput) {
      searchInput.addEventListener("input", applyDirectoryFilter);
    }

    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        activeStage = "all";
        if (searchInput) {
          searchInput.value = "";
        }
        buttons.forEach(function (item) {
          var isAll = item.getAttribute("data-dir-filter") === "all";
          item.classList.toggle("is-selected", isAll);
          item.setAttribute("aria-pressed", String(isAll));
        });
        applyDirectoryFilter();
      });
    }
  }

  function initDashboardPage() {
    var profile = safeReadJSON(HOMEPAGE_KEY);
    if (profile && !Array.isArray(profile.selected)) {
      profile.selected = [];
    }
    var checklistIds = readChecklistIds();
    var dashboardState = readDashboardState();
    var moodboard = readMoodboardIds();

    var taskStatusFilter = "all";
    var taskCategoryFilter = "all";

    // DOM References
    var heroHeading = document.getElementById("dashboard-hero-heading");
    var statusText = document.getElementById("dashboard-status-text");
    var kpiCountdown = document.getElementById("kpi-countdown");
    var kpiDateSub = document.getElementById("kpi-date-sub");
    var kpiReadiness = document.getElementById("kpi-readiness");
    var kpiReadinessSub = document.getElementById("kpi-readiness-sub");
    var kpiBudgetCommitted = document.getElementById("kpi-budget-committed");
    var kpiBudgetSub = document.getElementById("kpi-budget-sub");
    var kpiMoodboardCount = document.getElementById("kpi-moodboard-count");
    var kpiMoodboardSub = document.getElementById("kpi-moodboard-sub");
    var globalFeedback = document.getElementById("dashboard-global-feedback");

    // Profile DOM
    var toggleEditBtn = document.getElementById("toggle-profile-edit-btn");
    var cancelEditBtn = document.getElementById("cancel-profile-edit-btn");
    var readonlyView = document.getElementById("profile-readonly-view");
    var profileForm = document.getElementById("quick-profile-form");
    var dashCouple = document.getElementById("dash-couple");
    var dashDate = document.getElementById("dash-date");
    var dashLocation = document.getElementById("dash-location");
    var dashBudget = document.getElementById("dash-budget");
    var dashPerGuest = document.getElementById("dash-per-guest");
    var dashPrioritiesList = document.getElementById("dash-priorities-list");
    var dashNotes = document.getElementById("dash-notes");
    var profileFeedback = document.getElementById("profile-edit-feedback");

    var profileFields = {
      coupleNames: document.getElementById("dash-couple-input"),
      weddingDate: document.getElementById("dash-date-input"),
      city: document.getElementById("dash-city-input"),
      themeStyle: document.getElementById("dash-theme-input"),
      guestEstimate: document.getElementById("dash-guests-input"),
      estimatedBudget: document.getElementById("dash-budget-input"),
      notes: document.getElementById("dash-notes-input")
    };
    var profileErrors = {
      coupleNames: document.getElementById("dash-couple-error"),
      weddingDate: document.getElementById("dash-date-error"),
      city: document.getElementById("dash-city-error"),
      themeStyle: document.getElementById("dash-theme-error"),
      guestEstimate: document.getElementById("dash-guests-error"),
      estimatedBudget: document.getElementById("dash-budget-error"),
      selected: document.getElementById("dash-priorities-error"),
      notes: document.getElementById("dash-notes-error")
    };
    var profilePrioritiesFieldset = profileForm ? profileForm.querySelector(".checkbox-fieldset") : null;
    var profilePriorityBoxes = profileForm
      ? Array.prototype.slice.call(profileForm.querySelectorAll('input[name="dashPriorities"]'))
      : [];
    var dashNotesCounter = document.getElementById("dash-notes-counter");

    // Readiness DOM
    var readinessBadge = document.getElementById("readiness-stage-badge");
    var overallReadinessLabel = document.getElementById("overall-readiness-label");
    var overallReadinessBar = document.getElementById("overall-readiness-bar");
    var overallReadinessFill = document.getElementById("overall-readiness-fill");
    var recommendedStepsList = document.getElementById("recommended-steps-list");

    // Core Checklist DOM
    var coreChecklistBoxes = Array.prototype.slice.call(document.querySelectorAll('input[name="coreChecklist"]'));
    var coreChecklistLabel = document.getElementById("core-checklist-label");
    var coreChecklistBar = document.getElementById("core-checklist-progressbar");
    var coreChecklistFill = document.getElementById("core-checklist-fill");

    // Tasks DOM
    var taskForm = document.getElementById("task-form");
    var taskTitleInput = document.getElementById("task-title-input");
    var taskCategoryInput = document.getElementById("task-category-input");
    var taskTimeframeInput = document.getElementById("task-timeframe-input");
    var taskTitleError = document.getElementById("task-title-error");
    var taskCategoryError = document.getElementById("task-category-error");
    var taskTimeframeError = document.getElementById("task-timeframe-error");
    var taskFeedback = document.getElementById("task-form-feedback");
    var resetTaskFormBtn = document.getElementById("reset-task-form-btn");
    var taskListEl = document.getElementById("dashboard-task-list");
    var taskCountEl = document.getElementById("custom-task-count");
    var taskSummaryEl = document.getElementById("task-board-summary");
    var taskFilterStatusEl = document.getElementById("task-filter-status");
    var taskEmptyEl = document.getElementById("task-empty-state");
    var taskStatusButtons = Array.prototype.slice.call(document.querySelectorAll("[data-task-status]"));
    var taskCategorySelect = document.getElementById("task-category-filter");
    var resetTaskFiltersBtn = document.getElementById("reset-task-filters-btn");

    // Budget DOM
    var budgetTargetDisplay = document.getElementById("budget-target-display");
    var budgetSpentDisplay = document.getElementById("budget-spent-display");
    var budgetRemainingDisplay = document.getElementById("budget-remaining-display");
    var budgetUtilizationBar = document.getElementById("budget-utilization-bar");
    var budgetUtilizationFill = document.getElementById("budget-utilization-fill");
    var budgetStatusCaption = document.getElementById("budget-status-caption");
    var budgetCategoryList = document.getElementById("budget-category-list");
    var budgetUpdateForm = document.getElementById("budget-update-form");
    var budgetCatSelect = document.getElementById("budget-category-select");
    var budgetAmountInput = document.getElementById("budget-amount-input");
    var budgetAmountError = document.getElementById("budget-amount-error");
    var budgetFeedback = document.getElementById("budget-form-feedback");

    // Vendors DOM
    var vendorCountEl = document.getElementById("vendor-count");
    var vendorListEl = document.getElementById("dashboard-vendor-list");
    var vendorForm = document.getElementById("vendor-form");
    var vendorNameInput = document.getElementById("vendor-name-input");
    var vendorRoleInput = document.getElementById("vendor-role-input");
    var vendorStatusInput = document.getElementById("vendor-status-input");
    var vendorQuoteInput = document.getElementById("vendor-quote-input");
    var vendorNameError = document.getElementById("vendor-name-error");
    var vendorRoleError = document.getElementById("vendor-role-error");
    var vendorQuoteError = document.getElementById("vendor-quote-error");
    var vendorFeedback = document.getElementById("vendor-form-feedback");

    // Moodboard DOM
    var syncMoodboardCount = document.getElementById("sync-moodboard-count");
    var syncMoodboardSubtitle = document.getElementById("sync-moodboard-subtitle");
    var dashHarmonyStrip = document.getElementById("dash-harmony-strip");
    var syncedLooksGrid = document.getElementById("synced-looks-grid");
    var moodboardEmptyState = document.getElementById("moodboard-empty-state");

    // Top action buttons
    var loadSampleBtn = document.getElementById("load-sample-dashboard-btn");
    var exportPlanBtn = document.getElementById("export-plan-btn");
    var printBtn = document.getElementById("print-dashboard-btn");
    var clearDashboardBtn = document.getElementById("clear-dashboard-btn");

    function showFeedback(el, message, isSuccess) {
      if (!el) {
        return;
      }
      el.textContent = message;
      el.hidden = false;
      el.classList.toggle("is-success", Boolean(isSuccess));
      el.classList.toggle("is-error", !isSuccess);
    }

    function updateProfileNotesCounter() {
      if (dashNotesCounter && profileFields.notes) {
        dashNotesCounter.textContent = profileFields.notes.value.length + " / 300";
      }
    }

    function populateProfileForm(data) {
      if (!profileForm) {
        return;
      }
      var source = data || {};
      profileFields.coupleNames.value = source.coupleNames || "";
      profileFields.weddingDate.value = source.weddingDate || "";
      profileFields.city.value = source.city || "";
      profileFields.themeStyle.value = source.themeStyle || "";
      profileFields.guestEstimate.value = source.guestEstimate != null ? String(source.guestEstimate) : "";
      profileFields.estimatedBudget.value = source.estimatedBudget != null ? String(source.estimatedBudget) : "";
      profileFields.notes.value = source.notes || "";

      var selectedSet = new Set(Array.isArray(source.selected) ? source.selected : []);
      profilePriorityBoxes.forEach(function (box) {
        box.checked = selectedSet.has(box.value);
      });
      updateProfileNotesCounter();
    }

    function clearProfileErrors() {
      Object.keys(profileErrors).forEach(function (key) {
        if (profileErrors[key]) {
          profileErrors[key].textContent = "";
          profileErrors[key].hidden = true;
        }
        if (key === "selected") {
          if (profilePrioritiesFieldset) {
            profilePrioritiesFieldset.removeAttribute("aria-invalid");
          }
        } else if (profileFields[key]) {
          profileFields[key].removeAttribute("aria-invalid");
        }
      });
    }

    function toggleProfileEditor(open) {
      if (!profileForm || !readonlyView || !toggleEditBtn) {
        return;
      }
      profileForm.hidden = !open;
      readonlyView.hidden = open;
      toggleEditBtn.setAttribute("aria-expanded", String(open));
      toggleEditBtn.textContent = open ? "Close Editor" : "Edit Profile";
      if (open) {
        populateProfileForm(profile);
        clearProfileErrors();
        if (profileFeedback) {
          profileFeedback.hidden = true;
        }
        if (profileFields.coupleNames) {
          profileFields.coupleNames.focus();
        }
      }
    }

    function renderProfileOverview() {
      if (!profile) {
        if (heroHeading) {
          heroHeading.textContent = "My Wedding Dashboard";
        }
        dashCouple.textContent = "Not configured yet";
        dashDate.textContent = "Choose a target date";
        dashLocation.textContent = "—";
        dashBudget.textContent = "—";
        dashPerGuest.textContent = "—";
        dashPrioritiesList.innerHTML = '<li class="pill-empty">No focus areas selected yet.</li>';
        dashNotes.textContent = 'Click "Edit Profile" or "Load Sample Dashboard" to preview your wedding vision here.';
        return;
      }

      if (heroHeading) {
        heroHeading.textContent = profile.coupleNames + " — Wedding Dashboard";
      }

      var days = computeDaysRemaining(profile.weddingDate);
      var dateDesc = profile.weddingDate;
      if (days === 0) {
        dateDesc += " (Today!)";
      } else if (days > 0) {
        dateDesc += " (" + days + " days away)";
      } else if (days !== null) {
        dateDesc += " (Past date)";
      }

      var perGuest = Math.round(Number(profile.estimatedBudget) / Math.max(1, Number(profile.guestEstimate)));
      dashCouple.textContent = profile.coupleNames;
      dashDate.textContent = dateDesc;
      dashLocation.textContent = profile.city + " · " + (THEME_LABELS[profile.themeStyle] || profile.themeStyle);
      dashBudget.textContent = profile.guestEstimate + " guests · " + formatCurrency(profile.estimatedBudget);
      dashPerGuest.textContent = formatCurrency(perGuest) + " per guest";

      dashPrioritiesList.innerHTML = "";
      if (Array.isArray(profile.selected) && profile.selected.length > 0) {
        profile.selected.forEach(function (key) {
          var li = document.createElement("li");
          li.textContent = PRIORITY_LABELS[key] || key;
          dashPrioritiesList.appendChild(li);
        });
      } else {
        dashPrioritiesList.innerHTML = '<li class="pill-empty">No focus areas selected yet.</li>';
      }

      dashNotes.textContent = profile.notes ? profile.notes : "No celebration notes added yet.";
    }

    function renderCoreChecklist() {
      var selectedSet = new Set(checklistIds);
      coreChecklistBoxes.forEach(function (box) {
        box.checked = selectedSet.has(box.value);
      });
      var count = checklistIds.length;
      var total = CORE_CHECKLIST_IDS.length;
      var pct = Math.round((count / total) * 100);
      coreChecklistLabel.textContent = count + " of " + total + " complete (" + pct + "%)";
      coreChecklistFill.style.width = pct + "%";
      coreChecklistBar.setAttribute("aria-valuenow", String(pct));
    }

    function renderTasks() {
      var tasks = dashboardState.tasks;
      var doneCount = tasks.filter(function (t) {
        return Boolean(t.done);
      }).length;

      taskCountEl.textContent = String(tasks.length);
      taskSummaryEl.textContent = doneCount + " of " + tasks.length + " completed";

      var filtered = tasks.filter(function (task) {
        var statusMatch =
          taskStatusFilter === "all" ||
          (taskStatusFilter === "done" && task.done) ||
          (taskStatusFilter === "pending" && !task.done);
        var catMatch = taskCategoryFilter === "all" || task.category === taskCategoryFilter;
        return statusMatch && catMatch;
      });

      taskFilterStatusEl.textContent =
        "Showing " + filtered.length + " of " + tasks.length + " milestone tasks.";

      taskListEl.innerHTML = "";
      if (tasks.length === 0) {
        taskEmptyEl.hidden = true;
        var emptyLi = document.createElement("li");
        emptyLi.className = "task-item";
        emptyLi.innerHTML = '<span class="task-meta">No milestone tasks added yet. Add a task on the left or load the sample dashboard.</span>';
        taskListEl.appendChild(emptyLi);
        return;
      }

      taskEmptyEl.hidden = filtered.length > 0;

      filtered.forEach(function (task) {
        var li = document.createElement("li");
        li.className = "task-item" + (task.done ? " is-done" : "");

        var label = document.createElement("label");
        label.className = "task-check-wrap";

        var checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = Boolean(task.done);
        checkbox.addEventListener("change", function () {
          task.done = checkbox.checked;
          writeDashboardState(dashboardState);
          renderAll();
        });

        var textWrap = document.createElement("span");
        var titleSpan = document.createElement("span");
        titleSpan.className = "task-title";
        titleSpan.textContent = task.title;

        var metaSpan = document.createElement("span");
        metaSpan.className = "task-meta";
        metaSpan.textContent = (TASK_CATEGORY_LABELS[task.category] || task.category) + " · " + task.timeframe;

        textWrap.appendChild(titleSpan);
        textWrap.appendChild(metaSpan);
        label.appendChild(checkbox);
        label.appendChild(textWrap);

        var removeBtn = document.createElement("button");
        removeBtn.type = "button";
        removeBtn.className = "item-remove-btn";
        removeBtn.setAttribute("aria-label", "Remove task " + task.title);
        removeBtn.textContent = "Remove";
        removeBtn.addEventListener("click", function () {
          dashboardState.tasks = dashboardState.tasks.filter(function (entry) {
            return entry.id !== task.id;
          });
          writeDashboardState(dashboardState);
          renderAll();
        });

        li.appendChild(label);
        li.appendChild(removeBtn);
        taskListEl.appendChild(li);
      });
    }

    function renderBudgetPulse() {
      var targetBudget =
        profile && Number(profile.estimatedBudget) > 0
          ? Number(profile.estimatedBudget)
          : DEFAULT_BUDGET_BENCHMARK;

      var totalCommitted = BUDGET_CATEGORIES.reduce(function (sum, cat) {
        return sum + (Number(dashboardState.budgetSpent[cat.id]) || 0);
      }, 0);

      var remaining = targetBudget - totalCommitted;
      var pct = Math.round((totalCommitted / Math.max(1, targetBudget)) * 100);
      var clampedPct = Math.min(100, pct);

      budgetTargetDisplay.textContent = formatCurrency(targetBudget);
      budgetSpentDisplay.textContent = formatCurrency(totalCommitted);
      budgetRemainingDisplay.textContent =
        remaining >= 0 ? formatCurrency(remaining) : "-" + formatCurrency(Math.abs(remaining)) + " over";

      budgetUtilizationFill.style.width = clampedPct + "%";
      budgetUtilizationFill.classList.toggle("is-over", remaining < 0);
      budgetUtilizationBar.setAttribute("aria-valuenow", String(clampedPct));
      budgetStatusCaption.textContent =
        pct + "% of target budget committed across " + BUDGET_CATEGORIES.length + " categories.";

      budgetCategoryList.innerHTML = "";
      BUDGET_CATEGORIES.forEach(function (cat) {
        var spent = Number(dashboardState.budgetSpent[cat.id]) || 0;
        var suggested = Math.round(targetBudget * cat.targetShare);
        var catPct = Math.min(100, Math.round((spent / Math.max(1, suggested)) * 100));

        var li = document.createElement("li");
        li.className = "budget-cat-row";

        var head = document.createElement("div");
        head.className = "budget-cat-head";
        var nameSpan = document.createElement("span");
        nameSpan.textContent = cat.label;
        var valSpan = document.createElement("span");
        valSpan.textContent = formatCurrency(spent) + " / " + formatCurrency(suggested) + " guide";
        head.appendChild(nameSpan);
        head.appendChild(valSpan);

        var bar = document.createElement("div");
        bar.className = "budget-cat-bar";
        var fill = document.createElement("div");
        fill.className = "budget-cat-fill";
        fill.style.width = catPct + "%";
        bar.appendChild(fill);

        li.appendChild(head);
        li.appendChild(bar);
        budgetCategoryList.appendChild(li);
      });
    }

    function renderVendors() {
      var vendors = dashboardState.vendors;
      vendorCountEl.textContent = String(vendors.length);
      vendorListEl.innerHTML = "";

      if (vendors.length === 0) {
        var emptyLi = document.createElement("li");
        emptyLi.className = "vendor-item";
        emptyLi.innerHTML = '<div class="vendor-info"><span>No vendors or venues shortlisted yet. Add one below to track quotes and booking status.</span></div>';
        vendorListEl.appendChild(emptyLi);
        return;
      }

      vendors.forEach(function (vendor) {
        var li = document.createElement("li");
        li.className = "vendor-item";

        var info = document.createElement("div");
        info.className = "vendor-info";
        var strong = document.createElement("strong");
        strong.textContent = vendor.name;
        var sub = document.createElement("span");
        sub.textContent = vendor.role + (vendor.quote > 0 ? " · Quote: " + formatCurrency(vendor.quote) : "");
        info.appendChild(strong);
        info.appendChild(sub);

        var controls = document.createElement("div");
        controls.className = "vendor-controls";

        var select = document.createElement("select");
        select.className = "vendor-status-select";
        select.setAttribute("aria-label", "Booking status for " + vendor.name);
        select.setAttribute("data-status", vendor.status);
        ["Researching", "Shortlisted", "Booked"].forEach(function (st) {
          var opt = document.createElement("option");
          opt.value = st;
          opt.textContent = st;
          if (st === vendor.status) {
            opt.selected = true;
          }
          select.appendChild(opt);
        });
        select.addEventListener("change", function () {
          vendor.status = select.value;
          writeDashboardState(dashboardState);
          renderAll();
        });

        var removeBtn = document.createElement("button");
        removeBtn.type = "button";
        removeBtn.className = "item-remove-btn";
        removeBtn.setAttribute("aria-label", "Remove " + vendor.name);
        removeBtn.textContent = "Remove";
        removeBtn.addEventListener("click", function () {
          dashboardState.vendors = dashboardState.vendors.filter(function (v) {
            return v.id !== vendor.id;
          });
          writeDashboardState(dashboardState);
          renderAll();
        });

        controls.appendChild(select);
        controls.appendChild(removeBtn);
        li.appendChild(info);
        li.appendChild(controls);
        vendorListEl.appendChild(li);
      });
    }

    function renderMoodboardSync() {
      moodboard = readMoodboardIds();
      var totalCount = moodboard.savedIds.length + moodboard.customPins.length;
      syncMoodboardCount.textContent = String(totalCount);
      syncMoodboardSubtitle.textContent =
        moodboard.savedIds.length + " curated looks · " + moodboard.customPins.length + " custom inspiration notes";

      dashHarmonyStrip.innerHTML = "";
      var seenSwatches = {};
      moodboard.savedIds.forEach(function (id) {
        var look = CURATED_LOOKS[id];
        if (!look) {
          return;
        }
        look.swatches.forEach(function (sw) {
          if (!seenSwatches[sw.hex]) {
            seenSwatches[sw.hex] = true;
            var pill = document.createElement("span");
            pill.className = "harmony-swatch";
            var dot = document.createElement("span");
            dot.className = "harmony-swatch-dot";
            dot.style.backgroundColor = sw.hex;
            var txt = document.createElement("span");
            txt.textContent = sw.name;
            pill.appendChild(dot);
            pill.appendChild(txt);
            dashHarmonyStrip.appendChild(pill);
          }
        });
      });

      if (Object.keys(seenSwatches).length === 0) {
        dashHarmonyStrip.innerHTML = '<span class="field-hint">Save looks in Inspiration Gallery to build your live palette strip.</span>';
      }

      syncedLooksGrid.innerHTML = "";
      moodboardEmptyState.hidden = moodboard.savedIds.length > 0;

      moodboard.savedIds.forEach(function (id) {
        var look = CURATED_LOOKS[id];
        if (!look) {
          return;
        }
        var card = document.createElement("article");
        card.className = "synced-look-card";

        var media = document.createElement("div");
        media.className = "synced-look-media";
        var img = document.createElement("img");
        img.src = look.image;
        img.alt = look.title;
        img.width = 280;
        img.height = 150;
        media.appendChild(img);

        var body = document.createElement("div");
        body.className = "synced-look-body";
        var tag = document.createElement("span");
        tag.className = "gallery-tag";
        tag.textContent = look.categoryLabel + (SHARED_CORE_LOOK_IDS[id] ? " · Synced w/ Home" : "");
        var h4 = document.createElement("h4");
        h4.textContent = look.title;
        var p = document.createElement("p");
        p.textContent = look.description;

        var footer = document.createElement("div");
        footer.className = "synced-look-footer";
        var link = document.createElement("a");
        link.className = "text-link";
        link.href = "../Hunain%20Hammad%202/index.html";
        link.textContent = "View in Gallery";

        var rmBtn = document.createElement("button");
        rmBtn.type = "button";
        rmBtn.className = "item-remove-btn";
        rmBtn.textContent = "Remove";
        rmBtn.addEventListener("click", function () {
          removeLookFromMoodboard(id);
          renderAll();
        });

        footer.appendChild(link);
        footer.appendChild(rmBtn);

        body.appendChild(tag);
        body.appendChild(h4);
        body.appendChild(p);
        body.appendChild(footer);

        card.appendChild(media);
        card.appendChild(body);
        syncedLooksGrid.appendChild(card);
      });
    }

    function renderKpisAndReadiness() {
      var metrics = computeReadinessMetrics(profile, checklistIds, dashboardState, moodboard);
      var targetBudget =
        profile && Number(profile.estimatedBudget) > 0
          ? Number(profile.estimatedBudget)
          : DEFAULT_BUDGET_BENCHMARK;

      if (profile && profile.weddingDate) {
        var days = computeDaysRemaining(profile.weddingDate);
        if (days === 0) {
          kpiCountdown.textContent = "Today!";
        } else if (days > 0) {
          kpiCountdown.textContent = days + "d";
        } else {
          kpiCountdown.textContent = "Past";
        }
        kpiDateSub.textContent = profile.weddingDate + " · " + profile.city;
      } else {
        kpiCountdown.textContent = "--";
        kpiDateSub.textContent = "Set wedding date";
      }

      kpiReadiness.textContent = metrics.overall + "%";
      kpiReadinessSub.textContent = checklistIds.length + " of " + CORE_CHECKLIST_IDS.length + " core steps";

      kpiBudgetCommitted.textContent = formatCurrency(metrics.totalCommitted);
      kpiBudgetSub.textContent = "of " + formatCurrency(targetBudget) + " target";

      var totalMood = moodboard.savedIds.length + moodboard.customPins.length;
      kpiMoodboardCount.textContent = String(totalMood);
      kpiMoodboardSub.textContent = moodboard.savedIds.length + " looks · " + moodboard.customPins.length + " notes";

      if (statusText) {
        statusText.textContent =
          (profile ? profile.coupleNames + " · " : "Ready to plan · ") +
          metrics.overall + "% readiness · " +
          formatCurrency(metrics.totalCommitted) + " committed · " +
          totalMood + " moodboard items.";
      }

      readinessBadge.textContent = metrics.stageLabel;
      overallReadinessLabel.textContent = metrics.overall + "%";
      overallReadinessFill.style.width = metrics.overall + "%";
      overallReadinessBar.setAttribute("aria-valuenow", String(metrics.overall));

      document.getElementById("meter-profile-val").textContent = metrics.profileScore + "%";
      document.getElementById("meter-profile-fill").style.width = metrics.profileScore + "%";
      document.getElementById("meter-tasks-val").textContent = metrics.tasksScore + "%";
      document.getElementById("meter-tasks-fill").style.width = metrics.tasksScore + "%";
      document.getElementById("meter-budget-val").textContent = metrics.budgetScore + "%";
      document.getElementById("meter-budget-fill").style.width = metrics.budgetScore + "%";
      document.getElementById("meter-moodboard-val").textContent = metrics.moodboardScore + "%";
      document.getElementById("meter-moodboard-fill").style.width = metrics.moodboardScore + "%";

      recommendedStepsList.innerHTML = "";
      var recs = [];
      if (!profile) {
        recs.push('Save your couple profile & target date in "Edit Profile" above.');
      }
      if (checklistIds.length < CORE_CHECKLIST_IDS.length) {
        recs.push("Check off your remaining core 5-step checklist items.");
      }
      if (metrics.totalCommitted === 0) {
        recs.push("Log your first category allocation in Budget Pulse.");
      }
      if (dashboardState.vendors.filter(function (v) { return v.status === "Booked"; }).length === 0) {
        recs.push("Mark a shortlisted venue or florist as Booked once confirmed.");
      }
      if (totalMood < 2) {
        recs.push("Save floral & ceremony looks in Inspiration Gallery (Page 2).");
      }
      if (recs.length === 0) {
        recs.push("All core pillars are active! Export a JSON backup or print your summary.");
      }
      recs.slice(0, 4).forEach(function (txt) {
        var li = document.createElement("li");
        li.textContent = txt;
        recommendedStepsList.appendChild(li);
      });
    }

    function renderAll() {
      renderProfileOverview();
      renderCoreChecklist();
      renderTasks();
      renderBudgetPulse();
      renderVendors();
      renderMoodboardSync();
      renderKpisAndReadiness();
    }

    // Profile Editor Listeners
    if (toggleEditBtn) {
      toggleEditBtn.addEventListener("click", function () {
        toggleProfileEditor(profileForm.hidden);
      });
    }
    if (cancelEditBtn) {
      cancelEditBtn.addEventListener("click", function () {
        toggleProfileEditor(false);
      });
    }

    Object.keys(profileFields).forEach(function (key) {
      var el = profileFields[key];
      if (!el) {
        return;
      }
      var evt = el.tagName === "SELECT" ? "change" : "input";
      el.addEventListener(evt, function () {
        el.removeAttribute("aria-invalid");
        if (profileErrors[key]) {
          profileErrors[key].textContent = "";
          profileErrors[key].hidden = true;
        }
        if (key === "notes") {
          updateProfileNotesCounter();
        }
      });
    });

    profilePriorityBoxes.forEach(function (box) {
      box.addEventListener("change", function () {
        if (profilePrioritiesFieldset) {
          profilePrioritiesFieldset.removeAttribute("aria-invalid");
        }
        if (profileErrors.selected) {
          profileErrors.selected.textContent = "";
          profileErrors.selected.hidden = true;
        }
      });
    });

    if (profileForm) {
      profileForm.addEventListener("submit", function (event) {
        event.preventDefault();
        clearProfileErrors();

        var input = {
          coupleNames: profileFields.coupleNames.value,
          weddingDate: profileFields.weddingDate.value,
          city: profileFields.city.value,
          themeStyle: profileFields.themeStyle.value,
          guestEstimate: profileFields.guestEstimate.value === "" ? NaN : Number(profileFields.guestEstimate.value),
          estimatedBudget: profileFields.estimatedBudget.value === "" ? NaN : Number(profileFields.estimatedBudget.value),
          selected: profilePriorityBoxes.filter(function (b) { return b.checked; }).map(function (b) { return b.value; }),
          notes: profileFields.notes.value
        };

        var result = validateProfileInput(input);
        if (!result.valid) {
          var firstInvalid = null;
          Object.keys(result.errors).forEach(function (key) {
            if (profileErrors[key]) {
              profileErrors[key].textContent = result.errors[key];
              profileErrors[key].hidden = false;
            }
            if (key === "selected") {
              if (profilePrioritiesFieldset) {
                profilePrioritiesFieldset.setAttribute("aria-invalid", "true");
              }
              if (!firstInvalid && profilePriorityBoxes[0]) {
                firstInvalid = profilePriorityBoxes[0];
              }
            } else if (profileFields[key]) {
              profileFields[key].setAttribute("aria-invalid", "true");
              if (!firstInvalid) {
                firstInvalid = profileFields[key];
              }
            }
          });
          if (firstInvalid) {
            firstInvalid.focus();
          }
          showFeedback(profileFeedback, "Please fix the highlighted profile fields.", false);
          return;
        }

        result.data.updatedAt = new Date().toISOString();
        safeWriteJSON(HOMEPAGE_KEY, result.data);
        profile = result.data;
        toggleProfileEditor(false);
        renderAll();
        showFeedback(globalFeedback, "Saved wedding profile for " + profile.coupleNames + " across Page 1 & Dashboard.", true);
      });
    }

    // Core Checklist Listeners
    coreChecklistBoxes.forEach(function (box) {
      box.addEventListener("change", function () {
        checklistIds = coreChecklistBoxes
          .filter(function (item) { return item.checked; })
          .map(function (item) { return item.value; });
        writeChecklistIds(checklistIds);
        renderAll();
      });
    });

    // Task Filter & Form Listeners
    taskStatusButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        taskStatusFilter = btn.getAttribute("data-task-status") || "all";
        taskStatusButtons.forEach(function (b) {
          var active = b === btn;
          b.classList.toggle("is-selected", active);
          b.setAttribute("aria-pressed", String(active));
        });
        renderTasks();
      });
    });

    if (taskCategorySelect) {
      taskCategorySelect.addEventListener("change", function () {
        taskCategoryFilter = taskCategorySelect.value;
        renderTasks();
      });
    }

    if (resetTaskFiltersBtn) {
      resetTaskFiltersBtn.addEventListener("click", function () {
        taskStatusFilter = "all";
        taskCategoryFilter = "all";
        if (taskCategorySelect) {
          taskCategorySelect.value = "all";
        }
        taskStatusButtons.forEach(function (b) {
          var isAll = b.getAttribute("data-task-status") === "all";
          b.classList.toggle("is-selected", isAll);
          b.setAttribute("aria-pressed", String(isAll));
        });
        renderTasks();
      });
    }

    function clearTaskErrors() {
      [
        [taskTitleInput, taskTitleError],
        [taskCategoryInput, taskCategoryError],
        [taskTimeframeInput, taskTimeframeError]
      ].forEach(function (pair) {
        if (pair[0]) {
          pair[0].removeAttribute("aria-invalid");
        }
        if (pair[1]) {
          pair[1].textContent = "";
          pair[1].hidden = true;
        }
      });
    }

    if (taskForm) {
      [
        [taskTitleInput, taskTitleError, "input"],
        [taskCategoryInput, taskCategoryError, "change"],
        [taskTimeframeInput, taskTimeframeError, "change"]
      ].forEach(function (entry) {
        if (entry[0]) {
          entry[0].addEventListener(entry[2], function () {
            entry[0].removeAttribute("aria-invalid");
            if (entry[1]) {
              entry[1].textContent = "";
              entry[1].hidden = true;
            }
          });
        }
      });

      taskForm.addEventListener("submit", function (event) {
        event.preventDefault();
        clearTaskErrors();
        var title = taskTitleInput.value.trim();
        var cat = taskCategoryInput.value;
        var timeframe = taskTimeframeInput.value;
        var firstInvalid = null;

        if (title.length < 3 || title.length > 80) {
          taskTitleError.textContent = "Enter a task title between 3 and 80 characters.";
          taskTitleError.hidden = false;
          taskTitleInput.setAttribute("aria-invalid", "true");
          firstInvalid = taskTitleInput;
        }
        if (!cat) {
          taskCategoryError.textContent = "Please choose a task category.";
          taskCategoryError.hidden = false;
          taskCategoryInput.setAttribute("aria-invalid", "true");
          if (!firstInvalid) {
            firstInvalid = taskCategoryInput;
          }
        }
        if (!timeframe) {
          taskTimeframeError.textContent = "Please choose a target timeframe.";
          taskTimeframeError.hidden = false;
          taskTimeframeInput.setAttribute("aria-invalid", "true");
          if (!firstInvalid) {
            firstInvalid = taskTimeframeInput;
          }
        }

        if (firstInvalid) {
          firstInvalid.focus();
          showFeedback(taskFeedback, "Please complete the highlighted task fields.", false);
          return;
        }

        dashboardState.tasks.unshift({
          id: "task-" + Date.now(),
          title: title,
          category: cat,
          timeframe: timeframe,
          done: false
        });
        writeDashboardState(dashboardState);
        taskForm.reset();
        renderAll();
        showFeedback(taskFeedback, 'Added "' + title + '" to your milestone tracker.', true);
      });
    }

    if (resetTaskFormBtn && taskForm) {
      resetTaskFormBtn.addEventListener("click", function () {
        clearTaskErrors();
        taskForm.reset();
        if (taskFeedback) {
          taskFeedback.hidden = true;
        }
      });
    }

    // Budget Form Listener
    if (budgetUpdateForm) {
      budgetAmountInput.addEventListener("input", function () {
        budgetAmountInput.removeAttribute("aria-invalid");
        budgetAmountError.textContent = "";
        budgetAmountError.hidden = true;
      });

      budgetUpdateForm.addEventListener("submit", function (event) {
        event.preventDefault();
        var catId = budgetCatSelect.value;
        var rawAmt = budgetAmountInput.value.trim();
        var amt = rawAmt === "" ? NaN : Number(rawAmt);

        if (!Number.isFinite(amt) || amt < 0 || amt > 5000000) {
          budgetAmountError.textContent = "Enter a valid dollar amount from 0 to 5,000,000.";
          budgetAmountError.hidden = false;
          budgetAmountInput.setAttribute("aria-invalid", "true");
          budgetAmountInput.focus();
          showFeedback(budgetFeedback, "Please enter a valid committed amount.", false);
          return;
        }

        dashboardState.budgetSpent[catId] = Math.round(amt);
        writeDashboardState(dashboardState);
        budgetAmountInput.value = "";
        renderAll();
        showFeedback(budgetFeedback, "Updated category spend to " + formatCurrency(amt) + ".", true);
      });
    }

    // Vendor Form Listener
    if (vendorForm) {
      [
        [vendorNameInput, vendorNameError, "input"],
        [vendorRoleInput, vendorRoleError, "change"],
        [vendorQuoteInput, vendorQuoteError, "input"]
      ].forEach(function (entry) {
        if (entry[0]) {
          entry[0].addEventListener(entry[2], function () {
            entry[0].removeAttribute("aria-invalid");
            if (entry[1]) {
              entry[1].textContent = "";
              entry[1].hidden = true;
            }
          });
        }
      });

      vendorForm.addEventListener("submit", function (event) {
        event.preventDefault();
        var name = vendorNameInput.value.trim();
        var role = vendorRoleInput.value;
        var status = vendorStatusInput.value || "Researching";
        var rawQuote = vendorQuoteInput.value.trim();
        var quote = rawQuote === "" ? 0 : Number(rawQuote);
        var firstInvalid = null;

        if (name.length < 2 || name.length > 60) {
          vendorNameError.textContent = "Enter a vendor or venue name between 2 and 60 characters.";
          vendorNameError.hidden = false;
          vendorNameInput.setAttribute("aria-invalid", "true");
          firstInvalid = vendorNameInput;
        }
        if (!role) {
          vendorRoleError.textContent = "Please select a service type.";
          vendorRoleError.hidden = false;
          vendorRoleInput.setAttribute("aria-invalid", "true");
          if (!firstInvalid) {
            firstInvalid = vendorRoleInput;
          }
        }
        if (rawQuote !== "" && (!Number.isFinite(quote) || quote < 0 || quote > 5000000)) {
          vendorQuoteError.textContent = "Quote must be 0 or greater (up to 5,000,000).";
          vendorQuoteError.hidden = false;
          vendorQuoteInput.setAttribute("aria-invalid", "true");
          if (!firstInvalid) {
            firstInvalid = vendorQuoteInput;
          }
        }

        if (firstInvalid) {
          firstInvalid.focus();
          showFeedback(vendorFeedback, "Please fix the highlighted vendor fields.", false);
          return;
        }

        dashboardState.vendors.unshift({
          id: "vendor-" + Date.now(),
          name: name,
          role: role,
          status: status,
          quote: Math.round(quote)
        });
        writeDashboardState(dashboardState);
        vendorForm.reset();
        renderAll();
        showFeedback(vendorFeedback, 'Added "' + name + '" to your vendor tracker.', true);
      });
    }

    // Top Hero Actions
    if (loadSampleBtn) {
      loadSampleBtn.addEventListener("click", function () {
        var sampleProf = Object.assign({}, SAMPLE_PROFILE, { updatedAt: new Date().toISOString() });
        safeWriteJSON(HOMEPAGE_KEY, sampleProf);
        profile = sampleProf;

        checklistIds = ["set-budget", "pick-traditions", "shortlist-venues", "save-florals"];
        writeChecklistIds(checklistIds);

        dashboardState = {
          tasks: SAMPLE_DASHBOARD.tasks.map(function (t) { return Object.assign({}, t); }),
          budgetSpent: Object.assign({}, SAMPLE_DASHBOARD.budgetSpent),
          vendors: SAMPLE_DASHBOARD.vendors.map(function (v) { return Object.assign({}, v); })
        };
        writeDashboardState(dashboardState);

        var existingPage2 = safeReadJSON(PAGE2_GALLERY_KEY);
        if (!existingPage2 || !Array.isArray(existingPage2.savedIds) || existingPage2.savedIds.length === 0) {
          safeWriteJSON(SHARED_GALLERY_KEY, {
            activeFilter: "floral-decor",
            selected: ["rose-decor", "peony-arch", "garden-pavilion"]
          });
          safeWriteJSON(PAGE2_GALLERY_KEY, {
            savedIds: ["rose-decor", "peony-arch", "garden-pavilion", "blush-ivory-palette"],
            customPins: [
              {
                id: "sample-pin-1",
                title: "Blush silk ribbon bouquet wrap",
                category: "floral-decor",
                tone: "blush-rose",
                note: "Trailing hand-dyed silk ribbons around ivory peonies."
              }
            ],
            activeCategory: "all",
            activeTone: "all",
            updatedAt: new Date().toISOString()
          });
        }

        toggleProfileEditor(false);
        renderAll();
        showFeedback(globalFeedback, "Loaded illustrative sample wedding plan across profile, checklist, budget, vendors, and moodboard.", true);
      });
    }

    if (exportPlanBtn) {
      exportPlanBtn.addEventListener("click", function () {
        var exportPayload = {
          exportedAt: new Date().toISOString(),
          profile: profile,
          checklist: checklistIds,
          dashboard: dashboardState,
          moodboard: readMoodboardIds()
        };
        try {
          var blob = new Blob([JSON.stringify(exportPayload, null, 2)], { type: "application/json" });
          var url = URL.createObjectURL(blob);
          var link = document.createElement("a");
          link.href = url;
          link.download = "petal-and-promise-wedding-plan.json";
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          URL.revokeObjectURL(url);
          showFeedback(globalFeedback, "Downloaded wedding plan snapshot as petal-and-promise-wedding-plan.json.", true);
        } catch (err) {
          showFeedback(globalFeedback, "Could not export JSON in this browser context.", false);
        }
      });
    }

    if (printBtn) {
      printBtn.addEventListener("click", function () {
        if (typeof global.print === "function") {
          global.print();
        }
      });
    }

    if (clearDashboardBtn) {
      clearDashboardBtn.addEventListener("click", function () {
        dashboardState = createEmptyDashboardState();
        writeDashboardState(dashboardState);
        renderAll();
        showFeedback(globalFeedback, "Cleared Dashboard tasks, budget spend, and vendor shortlist (Home profile & moodboard kept intact).", true);
      });
    }

    // Cross-tab live sync
    global.addEventListener("storage", function () {
      profile = safeReadJSON(HOMEPAGE_KEY);
      checklistIds = readChecklistIds();
      dashboardState = readDashboardState();
      renderAll();
    });

    renderAll();
  }

  function init() {
    initNavigation();
    initDirectoryFilters();
    if (document.getElementById("dashboard-hero")) {
      initDashboardPage();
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
    HOMEPAGE_KEY: HOMEPAGE_KEY,
    SHARED_GALLERY_KEY: SHARED_GALLERY_KEY,
    PAGE2_GALLERY_KEY: PAGE2_GALLERY_KEY,
    CHECKLIST_KEY: CHECKLIST_KEY,
    DASHBOARD_KEY: DASHBOARD_KEY,
    validateProfileInput: validateProfileInput,
    readDashboardState: readDashboardState,
    writeDashboardState: writeDashboardState,
    computeReadinessMetrics: computeReadinessMetrics,
    computeDaysRemaining: computeDaysRemaining
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = exported;
  } else {
    global.PetalPromiseDashboard = exported;
  }
})(typeof window !== "undefined" ? window : globalThis);
