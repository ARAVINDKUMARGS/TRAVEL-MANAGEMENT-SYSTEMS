/* ==========================================================
   VOYAGE LUXE — BUDGET CALCULATOR LOGIC (URVASHI)
   ========================================================== */
(function () {
  "use strict";

  const data = window.VoyageData;
  const store = window.VoyageStore;
  const ui = window.VoyageUI;
  if (!data || !store) return;

  const form = document.getElementById("budgetForm");
  if (!form) return;

  const CATEGORIES = [
    { id: "transport", label: "Transportation" },
    { id: "hotel", label: "Hotel & Stay" },
    { id: "food", label: "Food & Dining" },
    { id: "activities", label: "Activities & Tours" },
    { id: "shopping", label: "Shopping" },
    { id: "other", label: "Other Expenses" }
  ];

  const destInput = document.getElementById("bgDestination");
  const destOptions = document.getElementById("bgDestinationOptions");
  const travellersInput = document.getElementById("travellers");
  const daysInput = document.getElementById("days");
  const errorEl = document.getElementById("errorMessage");

  const totalBudgetEl = document.getElementById("totalBudget");
  const perPersonEl = document.getElementById("perPerson");
  const perDayEl = document.getElementById("perDay");
  const perPersonDayEl = document.getElementById("perPersonDay");
  const travellerCountEl = document.getElementById("travellerCount");
  const dayCountEl = document.getElementById("dayCount");
  const summaryDestEl = document.getElementById("bg-summary-dest");
  const barsEl = document.getElementById("bg-breakdown-bars");
  const msgEl = document.getElementById("budgetMessage");
  const syncInfoEl = document.getElementById("bg-sync-info");
  const syncBtn = document.getElementById("bg-sync-hotel-btn");
  const resetBtn = document.getElementById("resetBtn");

  function formatMoney(val) {
    return (
      "₹" +
      Number(val || 0).toLocaleString("en-IN", {
        maximumFractionDigits: 0
      })
    );
  }

  function populateDestinationsList() {
    if (!destOptions) return;
    destOptions.innerHTML = data.DESTINATIONS.map(
      (d) => `<option value="${ui.escapeHtml(d.name)}">`
    ).join("");
  }

  function nightsBetween(start, end) {
    if (!start || !end || end <= start) return 0;
    const a = start.split("-").map(Number);
    const b = end.split("-").map(Number);
    return Math.round(
      (Date.UTC(b[0], b[1] - 1, b[2]) - Date.UTC(a[0], a[1] - 1, a[2])) / 86400000
    );
  }

  function updateSyncBanner() {
    if (!syncInfoEl) return;
    const trip = store.getActiveTrip();
    if (!trip) {
      syncInfoEl.textContent =
        "No destination or hotel selected yet — choose one on Destinations/Hotels or enter amounts below.";
      return;
    }
    if (trip.hotelName) {
      const nights = trip.nights || nightsBetween(trip.checkIn, trip.checkOut) || 3;
      const roomCost = trip.roomCost || (trip.pricePerNight ? trip.pricePerNight * nights : 0);
      syncInfoEl.textContent = `Active Stay: ${trip.hotelName}${trip.roomName ? " (" + trip.roomName + ")" : ""} · ${nights} night(s) · Est. Stay ${formatMoney(roomCost)}`;
    } else if (trip.name) {
      syncInfoEl.textContent = `Selected Destination: ${trip.name}, ${trip.country} (Est. ${formatMoney(trip.budgetPerPerson)} / person)`;
    }
  }

  function syncFromTrip(showToast) {
    const trip = store.getActiveTrip();
    if (!trip) {
      if (showToast && ui) ui.toast("No selected hotel or booking found to sync.", "error");
      return;
    }

    if (trip.hotelName) {
      const nights = trip.nights || nightsBetween(trip.checkIn, trip.checkOut) || 3;
      const hotelTotal = trip.roomCost || (trip.pricePerNight ? trip.pricePerNight * nights : 0);
      if (destInput) destInput.value = trip.destinationName || trip.location || "";
      if (daysInput) daysInput.value = String(nights);
      if (travellersInput && trip.guests) travellersInput.value = String(trip.guests);
      const hotelField = document.getElementById("hotel");
      if (hotelField && hotelTotal > 0) hotelField.value = String(hotelTotal);
      if (trip.additionalCost) {
        const otherField = document.getElementById("other");
        if (otherField && !otherField.value) otherField.value = String(trip.additionalCost);
      }
    } else if (trip.name) {
      if (destInput) destInput.value = trip.name;
      const nightsMatch = String(trip.duration || "").match(/\d+/);
      if (nightsMatch && daysInput) daysInput.value = nightsMatch[0];
    }

    calculate(true);
    if (showToast && ui) ui.toast("Budget synced with your selected trip!", "success");
  }

  function readNumericInput(el, defaultVal) {
    const raw = el ? el.value.trim() : "";
    if (raw === "") return { valid: true, value: defaultVal };
    const n = Number(raw);
    if (!Number.isFinite(n) || n < 0) return { valid: false, value: 0 };
    return { valid: true, value: n };
  }

  function calculate(persist) {
    if (errorEl) errorEl.textContent = "";

    const values = {};
    let total = 0;

    for (const cat of CATEGORIES) {
      const input = document.getElementById(cat.id);
      const parsed = readNumericInput(input, 0);
      if (!parsed.valid) {
        if (errorEl) {
          errorEl.textContent = `Please enter a valid non-negative number for ${cat.label}.`;
        }
        return false;
      }
      values[cat.id] = parsed.value;
      total += parsed.value;
    }

    const travellers = Number(travellersInput.value);
    const days = Number(daysInput.value);

    if (!Number.isInteger(travellers) || travellers < 1 || !Number.isInteger(days) || days < 1) {
      if (errorEl) {
        errorEl.textContent = "Travellers and travel days must be whole numbers of at least 1.";
      }
      return false;
    }

    const perPerson = total / travellers;
    const perDay = total / days;
    const perPersonDay = total / (travellers * days);

    if (totalBudgetEl) totalBudgetEl.textContent = formatMoney(total);
    if (perPersonEl) perPersonEl.textContent = formatMoney(perPerson);
    if (perDayEl) perDayEl.textContent = formatMoney(perDay);
    if (perPersonDayEl) perPersonDayEl.textContent = formatMoney(perPersonDay);
    if (travellerCountEl) travellerCountEl.textContent = String(travellers);
    if (dayCountEl) dayCountEl.textContent = String(days);
    if (summaryDestEl) {
      const dName = destInput ? destInput.value.trim() : "";
      summaryDestEl.textContent = dName ? `Destination: ${dName}` : "Custom Journey Estimate";
    }

    if (barsEl) {
      barsEl.innerHTML = CATEGORIES.map((cat) => {
        const amt = values[cat.id];
        const pct = total > 0 ? Math.round((amt / total) * 100) : 0;
        return `
          <div class="bg-bar-item">
            <div class="bg-bar-label">
              <span>${cat.label} (${pct}%)</span>
              <strong>${formatMoney(amt)}</strong>
            </div>
            <div class="bg-bar-track">
              <div class="bg-bar-fill" style="width:${pct}%"></div>
            </div>
          </div>
        `;
      }).join("");
    }

    if (msgEl) {
      if (total === 0) {
        msgEl.textContent = "✦ Enter your trip costs above to build a real-time breakdown.";
      } else if (perPersonDay <= 4000) {
        msgEl.textContent = "✦ Smart & balanced budget! Plenty of room for local dining experiences.";
      } else {
        msgEl.textContent = "✦ Luxury tier plan ready! Consider syncing your schedule for each day.";
      }
    }

    if (persist) {
      store.saveBudget({
        destination: destInput ? destInput.value.trim() : "",
        travellers: travellers,
        days: days,
        transport: values.transport,
        hotel: values.hotel,
        food: values.food,
        activities: values.activities,
        shopping: values.shopping,
        other: values.other,
        total: total
      });
    }

    return true;
  }

  function loadInitialState() {
    const params = new URLSearchParams(window.location.search);
    const paramDest = params.get("destination");
    const saved = store.getBudget();

    if (saved) {
      if (destInput && saved.destination) destInput.value = saved.destination;
      if (travellersInput && saved.travellers) travellersInput.value = String(saved.travellers);
      if (daysInput && saved.days) daysInput.value = String(saved.days);
      CATEGORIES.forEach((cat) => {
        const el = document.getElementById(cat.id);
        if (el && saved[cat.id]) el.value = String(saved[cat.id]);
      });
    } else if (paramDest) {
      const destObj = data.DESTINATIONS.find((d) => d.id === paramDest);
      if (destObj && destInput) destInput.value = destObj.name;
    } else {
      const activeTrip = store.getActiveTrip();
      if (activeTrip) syncFromTrip(false);
    }

    if (paramDest) {
      const destObj = data.DESTINATIONS.find((d) => d.id === paramDest);
      if (destObj && destInput) destInput.value = destObj.name;
    }

    updateSyncBanner();
    calculate(false);
  }

  form.addEventListener("input", () => calculate(true));
  form.addEventListener("change", () => calculate(true));
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (calculate(true) && ui) {
      ui.toast("Budget saved to this device.", "success");
    }
  });

  if (syncBtn) {
    syncBtn.addEventListener("click", () => syncFromTrip(true));
  }

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      CATEGORIES.forEach((cat) => {
        const el = document.getElementById(cat.id);
        if (el) el.value = "";
      });
      if (destInput) destInput.value = "";
      if (travellersInput) travellersInput.value = "2";
      if (daysInput) daysInput.value = "4";
      store.resetBudget();
      calculate(false);
      if (ui) ui.toast("Budget calculator reset.", "success");
    });
  }

  populateDestinationsList();
  loadInitialState();
})();
