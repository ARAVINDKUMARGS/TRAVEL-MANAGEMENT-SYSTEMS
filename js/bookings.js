/* ==========================================================
   VOYAGE LUXE — BOOKING HISTORY & CANCELLATION MODULE
   ========================================================== */
(function () {
  "use strict";

  const data = window.VoyageData;
  const store = window.VoyageStore;
  const ui = window.VoyageUI;
  if (!data || !store) return;

  const listEl = document.getElementById("bk-list");
  const emptyEl = document.getElementById("bk-empty");
  const tabsEl = document.getElementById("bk-tabs");
  const searchInput = document.getElementById("bk-search");

  const detailModal = document.getElementById("bk-detail-modal");
  const detailClose = document.getElementById("bk-modal-close");
  const detailTitle = document.getElementById("bk-modal-title");
  const detailBody = document.getElementById("bk-modal-body");

  const cancelModal = document.getElementById("bk-cancel-modal");
  const cancelClose = document.getElementById("bk-cancel-close");
  const cancelAbort = document.getElementById("bk-cancel-abort");
  const cancelConfirm = document.getElementById("bk-cancel-confirm");
  const cancelText = document.getElementById("bk-cancel-text");

  if (!listEl) return;

  let activeStatus = "All";
  let pendingCancelRef = "";

  function escape(str) {
    return ui ? ui.escapeHtml(str) : String(str || "");
  }

  function statusBadgeClass(status) {
    if (status === "Upcoming") return "vl-badge-success";
    if (status === "Cancelled") return "vl-badge-danger";
    return "vl-badge-gold";
  }

  function renderBookings() {
    const query = searchInput ? searchInput.value.trim().toLowerCase() : "";
    const all = store.getBookings();

    const filtered = all.filter((b) => {
      const matchStatus = activeStatus === "All" || b.status === activeStatus;
      const haystack = [
        b.reference,
        b.destinationName,
        b.hotelName,
        b.roomName,
        b.guestName,
        b.status
      ]
        .join(" ")
        .toLowerCase();
      const matchQuery = !query || haystack.includes(query);
      return matchStatus && matchQuery;
    });

    if (emptyEl) emptyEl.hidden = filtered.length > 0;

    listEl.innerHTML = filtered
      .map((b) => {
        const canCancel = b.status === "Upcoming";
        return `
          <article class="vl-card bk-card">
            <div>
              <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:6px;">
                <span class="vl-badge vl-badge-navy">${escape(b.reference)}</span>
                <span class="vl-badge ${statusBadgeClass(b.status)}">${escape(b.status)}</span>
                <small style="color:var(--vl-muted);">Booked on ${escape(b.bookingDate || "—")}</small>
              </div>
              <h2 style="font-size:24px;margin:4px 0;">${escape(b.hotelName)}</h2>
              <p style="margin:0;color:var(--vl-muted);font-size:13.5px;">
                ${escape(b.destinationName)} · ${escape(b.roomName)}
              </p>

              <div class="bk-meta-grid">
                <div>
                  <small>Check-in / Out</small>
                  <strong>${escape(b.checkIn)} → ${escape(b.checkOut)}</strong>
                </div>
                <div>
                  <small>Guests</small>
                  <strong>${b.guests || 1} Guest(s) · ${b.rooms || 1} Room(s)</strong>
                </div>
                <div>
                  <small>Primary Guest</small>
                  <strong>${escape(b.guestName)}</strong>
                </div>
                <div>
                  <small>Total Estimate</small>
                  <strong>${data.formatCurrency(b.totalCost || b.estimatedTotal || 0)}</strong>
                </div>
              </div>
            </div>

            <div class="bk-actions">
              <button type="button" class="vl-btn vl-btn-sm vl-btn-navy" data-view-ref="${escape(b.reference)}">
                View Details
              </button>
              ${
                canCancel
                  ? `<button type="button" class="vl-btn vl-btn-sm vl-btn-danger" data-cancel-ref="${escape(b.reference)}">Cancel Booking</button>`
                  : `<span style="font-size:12px;color:var(--vl-muted);">${
                      b.status === "Cancelled" ? "Cancelled on " + escape(b.cancelledAt || "—") : "Trip Completed"
                    }</span>`
              }
            </div>
          </article>
        `;
      })
      .join("");
  }

  function openDetailModal(ref) {
    const b = store.getBookings().find((item) => item.reference === ref);
    if (!b || !detailModal) return;

    if (detailTitle) detailTitle.textContent = `${b.hotelName} (${b.reference})`;
    if (detailBody) {
      detailBody.innerHTML = `
        <div style="display:grid;gap:10px;font-size:14px;">
          <div style="display:flex;justify-content:space-between;border-bottom:1px solid var(--vl-soft-gray);padding:8px 0;">
            <span style="color:var(--vl-muted);">Status</span>
            <span class="vl-badge ${statusBadgeClass(b.status)}">${escape(b.status)}</span>
          </div>
          <div style="display:flex;justify-content:space-between;border-bottom:1px solid var(--vl-soft-gray);padding:8px 0;">
            <span style="color:var(--vl-muted);">Destination</span>
            <strong>${escape(b.destinationName)}</strong>
          </div>
          <div style="display:flex;justify-content:space-between;border-bottom:1px solid var(--vl-soft-gray);padding:8px 0;">
            <span style="color:var(--vl-muted);">Room</span>
            <strong>${escape(b.roomName)} (${b.rooms || 1} room)</strong>
          </div>
          <div style="display:flex;justify-content:space-between;border-bottom:1px solid var(--vl-soft-gray);padding:8px 0;">
            <span style="color:var(--vl-muted);">Stay Dates</span>
            <strong>${escape(b.checkIn)} to ${escape(b.checkOut)} (${b.nights || 1} nights)</strong>
          </div>
          <div style="display:flex;justify-content:space-between;border-bottom:1px solid var(--vl-soft-gray);padding:8px 0;">
            <span style="color:var(--vl-muted);">Guest</span>
            <strong>${escape(b.guestName)} (${escape(b.email || "—")})</strong>
          </div>
          <div style="display:flex;justify-content:space-between;border-bottom:1px solid var(--vl-soft-gray);padding:8px 0;">
            <span style="color:var(--vl-muted);">Special Requests</span>
            <strong>${escape(b.specialRequests || "None")}</strong>
          </div>
          <div style="display:flex;justify-content:space-between;padding:8px 0;font-size:16px;">
            <span style="color:var(--vl-muted);">Total Demo Estimate</span>
            <strong>${data.formatCurrency(b.totalCost || b.estimatedTotal || 0)}</strong>
          </div>
        </div>
        <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:20px;">
          <a href="budget.html" class="vl-btn vl-btn-sm vl-btn-gold">Open Budget Calculator</a>
          <a href="schedule.html" class="vl-btn vl-btn-sm vl-btn-outline">View Day-wise Schedule</a>
        </div>
      `;
    }
    detailModal.classList.add("is-open");
    if (detailClose) detailClose.focus();
  }

  function openCancelModal(ref) {
    const b = store.getBookings().find((item) => item.reference === ref);
    if (!b || b.status !== "Upcoming" || !cancelModal) return;
    pendingCancelRef = ref;
    if (cancelText) {
      cancelText.textContent = `Are you sure you want to cancel booking ${b.reference} for ${b.hotelName} (${b.checkIn} to ${b.checkOut})?`;
    }
    cancelModal.classList.add("is-open");
    if (cancelAbort) cancelAbort.focus();
  }

  function closeAllModals() {
    if (detailModal) detailModal.classList.remove("is-open");
    if (cancelModal) cancelModal.classList.remove("is-open");
    pendingCancelRef = "";
  }

  if (tabsEl) {
    tabsEl.addEventListener("click", (event) => {
      const tab = event.target.closest("[data-status]");
      if (!tab) return;
      activeStatus = tab.dataset.status;
      tabsEl.querySelectorAll(".bk-tab").forEach((t) => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });
      renderBookings();
    });
  }

  if (searchInput) searchInput.addEventListener("input", renderBookings);

  listEl.addEventListener("click", (event) => {
    const viewBtn = event.target.closest("[data-view-ref]");
    if (viewBtn) {
      openDetailModal(viewBtn.dataset.viewRef);
      return;
    }
    const cancelBtn = event.target.closest("[data-cancel-ref]");
    if (cancelBtn) {
      openCancelModal(cancelBtn.dataset.cancelRef);
    }
  });

  if (cancelConfirm) {
    cancelConfirm.addEventListener("click", () => {
      if (!pendingCancelRef) return;
      const updated = store.cancelBooking(pendingCancelRef);
      closeAllModals();
      renderBookings();
      if (updated && ui) {
        ui.toast(`Booking ${updated.reference} status updated to Cancelled (demo).`, "success");
      }
    });
  }

  [detailClose, cancelClose, cancelAbort].forEach((btn) => {
    if (btn) btn.addEventListener("click", closeAllModals);
  });

  [detailModal, cancelModal].forEach((m) => {
    if (m) {
      m.addEventListener("click", (event) => {
        if (event.target === m) closeAllModals();
      });
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeAllModals();
  });

  renderBookings();
})();
