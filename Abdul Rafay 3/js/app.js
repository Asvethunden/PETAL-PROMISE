(function () {
  "use strict";

  var CUSTOM_STORAGE_KEY = "custom";
  var EVENTS_STORAGE_KEY = "events";
  var PACKAGE_STORAGE_KEY = "package";

  var ALLOWED_EVENTS = ["Nikkah", "Mehndi", "Baraat", "Walima", "Reception"];
  var ALLOWED_DECOR_STYLES = ["Floral", "Minimal", "Traditional"];
  var ALLOWED_ACCENTS = [
    "Fresh Floral Centerpieces",
    "Custom Stage Backdrop",
    "Warm Candle & Fairy Lighting",
    "Calligraphy Welcome Signage",
    "Acoustic Ambience & Sound"
  ];

  var MANAGED_KEYS = {
    eventName: true,
    guestCount: true,
    decorStyle: true,
    eventDate: true,
    selected: true,
    venueSetting: true,
    customNotes: true,
    updatedAt: true
  };

  var ILLUSTRATIVE_SAMPLE = {
    eventName: "Nikkah",
    guestCount: 250,
    decorStyle: "Floral",
    eventDate: "2027-02-12",
    selected: ["Fresh Floral Centerpieces", "Custom Stage Backdrop", "Calligraphy Welcome Signage"],
    venueSetting: "Garden Courtyard (Illustrative)",
    customNotes: "Ivory and blush roses with sage greenery along the ceremony walkway."
  };

  function safeReadJson(key) {
    try {
      var raw = window.localStorage.getItem(key);
      if (!raw) {
        return null;
      }
      return JSON.parse(raw);
    } catch (err) {
      return null;
    }
  }

  function filterValidAccents(list) {
    var seen = {};
    return list.filter(function (item) {
      if (typeof item !== "string") {
        return false;
      }
      if (ALLOWED_ACCENTS.indexOf(item) === -1 || seen[item]) {
        return false;
      }
      seen[item] = true;
      return true;
    });
  }

  function safeReadCustom() {
    var parsed = safeReadJson(CUSTOM_STORAGE_KEY);
    if (!parsed) {
      return null;
    }

    if (Array.isArray(parsed)) {
      return {
        selected: filterValidAccents(parsed)
      };
    }

    if (typeof parsed === "string") {
      if (ALLOWED_DECOR_STYLES.indexOf(parsed) !== -1) {
        return { decorStyle: parsed, selected: [] };
      }
      return null;
    }

    if (typeof parsed === "object") {
      var normalized = {};
      Object.keys(parsed).forEach(function (key) {
        normalized[key] = parsed[key];
      });
      normalized.eventName = typeof parsed.eventName === "string" && ALLOWED_EVENTS.indexOf(parsed.eventName) !== -1
        ? parsed.eventName
        : "";
      normalized.decorStyle = typeof parsed.decorStyle === "string" && ALLOWED_DECOR_STYLES.indexOf(parsed.decorStyle) !== -1
        ? parsed.decorStyle
        : "";
      normalized.selected = filterValidAccents(Array.isArray(parsed.selected) ? parsed.selected : []);
      return normalized;
    }

    return null;
  }

  function safeWriteCustom(payload) {
    var existing = safeReadCustom();
    var merged = {};

    if (existing && typeof existing === "object") {
      Object.keys(existing).forEach(function (key) {
        if (!MANAGED_KEYS[key]) {
          merged[key] = existing[key];
        }
      });
    }

    Object.keys(payload).forEach(function (key) {
      merged[key] = payload[key];
    });

    window.localStorage.setItem(CUSTOM_STORAGE_KEY, JSON.stringify(merged));
    return merged;
  }

  function parsePositiveInteger(rawValue) {
    var trimmed = String(rawValue || "").trim();
    if (!/^\d+$/.test(trimmed)) {
      return null;
    }
    var num = Number(trimmed);
    if (!Number.isSafeInteger(num) || num < 1 || num > 50000) {
      return null;
    }
    return num;
  }

  function isValidIsoDate(rawDate) {
    var trimmed = String(rawDate || "").trim();
    if (!/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) {
      return false;
    }
    var parts = trimmed.split("-");
    var year = Number(parts[0]);
    var month = Number(parts[1]);
    var day = Number(parts[2]);
    var check = new Date(year, month - 1, day);
    return (
      check.getFullYear() === year &&
      check.getMonth() === month - 1 &&
      check.getDate() === day
    );
  }

  function readSiblingContext() {
    var eventsRaw = safeReadJson(EVENTS_STORAGE_KEY);
    var pkgRaw = safeReadJson(PACKAGE_STORAGE_KEY);

    var eventsSelected = [];
    if (Array.isArray(eventsRaw)) {
      eventsSelected = eventsRaw.filter(function (v) { return typeof v === "string"; });
    } else if (eventsRaw && typeof eventsRaw === "object" && Array.isArray(eventsRaw.selected)) {
      eventsSelected = eventsRaw.selected.filter(function (v) { return typeof v === "string"; });
    }

    return {
      events: eventsRaw && typeof eventsRaw === "object" && !Array.isArray(eventsRaw) ? eventsRaw : null,
      eventsSelected: eventsSelected,
      pkg: pkgRaw && typeof pkgRaw === "object" && !Array.isArray(pkgRaw) ? pkgRaw : null
    };
  }

  function initNavigation() {
    var toggle = document.getElementById("nav-toggle");
    var nav = document.getElementById("primary-nav");
    if (!toggle || !nav) {
      return;
    }

    toggle.addEventListener("click", function () {
      var isOpen = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(isOpen));
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && nav.classList.contains("is-open")) {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.focus();
      }
    });
  }

  function initCustomizationPage() {
    var form = document.getElementById("custom-form");
    if (!form) {
      return;
    }

    var eventSelect = document.getElementById("event-name");
    var guestInput = document.getElementById("guest-count");
    var dateInput = document.getElementById("event-date");
    var venueInput = document.getElementById("venue-setting");
    var notesInput = document.getElementById("custom-notes");
    var decorFieldset = document.getElementById("decor-fieldset");
    var decorRadios = Array.prototype.slice.call(form.querySelectorAll('input[name="decorStyle"]'));
    var accentCheckboxes = Array.prototype.slice.call(form.querySelectorAll('input[name="customOption"]'));
    var cardButtons = Array.prototype.slice.call(document.querySelectorAll("[data-decor-select]"));

    var errorBanner = document.getElementById("form-error");
    var statusBanner = document.getElementById("save-status");
    var loadExampleBtn = document.getElementById("load-example-btn");
    var clearBtn = document.getElementById("clear-custom-btn");

    var contextBanner = document.getElementById("planner-context-banner");
    var heroPill = document.getElementById("hero-custom-pill");
    var summaryTitle = document.getElementById("summary-event-decor");
    var summarySubline = document.getElementById("summary-subline");
    var summaryAccentCount = document.getElementById("summary-accent-count");
    var summaryTags = document.getElementById("summary-tags");
    var summaryEvent = document.getElementById("summary-event");
    var summaryGuests = document.getElementById("summary-guests");
    var summaryDecor = document.getElementById("summary-decor");
    var summaryDate = document.getElementById("summary-date");
    var summaryVenue = document.getElementById("summary-venue");
    var summaryLinked = document.getElementById("summary-linked");
    var summaryUpdated = document.getElementById("summary-updated");
    var jsonPreview = document.getElementById("json-preview");

    var context = readSiblingContext();

    if (contextBanner) {
      var parts = [];
      if (context.eventsSelected.length > 0) {
        parts.push("Events: " + context.eventsSelected.join(", "));
      }
      if (context.pkg && context.pkg.packageTier) {
        parts.push("Package: " + context.pkg.packageTier);
      }
      contextBanner.textContent = parts.length > 0
        ? parts.join(" · ")
        : "No prior Events or Package data saved yet (you can customize directly below).";
    }

    function getSelectedDecorStyle() {
      var checked = decorRadios.find(function (radio) {
        return radio.checked;
      });
      return checked ? checked.value : "";
    }

    function getCheckedAccents() {
      return accentCheckboxes
        .filter(function (box) {
          return box.checked;
        })
        .map(function (box) {
          return box.value;
        });
    }

    function syncDecorCards() {
      var activeDecor = getSelectedDecorStyle();
      cardButtons.forEach(function (btn) {
        var styleName = btn.getAttribute("data-decor-select");
        var isSelected = styleName === activeDecor;
        var card = btn.closest("[data-decor-card]");

        btn.setAttribute("aria-pressed", String(isSelected));
        btn.textContent = isSelected ? "Selected: " + styleName : "Choose " + styleName;

        if (card) {
          card.classList.toggle("is-selected", isSelected);
        }
      });

      if (heroPill) {
        var ev = eventSelect.value;
        if (ev && activeDecor) {
          heroPill.textContent = ev + " · " + activeDecor + " Decor";
        } else if (activeDecor) {
          heroPill.textContent = activeDecor + " Decor selected";
        } else {
          heroPill.textContent = "No customization saved";
        }
      }
    }

    function clearMessages() {
      errorBanner.hidden = true;
      errorBanner.textContent = "";
      statusBanner.hidden = true;
      statusBanner.textContent = "";
      eventSelect.removeAttribute("aria-invalid");
      guestInput.removeAttribute("aria-invalid");
      dateInput.removeAttribute("aria-invalid");
      decorFieldset.classList.remove("has-error");
      decorFieldset.removeAttribute("aria-invalid");
    }

    function showError(message, focusTarget) {
      statusBanner.hidden = true;
      statusBanner.textContent = "";
      errorBanner.textContent = message;
      errorBanner.hidden = false;
      if (focusTarget && typeof focusTarget.focus === "function") {
        focusTarget.focus();
      }
    }

    function showStatus(message) {
      errorBanner.hidden = true;
      errorBanner.textContent = "";
      statusBanner.textContent = message;
      statusBanner.hidden = false;
    }

    function renderSummary(data) {
      var hasCore = Boolean(data && data.eventName && data.decorStyle && data.guestCount && data.eventDate);
      if (hasCore) {
        summaryTitle.textContent = data.eventName + " · " + data.decorStyle + " Style";
        summarySubline.textContent = data.guestCount + " guests on " + data.eventDate;
      } else {
        summaryTitle.textContent = "No customization saved yet";
        summarySubline.textContent = "Choose an event, guest count, decor style, and date to save";
      }

      var accents = data && Array.isArray(data.selected) ? data.selected : [];
      summaryAccentCount.textContent = String(accents.length);
      summaryTags.innerHTML = "";

      if (accents.length === 0) {
        var emptyItem = document.createElement("li");
        var hint = document.createElement("span");
        hint.className = "fieldset-hint";
        hint.textContent = "No styling accents checked.";
        emptyItem.appendChild(hint);
        summaryTags.appendChild(emptyItem);
      } else {
        accents.forEach(function (accent) {
          var li = document.createElement("li");
          li.className = "summary-tag";
          li.textContent = accent;
          summaryTags.appendChild(li);
        });
      }

      summaryEvent.textContent = data && data.eventName ? data.eventName : "Not set";
      summaryGuests.textContent = data && data.guestCount ? String(data.guestCount) : "Not set";
      summaryDecor.textContent = data && data.decorStyle ? data.decorStyle : "Not set";
      summaryDate.textContent = data && data.eventDate ? data.eventDate : "Not set";
      summaryVenue.textContent = data && data.venueSetting ? data.venueSetting : "Not set";

      var linkedParts = [];
      if (context.eventsSelected.length > 0) {
        linkedParts.push("Events (" + context.eventsSelected.length + ")");
      }
      if (context.pkg && context.pkg.packageTier) {
        linkedParts.push("Package: " + context.pkg.packageTier);
      }
      summaryLinked.textContent = linkedParts.length > 0 ? linkedParts.join(" · ") : "No prior modules saved";

      if (data && data.updatedAt) {
        var parsedDate = new Date(data.updatedAt);
        summaryUpdated.textContent = isNaN(parsedDate.getTime())
          ? data.updatedAt
          : parsedDate.toLocaleString();
      } else {
        summaryUpdated.textContent = "Not saved yet";
      }

      jsonPreview.textContent = data ? JSON.stringify(data, null, 2) : "{}";
    }

    function applyDataToForm(data, useSiblingDefaults) {
      var fallbackEvent = useSiblingDefaults && context.eventsSelected.length > 0
        && ALLOWED_EVENTS.indexOf(context.eventsSelected[0]) !== -1
        ? context.eventsSelected[0]
        : "";
      var fallbackGuests = useSiblingDefaults && context.events && context.events.guestEstimate
        ? String(context.events.guestEstimate)
        : "";
      var fallbackDate = useSiblingDefaults && context.events && context.events.startDate
        ? context.events.startDate
        : "";

      eventSelect.value = data && data.eventName ? data.eventName : fallbackEvent;
      guestInput.value = data && data.guestCount ? String(data.guestCount) : fallbackGuests;
      dateInput.value = data && data.eventDate ? data.eventDate : fallbackDate;
      venueInput.value = data && data.venueSetting ? data.venueSetting : "";
      notesInput.value = data && data.customNotes ? data.customNotes : "";

      var activeDecor = data && data.decorStyle ? data.decorStyle : "";
      decorRadios.forEach(function (radio) {
        radio.checked = radio.value === activeDecor;
      });

      var accents = data && Array.isArray(data.selected) ? data.selected : [];
      accentCheckboxes.forEach(function (box) {
        box.checked = accents.indexOf(box.value) !== -1;
      });

      syncDecorCards();
    }

    eventSelect.addEventListener("change", function () {
      eventSelect.removeAttribute("aria-invalid");
      syncDecorCards();
    });

    guestInput.addEventListener("input", function () {
      guestInput.removeAttribute("aria-invalid");
    });

    dateInput.addEventListener("change", function () {
      dateInput.removeAttribute("aria-invalid");
    });

    decorRadios.forEach(function (radio) {
      radio.addEventListener("change", function () {
        decorFieldset.classList.remove("has-error");
        decorFieldset.removeAttribute("aria-invalid");
        syncDecorCards();
      });
    });

    cardButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var styleName = btn.getAttribute("data-decor-select");
        var matchingRadio = decorRadios.find(function (radio) {
          return radio.value === styleName;
        });
        if (!matchingRadio) {
          return;
        }
        matchingRadio.checked = true;
        matchingRadio.dispatchEvent(new Event("change", { bubbles: true }));
      });
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      clearMessages();

      var selectedEvent = eventSelect.value.trim();
      if (!selectedEvent || ALLOWED_EVENTS.indexOf(selectedEvent) === -1) {
        eventSelect.setAttribute("aria-invalid", "true");
        showError("Please select a wedding event before saving.", eventSelect);
        return;
      }

      var parsedGuests = parsePositiveInteger(guestInput.value);
      if (parsedGuests === null) {
        guestInput.setAttribute("aria-invalid", "true");
        showError("Guest count is required and must be a positive whole number between 1 and 50,000.", guestInput);
        return;
      }

      var rawDate = dateInput.value.trim();
      if (!isValidIsoDate(rawDate)) {
        dateInput.setAttribute("aria-invalid", "true");
        showError("Please choose a valid event date (YYYY-MM-DD) before saving.", dateInput);
        return;
      }

      var selectedDecor = getSelectedDecorStyle();
      if (!selectedDecor || ALLOWED_DECOR_STYLES.indexOf(selectedDecor) === -1) {
        decorFieldset.classList.add("has-error");
        decorFieldset.setAttribute("aria-invalid", "true");
        showError("Please choose a decor style (Floral, Minimal, or Traditional) before saving.", decorRadios[0]);
        return;
      }

      var payload = {
        eventName: selectedEvent,
        guestCount: parsedGuests,
        decorStyle: selectedDecor,
        eventDate: rawDate,
        selected: getCheckedAccents(),
        venueSetting: venueInput.value.trim(),
        customNotes: notesInput.value.trim(),
        updatedAt: new Date().toISOString()
      };

      var saved = safeWriteCustom(payload);
      renderSummary(saved);
      syncDecorCards();
      showStatus("Saved " + selectedEvent + " (" + selectedDecor + ", " + parsedGuests + " guests) to localStorage under \"custom\".");
    });

    if (loadExampleBtn) {
      loadExampleBtn.addEventListener("click", function () {
        clearMessages();
        applyDataToForm(ILLUSTRATIVE_SAMPLE, false);
        showStatus("Illustrative example loaded into the form. Click \"Save Customization\" to store it.");
      });
    }

    if (clearBtn) {
      clearBtn.addEventListener("click", function () {
        clearMessages();
        var preservedAfterClear = null;
        try {
          var existing = safeReadCustom();
          var preserved = {};
          var hasPreserved = false;
          if (existing && typeof existing === "object") {
            Object.keys(existing).forEach(function (key) {
              if (!MANAGED_KEYS[key]) {
                preserved[key] = existing[key];
                hasPreserved = true;
              }
            });
          }
          if (hasPreserved) {
            window.localStorage.setItem(CUSTOM_STORAGE_KEY, JSON.stringify(preserved));
            preservedAfterClear = preserved;
          } else {
            window.localStorage.removeItem(CUSTOM_STORAGE_KEY);
          }
        } catch (err) {
          // Ignore storage removal errors in restricted environments
        }
        applyDataToForm(null, false);
        renderSummary(preservedAfterClear);
        showStatus("Cleared saved event customization.");
      });
    }

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && (!errorBanner.hidden || !statusBanner.hidden)) {
        clearMessages();
      }
    });

    var initialData = safeReadCustom();
    applyDataToForm(initialData, !initialData);
    renderSummary(initialData);
  }

  function initDashboardPage() {
    var overallEl = document.getElementById("dashboard-overall-status");
    if (!overallEl) {
      return;
    }

    var context = readSiblingContext();
    var customData = safeReadCustom();
    var readyCount = 0;

    var eventsCard = document.getElementById("dash-events-card");
    var eventsStatus = document.getElementById("dash-events-status");
    var eventsList = document.getElementById("dash-events-list");
    var eventsCouple = document.getElementById("dash-events-couple");
    var eventsCity = document.getElementById("dash-events-city");

    if (context.eventsSelected.length > 0) {
      readyCount += 1;
      eventsCard.classList.add("is-ready");
      eventsStatus.textContent = "Saved";
      eventsList.textContent = context.eventsSelected.join(", ");
      eventsCouple.textContent = context.events && context.events.coupleNames ? context.events.coupleNames : "Not set";
      eventsCity.textContent = context.events && context.events.weddingCity ? context.events.weddingCity : "Not set";
    }

    var pkgCard = document.getElementById("dash-package-card");
    var pkgStatus = document.getElementById("dash-package-status");
    var pkgTier = document.getElementById("dash-package-tier");
    var pkgPrice = document.getElementById("dash-package-price");
    var pkgAddons = document.getElementById("dash-package-addons");

    if (context.pkg && context.pkg.packageTier) {
      readyCount += 1;
      pkgCard.classList.add("is-ready");
      pkgStatus.textContent = "Saved";
      pkgTier.textContent = context.pkg.packageTier;
      pkgPrice.textContent = context.pkg.priceLabel || (context.pkg.packagePricePkr ? "PKR " + context.pkg.packagePricePkr + " (Illustrative)" : "Not set");
      pkgAddons.textContent = Array.isArray(context.pkg.selected) && context.pkg.selected.length > 0
        ? context.pkg.selected.join(", ")
        : "None";
    }

    var customCard = document.getElementById("dash-custom-card");
    var customStatus = document.getElementById("dash-custom-status");
    var customEvent = document.getElementById("dash-custom-event");
    var customGuests = document.getElementById("dash-custom-guests");
    var customDecor = document.getElementById("dash-custom-decor");
    var customDate = document.getElementById("dash-custom-date");
    var customAccents = document.getElementById("dash-custom-accents");

    if (customData && customData.eventName && customData.decorStyle && customData.guestCount && customData.eventDate) {
      readyCount += 1;
      customCard.classList.add("is-ready");
      customStatus.textContent = "Saved";
      customEvent.textContent = customData.eventName;
      customGuests.textContent = String(customData.guestCount);
      customDecor.textContent = customData.decorStyle;
      customDate.textContent = customData.eventDate;
      customAccents.textContent = Array.isArray(customData.selected) && customData.selected.length > 0
        ? customData.selected.join(", ")
        : "None";
    }

    overallEl.textContent = readyCount + " of 3 planner modules saved on this origin (Events, Package, Customization).";
  }

  document.addEventListener("DOMContentLoaded", function () {
    initNavigation();
    initCustomizationPage();
    initDashboardPage();
  });
})();
