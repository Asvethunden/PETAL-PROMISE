(function () {
  "use strict";

  var PACKAGE_STORAGE_KEY = "package";
  var EVENTS_STORAGE_KEY = "events";

  var PACKAGE_CATALOG = {
    Essential: {
      tier: "Essential",
      pricePkr: 250000,
      priceLabel: "PKR 250,000 (Illustrative)",
      defaultCoverage: "Single Ceremony"
    },
    Classic: {
      tier: "Classic",
      pricePkr: 500000,
      priceLabel: "PKR 500,000 (Illustrative)",
      defaultCoverage: "Two Celebrations"
    },
    Premium: {
      tier: "Premium",
      pricePkr: 900000,
      priceLabel: "PKR 900,000 (Illustrative)",
      defaultCoverage: "Full Wedding Weekend"
    }
  };

  var ALLOWED_ADDONS = [
    "Floral Stage Upgrade",
    "Bridal Lounge Hospitality",
    "Extended Photography",
    "Custom Nikahnama & Stationery",
    "Guest Welcome Favors"
  ];

  var MANAGED_KEYS = {
    packageTier: true,
    packagePricePkr: true,
    priceLabel: true,
    selected: true,
    coupleContact: true,
    eventCoverage: true,
    guestEstimate: true,
    budgetCapPkr: true,
    packageNotes: true,
    updatedAt: true
  };

  var ILLUSTRATIVE_SAMPLE = {
    packageTier: "Classic",
    packagePricePkr: 500000,
    priceLabel: "PKR 500,000 (Illustrative)",
    selected: ["Floral Stage Upgrade", "Extended Photography", "Custom Nikahnama & Stationery"],
    coupleContact: "Amina & Zaid (Illustrative)",
    eventCoverage: "Two Celebrations",
    guestEstimate: "250",
    budgetCapPkr: "600000",
    packageNotes: "Ivory and blush floral backdrop with sage greenery and extended portrait session."
  };

  function filterValidAddons(list) {
    var seen = {};
    return list.filter(function (item) {
      if (typeof item !== "string") {
        return false;
      }
      if (ALLOWED_ADDONS.indexOf(item) === -1 || seen[item]) {
        return false;
      }
      seen[item] = true;
      return true;
    });
  }

  function safeReadPackage() {
    try {
      var raw = window.localStorage.getItem(PACKAGE_STORAGE_KEY);
      if (!raw) {
        return null;
      }
      var parsed = JSON.parse(raw);

      if (typeof parsed === "string" && PACKAGE_CATALOG[parsed]) {
        return {
          packageTier: parsed,
          packagePricePkr: PACKAGE_CATALOG[parsed].pricePkr,
          priceLabel: PACKAGE_CATALOG[parsed].priceLabel,
          selected: []
        };
      }

      if (Array.isArray(parsed)) {
        return {
          packageTier: "",
          selected: filterValidAddons(parsed)
        };
      }

      if (parsed && typeof parsed === "object") {
        var normalized = {};
        Object.keys(parsed).forEach(function (key) {
          normalized[key] = parsed[key];
        });
        var tier = typeof parsed.packageTier === "string" && PACKAGE_CATALOG[parsed.packageTier]
          ? parsed.packageTier
          : "";
        normalized.packageTier = tier;
        if (tier) {
          normalized.packagePricePkr = PACKAGE_CATALOG[tier].pricePkr;
          normalized.priceLabel = PACKAGE_CATALOG[tier].priceLabel;
        }
        normalized.selected = filterValidAddons(Array.isArray(parsed.selected) ? parsed.selected : []);
        return normalized;
      }

      return null;
    } catch (err) {
      return null;
    }
  }

  function safeWritePackage(payload) {
    var existing = safeReadPackage();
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

    window.localStorage.setItem(PACKAGE_STORAGE_KEY, JSON.stringify(merged));
    return merged;
  }

  function safeReadEventsContext() {
    try {
      var raw = window.localStorage.getItem(EVENTS_STORAGE_KEY);
      if (!raw) {
        return null;
      }
      var parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return { selected: parsed.filter(function (item) { return typeof item === "string"; }) };
      }
      if (parsed && typeof parsed === "object") {
        return parsed;
      }
      return null;
    } catch (err) {
      return null;
    }
  }

  function formatPkr(value) {
    var num = Number(value);
    if (!Number.isFinite(num) || num <= 0) {
      return "";
    }
    return "PKR " + num.toLocaleString("en-PK");
  }

  function renderEventsContextBanner() {
    var banner = document.getElementById("events-context-banner");
    if (!banner) {
      return null;
    }

    var eventsData = safeReadEventsContext();
    var selectedEvents = eventsData && Array.isArray(eventsData.selected) ? eventsData.selected : [];

    if (selectedEvents.length > 0) {
      var guestText = eventsData.guestEstimate ? " · ~" + eventsData.guestEstimate + " guests" : "";
      banner.textContent = "Module 1 Events: " + selectedEvents.join(", ") + guestText;
    } else {
      banner.textContent = "No Module 1 events saved yet (you can still choose any package independently).";
    }

    return eventsData;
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

  function initPackagesPage() {
    var form = document.getElementById("package-form");
    if (!form) {
      return;
    }

    var tierFieldset = document.getElementById("tier-fieldset");
    var tierRadios = Array.prototype.slice.call(form.querySelectorAll('input[name="packageTier"]'));
    var addonCheckboxes = Array.prototype.slice.call(form.querySelectorAll('input[name="packageAddon"]'));
    var cardButtons = Array.prototype.slice.call(document.querySelectorAll("[data-package-select]"));
    var comparisonCells = Array.prototype.slice.call(document.querySelectorAll("[data-col-tier]"));

    var coupleInput = document.getElementById("couple-contact");
    var coverageSelect = document.getElementById("event-coverage");
    var guestInput = document.getElementById("guest-estimate");
    var budgetInput = document.getElementById("budget-cap");
    var notesInput = document.getElementById("package-notes");

    var errorBanner = document.getElementById("form-error");
    var statusBanner = document.getElementById("save-status");
    var loadExampleBtn = document.getElementById("load-example-btn");
    var clearBtn = document.getElementById("clear-package-btn");

    var heroPill = document.getElementById("hero-package-pill");
    var summaryTier = document.getElementById("summary-tier");
    var summaryPrice = document.getElementById("summary-price");
    var summaryAddonCount = document.getElementById("summary-addon-count");
    var summaryTags = document.getElementById("summary-tags");
    var summaryCouple = document.getElementById("summary-couple");
    var summaryCoverage = document.getElementById("summary-coverage");
    var summaryGuests = document.getElementById("summary-guests");
    var summaryBudget = document.getElementById("summary-budget");
    var summaryLinkedEvents = document.getElementById("summary-linked-events");
    var summaryUpdated = document.getElementById("summary-updated");
    var jsonPreview = document.getElementById("json-preview");

    var eventsData = renderEventsContextBanner();

    function getSelectedTier() {
      var checked = tierRadios.find(function (radio) {
        return radio.checked;
      });
      return checked ? checked.value : "";
    }

    function getSelectedAddons() {
      return addonCheckboxes
        .filter(function (box) {
          return box.checked;
        })
        .map(function (box) {
          return box.value;
        });
    }

    function syncPackageCards() {
      var activeTier = getSelectedTier();

      cardButtons.forEach(function (btn) {
        var tierName = btn.getAttribute("data-package-select");
        var isSelected = tierName === activeTier;
        var card = btn.closest("[data-package-card]");

        btn.setAttribute("aria-pressed", String(isSelected));
        btn.textContent = isSelected ? "Selected: " + tierName : "Select " + tierName;

        if (card) {
          card.classList.toggle("is-selected", isSelected);
        }
      });

      comparisonCells.forEach(function (cell) {
        var colTier = cell.getAttribute("data-col-tier");
        cell.classList.toggle("is-col-selected", colTier === activeTier);
      });

      if (heroPill) {
        if (activeTier && PACKAGE_CATALOG[activeTier]) {
          heroPill.textContent = activeTier + " · " + PACKAGE_CATALOG[activeTier].priceLabel;
        } else {
          heroPill.textContent = "No package selected";
        }
      }
    }

    function clearMessages() {
      errorBanner.hidden = true;
      errorBanner.textContent = "";
      statusBanner.hidden = true;
      statusBanner.textContent = "";
      tierFieldset.classList.remove("has-error");
      tierFieldset.removeAttribute("aria-invalid");
      guestInput.removeAttribute("aria-invalid");
      budgetInput.removeAttribute("aria-invalid");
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
      var tier = data && data.packageTier && PACKAGE_CATALOG[data.packageTier] ? data.packageTier : "";
      if (tier) {
        summaryTier.textContent = tier + " Package";
        summaryPrice.textContent = PACKAGE_CATALOG[tier].priceLabel;
      } else {
        summaryTier.textContent = "No package saved yet";
        summaryPrice.textContent = "Choose Essential, Classic, or Premium to begin";
      }

      var selectedAddons = data && Array.isArray(data.selected) ? data.selected : [];
      summaryAddonCount.textContent = String(selectedAddons.length);
      summaryTags.innerHTML = "";

      if (selectedAddons.length === 0) {
        var emptyItem = document.createElement("li");
        var hint = document.createElement("span");
        hint.className = "fieldset-hint";
        hint.textContent = "No optional priorities checked.";
        emptyItem.appendChild(hint);
        summaryTags.appendChild(emptyItem);
      } else {
        selectedAddons.forEach(function (addon) {
          var li = document.createElement("li");
          li.className = "summary-tag";
          li.textContent = addon;
          summaryTags.appendChild(li);
        });
      }

      summaryCouple.textContent = data && data.coupleContact ? data.coupleContact : "Not set";
      summaryCoverage.textContent = data && data.eventCoverage ? data.eventCoverage : "Not set";
      summaryGuests.textContent = data && data.guestEstimate ? String(data.guestEstimate) : "Not set";
      summaryBudget.textContent = data && data.budgetCapPkr ? formatPkr(data.budgetCapPkr) + " (Illustrative)" : "Not set";

      var linkedEvents = eventsData && Array.isArray(eventsData.selected) ? eventsData.selected : [];
      summaryLinkedEvents.textContent = linkedEvents.length > 0 ? linkedEvents.join(", ") : "None saved in Module 1";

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

    function applyDataToForm(data) {
      var tier = data && data.packageTier ? data.packageTier : "";
      tierRadios.forEach(function (radio) {
        radio.checked = radio.value === tier;
      });

      var selectedAddons = data && Array.isArray(data.selected) ? data.selected : [];
      addonCheckboxes.forEach(function (box) {
        box.checked = selectedAddons.indexOf(box.value) !== -1;
      });

      coupleInput.value = data && data.coupleContact
        ? data.coupleContact
        : (eventsData && eventsData.coupleNames ? eventsData.coupleNames : "");
      coverageSelect.value = data && data.eventCoverage ? data.eventCoverage : "";
      guestInput.value = data && data.guestEstimate
        ? String(data.guestEstimate)
        : (eventsData && eventsData.guestEstimate ? String(eventsData.guestEstimate) : "");
      budgetInput.value = data && data.budgetCapPkr ? String(data.budgetCapPkr) : "";
      notesInput.value = data && data.packageNotes ? data.packageNotes : "";

      syncPackageCards();
    }

    tierRadios.forEach(function (radio) {
      radio.addEventListener("change", function () {
        tierFieldset.classList.remove("has-error");
        tierFieldset.removeAttribute("aria-invalid");
        if (!errorBanner.hidden) {
          errorBanner.hidden = true;
        }
        if (!coverageSelect.value && PACKAGE_CATALOG[radio.value]) {
          coverageSelect.value = PACKAGE_CATALOG[radio.value].defaultCoverage;
        }
        syncPackageCards();
      });
    });

    cardButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var tierName = btn.getAttribute("data-package-select");
        var matchingRadio = tierRadios.find(function (radio) {
          return radio.value === tierName;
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

      var selectedTier = getSelectedTier();
      if (!selectedTier || !PACKAGE_CATALOG[selectedTier]) {
        tierFieldset.classList.add("has-error");
        tierFieldset.setAttribute("aria-invalid", "true");
        showError("Please choose a sample package tier (Essential, Classic, or Premium) before saving.", tierRadios[0]);
        return;
      }

      var rawGuests = guestInput.value.trim();
      if (rawGuests !== "") {
        var guestNum = Number(rawGuests);
        if (!Number.isInteger(guestNum) || guestNum < 1 || guestNum > 50000) {
          guestInput.setAttribute("aria-invalid", "true");
          showError("Estimated guests must be a whole number between 1 and 50,000.", guestInput);
          return;
        }
      }

      var rawBudget = budgetInput.value.trim();
      if (rawBudget !== "") {
        var budgetNum = Number(rawBudget);
        if (!Number.isInteger(budgetNum) || budgetNum < 50000 || budgetNum > 50000000) {
          budgetInput.setAttribute("aria-invalid", "true");
          showError("Illustrative budget cap must be a whole number between 50,000 and 50,000,000 PKR.", budgetInput);
          return;
        }
      }

      var tierInfo = PACKAGE_CATALOG[selectedTier];
      var payload = {
        packageTier: tierInfo.tier,
        packagePricePkr: tierInfo.pricePkr,
        priceLabel: tierInfo.priceLabel,
        selected: getSelectedAddons(),
        coupleContact: coupleInput.value.trim(),
        eventCoverage: coverageSelect.value,
        guestEstimate: rawGuests,
        budgetCapPkr: rawBudget,
        packageNotes: notesInput.value.trim(),
        updatedAt: new Date().toISOString()
      };

      var saved = safeWritePackage(payload);
      renderSummary(saved);
      showStatus("Saved " + tierInfo.tier + " (" + tierInfo.priceLabel + ") to localStorage under \"package\".");
    });

    if (loadExampleBtn) {
      loadExampleBtn.addEventListener("click", function () {
        clearMessages();
        applyDataToForm(ILLUSTRATIVE_SAMPLE);
        showStatus("Illustrative example loaded into the form. Click \"Save Package\" to store it.");
      });
    }

    if (clearBtn) {
      clearBtn.addEventListener("click", function () {
        clearMessages();
        var preservedAfterClear = null;
        try {
          var existing = safeReadPackage();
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
            window.localStorage.setItem(PACKAGE_STORAGE_KEY, JSON.stringify(preserved));
            preservedAfterClear = preserved;
          } else {
            window.localStorage.removeItem(PACKAGE_STORAGE_KEY);
          }
        } catch (err) {
          // Ignore storage removal errors in restricted environments
        }
        applyDataToForm(null);
        coupleInput.value = "";
        guestInput.value = "";
        renderSummary(preservedAfterClear);
        showStatus("Cleared saved wedding package selections.");
      });
    }

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && (!errorBanner.hidden || !statusBanner.hidden)) {
        clearMessages();
      }
    });

    var initialData = safeReadPackage();
    applyDataToForm(initialData);
    renderSummary(initialData);
  }

  function initInclusionsPage() {
    var summaryEl = document.getElementById("inclusions-saved-summary");
    if (!summaryEl) {
      return;
    }

    renderEventsContextBanner();

    var saved = safeReadPackage();
    var savedTier = saved && saved.packageTier && PACKAGE_CATALOG[saved.packageTier] ? saved.packageTier : "";
    var cards = Array.prototype.slice.call(document.querySelectorAll("[data-guide-package]"));

    cards.forEach(function (card) {
      var tierName = card.getAttribute("data-guide-package");
      var badge = card.querySelector(".planned-badge");
      var isSaved = tierName === savedTier;

      card.classList.toggle("is-planned", isSaved);
      if (badge) {
        badge.hidden = !isSaved;
      }
    });

    if (savedTier) {
      var addonsText = saved.selected && saved.selected.length > 0
        ? " Priorities: " + saved.selected.join(", ") + "."
        : "";
      summaryEl.textContent = "Saved package: " + savedTier + " (" + PACKAGE_CATALOG[savedTier].priceLabel + ")." + addonsText;
    } else {
      summaryEl.textContent = "No package saved yet. Return to Packages to choose Essential, Classic, or Premium.";
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    initNavigation();
    initPackagesPage();
    initInclusionsPage();
  });
})();
