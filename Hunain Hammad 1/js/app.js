(function (global) {
  "use strict";

  var STORAGE_KEY = "petalPromiseHomepage";
  var GALLERY_STORAGE_KEY = "petalPromiseGallery";
  var CHECKLIST_STORAGE_KEY = "petalPromiseChecklist";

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

  var GALLERY_FILTER_LABELS = {
    "floral-decor": "Floral decor",
    "all": "All Inspiration",
    "ceremony": "Ceremony",
    "venues": "Venues & Lighting"
  };

  var INSPIRATION_ITEMS = {
    "rose-decor": { id: "rose-decor", label: "Rose decor", category: "floral-decor", buttonText: "Save Rose" },
    "lily-decor": { id: "lily-decor", label: "Lily decor", category: "floral-decor", buttonText: "Save Lily" },
    "peony-arch": { id: "peony-arch", label: "Peony arch", category: "floral-decor", buttonText: "Save Peony Arch" },
    "lantern-aisle": { id: "lantern-aisle", label: "Lantern aisle", category: "ceremony", buttonText: "Save Lantern Aisle" },
    "garden-pavilion": { id: "garden-pavilion", label: "Garden pavilion", category: "venues", buttonText: "Save Pavilion" }
  };

  var ILLUSTRATIVE_SAMPLE = {
    coupleNames: "Amina & Zain",
    weddingDate: "2027-05-15",
    city: "Lahore",
    themeStyle: "garden-romantic",
    guestEstimate: 180,
    estimatedBudget: 28000,
    selected: ["budget-planning", "traditions", "venues"],
    notes: "Afternoon garden nikah with blush peonies followed by a candlelight courtyard dinner."
  };

  function getTodayISO(referenceDate) {
    var now = referenceDate ? new Date(referenceDate) : new Date();
    var year = now.getFullYear();
    var month = String(now.getMonth() + 1).padStart(2, "0");
    var day = String(now.getDate()).padStart(2, "0");
    return year + "-" + month + "-" + day;
  }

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

  function createEmptyListItem(message) {
    var li = document.createElement("li");
    li.className = "priority-empty";
    li.textContent = message;
    return li;
  }

  /**
   * Validates wedding profile fields plus the selected[] priority array.
   */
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
      var parsedDate = new Date(weddingDate + "T00:00:00Z");
      var parts = weddingDate.split("-");
      var validCalendarDate =
        !Number.isNaN(parsedDate.getTime()) &&
        parsedDate.getUTCFullYear() === Number(parts[0]) &&
        parsedDate.getUTCMonth() + 1 === Number(parts[1]) &&
        parsedDate.getUTCDate() === Number(parts[2]);

      if (!validCalendarDate) {
        errors.weddingDate = "Please enter a valid calendar date.";
      } else if (weddingDate < todayISO) {
        errors.weddingDate = "Wedding date must be today (" + todayISO + ") or in the future.";
      } else if (Number(parts[0]) > 2100) {
        errors.weddingDate = "Please choose a wedding year of 2100 or earlier.";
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
      errors.estimatedBudget = "Estimated total budget must be between $500 and $5,000,000.";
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

  function readSavedProfile(storage) {
    var parsed = safeReadJSON(STORAGE_KEY, storage);
    if (!parsed || typeof parsed !== "object") {
      return null;
    }
    if (!Array.isArray(parsed.selected)) {
      parsed.selected = [];
    }
    return parsed;
  }

  function writeSavedProfile(profile, storage) {
    var payload = {
      coupleNames: profile.coupleNames,
      weddingDate: profile.weddingDate,
      city: profile.city,
      themeStyle: profile.themeStyle,
      guestEstimate: profile.guestEstimate,
      estimatedBudget: profile.estimatedBudget,
      selected: Array.isArray(profile.selected) ? profile.selected.slice() : [],
      notes: profile.notes || "",
      updatedAt: new Date().toISOString()
    };
    return safeWriteJSON(STORAGE_KEY, payload, storage) ? payload : false;
  }

  function clearSavedProfile(storage) {
    var store = storage || (typeof global.localStorage !== "undefined" ? global.localStorage : null);
    if (!store) {
      return false;
    }
    try {
      store.removeItem(STORAGE_KEY);
      return true;
    } catch (err) {
      return false;
    }
  }

  function readGalleryState(storage) {
    var parsed = safeReadJSON(GALLERY_STORAGE_KEY, storage);
    var activeFilter = parsed && Object.prototype.hasOwnProperty.call(GALLERY_FILTER_LABELS, parsed.activeFilter)
      ? parsed.activeFilter
      : "floral-decor";
    var selected = parsed && Array.isArray(parsed.selected)
      ? parsed.selected.filter(function (id) {
          return Object.prototype.hasOwnProperty.call(INSPIRATION_ITEMS, id);
        })
      : [];
    return { activeFilter: activeFilter, selected: selected };
  }

  function writeGalleryState(state, storage) {
    var payload = {
      activeFilter: state.activeFilter || "floral-decor",
      selected: Array.isArray(state.selected) ? state.selected.slice() : []
    };
    return safeWriteJSON(GALLERY_STORAGE_KEY, payload, storage) ? payload : false;
  }

  function readChecklistState(storage) {
    var parsed = safeReadJSON(CHECKLIST_STORAGE_KEY, storage);
    var selected = parsed && Array.isArray(parsed.selected) ? parsed.selected : [];
    return { selected: selected };
  }

  function writeChecklistState(selectedIds, storage) {
    return safeWriteJSON(CHECKLIST_STORAGE_KEY, { selected: selectedIds.slice() }, storage);
  }

  function formatCurrency(amount) {
    return "$" + Number(amount).toLocaleString("en-US", { maximumFractionDigits: 0 });
  }

  function computeCountdownText(weddingDateISO, referenceDate) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(weddingDateISO || "")) {
      return "Date not set";
    }
    var todayStr = getTodayISO(referenceDate);
    var start = new Date(todayStr + "T00:00:00Z");
    var target = new Date(weddingDateISO + "T00:00:00Z");
    var diffDays = Math.round((target.getTime() - start.getTime()) / 86400000);
    if (diffDays === 0) {
      return weddingDateISO + " (Today!)";
    }
    if (diffDays > 0) {
      return weddingDateISO + " (" + diffDays + " days away)";
    }
    return weddingDateISO + " (Past date)";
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

  function initDirectoryFilters() {
    var filterButtons = document.querySelectorAll("#directory .filter-chip");
    var cards = document.querySelectorAll("#directory-grid .directory-card");
    var searchInput = document.getElementById("directory-search");
    var statusRegion = document.getElementById("directory-filter-status");
    var emptyState = document.getElementById("directory-empty");
    var resetBtn = document.getElementById("reset-directory-btn");
    if (!filterButtons.length || !cards.length) {
      return;
    }

    var activeStage = "all";

    function applyDirectoryFilters() {
      var query = searchInput ? searchInput.value.trim().toLowerCase() : "";
      var visibleCount = 0;

      cards.forEach(function (card) {
        var category = card.getAttribute("data-category");
        var matchesStage = activeStage === "all" || category === activeStage;
        var matchesQuery = !query || card.textContent.toLowerCase().indexOf(query) !== -1;
        var show = matchesStage && matchesQuery;
        card.hidden = !show;
        if (show) {
          visibleCount += 1;
        }
      });

      if (emptyState) {
        emptyState.hidden = visibleCount > 0;
      }

      if (statusRegion) {
        statusRegion.textContent = "Showing " + visibleCount + " of " + cards.length + " planner pages.";
      }
    }

    filterButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        activeStage = button.getAttribute("data-filter") || "all";
        filterButtons.forEach(function (btn) {
          var isMatch = btn === button;
          btn.classList.toggle("is-selected", isMatch);
          btn.setAttribute("aria-pressed", String(isMatch));
        });
        applyDirectoryFilters();
      });
    });

    if (searchInput) {
      searchInput.addEventListener("input", applyDirectoryFilters);
    }

    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        activeStage = "all";
        if (searchInput) {
          searchInput.value = "";
        }
        filterButtons.forEach(function (btn) {
          var isAll = btn.getAttribute("data-filter") === "all";
          btn.classList.toggle("is-selected", isAll);
          btn.setAttribute("aria-pressed", String(isAll));
        });
        applyDirectoryFilters();
      });
    }
  }

  function initPlannerAndDashboard() {
    var form = document.getElementById("wedding-profile-form");
    var galleryFilterButtons = document.querySelectorAll("[data-gallery-filter]");
    var galleryCards = document.querySelectorAll("#gallery-grid .gallery-card");
    var galleryActiveFilterLabel = document.getElementById("gallery-active-filter-label");
    var galleryStatusEl = document.getElementById("gallery-status");
    var gallerySaveButtons = document.querySelectorAll(".gallery-save-btn");

    var savedInspirationList = document.getElementById("saved-inspiration-list");
    var clearInspirationBtn = document.getElementById("clear-inspiration-btn");
    var checklistInputs = Array.prototype.slice.call(document.querySelectorAll('#checklist-items input[name="checklist"]'));
    var checklistLabel = document.getElementById("checklist-progress-label");
    var checklistProgressbar = document.getElementById("checklist-progressbar");
    var checklistFill = document.getElementById("checklist-progress-fill");
    var heroStatusEl = document.getElementById("hero-status-text");
    var ctaDashboardMeta = document.getElementById("cta-dashboard-meta");

    var galleryState = readGalleryState();
    var checklistState = readChecklistState();
    var savedProfile = readSavedProfile();

    function updateHeroAndCtaMeta() {
      var savedCount = galleryState.selected.length;
      var totalTasks = checklistInputs.length || 5;
      var doneCount = checklistState.selected.length;
      var pct = Math.round((doneCount / totalTasks) * 100);

      if (ctaDashboardMeta) {
        ctaDashboardMeta.textContent =
          savedCount + " saved " + (savedCount === 1 ? "item" : "items") + " · " + pct + "% checklist done";
      }

      if (heroStatusEl) {
        if (savedProfile) {
          heroStatusEl.textContent =
            "Saved: " + savedProfile.coupleNames + " (" + computeCountdownText(savedProfile.weddingDate) + ") · " +
            savedCount + " saved inspiration · " + pct + "% checklist complete.";
        } else {
          heroStatusEl.textContent =
            "Illustrative preview ready — " + savedCount + " saved inspiration · " + pct + "% checklist complete.";
        }
      }
    }

    function applyGalleryFilter(filterKey, announce) {
      galleryState.activeFilter = Object.prototype.hasOwnProperty.call(GALLERY_FILTER_LABELS, filterKey)
        ? filterKey
        : "floral-decor";
      var visibleCount = 0;

      galleryFilterButtons.forEach(function (btn) {
        var isMatch = btn.getAttribute("data-gallery-filter") === galleryState.activeFilter;
        btn.classList.toggle("is-selected", isMatch);
        btn.setAttribute("aria-pressed", String(isMatch));
      });

      galleryCards.forEach(function (card) {
        var category = card.getAttribute("data-gallery-category");
        var show = galleryState.activeFilter === "all" || category === galleryState.activeFilter;
        card.hidden = !show;
        if (show) {
          visibleCount += 1;
        }
      });

      if (galleryActiveFilterLabel) {
        galleryActiveFilterLabel.textContent = GALLERY_FILTER_LABELS[galleryState.activeFilter];
      }
      if (announce && galleryStatusEl) {
        galleryStatusEl.textContent =
          "Filtered inspiration gallery to " + GALLERY_FILTER_LABELS[galleryState.activeFilter] +
          " (" + visibleCount + " items).";
      }
      writeGalleryState(galleryState);
    }

    function renderSavedInspiration() {
      var selectedSet = new Set(galleryState.selected);

      gallerySaveButtons.forEach(function (btn) {
        var id = btn.getAttribute("data-inspiration-id");
        var meta = INSPIRATION_ITEMS[id];
        if (!meta) {
          return;
        }
        var isSaved = selectedSet.has(id);
        btn.classList.toggle("is-saved", isSaved);
        btn.setAttribute("aria-pressed", String(isSaved));
        btn.textContent = isSaved ? "Saved " + meta.label + " ✓" : meta.buttonText;
      });

      if (savedInspirationList) {
        savedInspirationList.innerHTML = "";
        if (galleryState.selected.length === 0) {
          savedInspirationList.appendChild(createEmptyListItem('No inspiration saved yet. Try "Save Rose" above.'));
        } else {
          galleryState.selected.forEach(function (id) {
            var item = INSPIRATION_ITEMS[id];
            if (!item) {
              return;
            }
            var li = document.createElement("li");
            var textSpan = document.createElement("span");
            textSpan.textContent = item.label;
            var removeBtn = document.createElement("button");
            removeBtn.type = "button";
            removeBtn.className = "remove-saved-btn";
            removeBtn.setAttribute("aria-label", "Remove " + item.label);
            removeBtn.textContent = "×";
            removeBtn.addEventListener("click", function () {
              galleryState.selected = galleryState.selected.filter(function (entry) {
                return entry !== id;
              });
              writeGalleryState(galleryState);
              renderSavedInspiration();
              updateHeroAndCtaMeta();
            });
            li.appendChild(textSpan);
            li.appendChild(removeBtn);
            savedInspirationList.appendChild(li);
          });
        }
      }

      if (clearInspirationBtn) {
        clearInspirationBtn.hidden = galleryState.selected.length === 0;
      }
    }

    function renderChecklistProgress() {
      var selectedSet = new Set(checklistState.selected);
      var total = checklistInputs.length || 5;
      var done = 0;

      checklistInputs.forEach(function (box) {
        var checked = selectedSet.has(box.value);
        box.checked = checked;
        if (checked) {
          done += 1;
        }
      });

      var pct = Math.round((done / total) * 100);
      if (checklistLabel) {
        checklistLabel.textContent = done + " of " + total + " complete (" + pct + "%)";
      }
      if (checklistProgressbar) {
        checklistProgressbar.setAttribute("aria-valuenow", String(pct));
      }
      if (checklistFill) {
        checklistFill.style.width = pct + "%";
      }
    }

    galleryFilterButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        applyGalleryFilter(button.getAttribute("data-gallery-filter"), true);
      });
    });

    gallerySaveButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        var id = button.getAttribute("data-inspiration-id");
        var exists = galleryState.selected.indexOf(id) !== -1;
        if (exists) {
          galleryState.selected = galleryState.selected.filter(function (entry) {
            return entry !== id;
          });
        } else {
          galleryState.selected.push(id);
        }
        writeGalleryState(galleryState);
        renderSavedInspiration();
        updateHeroAndCtaMeta();
        if (galleryStatusEl) {
          var label = INSPIRATION_ITEMS[id] ? INSPIRATION_ITEMS[id].label : id;
          galleryStatusEl.textContent = exists
            ? "Removed " + label + " from My Wedding."
            : "Saved " + label + " to My Wedding.";
        }
      });
    });

    if (clearInspirationBtn) {
      clearInspirationBtn.addEventListener("click", function () {
        galleryState.selected = [];
        writeGalleryState(galleryState);
        renderSavedInspiration();
        updateHeroAndCtaMeta();
      });
    }

    checklistInputs.forEach(function (box) {
      box.addEventListener("change", function () {
        checklistState.selected = checklistInputs
          .filter(function (item) {
            return item.checked;
          })
          .map(function (item) {
            return item.value;
          });
        writeChecklistState(checklistState.selected);
        renderChecklistProgress();
        updateHeroAndCtaMeta();
      });
    });

    applyGalleryFilter(galleryState.activeFilter, false);
    renderSavedInspiration();
    renderChecklistProgress();

    if (!form) {
      updateHeroAndCtaMeta();
      return;
    }

    var fields = {
      coupleNames: document.getElementById("couple-names"),
      weddingDate: document.getElementById("wedding-date"),
      city: document.getElementById("wedding-city"),
      themeStyle: document.getElementById("theme-style"),
      guestEstimate: document.getElementById("guest-estimate"),
      estimatedBudget: document.getElementById("estimated-budget"),
      notes: document.getElementById("planner-notes")
    };

    var errorEls = {
      coupleNames: document.getElementById("couple-names-error"),
      weddingDate: document.getElementById("wedding-date-error"),
      city: document.getElementById("wedding-city-error"),
      themeStyle: document.getElementById("theme-style-error"),
      guestEstimate: document.getElementById("guest-estimate-error"),
      estimatedBudget: document.getElementById("estimated-budget-error"),
      selected: document.getElementById("priorities-error"),
      notes: document.getElementById("planner-notes-error")
    };

    var prioritiesFieldset = form.querySelector(".checkbox-fieldset");
    var checkboxes = Array.prototype.slice.call(form.querySelectorAll('input[name="priorities"]'));
    var feedbackEl = document.getElementById("form-feedback");
    var loadSampleBtn = document.getElementById("load-sample-btn");
    var resetBtn = document.getElementById("reset-profile-btn");
    var notesCharCount = document.getElementById("notes-char-count");

    var summaryEls = {
      budgetCardMeta: document.getElementById("budget-card-meta"),
      venuesCardMeta: document.getElementById("venues-card-meta"),
      couple: document.getElementById("summary-couple"),
      date: document.getElementById("summary-date"),
      location: document.getElementById("summary-location"),
      budget: document.getElementById("summary-budget"),
      perGuest: document.getElementById("summary-per-guest"),
      prioritiesList: document.getElementById("summary-priorities-list"),
      notes: document.getElementById("summary-notes"),
      updated: document.getElementById("summary-updated")
    };

    function updateNotesCounter() {
      if (notesCharCount && fields.notes) {
        notesCharCount.textContent = fields.notes.value.length + " / 300";
      }
    }

    function clearSingleError(key) {
      if (key === "selected") {
        if (prioritiesFieldset) {
          prioritiesFieldset.removeAttribute("aria-invalid");
        }
      } else if (fields[key]) {
        fields[key].removeAttribute("aria-invalid");
      }
      if (errorEls[key]) {
        errorEls[key].textContent = "";
        errorEls[key].hidden = true;
      }
    }

    function clearFieldErrors() {
      Object.keys(errorEls).forEach(clearSingleError);
    }

    function showFieldErrors(errors) {
      var firstInvalid = null;
      Object.keys(errors).forEach(function (key) {
        if (errorEls[key]) {
          errorEls[key].textContent = errors[key];
          errorEls[key].hidden = false;
        }
        if (key === "selected") {
          if (prioritiesFieldset) {
            prioritiesFieldset.setAttribute("aria-invalid", "true");
          }
          if (!firstInvalid && checkboxes[0]) {
            firstInvalid = checkboxes[0];
          }
        } else if (fields[key]) {
          fields[key].setAttribute("aria-invalid", "true");
          if (!firstInvalid) {
            firstInvalid = fields[key];
          }
        }
      });
      if (firstInvalid) {
        firstInvalid.focus();
      }
    }

    function setFeedback(message, isSuccess) {
      if (!feedbackEl) {
        return;
      }
      feedbackEl.textContent = message;
      feedbackEl.hidden = false;
      feedbackEl.classList.toggle("is-success", Boolean(isSuccess));
      feedbackEl.classList.toggle("is-error", !isSuccess);
    }

    function populateForm(profile) {
      fields.coupleNames.value = profile.coupleNames || "";
      fields.weddingDate.value = profile.weddingDate || "";
      fields.city.value = profile.city || "";
      fields.themeStyle.value = profile.themeStyle || "";
      fields.guestEstimate.value = profile.guestEstimate != null ? String(profile.guestEstimate) : "";
      fields.estimatedBudget.value = profile.estimatedBudget != null ? String(profile.estimatedBudget) : "";
      fields.notes.value = profile.notes || "";

      var selectedSet = new Set(Array.isArray(profile.selected) ? profile.selected : []);
      checkboxes.forEach(function (box) {
        box.checked = selectedSet.has(box.value);
      });
      updateNotesCounter();
    }

    function renderProfileSummary(profile) {
      savedProfile = profile;
      if (!profile) {
        summaryEls.budgetCardMeta.textContent = "Illustrative benchmark: $28,000 across 8 categories";
        summaryEls.venuesCardMeta.textContent = "Illustrative capacity: 150–220 seated guests";
        summaryEls.couple.textContent = "Not saved yet";
        summaryEls.date.textContent = "Choose a target date";
        summaryEls.location.textContent = "—";
        summaryEls.budget.textContent = "—";
        summaryEls.perGuest.textContent = "—";
        summaryEls.prioritiesList.innerHTML = "";
        summaryEls.prioritiesList.appendChild(createEmptyListItem("No modules selected yet."));
        summaryEls.notes.textContent = "Save the form to preview your personal celebration notes here.";
        summaryEls.updated.textContent =
          "Storage keys: " + STORAGE_KEY + ", " + GALLERY_STORAGE_KEY + ", " + CHECKLIST_STORAGE_KEY;
        updateHeroAndCtaMeta();
        return;
      }

      var perGuest = Math.round(Number(profile.estimatedBudget) / Math.max(1, Number(profile.guestEstimate)));
      var themeLabel = THEME_LABELS[profile.themeStyle] || profile.themeStyle;

      summaryEls.budgetCardMeta.textContent =
        "Your target: " + formatCurrency(profile.estimatedBudget) + " (" + formatCurrency(perGuest) + "/guest)";
      summaryEls.venuesCardMeta.textContent =
        "Your target: " + profile.guestEstimate + " guests in " + profile.city;

      summaryEls.couple.textContent = profile.coupleNames;
      summaryEls.date.textContent = computeCountdownText(profile.weddingDate);
      summaryEls.location.textContent = profile.city + " · " + themeLabel;
      summaryEls.budget.textContent =
        profile.guestEstimate + " guests · " + formatCurrency(profile.estimatedBudget);
      summaryEls.perGuest.textContent = formatCurrency(perGuest) + " per guest";

      summaryEls.prioritiesList.innerHTML = "";
      if (Array.isArray(profile.selected) && profile.selected.length > 0) {
        profile.selected.forEach(function (value) {
          var li = document.createElement("li");
          li.textContent = PRIORITY_LABELS[value] || value;
          summaryEls.prioritiesList.appendChild(li);
        });
      } else {
        summaryEls.prioritiesList.appendChild(createEmptyListItem("No modules selected yet."));
      }

      summaryEls.notes.textContent = profile.notes ? profile.notes : "No additional notes saved.";
      summaryEls.updated.textContent =
        "Storage key: " + STORAGE_KEY +
        (profile.updatedAt ? " · Last saved " + profile.updatedAt.slice(0, 10) : "");
      updateHeroAndCtaMeta();
    }

    function readFormValues() {
      return {
        coupleNames: fields.coupleNames.value,
        weddingDate: fields.weddingDate.value,
        city: fields.city.value,
        themeStyle: fields.themeStyle.value,
        guestEstimate: fields.guestEstimate.value === "" ? NaN : Number(fields.guestEstimate.value),
        estimatedBudget: fields.estimatedBudget.value === "" ? NaN : Number(fields.estimatedBudget.value),
        selected: checkboxes
          .filter(function (box) {
            return box.checked;
          })
          .map(function (box) {
            return box.value;
          }),
        notes: fields.notes.value
      };
    }

    Object.keys(fields).forEach(function (key) {
      if (!fields[key]) {
        return;
      }
      var eventName = fields[key].tagName === "SELECT" ? "change" : "input";
      fields[key].addEventListener(eventName, function () {
        clearSingleError(key);
        if (key === "notes") {
          updateNotesCounter();
        }
      });
    });

    checkboxes.forEach(function (box) {
      box.addEventListener("change", function () {
        clearSingleError("selected");
      });
    });

    if (savedProfile) {
      populateForm(savedProfile);
      renderProfileSummary(savedProfile);
    } else {
      updateNotesCounter();
      renderProfileSummary(null);
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      clearFieldErrors();
      var result = validateProfileInput(readFormValues());

      if (!result.valid) {
        showFieldErrors(result.errors);
        setFeedback("Please fix the highlighted fields before saving.", false);
        return;
      }

      var savedPayload = writeSavedProfile(result.data);
      if (!savedPayload) {
        setFeedback("Could not access browser localStorage on this origin.", false);
        return;
      }

      renderProfileSummary(savedPayload);
      setFeedback(
        "Saved wedding profile for " + savedPayload.coupleNames + " to JSON localStorage.",
        true
      );
    });

    if (loadSampleBtn) {
      loadSampleBtn.addEventListener("click", function () {
        clearFieldErrors();
        populateForm(ILLUSTRATIVE_SAMPLE);
        var savedPayload = writeSavedProfile(ILLUSTRATIVE_SAMPLE);
        renderProfileSummary(savedPayload || ILLUSTRATIVE_SAMPLE);
        setFeedback("Loaded and saved the illustrative sample profile.", true);
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        clearFieldErrors();
        form.reset();
        updateNotesCounter();
        clearSavedProfile();
        renderProfileSummary(null);
        setFeedback("Cleared saved homepage profile from localStorage.", true);
      });
    }
  }

  function init() {
    initNavigation();
    initDirectoryFilters();
    initPlannerAndDashboard();
  }

  if (typeof document !== "undefined") {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", init);
    } else {
      init();
    }
  }

  var exported = {
    STORAGE_KEY: STORAGE_KEY,
    GALLERY_STORAGE_KEY: GALLERY_STORAGE_KEY,
    CHECKLIST_STORAGE_KEY: CHECKLIST_STORAGE_KEY,
    ILLUSTRATIVE_SAMPLE: ILLUSTRATIVE_SAMPLE,
    validateProfileInput: validateProfileInput,
    readSavedProfile: readSavedProfile,
    writeSavedProfile: writeSavedProfile,
    clearSavedProfile: clearSavedProfile,
    readGalleryState: readGalleryState,
    writeGalleryState: writeGalleryState,
    readChecklistState: readChecklistState,
    writeChecklistState: writeChecklistState,
    computeCountdownText: computeCountdownText
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = exported;
  } else {
    global.PetalPromiseHomepage = exported;
  }
})(typeof window !== "undefined" ? window : globalThis);
