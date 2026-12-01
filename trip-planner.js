/* Trip Planner & Booking Form module.
   Reads  sessionStorage "selectedHotel" (saved by the Hotels page) to fill in the dates and show the hotel.
   Writes sessionStorage "tripBooking"   (the confirmed booking) so other modules can use it. */
(function () {
  "use strict";

  var form = document.getElementById("bookingForm");
  var confirmation = document.getElementById("confirmation");
  var fields = {
    name: { input: document.getElementById("guestName"), error: document.getElementById("guestNameError") },
    checkin: { input: document.getElementById("checkin"), error: document.getElementById("checkinError") },
    checkout: { input: document.getElementById("checkout"), error: document.getElementById("checkoutError") },
    guests: { input: document.getElementById("guests"), error: document.getElementById("guestsError") }
  };
  var order = ["name", "checkin", "checkout", "guests"]; // used to focus the first invalid field
  var hotel = null;

  /* ---------- Date helpers (dates are "YYYY-MM-DD" strings) ---------- */
  function pad(n) { return n < 10 ? "0" + n : "" + n; }

  function toInputDate(d) {
    return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
  }

  function parseDate(str) {
    var p = str.split("-");
    return new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2]));
  }

  function today() { return toInputDate(new Date()); }

  function nextDay(str) {
    var d = parseDate(str);
    d.setDate(d.getDate() + 1);
    return toInputDate(d);
  }

  function nightsBetween(start, end) {
    var a = parseDate(start), b = parseDate(end);
    return Math.round((Date.UTC(b.getFullYear(), b.getMonth(), b.getDate()) -
                       Date.UTC(a.getFullYear(), a.getMonth(), a.getDate())) / 86400000);
  }

  function formatDate(str) {
    return parseDate(str).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
  }

  function formatPrice(n) { return "₹" + Number(n).toLocaleString("en-IN"); }

  /* ---------- Validation ---------- */
  function getError(key) {
    var value = fields[key].input.value.trim();
    var checkin = fields.checkin.input.value;
    var checkout = fields.checkout.input.value;

    if (key === "name") {
      if (!value) return "Please enter the guest's full name.";
      if (!/^\p{L}[\p{L} .'-]{1,59}$/u.test(value)) return "Use letters only (2 to 60 characters).";
    }
    if (key === "checkin") {
      if (!value) return "Please select a check-in date.";
      if (value < today()) return "Check-in date cannot be in the past.";
    }
    if (key === "checkout") {
      if (!value) return "Please select a check-out date.";
      if (checkin && value <= checkin) return "Check-out date must be later than the check-in date.";
    }
    if (key === "guests") {
      if (!value) return "Please select the number of guests.";
    }
    return "";
  }

  function showError(key, message) {
    fields[key].error.textContent = message;
    if (message) fields[key].input.setAttribute("aria-invalid", "true");
    else fields[key].input.removeAttribute("aria-invalid");
  }

  function validateField(key) {
    var message = getError(key);
    showError(key, message);
    return message === "";
  }

  function validateAll() {
    var firstInvalid = null;
    order.forEach(function (key) {
      if (!validateField(key) && !firstInvalid) firstInvalid = key;
    });
    return firstInvalid;
  }

  /* ---------- Date limits and hotel selection ---------- */
  function setDateLimits() {
    fields.checkin.input.min = today();
    var checkin = fields.checkin.input.value;
    fields.checkout.input.min = checkin ? nextDay(checkin) : nextDay(today());
  }

  function loadHotel() {
    try { hotel = JSON.parse(sessionStorage.getItem("selectedHotel")); } catch (e) { hotel = null; }
    if (!hotel || !hotel.hotelName) { hotel = null; return; }

    document.getElementById("hotelName").textContent = hotel.hotelName;
    var details = [hotel.roomName, hotel.location];
    if (hotel.pricePerNight) details.push(formatPrice(hotel.pricePerNight) + " / night");
    document.getElementById("hotelDetails").textContent = details.filter(Boolean).join(" · ");
    document.getElementById("selectedHotel").hidden = false;

    // Fill the dates the guest already chose on the Hotels page
    if (hotel.checkIn && hotel.checkIn >= today()) fields.checkin.input.value = hotel.checkIn;
    if (hotel.checkIn && hotel.checkOut && hotel.checkOut > hotel.checkIn && hotel.checkIn >= today()) {
      fields.checkout.input.value = hotel.checkOut;
    }
    setDateLimits();
  }

  /* ---------- Confirmation ---------- */
  function addRow(list, label, value) {
    var row = document.createElement("div");
    var dt = document.createElement("dt");
    var dd = document.createElement("dd");
    dt.textContent = label;
    dd.textContent = value;
    row.appendChild(dt);
    row.appendChild(dd);
    list.appendChild(row);
  }

  function showConfirmation(booking) {
    var list = document.getElementById("confirmDetails");
    list.textContent = "";

    addRow(list, "Booking reference", booking.reference);
    addRow(list, "Guest", booking.guestName);
    if (booking.hotelName) addRow(list, "Hotel", booking.hotelName + (booking.roomName ? " (" + booking.roomName + ")" : ""));
    addRow(list, "Check-in", formatDate(booking.checkIn));
    addRow(list, "Check-out", formatDate(booking.checkOut));
    addRow(list, "Nights", String(booking.nights));
    addRow(list, "Guests", String(booking.guests));
    if (booking.estimatedTotal) addRow(list, "Estimated room total", formatPrice(booking.estimatedTotal));

    var first = booking.guestName.split(" ")[0];
    document.getElementById("confirmMessage").textContent =
      "Thank you, " + first + "! Your trip has been booked successfully. Keep your booking reference for future use.";

    form.hidden = true;
    document.getElementById("selectedHotel").hidden = true;
    confirmation.hidden = false;
    confirmation.focus();
  }

  /* ---------- Events ---------- */
  form.addEventListener("submit", function (event) {
    event.preventDefault();

    var firstInvalid = validateAll();
    if (firstInvalid) {
      fields[firstInvalid].input.focus();
      return;
    }

    var checkIn = fields.checkin.input.value;
    var checkOut = fields.checkout.input.value;
    var nights = nightsBetween(checkIn, checkOut);

    var booking = {
      reference: "TP-" + Math.random().toString(36).slice(2, 8).toUpperCase(),
      guestName: fields.name.input.value.trim(),
      checkIn: checkIn,
      checkOut: checkOut,
      nights: nights,
      guests: Number(fields.guests.input.value),
      hotelName: hotel ? hotel.hotelName : "",
      roomName: hotel ? hotel.roomName : "",
      estimatedTotal: hotel && hotel.pricePerNight ? hotel.pricePerNight * nights : 0
    };

    try { sessionStorage.setItem("tripBooking", JSON.stringify(booking)); } catch (e) { /* storage is optional */ }
    showConfirmation(booking);
  });

  // Re-check a field while typing, but only once an error is already showing
  order.forEach(function (key) {
    var input = fields[key].input;
    input.addEventListener("blur", function () { if (input.value !== "") validateField(key); });
    ["input", "change"].forEach(function (type) {
      input.addEventListener(type, function () {
        if (fields[key].error.textContent) validateField(key);
      });
    });
  });

  fields.checkin.input.addEventListener("change", function () {
    setDateLimits();
    if (fields.checkout.input.value) validateField("checkout");
  });

  document.getElementById("newBooking").addEventListener("click", function () {
    form.reset();
    order.forEach(function (key) { showError(key, ""); });
    confirmation.hidden = true;
    form.hidden = false;
    loadHotel();
    setDateLimits();
    fields.name.input.focus();
  });

  /* ---------- Start ---------- */
  setDateLimits();
  loadHotel();
})();