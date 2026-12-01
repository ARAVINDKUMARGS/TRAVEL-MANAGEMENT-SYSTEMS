/* ==========================================================
   VOYAGE LUXE — TRIP PLANNER & BOOKING MODULE (KAVYA)
   Connected with Destinations, Hotels, Budget, Schedule & Bookings
   ========================================================== */
(function () {
  "use strict";

  const data = window.VoyageData;
  const store = window.VoyageStore;
  const ui = window.VoyageUI;
  if (!data || !store) return;

  const form = document.getElementById("bookingForm");
  if (!form) return;

  const confirmation = document.getElementById("confirmation");
  const banner = document.getElementById("tp-hotel-banner");
  const bannerHotel = document.getElementById("tp-banner-hotel");
  const bannerDetails = document.getElementById("tp-banner-details");
  const liveSummary = document.getElementById("tp-live-summary");
  const liveTotal = document.getElementById("tp-live-total");

  const inputs = {
    name: document.getElementById("guestName"),
    email: document.getElementById("guestEmail"),
    phone: document.getElementById("guestPhone"),
    destination: document.getElementById("tpDestination"),
    hotel: document.getElementById("tpHotel"),
    room: document.getElementById("tpRoom"),
    checkin: document.getElementById("checkin"),
    checkout: document.getElementById("checkout"),
    adults: document.getElementById("adults"),
    children: document.getElementById("children"),
    roomsCount: document.getElementById("roomsCount"),
    requests: document.getElementById("specialRequests")
  };

  const errors = {
    name: document.getElementById("guestNameError"),
    email: document.getElementById("guestEmailError"),
    phone: document.getElementById("guestPhoneError"),
    destination: document.getElementById("tpDestinationError"),
    hotel: document.getElementById("tpHotelError"),
    room: document.getElementById("tpRoomError"),
    checkin: document.getElementById("checkinError"),
    checkout: document.getElementById("checkoutError"),
    adults: document.getElementById("adultsError"),
    children: document.getElementById("childrenError"),
    roomsCount: document.getElementById("roomsCountError")
  };

  function pad(n) {
    return n < 10 ? "0" + n : "" + n;
  }

  function toInputDate(d) {
    return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
  }

  function parseDate(str) {
    const p = str.split("-");
    return new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2]));
  }

  function todayStr() {
    return toInputDate(new Date());
  }

  function nextDay(str) {
    const d = parseDate(str);
    d.setDate(d.getDate() + 1);
    return toInputDate(d);
  }

  function nightsBetween(start, end) {
    if (!start || !end || end <= start) return 0;
    const a = parseDate(start);
    const b = parseDate(end);
    return Math.round(
      (Date.UTC(b.getFullYear(), b.getMonth(), b.getDate()) -
        Date.UTC(a.getFullYear(), a.getMonth(), a.getDate())) /
        86400000
    );
  }

  function formatDateDisplay(str) {
    if (!str) return "—";
    return parseDate(str).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric"
    });
  }

  function populateDestinations() {
    if (!inputs.destination) return;
    inputs.destination.innerHTML = '<option value="">Select destination</option>';
    data.DESTINATIONS.forEach((d) => {
      const opt = document.createElement("option");
      opt.value = d.id;
      opt.textContent = `${d.name} (${d.country})`;
      inputs.destination.appendChild(opt);
    });
  }

  function populateHotels(selectedHotelId) {
    if (!inputs.hotel) return;
    inputs.hotel.innerHTML = '<option value="">Select a hotel</option>';
    data.HOTELS.forEach((h) => {
      const opt = document.createElement("option");
      opt.value = String(h.id);
      opt.textContent = `${h.name} — ${h.location} (from ${data.formatCurrency(h.price)}/night)`;
      inputs.hotel.appendChild(opt);
    });
    if (selectedHotelId) inputs.hotel.value = String(selectedHotelId);
  }

  function populateRooms(hotelId, preferredRoomName) {
    if (!inputs.room) return;
    inputs.room.innerHTML = '<option value="">Select a room</option>';
    const hotel = data.HOTELS.find((h) => h.id === Number(hotelId));
    if (!hotel) return;
    hotel.rooms.forEach((r) => {
      const opt = document.createElement("option");
      opt.value = r.name;
      opt.textContent = `${r.name} — ${data.formatCurrency(r.price)}/night (Up to ${r.capacity} guests)`;
      inputs.room.appendChild(opt);
    });
    if (preferredRoomName && hotel.rooms.some((r) => r.name === preferredRoomName)) {
      inputs.room.value = preferredRoomName;
    } else if (hotel.rooms.length) {
      inputs.room.value = hotel.rooms[0].name;
    }
  }

  function getSelectedHotelObj() {
    return data.HOTELS.find((h) => h.id === Number(inputs.hotel.value)) || null;
  }

  function getSelectedRoomObj(hotelObj) {
    if (!hotelObj) return null;
    return hotelObj.rooms.find((r) => r.name === inputs.room.value) || null;
  }

  function getSelectedDestObj() {
    return data.DESTINATIONS.find((d) => d.id === inputs.destination.value) || null;
  }

  function calculatePricing() {
    const hotel = getSelectedHotelObj();
    const room = getSelectedRoomObj(hotel);
    const nights = nightsBetween(inputs.checkin.value, inputs.checkout.value);
    const rooms = Math.max(1, Number(inputs.roomsCount.value) || 1);
    const adults = Math.max(1, Number(inputs.adults.value) || 1);
    const children = Math.max(0, Number(inputs.children.value) || 0);
    const rate = room ? room.price : 0;
    const roomCost = rate * nights * rooms;
    const additionalCost = roomCost > 0 ? Math.round(roomCost * 0.12) : 0;
    const totalCost = roomCost + additionalCost;
    return {
      hotel,
      room,
      nights,
      rooms,
      adults,
      children,
      guests: adults + children,
      rate,
      roomCost,
      additionalCost,
      totalCost
    };
  }

  function updateBanner(hotel, room) {
    if (!banner || !bannerHotel || !bannerDetails) return;
    if (!hotel) {
      banner.hidden = true;
      return;
    }
    bannerHotel.textContent = hotel.name;
    bannerDetails.textContent = [
      room ? room.name : "",
      hotel.location,
      room ? data.formatCurrency(room.price) + " / night" : ""
    ]
      .filter(Boolean)
      .join(" · ");
    banner.hidden = false;
  }

  function updateLiveSummary() {
    if (!liveSummary || !liveTotal) return;
    const dest = getSelectedDestObj();
    const p = calculatePricing();
    updateBanner(p.hotel, p.room);

    liveSummary.innerHTML = `
      <div class="tp-summary-row"><span>Destination</span><strong>${dest ? ui.escapeHtml(dest.name + ", " + dest.country) : "Not selected"}</strong></div>
      <div class="tp-summary-row"><span>Hotel</span><strong>${p.hotel ? ui.escapeHtml(p.hotel.name) : "Not selected"}</strong></div>
      <div class="tp-summary-row"><span>Room Type</span><strong>${p.room ? ui.escapeHtml(p.room.name) : "Not selected"}</strong></div>
      <div class="tp-summary-row"><span>Check-in</span><strong>${formatDateDisplay(inputs.checkin.value)}</strong></div>
      <div class="tp-summary-row"><span>Check-out</span><strong>${formatDateDisplay(inputs.checkout.value)}</strong></div>
      <div class="tp-summary-row"><span>Duration</span><strong>${p.nights > 0 ? p.nights + (p.nights === 1 ? " Night" : " Nights") : "Select dates"}</strong></div>
      <div class="tp-summary-row"><span>Guests &amp; Rooms</span><strong>${p.adults} Adult(s), ${p.children} Child(ren) · ${p.rooms} Room(s)</strong></div>
      <div class="tp-summary-row"><span>Room Subtotal</span><strong>${data.formatCurrency(p.roomCost)}</strong></div>
      <div class="tp-summary-row"><span>Est. Taxes &amp; Transfers (12%)</span><strong>${data.formatCurrency(p.additionalCost)}</strong></div>
    `;
    liveTotal.textContent = data.formatCurrency(p.totalCost);
  }

  function setDateLimits() {
    const t = todayStr();
    inputs.checkin.min = t;
    inputs.checkout.min = inputs.checkin.value ? nextDay(inputs.checkin.value) : nextDay(t);
  }

  function getError(key) {
    const val = inputs[key].value.trim();
    const t = todayStr();
    if (key === "name") {
      if (!val) return "Please enter the primary guest's full name.";
      if (val.length < 2) return "Name must be at least 2 characters.";
    }
    if (key === "email") {
      if (!val) return "Please enter your email address.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) return "Please enter a valid email address.";
    }
    if (key === "phone") {
      const digits = val.replace(/\D/g, "");
      if (!val) return "Please enter a contact phone number.";
      if (digits.length < 7 || digits.length > 15) return "Enter a valid phone number (7–15 digits).";
    }
    if (key === "destination" && !val) return "Please select a destination.";
    if (key === "hotel" && !val) return "Please select a hotel.";
    if (key === "room" && !val) return "Please select a room type.";
    if (key === "checkin") {
      if (!val) return "Please select a check-in date.";
      if (val < t) return "Check-in date cannot be in the past.";
    }
    if (key === "checkout") {
      if (!val) return "Please select a check-out date.";
      if (inputs.checkin.value && val <= inputs.checkin.value) {
        return "Check-out date must be after check-in date.";
      }
    }
    if (key === "adults") {
      const n = Number(val);
      if (!Number.isInteger(n) || n < 1) return "At least 1 adult is required.";
    }
    if (key === "children") {
      const n = val === "" ? 0 : Number(val);
      if (!Number.isInteger(n) || n < 0) return "Children count cannot be negative.";
    }
    if (key === "roomsCount") {
      const n = Number(val);
      if (!Number.isInteger(n) || n < 1) return "At least 1 room is required.";
    }
    return "";
  }

  function showError(key, msg) {
    if (errors[key]) errors[key].textContent = msg;
    if (inputs[key]) {
      if (msg) inputs[key].setAttribute("aria-invalid", "true");
      else inputs[key].removeAttribute("aria-invalid");
    }
  }

  function validateAll() {
    const order = [
      "name",
      "email",
      "phone",
      "destination",
      "hotel",
      "room",
      "checkin",
      "checkout",
      "adults",
      "children",
      "roomsCount"
    ];
    let firstInvalid = null;
    order.forEach((key) => {
      const err = getError(key);
      showError(key, err);
      if (err && !firstInvalid) firstInvalid = key;
    });
    return firstInvalid;
  }

  function prefillFromStore() {
    const user = store.getCurrentUser();
    if (user) {
      if (inputs.name && !inputs.name.value) inputs.name.value = user.name || "";
      if (inputs.email && !inputs.email.value) inputs.email.value = user.email || "";
      if (inputs.phone && !inputs.phone.value) inputs.phone.value = user.phone || "";
    }

    const params = new URLSearchParams(window.location.search);
    const paramDest = params.get("destination");
    const savedDest = store.getSelectedDestination();
    const savedHotel = store.getSelectedHotel();

    let chosenDestId = "";
    if (paramDest && data.DESTINATIONS.some((d) => d.id === paramDest)) {
      chosenDestId = paramDest;
    } else if (savedHotel && savedHotel.destinationId) {
      chosenDestId = savedHotel.destinationId;
    } else if (savedDest && savedDest.id) {
      chosenDestId = savedDest.id;
    }

    if (chosenDestId) {
      inputs.destination.value = chosenDestId;
    }

    // Choose hotel: savedHotel if matching or no paramDest override; else matching hotel for destination
    let chosenHotel = null;
    if (savedHotel && (!paramDest || savedHotel.destinationId === paramDest)) {
      chosenHotel = data.HOTELS.find((h) => h.id === Number(savedHotel.hotelId)) || null;
    }
    if (!chosenHotel && chosenDestId) {
      chosenHotel = data.HOTELS.find((h) => h.destinationId === chosenDestId) || null;
    }

    if (chosenHotel) {
      inputs.hotel.value = String(chosenHotel.id);
      populateRooms(chosenHotel.id, savedHotel ? savedHotel.roomName : "");
      if (!inputs.destination.value && chosenHotel.destinationId) {
        inputs.destination.value = chosenHotel.destinationId;
      }
    }

    const t = todayStr();
    const defaultIn =
      savedHotel && savedHotel.checkIn && savedHotel.checkIn >= t ? savedHotel.checkIn : nextDay(t);
    const defaultOut =
      savedHotel && savedHotel.checkOut && savedHotel.checkOut > defaultIn
        ? savedHotel.checkOut
        : nextDay(defaultIn);

    inputs.checkin.value = defaultIn;
    inputs.checkout.value = defaultOut;
    setDateLimits();
    updateLiveSummary();
  }

  function showConfirmation(booking) {
    const dl = document.getElementById("confirmDetails");
    const msgEl = document.getElementById("confirmMessage");
    const chefLink = document.getElementById("confirm-chef-link");
    if (!dl || !confirmation) return;

    const rows = [
      ["Booking Reference", booking.reference],
      ["Guest Name", booking.guestName],
      ["Email", booking.email],
      ["Phone", booking.phone],
      ["Destination", booking.destinationName],
      ["Hotel & Room", `${booking.hotelName} (${booking.roomName})`],
      ["Check-in", formatDateDisplay(booking.checkIn)],
      ["Check-out", formatDateDisplay(booking.checkOut)],
      ["Total Nights", `${booking.nights} Night(s) × ${booking.rooms} Room(s)`],
      ["Guests", `${booking.adults} Adult(s), ${booking.children} Child(ren)`],
      ["Room Cost", data.formatCurrency(booking.roomCost)],
      ["Est. Taxes & Transfers", data.formatCurrency(booking.additionalCost)],
      ["Estimated Total", data.formatCurrency(booking.totalCost)],
      ["Status", booking.status]
    ];

    dl.innerHTML = rows
      .map(
        ([k, v]) =>
          `<div><dt>${ui.escapeHtml(k)}</dt><dd>${ui.escapeHtml(String(v))}</dd></div>`
      )
      .join("");

    if (msgEl) {
      msgEl.textContent = `Thank you, ${booking.guestName.split(" ")[0]}! Your demo booking ${booking.reference} has been saved locally and synced with My Bookings and your Budget Calculator.`;
    }

    const dest = data.DESTINATIONS.find((d) => d.id === booking.destinationId);
    if (chefLink && dest) {
      chefLink.href = `travel-chef.html?country=${encodeURIComponent(dest.country)}`;
    }

    form.hidden = true;
    if (banner) banner.hidden = true;
    confirmation.hidden = false;
    confirmation.focus();
  }

  inputs.hotel.addEventListener("change", () => {
    const h = getSelectedHotelObj();
    populateRooms(h ? h.id : "", "");
    if (h && h.destinationId && !inputs.destination.value) {
      inputs.destination.value = h.destinationId;
    }
    updateLiveSummary();
  });

  inputs.destination.addEventListener("change", () => {
    const destId = inputs.destination.value;
    const currentHotel = getSelectedHotelObj();
    const match = data.HOTELS.find((h) => h.destinationId === destId);
    if (match && (!currentHotel || currentHotel.destinationId !== destId)) {
      inputs.hotel.value = String(match.id);
      populateRooms(match.id, "");
    }
    updateLiveSummary();
  });

  inputs.checkin.addEventListener("change", () => {
    setDateLimits();
    if (inputs.checkout.value && inputs.checkout.value <= inputs.checkin.value) {
      inputs.checkout.value = nextDay(inputs.checkin.value);
    }
    updateLiveSummary();
  });

  [
    inputs.room,
    inputs.checkout,
    inputs.adults,
    inputs.children,
    inputs.roomsCount
  ].forEach((el) => {
    if (el) el.addEventListener("change", updateLiveSummary);
    if (el && el.tagName === "INPUT") el.addEventListener("input", updateLiveSummary);
  });

  Object.keys(errors).forEach((key) => {
    const el = inputs[key];
    if (!el) return;
    ["input", "change"].forEach((evt) => {
      el.addEventListener(evt, () => {
        if (errors[key].textContent) showError(key, getError(key));
      });
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const firstInvalid = validateAll();
    if (firstInvalid) {
      inputs[firstInvalid].focus();
      if (ui) ui.toast("Please fix the highlighted booking fields.", "error");
      return;
    }

    const dest = getSelectedDestObj();
    const p = calculatePricing();
    const currentUser = store.getCurrentUser();
    const reference = "VL-" + Math.random().toString(36).slice(2, 8).toUpperCase();

    const booking = store.addBooking({
      reference: reference,
      guestName: inputs.name.value.trim(),
      email: inputs.email.value.trim(),
      phone: inputs.phone.value.trim(),
      destinationId: dest ? dest.id : "",
      destinationName: dest ? `${dest.name}, ${dest.country}` : p.hotel.location,
      hotelId: p.hotel.id,
      hotelName: p.hotel.name,
      roomName: p.room.name,
      pricePerNight: p.rate,
      rooms: p.rooms,
      adults: p.adults,
      children: p.children,
      guests: p.guests,
      checkIn: inputs.checkin.value,
      checkOut: inputs.checkout.value,
      nights: p.nights,
      roomCost: p.roomCost,
      additionalCost: p.additionalCost,
      totalCost: p.totalCost,
      specialRequests: inputs.requests.value.trim(),
      userEmail: currentUser ? currentUser.email : inputs.email.value.trim().toLowerCase()
    });

    if (dest) store.setSelectedDestination(dest);
    store.setSelectedHotel({
      hotelId: p.hotel.id,
      hotelName: p.hotel.name,
      location: p.hotel.location,
      country: p.hotel.country,
      destinationId: dest ? dest.id : p.hotel.destinationId,
      destinationName: dest ? dest.name : p.hotel.location,
      roomName: p.room.name,
      pricePerNight: p.rate,
      checkIn: inputs.checkin.value,
      checkOut: inputs.checkout.value
    });

    // Sync hotel cost & travellers/nights into Budget Calculator
    const existingBudget = store.getBudget() || {};
    store.saveBudget(
      Object.assign({}, existingBudget, {
        destination: dest ? dest.name : p.hotel.location,
        hotel: p.roomCost,
        other: existingBudget.other ?? p.additionalCost,
        travellers: p.guests,
        days: p.nights
      })
    );

    if (ui) ui.toast(`Booking ${booking.reference} confirmed!`, "success");
    showConfirmation(booking);
  });

  const newBookingBtn = document.getElementById("newBooking");
  if (newBookingBtn) {
    newBookingBtn.addEventListener("click", () => {
      form.reset();
      Object.keys(errors).forEach((k) => showError(k, ""));
      confirmation.hidden = true;
      form.hidden = false;
      prefillFromStore();
      inputs.name.focus();
    });
  }

  populateDestinations();
  populateHotels();
  prefillFromStore();
})();
