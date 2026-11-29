(function () {
  "use strict";

  var STORAGE_KEY = "selection";
  var PRIOR_SERVICES_KEY = "services";
  var PRIOR_VENUES_KEY = "petalPromise_mHassan1_venues";
  var PRIOR_WEDDING_KEY = "wedding";

  // Illustrative 3 sample venues matching M.Hassan 1
  var VENUES = [
    {
      id: "garden-pavilion",
      name: "Garden Pavilion",
      capacity: 250,
      pricePkr: 250000,
      ambience: "Outdoor Garden",
      image: "images/venue-garden.svg",
      alt: "Botanical illustration of Garden Pavilion floral arch and sage lawn",
      description: "Open-air lawn framed by rose trellises and evening fairy-light canopies."
    },
    {
      id: "rose-banquet",
      name: "Rose Banquet",
      capacity: 500,
      pricePkr: 400000,
      ambience: "Grand Banquet Hall",
      image: "images/venue-banquet.svg",
      alt: "Illustration of Rose Banquet ballroom with chandeliers and round dining tables",
      description: "Spacious air-conditioned ballroom suited for large receptions and formal dining."
    },
    {
      id: "ivory-hall",
      name: "Ivory Hall",
      capacity: 150,
      pricePkr: 180000,
      ambience: "Intimate Heritage Hall",
      image: "images/venue-ivory.svg",
      alt: "Illustration of Ivory Hall arched interior with blush floral accents",
      description: "Warm indoor hall tailored for intimate nikah, mehndi, and family gatherings."
    }
  ];

  // Illustrative 5 sample services matching M.Hassan 2
  var SERVICES = [
    {
      id: "catering",
      name: "Catering",
      category: "Culinary",
      estimatePkr: 320000,
      image: "images/service-catering.svg",
      alt: "Botanical dining cloche illustration representing Wedding Catering",
      description: "Multi-course banquet dining with live grill stations, welcome drinks, and seasonal dessert table."
    },
    {
      id: "photography",
      name: "Photography",
      category: "Visuals",
      estimatePkr: 160000,
      image: "images/service-photography.svg",
      alt: "Vintage camera framed by blush petals and sage leaves for Wedding Photography",
      description: "Full-event candid storytelling, couple portraits, and curated digital highlight gallery."
    },
    {
      id: "decoration",
      name: "Decoration",
      category: "Floral & Stage",
      estimatePkr: 210000,
      image: "images/service-decoration.svg",
      alt: "Blush rose and sage floral wedding stage arch for Decoration",
      description: "Bespoke stage backdrop, aisle florals, candlelit centerpieces, and ambient fairy lighting."
    },
    {
      id: "makeup",
      name: "Makeup",
      category: "Bridal Studio",
      estimatePkr: 85000,
      image: "images/service-makeup.svg",
      alt: "Botanical vanity mirror and brush illustration for Bridal Makeup",
      description: "Soft-glam or traditional bridal styling with pre-event consultation and hair-setting."
    },
    {
      id: "music",
      name: "Music",
      category: "Sound & Stage",
      estimatePkr: 95000,
      image: "images/service-music.svg",
      alt: "Music notes in a floral wreath representing Wedding Music",
      description: "Curated ceremony entrance tracks, acoustic dinner ambience, and celebration DJ sound setup."
    }
  ];

  var SERVICE_NAMES = SERVICES.map(function (service) {
    return service.name;
  });

  function formatPkr(amount) {
    return "PKR " + Number(amount).toLocaleString("en-PK");
  }

  function createDefaultState() {
    return {
      venue: "",
      guestCount: "",
      eventDate: "",
      selectionNotes: "",
      selected: []
    };
  }

  function findVenue(value) {
    if (typeof value !== "string") {
      return null;
    }
    var lower = value.trim().toLowerCase();
    if (!lower) {
      return null;
    }
    return VENUES.find(function (venue) {
      return venue.name.toLowerCase() === lower || venue.id === lower;
    }) || null;
  }

  function normalizeSelectedServices(rawSelected) {
    if (!Array.isArray(rawSelected)) {
      return [];
    }
    var matched = [];
    rawSelected.forEach(function (entry) {
      if (typeof entry !== "string") {
        return;
      }
      var lower = entry.trim().toLowerCase();
      var service = SERVICES.find(function (item) {
        return item.name.toLowerCase() === lower || item.id === lower;
      });
      if (service && matched.indexOf(service.name) === -1) {
        matched.push(service.name);
      }
    });
    return SERVICE_NAMES.filter(function (name) {
      return matched.indexOf(name) !== -1;
    });
  }

  function readJsonStorage(key) {
    try {
      var raw = window.localStorage.getItem(key);
      if (!raw) {
        return null;
      }
      return JSON.parse(raw);
    } catch (_err) {
      return null;
    }
  }

  function readPriorServices() {
    var parsed = readJsonStorage(PRIOR_SERVICES_KEY);
    if (!parsed) {
      return { found: false, selected: [], packageTier: "", serviceBudget: "", serviceNotes: "" };
    }
    if (Array.isArray(parsed)) {
      var arrSelected = normalizeSelectedServices(parsed);
      return { found: arrSelected.length > 0, selected: arrSelected, packageTier: "", serviceBudget: "", serviceNotes: "" };
    }
    if (typeof parsed !== "object") {
      return { found: false, selected: [], packageTier: "", serviceBudget: "", serviceNotes: "" };
    }
    var objSelected = normalizeSelectedServices(parsed.selected);
    return {
      found: objSelected.length > 0,
      selected: objSelected,
      packageTier: typeof parsed.packageTier === "string" ? parsed.packageTier : "",
      serviceBudget: typeof parsed.serviceBudget === "string" ? parsed.serviceBudget : "",
      serviceNotes: typeof parsed.serviceNotes === "string" ? parsed.serviceNotes : ""
    };
  }

  function readPriorVenueContext() {
    var parsed = readJsonStorage(PRIOR_VENUES_KEY);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return { found: false, venues: [], guestCount: "", eventDate: "" };
    }
    var validVenues = Array.isArray(parsed.selected)
      ? parsed.selected.map(findVenue).filter(Boolean).map(function (v) { return v.name; })
      : [];
    return {
      found: validVenues.length > 0 || Boolean(parsed.guestCount) || Boolean(parsed.eventDate),
      venues: validVenues,
      guestCount: typeof parsed.guestCount === "string" ? parsed.guestCount : "",
      eventDate: typeof parsed.eventDate === "string" ? parsed.eventDate : ""
    };
  }

  function loadSelectionState() {
    var raw = null;
    try {
      raw = window.localStorage.getItem(STORAGE_KEY);
    } catch (_err) {
      raw = null;
    }
    if (!raw) {
      return { exists: false, state: createDefaultState() };
    }
    try {
      var parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
        return { exists: false, state: createDefaultState() };
      }
      var matchedVenue = findVenue(parsed.venue);
      return {
        exists: true,
        state: {
          venue: matchedVenue ? matchedVenue.name : "",
          guestCount: typeof parsed.guestCount === "string" ? parsed.guestCount : "",
          eventDate: typeof parsed.eventDate === "string" ? parsed.eventDate : "",
          selectionNotes: typeof parsed.selectionNotes === "string" ? parsed.selectionNotes : "",
          selected: normalizeSelectedServices(parsed.selected)
        }
      };
    } catch (_err) {
      return { exists: false, state: createDefaultState() };
    }
  }

  function saveSelectionState(state) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      return true;
    } catch (_err) {
      return false;
    }
  }

  function validateGuestCount(rawValue, selectedVenueObj) {
    var trimmed = String(rawValue || "").trim();
    if (trimmed === "") {
      return { valid: true, count: null, error: "" };
    }
    if (!/^\d+$/.test(trimmed)) {
      return {
        valid: false,
        count: null,
        error: "Please enter a valid positive whole number of guests (e.g., 200) or leave blank."
      };
    }
    var count = Number(trimmed);
    if (!Number.isSafeInteger(count) || count <= 0) {
      return {
        valid: false,
        count: null,
        error: "Guest count must be greater than 0."
      };
    }
    if (selectedVenueObj && count > selectedVenueObj.capacity) {
      return {
        valid: false,
        count: count,
        error:
          "Guest count (" + count + ") exceeds " + selectedVenueObj.name +
          " capacity (" + selectedVenueObj.capacity + " guests). Choose Rose Banquet (500) or reduce guest count."
      };
    }
    return { valid: true, count: count, error: "" };
  }

  function validateEventDate(rawValue) {
    var trimmed = String(rawValue || "").trim();
    if (trimmed === "") {
      return { valid: true, date: "", error: "" };
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) {
      return {
        valid: false,
        date: trimmed,
        error: "Please enter a valid wedding date in YYYY-MM-DD format."
      };
    }
    var parsedDate = new Date(trimmed + "T00:00:00");
    if (Number.isNaN(parsedDate.getTime())) {
      return {
        valid: false,
        date: trimmed,
        error: "Please enter a valid calendar date."
      };
    }
    return { valid: true, date: trimmed, error: "" };
  }

  function setupMobileNav() {
    var navToggle = document.getElementById("nav-toggle");
    var primaryNav = document.getElementById("primary-nav");
    if (!navToggle || !primaryNav) {
      return;
    }

    navToggle.addEventListener("click", function () {
      var expanded = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!expanded));
      primaryNav.classList.toggle("is-open", !expanded);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && primaryNav.classList.contains("is-open")) {
        navToggle.setAttribute("aria-expanded", "false");
        primaryNav.classList.remove("is-open");
        navToggle.focus();
      }
    });
  }

  function getSelectedServicesList(selectedNames) {
    return SERVICES.filter(function (service) {
      return selectedNames.indexOf(service.name) !== -1;
    });
  }

  function initSelectionPage() {
    var form = document.getElementById("selection-form");
    var venueList = document.getElementById("venue-list");
    var serviceList = document.getElementById("service-list");
    if (!form || !venueList || !serviceList) {
      return;
    }

    setupMobileNav();

    var els = {
      guestInput: document.getElementById("guest-count"),
      guestError: document.getElementById("guest-error"),
      dateInput: document.getElementById("event-date"),
      dateError: document.getElementById("date-error"),
      notesInput: document.getElementById("selection-notes"),
      venueFieldset: document.getElementById("venue-fieldset"),
      venueError: document.getElementById("venue-error"),
      venueStatusPill: document.getElementById("venue-status-pill"),
      servicesFieldset: document.getElementById("services-fieldset"),
      servicesError: document.getElementById("services-error"),
      servicesCountPill: document.getElementById("services-count-pill"),
      selectAllServicesBtn: document.getElementById("select-all-services-btn"),
      loadPriorServicesBtn: document.getElementById("load-prior-services-btn"),
      priorServicesText: document.getElementById("prior-services-text"),
      priorVenueText: document.getElementById("prior-venue-text"),
      resetFormBtn: document.getElementById("reset-form-btn"),
      clearStorageBtn: document.getElementById("clear-storage-btn"),
      storageStatus: document.getElementById("storage-status"),
      summarySaveBadge: document.getElementById("summary-save-badge"),
      summaryVenueValue: document.getElementById("summary-venue-value"),
      summaryServicesValue: document.getElementById("summary-services-value"),
      summaryTotalValue: document.getElementById("summary-total-value"),
      summaryDetailsText: document.getElementById("summary-details-text")
    };

    var loaded = loadSelectionState();
    var state = loaded.state;
    var hasSavedSelection = loaded.exists;
    var priorServices = readPriorServices();
    var priorVenueContext = readPriorVenueContext();

    // Pre-populate prior service selections (and optional date/guest context) if selection hasn't been saved yet
    var preloadedFromPrior = false;
    if (!hasSavedSelection && priorServices.found) {
      state.selected = priorServices.selected.slice();
      preloadedFromPrior = true;
    }
    if (!hasSavedSelection && priorVenueContext.found) {
      if (!state.guestCount && priorVenueContext.guestCount) {
        state.guestCount = priorVenueContext.guestCount;
      }
      if (!state.eventDate && priorVenueContext.eventDate) {
        state.eventDate = priorVenueContext.eventDate;
      }
    }

    function showStatus(message, isError) {
      if (!els.storageStatus) {
        return;
      }
      els.storageStatus.textContent = message;
      els.storageStatus.classList.toggle("status-banner--error", Boolean(isError));
      els.storageStatus.hidden = false;
    }

    function setFieldError(targetEl, errorEl, message) {
      if (!targetEl || !errorEl) {
        return;
      }
      if (message) {
        targetEl.setAttribute("aria-invalid", "true");
        errorEl.textContent = message;
        errorEl.hidden = false;
      } else {
        targetEl.removeAttribute("aria-invalid");
        errorEl.textContent = "";
        errorEl.hidden = true;
      }
    }

    function renderPriorContext() {
      if (priorServices.found) {
        els.priorServicesText.textContent =
          "Found in services: " + priorServices.selected.join(", ") +
          (priorServices.packageTier ? " (Tier: " + priorServices.packageTier + ")" : "") + ".";
        els.loadPriorServicesBtn.disabled = false;
      } else {
        els.priorServicesText.textContent =
          "No prior service selections found in localStorage[\"services\"] on this origin.";
        els.loadPriorServicesBtn.disabled = true;
      }

      if (priorVenueContext.found) {
        var parts = [];
        if (priorVenueContext.venues.length > 0) {
          parts.push("Shortlisted venues: " + priorVenueContext.venues.join(", "));
        }
        if (priorVenueContext.guestCount) {
          parts.push("Guests: " + priorVenueContext.guestCount);
        }
        if (priorVenueContext.eventDate) {
          parts.push("Date: " + priorVenueContext.eventDate);
        }
        els.priorVenueText.textContent = "M.Hassan 1 context: " + parts.join(" · ") + ".";
      } else {
        els.priorVenueText.textContent = "M.Hassan 1 context: None saved on this origin.";
      }
    }

    function syncFormFromState() {
      els.guestInput.value = state.guestCount;
      els.dateInput.value = state.eventDate;
      els.notesInput.value = state.selectionNotes;
    }

    function updateSummary(isPersisted) {
      var venueObj = findVenue(state.venue);
      var selectedServices = getSelectedServicesList(state.selected);
      var venueCost = venueObj ? venueObj.pricePkr : 0;
      var servicesCost = selectedServices.reduce(function (sum, item) {
        return sum + item.estimatePkr;
      }, 0);
      var totalCost = venueCost + servicesCost;

      els.venueStatusPill.textContent = venueObj
        ? venueObj.name + " (" + venueObj.capacity + " guests)"
        : "No venue selected";

      els.servicesCountPill.textContent = selectedServices.length + " of " + SERVICES.length + " selected";

      els.summaryVenueValue.textContent = venueObj
        ? venueObj.name + " (" + formatPkr(venueObj.pricePkr) + ")"
        : "None selected";

      els.summaryServicesValue.textContent = selectedServices.length > 0
        ? selectedServices.length + " of " + SERVICES.length + " (" + formatPkr(servicesCost) + ")"
        : "0 of " + SERVICES.length + " services";

      els.summaryTotalValue.textContent = formatPkr(totalCost);

      if (typeof isPersisted === "boolean") {
        hasSavedSelection = isPersisted;
      }

      els.summarySaveBadge.textContent = hasSavedSelection
        ? "Saved under selection"
        : "Unsaved changes";

      if (!venueObj && selectedServices.length === 0) {
        els.summaryDetailsText.textContent =
          "Choose one venue and at least one service, then click Validate & Save Selection.";
        return;
      }

      var summaryParts = [];
      summaryParts.push("Venue: " + (venueObj ? venueObj.name : "Not chosen yet"));
      summaryParts.push("Services: " + (selectedServices.length > 0 ? selectedServices.map(function (s) { return s.name; }).join(", ") : "None"));
      if (state.guestCount) {
        summaryParts.push("Guests: " + state.guestCount);
      }
      if (state.eventDate) {
        summaryParts.push("Date: " + state.eventDate);
      }
      els.summaryDetailsText.textContent = summaryParts.join(" · ") + ".";
    }

    function buildVenueCard(venue, isSelected) {
      var article = document.createElement("article");
      article.className = "option-card" + (isSelected ? " option-card--selected" : "");
      article.setAttribute("role", "listitem");

      var media = document.createElement("div");
      media.className = "option-media";
      var img = document.createElement("img");
      img.src = venue.image;
      img.alt = venue.alt;
      img.width = 320;
      img.height = 180;
      media.appendChild(img);

      var body = document.createElement("div");
      body.className = "option-body";

      var top = document.createElement("div");
      top.className = "option-top";

      var title = document.createElement("h3");
      title.className = "option-title";
      title.textContent = venue.name;

      var tag = document.createElement("span");
      tag.className = "option-tag";
      tag.textContent = venue.ambience;

      top.appendChild(title);
      top.appendChild(tag);

      var specs = document.createElement("ul");
      specs.className = "option-specs";

      var capLi = document.createElement("li");
      var capStrong = document.createElement("strong");
      capStrong.textContent = "Capacity: ";
      capLi.appendChild(capStrong);
      capLi.appendChild(document.createTextNode(venue.capacity + " guests"));

      var priceLi = document.createElement("li");
      var priceStrong = document.createElement("strong");
      priceStrong.textContent = "Estimate: ";
      priceLi.appendChild(priceStrong);
      priceLi.appendChild(document.createTextNode(formatPkr(venue.pricePkr)));

      specs.appendChild(capLi);
      specs.appendChild(priceLi);

      var desc = document.createElement("p");
      desc.className = "option-desc";
      desc.textContent = venue.description;

      var label = document.createElement("label");
      label.className = "option-control-label";

      var radio = document.createElement("input");
      radio.type = "radio";
      radio.name = "venue";
      radio.id = "venue-" + venue.id;
      radio.className = "option-input venue-radio";
      radio.value = venue.name;
      radio.checked = isSelected;
      radio.setAttribute("aria-label", "Select " + venue.name + " venue");

      var controlText = document.createElement("span");
      controlText.textContent = isSelected ? "Selected Venue" : "Choose Venue";

      radio.addEventListener("change", function () {
        if (radio.checked) {
          state.venue = venue.name;
          setFieldError(els.venueFieldset, els.venueError, "");
          var guestValidation = validateGuestCount(els.guestInput.value, venue);
          setFieldError(els.guestInput, els.guestError, guestValidation.valid ? "" : guestValidation.error);
          renderVenues();
          updateSummary(false);
          showStatus("Selected venue: " + venue.name + ". Click Validate & Save Selection to save.", false);
        }
      });

      label.appendChild(radio);
      label.appendChild(controlText);

      body.appendChild(top);
      body.appendChild(specs);
      body.appendChild(desc);
      body.appendChild(label);

      article.appendChild(media);
      article.appendChild(body);
      return article;
    }

    function renderVenues() {
      venueList.innerHTML = "";
      VENUES.forEach(function (venue) {
        var isSelected = state.venue === venue.name;
        venueList.appendChild(buildVenueCard(venue, isSelected));
      });
    }

    function buildServiceCard(service, isSelected) {
      var article = document.createElement("article");
      article.className = "option-card" + (isSelected ? " option-card--selected" : "");
      article.setAttribute("role", "listitem");

      var media = document.createElement("div");
      media.className = "option-media";
      var img = document.createElement("img");
      img.src = service.image;
      img.alt = service.alt;
      img.width = 320;
      img.height = 180;
      media.appendChild(img);

      var body = document.createElement("div");
      body.className = "option-body";

      var top = document.createElement("div");
      top.className = "option-top";

      var title = document.createElement("h3");
      title.className = "option-title";
      title.textContent = service.name;

      var tag = document.createElement("span");
      tag.className = "option-tag";
      tag.textContent = service.category;

      top.appendChild(title);
      top.appendChild(tag);

      var specs = document.createElement("ul");
      specs.className = "option-specs";
      var priceLi = document.createElement("li");
      var priceStrong = document.createElement("strong");
      priceStrong.textContent = "Estimate: ";
      priceLi.appendChild(priceStrong);
      priceLi.appendChild(document.createTextNode(formatPkr(service.estimatePkr)));
      specs.appendChild(priceLi);

      var desc = document.createElement("p");
      desc.className = "option-desc";
      desc.textContent = service.description;

      var label = document.createElement("label");
      label.className = "option-control-label";

      var checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.name = "services";
      checkbox.id = "service-" + service.id;
      checkbox.className = "option-input service-checkbox";
      checkbox.value = service.name;
      checkbox.checked = isSelected;
      checkbox.setAttribute("aria-label", "Select " + service.name + " service");

      var controlText = document.createElement("span");
      controlText.textContent = isSelected ? "Selected" : "Select Service";

      checkbox.addEventListener("change", function () {
        if (checkbox.checked) {
          if (state.selected.indexOf(service.name) === -1) {
            state.selected.push(service.name);
          }
          setFieldError(els.servicesFieldset, els.servicesError, "");
        } else {
          state.selected = state.selected.filter(function (name) {
            return name !== service.name;
          });
        }
        state.selected = normalizeSelectedServices(state.selected);
        article.classList.toggle("option-card--selected", checkbox.checked);
        controlText.textContent = checkbox.checked ? "Selected" : "Select Service";
        updateSummary(false);
        showStatus("Updated service selection (" + state.selected.length + " checked). Click Validate & Save Selection to save.", false);
      });

      label.appendChild(checkbox);
      label.appendChild(controlText);

      body.appendChild(top);
      body.appendChild(specs);
      body.appendChild(desc);
      body.appendChild(label);

      article.appendChild(media);
      article.appendChild(body);
      return article;
    }

    function renderServices() {
      serviceList.innerHTML = "";
      SERVICES.forEach(function (service) {
        var isSelected = state.selected.indexOf(service.name) !== -1;
        serviceList.appendChild(buildServiceCard(service, isSelected));
      });
    }

    function validateAndSaveSelection() {
      var venueObj = findVenue(state.venue);
      var guestCheck = validateGuestCount(els.guestInput.value, venueObj);
      var dateCheck = validateEventDate(els.dateInput.value);
      var hasVenue = Boolean(venueObj);
      var hasServices = state.selected.length > 0;

      setFieldError(els.guestInput, els.guestError, guestCheck.valid ? "" : guestCheck.error);
      setFieldError(els.dateInput, els.dateError, dateCheck.valid ? "" : dateCheck.error);
      setFieldError(
        els.venueFieldset,
        els.venueError,
        hasVenue ? "" : "Please select one wedding venue (Garden Pavilion, Rose Banquet, or Ivory Hall)."
      );
      setFieldError(
        els.servicesFieldset,
        els.servicesError,
        hasServices ? "" : "Please select at least one wedding service (Catering, Photography, Decoration, Makeup, or Music)."
      );

      if (!guestCheck.valid) {
        showStatus("Could not save: fix the guest count field.", true);
        els.guestInput.focus();
        return false;
      }
      if (!dateCheck.valid) {
        showStatus("Could not save: fix the wedding event date field.", true);
        els.dateInput.focus();
        return false;
      }
      if (!hasVenue) {
        showStatus("Could not save: choose one wedding venue.", true);
        var firstVenueRadio = venueList.querySelector(".venue-radio");
        if (firstVenueRadio) {
          firstVenueRadio.focus();
        }
        return false;
      }
      if (!hasServices) {
        showStatus("Could not save: select at least one wedding service.", true);
        var firstServiceCheckbox = serviceList.querySelector(".service-checkbox");
        if (firstServiceCheckbox) {
          firstServiceCheckbox.focus();
        }
        return false;
      }

      state.venue = venueObj.name;
      state.guestCount = els.guestInput.value.trim();
      state.eventDate = dateCheck.date;
      state.selectionNotes = els.notesInput.value;
      state.selected = normalizeSelectedServices(state.selected);

      var saved = saveSelectionState(state);
      if (saved) {
        updateSummary(true);
        showStatus(
          "Saved " + state.venue + " and " + state.selected.length +
          " service" + (state.selected.length === 1 ? "" : "s") +
          " under localStorage[\"selection\"].",
          false
        );
      } else {
        showStatus("Unable to save to localStorage in this browser context.", true);
      }
      return saved;
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      validateAndSaveSelection();
    });

    els.guestInput.addEventListener("input", function () {
      var venueObj = findVenue(state.venue);
      var check = validateGuestCount(els.guestInput.value, venueObj);
      setFieldError(els.guestInput, els.guestError, check.valid ? "" : check.error);
      if (check.valid) {
        state.guestCount = els.guestInput.value.trim();
        updateSummary(false);
      }
    });

    els.guestInput.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        els.guestInput.value = "";
        setFieldError(els.guestInput, els.guestError, "");
        state.guestCount = "";
        updateSummary(false);
        showStatus("Guest count cleared.", false);
      }
    });

    els.dateInput.addEventListener("change", function () {
      var check = validateEventDate(els.dateInput.value);
      setFieldError(els.dateInput, els.dateError, check.valid ? "" : check.error);
      if (check.valid) {
        state.eventDate = check.date;
        updateSummary(false);
      }
    });

    els.notesInput.addEventListener("input", function () {
      state.selectionNotes = els.notesInput.value;
      updateSummary(false);
    });

    els.selectAllServicesBtn.addEventListener("click", function () {
      state.selected = SERVICE_NAMES.slice();
      setFieldError(els.servicesFieldset, els.servicesError, "");
      renderServices();
      updateSummary(false);
      showStatus("Checked all 5 wedding services. Click Validate & Save Selection to save.", false);
    });

    els.loadPriorServicesBtn.addEventListener("click", function () {
      priorServices = readPriorServices();
      if (!priorServices.found) {
        showStatus("No prior services found in localStorage[\"services\"].", true);
        return;
      }
      state.selected = priorServices.selected.slice();
      setFieldError(els.servicesFieldset, els.servicesError, "");
      renderServices();
      updateSummary(false);
      showStatus("Loaded prior services (" + state.selected.join(", ") + ") from localStorage[\"services\"].", false);
    });

    els.resetFormBtn.addEventListener("click", function () {
      state = createDefaultState();
      syncFormFromState();
      setFieldError(els.guestInput, els.guestError, "");
      setFieldError(els.dateInput, els.dateError, "");
      setFieldError(els.venueFieldset, els.venueError, "");
      setFieldError(els.servicesFieldset, els.servicesError, "");
      renderVenues();
      renderServices();
      updateSummary(false);
      showStatus("Reset form selections. Choose a venue and at least one service to save.", false);
    });

    els.clearStorageBtn.addEventListener("click", function () {
      state = createDefaultState();
      try {
        window.localStorage.removeItem(STORAGE_KEY);
      } catch (_err) {
        // Ignore restricted storage removal errors
      }
      syncFormFromState();
      setFieldError(els.guestInput, els.guestError, "");
      setFieldError(els.dateInput, els.dateError, "");
      setFieldError(els.venueFieldset, els.venueError, "");
      setFieldError(els.servicesFieldset, els.servicesError, "");
      renderVenues();
      renderServices();
      updateSummary(false);
      showStatus("Cleared saved data from localStorage[\"selection\"]. Sibling keys left intact.", false);
    });

    // Initial restore & render
    renderPriorContext();
    syncFormFromState();
    renderVenues();
    renderServices();
    updateSummary(hasSavedSelection);

    if (preloadedFromPrior) {
      showStatus(
        "Pre-loaded prior services (" + state.selected.join(", ") + ") from localStorage[\"services\"]. Select a venue and save.",
        false
      );
    }
  }

  function initSummarySubpage() {
    var container = document.getElementById("selection-summary-details");
    var siblingContainer = document.getElementById("sibling-context-details");
    if (!container) {
      return;
    }

    setupMobileNav();

    var loaded = loadSelectionState();
    var state = loaded.state;
    var venueObj = findVenue(state.venue);
    var selectedServices = getSelectedServicesList(state.selected);
    var venueCost = venueObj ? venueObj.pricePkr : 0;
    var servicesCost = selectedServices.reduce(function (sum, item) {
      return sum + item.estimatePkr;
    }, 0);
    var totalCost = venueCost + servicesCost;

    container.innerHTML = "";

    var metaList = document.createElement("ul");
    metaList.className = "option-specs";
    var rows = [
      ["Storage Status", loaded.exists ? "Saved under localStorage[\"selection\"]" : "Not saved yet"],
      ["Selected Venue", venueObj ? venueObj.name + " (" + venueObj.capacity + " guests · " + formatPkr(venueObj.pricePkr) + ")" : "None selected"],
      ["Expected Guest Count", state.guestCount ? state.guestCount + " guests" : "Not specified"],
      ["Wedding Event Date", state.eventDate || "Not specified"],
      ["Selection Notes", state.selectionNotes || "None added yet"],
      ["Combined Illustrative Total", formatPkr(totalCost)]
    ];

    rows.forEach(function (pair) {
      var li = document.createElement("li");
      var strong = document.createElement("strong");
      strong.textContent = pair[0] + ": ";
      li.appendChild(strong);
      li.appendChild(document.createTextNode(pair[1]));
      metaList.appendChild(li);
    });
    container.appendChild(metaList);

    var heading = document.createElement("h3");
    heading.textContent = "Checked Services (" + selectedServices.length + ")";
    container.appendChild(heading);

    if (selectedServices.length === 0) {
      var emptyMsg = document.createElement("p");
      emptyMsg.className = "panel-note";
      emptyMsg.textContent = "No services are currently saved under localStorage[\"selection\"]. Return to Venue & Service Selection to choose options.";
      container.appendChild(emptyMsg);
    } else {
      var grid = document.createElement("div");
      grid.className = "cards-grid";
      selectedServices.forEach(function (service) {
        var card = document.createElement("article");
        card.className = "option-card option-card--selected";

        var body = document.createElement("div");
        body.className = "option-body";

        var title = document.createElement("h4");
        title.className = "option-title";
        title.textContent = service.name;

        var desc = document.createElement("p");
        desc.className = "option-desc";
        desc.textContent = service.category + " · " + formatPkr(service.estimatePkr);

        body.appendChild(title);
        body.appendChild(desc);
        card.appendChild(body);
        grid.appendChild(card);
      });
      container.appendChild(grid);
    }

    if (siblingContainer) {
      siblingContainer.innerHTML = "";
      var priorServices = readPriorServices();
      var priorVenues = readPriorVenueContext();
      var weddingData = readJsonStorage(PRIOR_WEDDING_KEY);

      var list = document.createElement("ul");
      list.className = "option-specs";

      var servicesLi = document.createElement("li");
      var servicesStrong = document.createElement("strong");
      servicesStrong.textContent = "Prior services key: ";
      servicesLi.appendChild(servicesStrong);
      servicesLi.appendChild(document.createTextNode(
        priorServices.found ? priorServices.selected.join(", ") : "No saved services found on this origin."
      ));

      var venuesLi = document.createElement("li");
      var venuesStrong = document.createElement("strong");
      venuesStrong.textContent = "M.Hassan 1 venues key: ";
      venuesLi.appendChild(venuesStrong);
      venuesLi.appendChild(document.createTextNode(
        priorVenues.venues.length > 0 ? priorVenues.venues.join(", ") : "No shortlisted venues found on this origin."
      ));

      var weddingLi = document.createElement("li");
      var weddingStrong = document.createElement("strong");
      weddingStrong.textContent = "Shared wedding key: ";
      weddingLi.appendChild(weddingStrong);
      if (weddingData && typeof weddingData === "object") {
        var styleText = weddingData.style || "Unset";
        var eventsText = Array.isArray(weddingData.events) && weddingData.events.length > 0
          ? weddingData.events.join(", ")
          : "None";
        weddingLi.appendChild(document.createTextNode(styleText + " (" + eventsText + ")"));
      } else {
        weddingLi.appendChild(document.createTextNode("No saved wedding data found on this origin."));
      }

      list.appendChild(servicesLi);
      list.appendChild(venuesLi);
      list.appendChild(weddingLi);
      siblingContainer.appendChild(list);
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    var pageType = document.body ? document.body.getAttribute("data-page") : "";
    if (pageType === "selection") {
      initSelectionPage();
    } else if (pageType === "summary") {
      initSummarySubpage();
    }
  });
})();
