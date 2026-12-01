/* ==========================================================
   VOYAGE LUXE — HOTELS & HOTEL DETAILS MODULE (PRASHANSHA)
   Safely powers both hotels.html and hotel-details.html
   ========================================================== */
(function () {
  "use strict";

  const data = window.VoyageData;
  const store = window.VoyageStore;
  const ui = window.VoyageUI;
  if (!data || !store) return;

  function escape(str) {
    return ui ? ui.escapeHtml(str) : String(str || "");
  }

  function todayStr() {
    const d = new Date();
    const pad = (n) => (n < 10 ? "0" + n : "" + n);
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  }

  function nextDayStr(dateStr) {
    const parts = dateStr.split("-");
    const d = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    d.setDate(d.getDate() + 1);
    const pad = (n) => (n < 10 ? "0" + n : "" + n);
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  }

  function nightsBetween(start, end) {
    if (!start || !end || end <= start) return 0;
    const a = start.split("-").map(Number);
    const b = end.split("-").map(Number);
    return Math.round(
      (Date.UTC(b[0], b[1] - 1, b[2]) - Date.UTC(a[0], a[1] - 1, a[2])) / 86400000
    );
  }

  function saveSelectionAndNotify(hotel, room, checkIn, checkOut, redirect) {
    const dest = data.DESTINATIONS.find((d) => d.id === hotel.destinationId);
    if (dest) store.setSelectedDestination(dest);

    store.setSelectedHotel({
      hotelId: hotel.id,
      hotelName: hotel.name,
      location: hotel.location,
      country: hotel.country,
      destinationId: hotel.destinationId,
      destinationName: dest ? dest.name : hotel.location,
      roomName: room.name,
      pricePerNight: room.price,
      capacity: room.capacity,
      checkIn: checkIn || "",
      checkOut: checkOut || ""
    });

    if (redirect) {
      window.location.href = "trip-planner.html";
    } else if (ui) {
      ui.toast(`Selected ${hotel.name} (${room.name}). Ready in Trip Planner!`, "success");
    }
  }

  /* ========================================================
     PAGE 1: HOTELS LISTING (hotels.html)
     ======================================================== */
  function initHotelsListing() {
    const grid = document.getElementById("hotel-grid");
    if (!grid) return;

    const searchForm = document.getElementById("hotel-search-form");
    const searchInput = document.getElementById("hotel-search-input");
    const checkinInput = document.getElementById("hotel-checkin");
    const checkoutInput = document.getElementById("hotel-checkout");
    const dateError = document.getElementById("hotel-date-error");
    const countEl = document.getElementById("hotel-count");
    const emptyEl = document.getElementById("hotel-empty");

    const typePills = document.getElementById("hotel-type-pills");
    const locationFilter = document.getElementById("hotel-location-filter");
    const priceFilter = document.getElementById("hotel-price-filter");
    const ratingFilter = document.getElementById("hotel-rating-filter");
    const facilityFilter = document.getElementById("hotel-facility-filter");
    const sortFilter = document.getElementById("hotel-sort-filter");
    const resetBtn = document.getElementById("hotel-reset-btn");
    const emptyResetBtn = document.getElementById("hotel-empty-reset");
    const contextBanner = document.getElementById("hotel-context-banner");
    const contextText = document.getElementById("hotel-context-text");
    const clearDestBtn = document.getElementById("hotel-clear-destination");

    let activeType = "All";
    let activeDestId = "";

    const today = todayStr();
    if (checkinInput) checkinInput.min = today;
    if (checkoutInput) checkoutInput.min = nextDayStr(today);

    const savedHotel = store.getSelectedHotel();
    if (savedHotel) {
      if (checkinInput && savedHotel.checkIn && savedHotel.checkIn >= today) {
        checkinInput.value = savedHotel.checkIn;
      }
      if (
        checkoutInput &&
        savedHotel.checkOut &&
        savedHotel.checkIn &&
        savedHotel.checkOut > savedHotel.checkIn
      ) {
        checkoutInput.value = savedHotel.checkOut;
      }
    }

    // Populate location & facility filters dynamically from dataset
    if (locationFilter) {
      const locs = Array.from(new Set(data.HOTELS.map((h) => h.location))).sort();
      locs.forEach((loc) => {
        const opt = document.createElement("option");
        opt.value = loc;
        opt.textContent = loc;
        locationFilter.appendChild(opt);
      });
    }

    if (facilityFilter) {
      const facs = Array.from(
        new Set(data.HOTELS.flatMap((h) => h.amenities))
      ).sort();
      facs.forEach((fac) => {
        const opt = document.createElement("option");
        opt.value = fac;
        opt.textContent = fac;
        facilityFilter.appendChild(opt);
      });
    }

    // Check URL destination query or saved destination
    const params = new URLSearchParams(window.location.search);
    const paramDest = params.get("destination");
    if (paramDest) {
      const destObj = data.DESTINATIONS.find((d) => d.id === paramDest);
      if (destObj) {
        activeDestId = destObj.id;
        store.setSelectedDestination(destObj);
        if (contextBanner && contextText) {
          const hasExactHotels = data.HOTELS.some((h) => h.destinationId === destObj.id);
          if (hasExactHotels) {
            contextText.textContent = `Showing curated hotels for ${destObj.name}, ${destObj.country}.`;
          } else {
            contextText.textContent = `Selected destination: ${destObj.name}, ${destObj.country}. Showing all available demo properties.`;
            activeDestId = "";
          }
          contextBanner.hidden = false;
        }
      }
    }

    function validateDates() {
      if (!dateError || !checkinInput || !checkoutInput) return true;
      dateError.textContent = "";
      const ci = checkinInput.value;
      const co = checkoutInput.value;
      if (ci && ci < today) {
        dateError.textContent = "Check-in date cannot be in the past.";
        return false;
      }
      if (ci && co && co <= ci) {
        dateError.textContent = "Check-out date must be after check-in date.";
        return false;
      }
      return true;
    }

    function renderHotels() {
      const q = searchInput ? searchInput.value.trim().toLowerCase() : "";
      const loc = locationFilter ? locationFilter.value : "all";
      const maxPrice = priceFilter ? priceFilter.value : "all";
      const minRating = ratingFilter ? Number(ratingFilter.value) : 0;
      const fac = facilityFilter ? facilityFilter.value : "all";
      const sort = sortFilter ? sortFilter.value : "recommended";

      let filtered = data.HOTELS.filter((hotel) => {
        const matchDest = !activeDestId || hotel.destinationId === activeDestId;
        const matchSearch =
          !q ||
          hotel.name.toLowerCase().includes(q) ||
          hotel.location.toLowerCase().includes(q) ||
          hotel.description.toLowerCase().includes(q);
        const matchType = activeType === "All" || hotel.type === activeType;
        const matchLoc = loc === "all" || hotel.location === loc;
        const matchPrice = maxPrice === "all" || hotel.price <= Number(maxPrice);
        const matchRating = hotel.rating >= minRating;
        const matchFac = fac === "all" || hotel.amenities.includes(fac);
        return (
          matchDest &&
          matchSearch &&
          matchType &&
          matchLoc &&
          matchPrice &&
          matchRating &&
          matchFac
        );
      });

      if (sort === "low") filtered.sort((a, b) => a.price - b.price);
      else if (sort === "high") filtered.sort((a, b) => b.price - a.price);
      else if (sort === "rating") filtered.sort((a, b) => b.rating - a.rating);

      if (countEl) countEl.textContent = String(filtered.length);
      if (emptyEl) emptyEl.hidden = filtered.length > 0;

      grid.innerHTML = filtered
        .map((hotel) => {
          const roomNames = hotel.rooms.map((r) => r.name).join(" · ");
          return `
            <article class="ht-card">
              <div class="ht-card-media">
                <img src="${hotel.image}" alt="${escape(hotel.name)}" loading="lazy">
                <span class="ht-card-badge">${escape(hotel.type)}</span>
              </div>
              <div class="ht-card-body">
                <div class="ht-card-top">
                  <span>⌖ ${escape(hotel.location)}</span>
                  <span class="ht-card-rating">★ ${hotel.rating} (${hotel.reviewCount})</span>
                </div>
                <h3>${escape(hotel.name)}</h3>
                <p class="ht-card-desc">${escape(hotel.description)}</p>
                <div class="ht-amenities">
                  ${hotel.amenities
                    .slice(0, 4)
                    .map((a) => `<span>${escape(a)}</span>`)
                    .join("")}
                </div>
                <p class="ht-room-summary"><strong>Rooms:</strong> ${escape(roomNames)}</p>
                <div class="ht-card-footer">
                  <div class="ht-price">
                    <strong>${data.formatCurrency(hotel.price)}</strong>
                    <small>starting / night</small>
                  </div>
                  <div class="ht-card-actions">
                    <a class="vl-btn vl-btn-sm vl-btn-outline" href="hotel-details.html?id=${hotel.id}">View Details</a>
                    <button type="button" class="vl-btn vl-btn-sm vl-btn-gold" data-quick-book="${hotel.id}">Book Hotel</button>
                  </div>
                </div>
              </div>
            </article>
          `;
        })
        .join("");
    }

    function resetAll() {
      activeType = "All";
      activeDestId = "";
      if (contextBanner) contextBanner.hidden = true;
      if (searchInput) searchInput.value = "";
      if (locationFilter) locationFilter.value = "all";
      if (priceFilter) priceFilter.value = "all";
      if (ratingFilter) ratingFilter.value = "0";
      if (facilityFilter) facilityFilter.value = "all";
      if (sortFilter) sortFilter.value = "recommended";
      if (typePills) {
        typePills.querySelectorAll(".ht-pill").forEach((p) => {
          const active = p.dataset.type === "All";
          p.classList.toggle("is-active", active);
          p.setAttribute("aria-pressed", String(active));
        });
      }
      renderHotels();
    }

    if (typePills) {
      typePills.addEventListener("click", (event) => {
        const pill = event.target.closest("[data-type]");
        if (!pill) return;
        activeType = pill.dataset.type;
        typePills.querySelectorAll(".ht-pill").forEach((p) => {
          const active = p === pill;
          p.classList.toggle("is-active", active);
          p.setAttribute("aria-pressed", String(active));
        });
        renderHotels();
      });
    }

    if (searchForm) {
      searchForm.addEventListener("submit", (event) => {
        event.preventDefault();
        if (validateDates()) renderHotels();
      });
    }

    if (checkinInput && checkoutInput) {
      checkinInput.addEventListener("change", () => {
        if (checkinInput.value) {
          checkoutInput.min = nextDayStr(checkinInput.value);
          if (checkoutInput.value && checkoutInput.value <= checkinInput.value) {
            checkoutInput.value = nextDayStr(checkinInput.value);
          }
        }
        validateDates();
      });
      checkoutInput.addEventListener("change", validateDates);
    }

    [searchInput, locationFilter, priceFilter, ratingFilter, facilityFilter, sortFilter].forEach(
      (el) => {
        if (el) el.addEventListener(el.tagName === "INPUT" ? "input" : "change", renderHotels);
      }
    );

    if (resetBtn) resetBtn.addEventListener("click", resetAll);
    if (emptyResetBtn) emptyResetBtn.addEventListener("click", resetAll);
    if (clearDestBtn) {
      clearDestBtn.addEventListener("click", () => {
        activeDestId = "";
        if (contextBanner) contextBanner.hidden = true;
        renderHotels();
      });
    }

    grid.addEventListener("click", (event) => {
      const btn = event.target.closest("[data-quick-book]");
      if (!btn) return;
      if (!validateDates()) return;
      const hotel = data.HOTELS.find((h) => h.id === Number(btn.dataset.quickBook));
      if (!hotel) return;
      const ci = checkinInput ? checkinInput.value : "";
      const co = checkoutInput ? checkoutInput.value : "";
      saveSelectionAndNotify(hotel, hotel.rooms[0], ci, co, true);
    });

    renderHotels();
  }

  /* ========================================================
     PAGE 2: HOTEL DETAILS (hotel-details.html)
     ======================================================== */
  function initHotelDetails() {
    const roomList = document.getElementById("hd-room-list");
    if (!roomList) return;

    const params = new URLSearchParams(window.location.search);
    const paramId = Number(params.get("id"));
    const saved = store.getSelectedHotel();
    const hotel =
      data.HOTELS.find((h) => h.id === paramId) ||
      (saved && data.HOTELS.find((h) => h.id === Number(saved.hotelId))) ||
      data.HOTELS[0];

    if (!hotel) return;

    const nameEl = document.getElementById("hd-name");
    const typeEl = document.getElementById("hd-type-eyebrow");
    const locEl = document.getElementById("hd-location");
    const descEl = document.getElementById("hd-description");
    const metaEl = document.getElementById("hd-meta-pills");
    const amenEl = document.getElementById("hd-amenities");
    const mainImg = document.getElementById("hd-main-img");
    const thumbsEl = document.getElementById("hd-thumbs");
    const checkinInput = document.getElementById("hd-checkin");
    const checkoutInput = document.getElementById("hd-checkout");
    const dateError = document.getElementById("hd-date-error");
    const summaryBox = document.getElementById("hd-summary-box");
    const bookBtn = document.getElementById("hd-book-btn");
    const saveBtn = document.getElementById("hd-save-btn");

    let selectedRoomIdx = 0;
    if (saved && Number(saved.hotelId) === hotel.id && saved.roomName) {
      const idx = hotel.rooms.findIndex((r) => r.name === saved.roomName);
      if (idx >= 0) selectedRoomIdx = idx;
    }

    document.title = `${hotel.name} | Voyage Luxe`;
    if (typeEl) typeEl.textContent = `${hotel.type} Stay · Demo Listing`;
    if (nameEl) nameEl.textContent = hotel.name;
    if (locEl) locEl.textContent = `⌖ ${hotel.location} · ★ ${hotel.rating} / 5 (${hotel.reviewCount} guest reviews)`;
    if (descEl) descEl.textContent = hotel.description;

    if (metaEl) {
      metaEl.innerHTML = `
        <span>★ ${hotel.rating} / 5 Rating</span>
        <span>Check-in: ${escape(hotel.checkInTime)}</span>
        <span>Check-out: ${escape(hotel.checkOutTime)}</span>
        <span>${hotel.rooms.length} Room Types Available</span>
      `;
    }

    if (amenEl) {
      amenEl.innerHTML = hotel.amenities.map((a) => `<span>✓ ${escape(a)}</span>`).join("");
    }

    if (mainImg && hotel.images.length) {
      mainImg.src = hotel.images[0];
      mainImg.alt = hotel.name;
    }

    if (thumbsEl && hotel.images.length > 1) {
      thumbsEl.innerHTML = hotel.images
        .slice(1, 3)
        .map(
          (src, i) => `
          <img class="ht-gallery-thumb" src="${src}" alt="${escape(hotel.name)} view ${i + 2}" data-src="${src}">
        `
        )
        .join("");

      thumbsEl.addEventListener("click", (event) => {
        const thumb = event.target.closest(".ht-gallery-thumb");
        if (!thumb || !mainImg) return;
        const prevMain = mainImg.src;
        mainImg.src = thumb.dataset.src;
        thumb.dataset.src = prevMain;
        thumb.src = prevMain;
      });
    }

    const today = todayStr();
    if (checkinInput && checkoutInput) {
      checkinInput.min = today;
      const defaultIn =
        saved && saved.checkIn && saved.checkIn >= today ? saved.checkIn : nextDayStr(today);
      const defaultOut =
        saved && saved.checkOut && saved.checkOut > defaultIn
          ? saved.checkOut
          : nextDayStr(defaultIn);
      checkinInput.value = defaultIn;
      checkoutInput.min = nextDayStr(defaultIn);
      checkoutInput.value = defaultOut;
    }

    function renderRooms() {
      roomList.innerHTML = hotel.rooms
        .map((room, index) => {
          const isSel = index === selectedRoomIdx;
          return `
            <div class="ht-room-option${isSel ? " is-selected" : ""}" data-room-idx="${index}" role="button" tabindex="0" aria-pressed="${isSel}">
              <div>
                <h4>${escape(room.name)}</h4>
                <small>Guest Capacity: Up to ${room.capacity} guests · ${escape(room.bed)}</small>
              </div>
              <div style="text-align:right;">
                <strong style="display:block;font-size:18px;color:var(--vl-ink);">${data.formatCurrency(room.price)} / night</strong>
                <span class="vl-badge ${isSel ? "vl-badge-navy" : "vl-badge-gold"}">${isSel ? "Selected ✓" : "Select Room"}</span>
              </div>
            </div>
          `;
        })
        .join("");
    }

    function updateSummary() {
      if (!summaryBox) return;
      const room = hotel.rooms[selectedRoomIdx];
      const ci = checkinInput ? checkinInput.value : "";
      const co = checkoutInput ? checkoutInput.value : "";
      const nights = nightsBetween(ci, co);
      const estTotal = nights > 0 ? room.price * nights : room.price;

      summaryBox.innerHTML = `
        <div class="ht-summary-row"><span>Selected Room</span><strong>${escape(room.name)}</strong></div>
        <div class="ht-summary-row"><span>Guest Capacity</span><strong>Up to ${room.capacity} Guests</strong></div>
        <div class="ht-summary-row"><span>Nightly Rate</span><strong>${data.formatCurrency(room.price)}</strong></div>
        <div class="ht-summary-row"><span>Stay Length</span><strong>${nights > 0 ? nights + (nights === 1 ? " Night" : " Nights") : "Select dates"}</strong></div>
        <div class="ht-summary-row" style="font-size:15px;color:var(--vl-gold);padding-top:10px;">
          <span>Estimated Room Cost</span><strong>${data.formatCurrency(estTotal)}</strong>
        </div>
      `;
    }

    function validateDates() {
      if (!dateError || !checkinInput || !checkoutInput) return true;
      dateError.textContent = "";
      const ci = checkinInput.value;
      const co = checkoutInput.value;
      if (!ci || !co) {
        dateError.textContent = "Please choose check-in and check-out dates.";
        return false;
      }
      if (ci < today) {
        dateError.textContent = "Check-in date cannot be in the past.";
        return false;
      }
      if (co <= ci) {
        dateError.textContent = "Check-out date must be after check-in date.";
        return false;
      }
      return true;
    }

    roomList.addEventListener("click", (event) => {
      const option = event.target.closest("[data-room-idx]");
      if (!option) return;
      selectedRoomIdx = Number(option.dataset.roomIdx);
      renderRooms();
      updateSummary();
    });

    roomList.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        const option = event.target.closest("[data-room-idx]");
        if (!option) return;
        event.preventDefault();
        selectedRoomIdx = Number(option.dataset.roomIdx);
        renderRooms();
        updateSummary();
      }
    });

    if (checkinInput && checkoutInput) {
      checkinInput.addEventListener("change", () => {
        if (checkinInput.value) {
          checkoutInput.min = nextDayStr(checkinInput.value);
          if (checkoutInput.value <= checkinInput.value) {
            checkoutInput.value = nextDayStr(checkinInput.value);
          }
        }
        validateDates();
        updateSummary();
      });
      checkoutInput.addEventListener("change", () => {
        validateDates();
        updateSummary();
      });
    }

    if (bookBtn) {
      bookBtn.addEventListener("click", () => {
        if (!validateDates()) return;
        saveSelectionAndNotify(
          hotel,
          hotel.rooms[selectedRoomIdx],
          checkinInput.value,
          checkoutInput.value,
          true
        );
      });
    }

    if (saveBtn) {
      saveBtn.addEventListener("click", () => {
        if (!validateDates()) return;
        saveSelectionAndNotify(
          hotel,
          hotel.rooms[selectedRoomIdx],
          checkinInput.value,
          checkoutInput.value,
          false
        );
      });
    }

    renderRooms();
    updateSummary();
  }

  initHotelsListing();
  initHotelDetails();
})();
