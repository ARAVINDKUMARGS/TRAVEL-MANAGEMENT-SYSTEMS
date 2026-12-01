/* ==========================================================
   VOYAGE LUXE — DAY-WISE TRAVEL SCHEDULE MODULE (MUSKAN)
   ========================================================== */
(function () {
  "use strict";

  const data = window.VoyageData;
  const store = window.VoyageStore;
  const ui = window.VoyageUI;
  if (!data || !store) return;

  const dayTabs = document.getElementById("dayTabs");
  const activityList = document.getElementById("activityList");
  if (!dayTabs || !activityList) return;

  const dayTitleEl = document.getElementById("dayTitle");
  const activityCountEl = document.getElementById("activityCount");
  const tripTitleEl = document.getElementById("sc-trip-title");
  const tripSubtitleEl = document.getElementById("sc-trip-subtitle");

  const form = document.getElementById("activityForm");
  const formTitleEl = document.getElementById("sc-form-title");
  const formErrorEl = document.getElementById("sc-form-error");
  const submitBtn = document.getElementById("sc-submit-btn");
  const cancelEditBtn = document.getElementById("sc-cancel-edit-btn");

  const editingIdInput = document.getElementById("editingId");
  const editingDayInput = document.getElementById("editingDay");
  const nameInput = document.getElementById("activityName");
  const daySelect = document.getElementById("activityDay");
  const categorySelect = document.getElementById("activityCategory");
  const timeInput = document.getElementById("activityTime");
  const durationInput = document.getElementById("activityDuration");
  const locationInput = document.getElementById("activityLocation");
  const notesInput = document.getElementById("activityNotes");

  const addDayBtn = document.getElementById("sc-add-day-btn");
  const saveBtn = document.getElementById("sc-save-btn");
  const restoreBtn = document.getElementById("sc-restore-btn");
  const resetBtn = document.getElementById("sc-reset-btn");

  let itinerary = store.getItinerary();
  let currentDay = 1;

  function escape(str) {
    return ui ? ui.escapeHtml(str) : String(str || "");
  }

  function getDayNumbers() {
    return Object.keys(itinerary.days || {})
      .map(Number)
      .filter((n) => Number.isInteger(n) && n > 0)
      .sort((a, b) => a - b);
  }

  function syncTripHeader() {
    const active = store.getActiveTrip();
    if (!tripTitleEl || !tripSubtitleEl) return;
    if (active && active.hotelName) {
      tripTitleEl.textContent = active.destinationName
        ? `${active.destinationName} — ${active.hotelName}`
        : active.hotelName;
      const parts = [];
      if (active.reference) parts.push(`Booking ${active.reference}`);
      if (active.checkIn && active.checkOut) parts.push(`${active.checkIn} to ${active.checkOut}`);
      if (active.nights) parts.push(`${active.nights} Night(s)`);
      tripSubtitleEl.textContent = parts.length
        ? parts.join(" · ")
        : "Connected to your selected hotel stay.";
    } else if (active && active.name) {
      tripTitleEl.textContent = `${active.name}, ${active.country}`;
      tripSubtitleEl.textContent = `Duration: ${active.duration} · Best time: ${active.bestTime}`;
    } else {
      tripTitleEl.textContent = itinerary.tripName || "Signature Heritage & Luxury Escape";
      tripSubtitleEl.textContent = "Sample itinerary loaded — customize and save to this device.";
    }
  }

  function renderDayControls() {
    const days = getDayNumbers();
    if (!days.includes(currentDay)) currentDay = days[0] || 1;

    dayTabs.innerHTML = days
      .map(
        (d) => `
        <button type="button" class="sc-day-btn${d === currentDay ? " is-active" : ""}"
          data-day="${d}" role="tab" aria-selected="${d === currentDay}">
          Day ${d}
        </button>
      `
      )
      .join("");

    if (daySelect) {
      const prevVal = daySelect.value;
      daySelect.innerHTML = days
        .map((d) => `<option value="${d}">Day ${d}</option>`)
        .join("");
      daySelect.value = days.includes(Number(prevVal)) ? prevVal : String(currentDay);
    }
  }

  function sortActivities(list) {
    return list.slice().sort((a, b) => String(a.time || "").localeCompare(String(b.time || "")));
  }

  function renderActivities() {
    const dayItems = sortActivities(itinerary.days[currentDay] || []);
    if (dayTitleEl) dayTitleEl.textContent = `Day ${currentDay} Timeline`;
    if (activityCountEl) {
      activityCountEl.textContent = `${dayItems.length} ${dayItems.length === 1 ? "Activity" : "Activities"}`;
    }

    if (dayItems.length === 0) {
      activityList.innerHTML = `
        <div class="vl-empty">
          <h3>No activities scheduled for Day ${currentDay}</h3>
          <p>Use the form on the right to add sightseeing, dining, or hotel milestones.</p>
        </div>
      `;
      return;
    }

    activityList.innerHTML = dayItems
      .map(
        (act) => `
        <article class="vl-card sc-activity-card">
          <div class="sc-card-top">
            <span class="sc-time-chip">◷ ${escape(act.time)} · ${escape(act.duration || "1 hr")}</span>
            <span class="vl-badge vl-badge-gold">${escape(act.category || "Sightseeing")}</span>
          </div>
          <h3>${escape(act.name)}</h3>
          <div class="sc-activity-meta">⌖ ${escape(act.location)}</div>
          <p class="sc-activity-notes">${escape(act.notes || act.description || "")}</p>
          <div class="sc-card-actions">
            <button type="button" class="vl-btn vl-btn-sm vl-btn-outline" data-edit-id="${escape(act.id)}">Edit</button>
            <button type="button" class="vl-btn vl-btn-sm vl-btn-danger" data-delete-id="${escape(act.id)}">Delete</button>
          </div>
        </article>
      `
      )
      .join("");
  }

  function resetFormMode() {
    form.reset();
    if (editingIdInput) editingIdInput.value = "";
    if (editingDayInput) editingDayInput.value = "";
    if (daySelect) daySelect.value = String(currentDay);
    if (timeInput) timeInput.value = "09:30";
    if (durationInput) durationInput.value = "2 hrs";
    if (formTitleEl) formTitleEl.textContent = "Add New Activity";
    if (submitBtn) submitBtn.textContent = "+ Add Activity";
    if (cancelEditBtn) cancelEditBtn.hidden = true;
    if (formErrorEl) formErrorEl.textContent = "";
  }

  function startEdit(actId) {
    const items = itinerary.days[currentDay] || [];
    const found = items.find((item) => item.id === actId);
    if (!found) return;

    editingIdInput.value = found.id;
    editingDayInput.value = String(currentDay);
    nameInput.value = found.name || "";
    daySelect.value = String(currentDay);
    categorySelect.value = found.category || "Sightseeing";
    timeInput.value = found.time || "09:00";
    durationInput.value = found.duration || "1 hr";
    locationInput.value = found.location || "";
    notesInput.value = found.notes || found.description || "";

    if (formTitleEl) formTitleEl.textContent = "Edit Activity";
    if (submitBtn) submitBtn.textContent = "Save Activity Changes";
    if (cancelEditBtn) cancelEditBtn.hidden = false;
    nameInput.focus();
  }

  dayTabs.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-day]");
    if (!btn) return;
    currentDay = Number(btn.dataset.day);
    if (daySelect && !editingIdInput.value) daySelect.value = String(currentDay);
    renderDayControls();
    renderActivities();
  });

  if (addDayBtn) {
    addDayBtn.addEventListener("click", () => {
      const days = getDayNumbers();
      const nextDay = (days[days.length - 1] || 0) + 1;
      itinerary.days[nextDay] = [];
      currentDay = nextDay;
      store.saveItinerary(itinerary);
      renderDayControls();
      renderActivities();
      if (ui) ui.toast(`Day ${nextDay} added to your schedule.`, "success");
    });
  }

  activityList.addEventListener("click", (event) => {
    const editBtn = event.target.closest("[data-edit-id]");
    if (editBtn) {
      startEdit(editBtn.dataset.editId);
      return;
    }

    const delBtn = event.target.closest("[data-delete-id]");
    if (delBtn) {
      const id = delBtn.dataset.deleteId;
      itinerary.days[currentDay] = (itinerary.days[currentDay] || []).filter(
        (item) => item.id !== id
      );
      store.saveItinerary(itinerary);
      if (editingIdInput.value === id) resetFormMode();
      renderActivities();
      if (ui) ui.toast("Activity removed from schedule.", "success");
    }
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (formErrorEl) formErrorEl.textContent = "";

    const name = nameInput.value.trim();
    const targetDay = Number(daySelect.value);
    const category = categorySelect.value;
    const time = timeInput.value;
    const duration = durationInput.value.trim() || "1 hr";
    const location = locationInput.value.trim();
    const notes = notesInput.value.trim();

    if (!name || !time || !location || !notes) {
      if (formErrorEl) formErrorEl.textContent = "Please complete all required activity fields.";
      return;
    }

    if (!itinerary.days[targetDay]) itinerary.days[targetDay] = [];

    const editId = editingIdInput.value;
    const oldDay = Number(editingDayInput.value);

    if (editId) {
      // Remove from oldDay and insert updated item into targetDay
      if (itinerary.days[oldDay]) {
        itinerary.days[oldDay] = itinerary.days[oldDay].filter((item) => item.id !== editId);
      }
      itinerary.days[targetDay].push({
        id: editId,
        time: time,
        duration: duration,
        category: category,
        name: name,
        location: location,
        notes: notes
      });
      if (ui) ui.toast("Activity updated.", "success");
    } else {
      itinerary.days[targetDay].push({
        id: "act-" + Date.now().toString(36),
        time: time,
        duration: duration,
        category: category,
        name: name,
        location: location,
        notes: notes
      });
      if (ui) ui.toast("Activity added to Day " + targetDay + ".", "success");
    }

    store.saveItinerary(itinerary);
    currentDay = targetDay;
    resetFormMode();
    renderDayControls();
    renderActivities();
  });

  if (cancelEditBtn) cancelEditBtn.addEventListener("click", resetFormMode);

  if (saveBtn) {
    saveBtn.addEventListener("click", () => {
      store.saveItinerary(itinerary);
      if (ui) ui.toast("Itinerary saved to local browser storage.", "success");
    });
  }

  if (restoreBtn) {
    restoreBtn.addEventListener("click", () => {
      itinerary = store.getItinerary();
      renderDayControls();
      renderActivities();
      if (ui) ui.toast("Restored saved itinerary.", "success");
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      itinerary = store.resetItinerary();
      currentDay = 1;
      resetFormMode();
      renderDayControls();
      renderActivities();
      if (ui) ui.toast("Itinerary reset to sample schedule.", "success");
    });
  }

  syncTripHeader();
  renderDayControls();
  renderActivities();
})();
