/* ==========================================================
   VOYAGE LUXE — SHARED FRONTEND STORAGE & STATE MANAGER
   Safe, persistent localStorage + sessionStorage utilities
   for cross-module integration and demo auth.
   ========================================================== */
(function (global) {
  "use strict";

  const KEYS = {
    USERS: "vl_users",
    SESSION: "vl_session",
    SELECTED_DESTINATION: "vl_selected_destination",
    SELECTED_HOTEL: "vl_selected_hotel",
    BOOKINGS: "vl_bookings",
    BUDGET: "vl_budget",
    ITINERARY: "vl_itinerary",
    FEEDBACKS: "vl_feedbacks",
    CONTACT_MESSAGES: "vl_contact_messages",
    FAVORITES: "vl_favorites",
    NEWSLETTER: "vl_newsletter"
  };

  function safeParse(raw, fallback) {
    if (!raw) return fallback;
    try {
      const parsed = JSON.parse(raw);
      return parsed === null || parsed === undefined ? fallback : parsed;
    } catch (e) {
      return fallback;
    }
  }

  function readLocal(key, fallback) {
    try {
      return safeParse(global.localStorage.getItem(key), fallback);
    } catch (e) {
      return fallback;
    }
  }

  function writeLocal(key, value) {
    try {
      global.localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (e) {
      return false;
    }
  }

  function removeLocal(key) {
    try {
      global.localStorage.removeItem(key);
    } catch (e) {
      /* ignore */
    }
  }

  function writeSession(key, value) {
    try {
      global.sessionStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      /* ignore */
    }
  }

  /* Deterministic non-plaintext demo hash for client-side storage.
     Uses Web Crypto SHA-256 when available, with a pure-JS fallback
     for non-secure file:// contexts. Clearly demo-only. */
  async function hashPassword(password, salt) {
    const input = String(salt || "vl-demo-salt") + ":" + String(password || "");
    if (global.crypto && global.crypto.subtle && global.TextEncoder) {
      try {
        const bytes = new global.TextEncoder().encode(input);
        const digest = await global.crypto.subtle.digest("SHA-256", bytes);
        return Array.from(new Uint8Array(digest))
          .map((b) => b.toString(16).padStart(2, "0"))
          .join("");
      } catch (e) {
        /* fallback below */
      }
    }
    let h1 = 0x811c9dc5;
    let h2 = 0x9e3779b9;
    for (let i = 0; i < input.length; i++) {
      const ch = input.charCodeAt(i);
      h1 = Math.imul(h1 ^ ch, 16777619);
      h2 = Math.imul(h2 ^ (ch + i), 2246822519);
    }
    return (
      "demo_" +
      (h1 >>> 0).toString(16).padStart(8, "0") +
      (h2 >>> 0).toString(16).padStart(8, "0")
    );
  }

  function seedDefaultBookingsIfEmpty() {
    const existing = readLocal(KEYS.BOOKINGS, null);
    if (Array.isArray(existing)) return existing;

    const today = new Date();
    const pastIn = new Date(today);
    pastIn.setDate(pastIn.getDate() - 35);
    const pastOut = new Date(today);
    pastOut.setDate(pastOut.getDate() - 31);

    const fmt = (d) => d.toISOString().slice(0, 10);

    const sampleBookings = [
      {
        reference: "VL-SAMPLE01",
        guestName: "Demo Traveler",
        email: "demo@voyageluxe.example",
        phone: "+91 98765 43210",
        destinationId: "udaipur",
        destinationName: "Udaipur",
        hotelId: 5,
        hotelName: "Lakeview Grand Palace",
        roomName: "Lake View Room",
        pricePerNight: 11500,
        rooms: 1,
        adults: 2,
        children: 0,
        guests: 2,
        checkIn: fmt(pastIn),
        checkOut: fmt(pastOut),
        nights: 4,
        roomCost: 46000,
        additionalCost: 8500,
        totalCost: 54500,
        specialRequests: "Sunset boat cruise arrangement",
        status: "Completed",
        bookingDate: fmt(pastIn),
        userEmail: "demo@voyageluxe.example",
        isDemoSample: true
      }
    ];
    writeLocal(KEYS.BOOKINGS, sampleBookings);
    return sampleBookings;
  }

  /* ---------- Destinations & Favorites ---------- */
  function getSelectedDestination() {
    return readLocal(KEYS.SELECTED_DESTINATION, null);
  }

  function setSelectedDestination(dest) {
    if (!dest) {
      removeLocal(KEYS.SELECTED_DESTINATION);
      return;
    }
    writeLocal(KEYS.SELECTED_DESTINATION, dest);
  }

  function getFavorites() {
    const list = readLocal(KEYS.FAVORITES, []);
    return Array.isArray(list) ? list : [];
  }

  function toggleFavorite(destId) {
    const set = new Set(getFavorites());
    if (set.has(destId)) set.delete(destId);
    else set.add(destId);
    const next = Array.from(set);
    writeLocal(KEYS.FAVORITES, next);
    return next;
  }

  /* ---------- Hotel & Room Selection ---------- */
  function getSelectedHotel() {
    const fromLocal = readLocal(KEYS.SELECTED_HOTEL, null);
    if (fromLocal && fromLocal.hotelName) return fromLocal;
    try {
      const fromSession = safeParse(global.sessionStorage.getItem("selectedHotel"), null);
      if (fromSession && fromSession.hotelName) return fromSession;
    } catch (e) {
      /* ignore */
    }
    return null;
  }

  function setSelectedHotel(selection) {
    if (!selection) {
      removeLocal(KEYS.SELECTED_HOTEL);
      try {
        global.sessionStorage.removeItem("selectedHotel");
      } catch (e) {
        /* ignore */
      }
      return;
    }
    writeLocal(KEYS.SELECTED_HOTEL, selection);
    writeSession("selectedHotel", selection);
  }

  /* ---------- Bookings & History ---------- */
  function getBookings() {
    return seedDefaultBookingsIfEmpty();
  }

  function addBooking(booking) {
    const list = getBookings();
    const record = Object.assign(
      {
        status: "Upcoming",
        bookingDate: new Date().toISOString().slice(0, 10)
      },
      booking
    );
    list.unshift(record);
    writeLocal(KEYS.BOOKINGS, list);
    writeSession("tripBooking", record);
    return record;
  }

  function cancelBooking(reference) {
    const list = getBookings();
    let updated = null;
    const next = list.map((item) => {
      if (item.reference === reference && item.status !== "Cancelled" && item.status !== "Completed") {
        updated = Object.assign({}, item, {
          status: "Cancelled",
          cancelledAt: new Date().toISOString().slice(0, 10)
        });
        return updated;
      }
      return item;
    });
    if (updated) writeLocal(KEYS.BOOKINGS, next);
    return updated;
  }

  function getActiveTrip() {
    const list = getBookings();
    const upcoming = list.find((b) => b.status === "Upcoming");
    if (upcoming) return upcoming;
    const selectedHotel = getSelectedHotel();
    if (selectedHotel) return selectedHotel;
    return getSelectedDestination();
  }

  /* ---------- Budget ---------- */
  function getBudget() {
    return readLocal(KEYS.BUDGET, null);
  }

  function saveBudget(budgetObj) {
    writeLocal(KEYS.BUDGET, budgetObj);
  }

  function resetBudget() {
    removeLocal(KEYS.BUDGET);
  }

  /* ---------- Itinerary ---------- */
  function getItinerary() {
    const saved = readLocal(KEYS.ITINERARY, null);
    if (saved && saved.days && typeof saved.days === "object") {
      return saved;
    }
    const clone = JSON.parse(JSON.stringify(global.VoyageData.DEFAULT_ITINERARY));
    writeLocal(KEYS.ITINERARY, clone);
    return clone;
  }

  function saveItinerary(itinerary) {
    writeLocal(KEYS.ITINERARY, itinerary);
  }

  function resetItinerary() {
    const clone = JSON.parse(JSON.stringify(global.VoyageData.DEFAULT_ITINERARY));
    writeLocal(KEYS.ITINERARY, clone);
    return clone;
  }

  /* ---------- Contact & Feedback ---------- */
  function getFeedbacks() {
    const list = readLocal(KEYS.FEEDBACKS, null);
    if (Array.isArray(list)) return list;
    const starter = [
      {
        id: "fb-1",
        name: "Aarav Mehta",
        rating: 5,
        category: "Trip Planning",
        message: "Smooth experience connecting our Jaipur hotel selection into the budget calculator.",
        createdAt: "2026-10-14"
      },
      {
        id: "fb-2",
        name: "Sophia Lin",
        rating: 5,
        category: "Travel Chef",
        message: "Loved browsing Japanese and Italian dishes before building our day-wise schedule.",
        createdAt: "2026-11-02"
      }
    ];
    writeLocal(KEYS.FEEDBACKS, starter);
    return starter;
  }

  function addFeedback(entry) {
    const list = getFeedbacks();
    const item = Object.assign(
      {
        id: "fb-" + Date.now(),
        createdAt: new Date().toISOString().slice(0, 10)
      },
      entry
    );
    list.unshift(item);
    writeLocal(KEYS.FEEDBACKS, list);
    return item;
  }

  function getContactMessages() {
    const list = readLocal(KEYS.CONTACT_MESSAGES, []);
    return Array.isArray(list) ? list : [];
  }

  function addContactMessage(entry) {
    const list = getContactMessages();
    const item = Object.assign(
      {
        id: "msg-" + Date.now(),
        createdAt: new Date().toISOString().slice(0, 10)
      },
      entry
    );
    list.unshift(item);
    writeLocal(KEYS.CONTACT_MESSAGES, list);
    return item;
  }

  /* ---------- Demo Authentication & User Profile ---------- */
  function getUsers() {
    const users = readLocal(KEYS.USERS, []);
    return Array.isArray(users) ? users : [];
  }

  function getCurrentUser() {
    const session = readLocal(KEYS.SESSION, null);
    if (!session || !session.id) return null;
    const users = getUsers();
    const found = users.find((u) => u.id === session.id);
    if (!found) return null;
    return {
      id: found.id,
      name: found.name,
      email: found.email,
      phone: found.phone || "",
      preferredStyle: found.preferredStyle || "Luxury",
      homeCity: found.homeCity || "",
      createdAt: found.createdAt
    };
  }

  async function registerUser({ name, email, phone, password }) {
    const cleanEmail = String(email || "").trim().toLowerCase();
    const users = getUsers();
    if (users.some((u) => u.email.toLowerCase() === cleanEmail)) {
      return { ok: false, error: "An account with this email already exists on this device." };
    }
    const salt = "vl_" + Date.now().toString(36);
    const passwordHash = await hashPassword(password, salt);
    const newUser = {
      id: "usr-" + Date.now().toString(36),
      name: String(name || "").trim(),
      email: cleanEmail,
      phone: String(phone || "").trim(),
      preferredStyle: "Luxury",
      homeCity: "",
      salt: salt,
      passwordHash: passwordHash,
      createdAt: new Date().toISOString().slice(0, 10)
    };
    users.push(newUser);
    writeLocal(KEYS.USERS, users);
    writeLocal(KEYS.SESSION, { id: newUser.id, loggedInAt: new Date().toISOString() });
    return { ok: true, user: getCurrentUser() };
  }

  async function loginUser(email, password) {
    const cleanEmail = String(email || "").trim().toLowerCase();
    const users = getUsers();
    const found = users.find((u) => u.email.toLowerCase() === cleanEmail);
    if (!found) {
      return { ok: false, error: "No account found with that email on this device." };
    }
    const candidateHash = await hashPassword(password, found.salt);
    if (candidateHash !== found.passwordHash) {
      return { ok: false, error: "Incorrect password. Please try again." };
    }
    writeLocal(KEYS.SESSION, { id: found.id, loggedInAt: new Date().toISOString() });
    return { ok: true, user: getCurrentUser() };
  }

  async function loginDemoAccount() {
    const demoEmail = "demo@voyageluxe.example";
    const users = getUsers();
    let demoUser = users.find((u) => u.email === demoEmail);
    if (!demoUser) {
      const salt = "vl_demo";
      const passwordHash = await hashPassword("VoyageDemo@2026", salt);
      demoUser = {
        id: "usr-demo",
        name: "Demo Traveler",
        email: demoEmail,
        phone: "+91 98765 43210",
        preferredStyle: "Luxury",
        homeCity: "Bengaluru, India",
        salt: salt,
        passwordHash: passwordHash,
        createdAt: new Date().toISOString().slice(0, 10)
      };
      users.push(demoUser);
      writeLocal(KEYS.USERS, users);
    }
    writeLocal(KEYS.SESSION, { id: demoUser.id, loggedInAt: new Date().toISOString() });
    return { ok: true, user: getCurrentUser() };
  }

  function logoutUser() {
    removeLocal(KEYS.SESSION);
  }

  function updateProfile(updates) {
    const current = getCurrentUser();
    if (!current) {
      return { ok: false, error: "You must be signed in to update your profile." };
    }
    const users = getUsers();
    const cleanEmail = String(updates.email || current.email).trim().toLowerCase();
    const duplicate = users.find((u) => u.id !== current.id && u.email.toLowerCase() === cleanEmail);
    if (duplicate) {
      return { ok: false, error: "Another account on this device already uses that email." };
    }
    const updatedUsers = users.map((u) => {
      if (u.id !== current.id) return u;
      return Object.assign({}, u, {
        name: String(updates.name || u.name).trim(),
        email: cleanEmail,
        phone: String(updates.phone ?? u.phone).trim(),
        preferredStyle: String(updates.preferredStyle ?? u.preferredStyle),
        homeCity: String(updates.homeCity ?? u.homeCity).trim()
      });
    });
    writeLocal(KEYS.USERS, updatedUsers);
    return { ok: true, user: getCurrentUser() };
  }

  function saveNewsletterEmail(email) {
    const list = readLocal(KEYS.NEWSLETTER, []);
    const arr = Array.isArray(list) ? list : [];
    const clean = String(email || "").trim().toLowerCase();
    if (!arr.includes(clean)) arr.push(clean);
    writeLocal(KEYS.NEWSLETTER, arr);
  }

  function resetAllDemoData() {
    Object.values(KEYS).forEach(removeLocal);
    try {
      global.sessionStorage.removeItem("selectedHotel");
      global.sessionStorage.removeItem("tripBooking");
    } catch (e) {
      /* ignore */
    }
  }

  global.VoyageStore = {
    KEYS: KEYS,
    getSelectedDestination: getSelectedDestination,
    setSelectedDestination: setSelectedDestination,
    getFavorites: getFavorites,
    toggleFavorite: toggleFavorite,
    getSelectedHotel: getSelectedHotel,
    setSelectedHotel: setSelectedHotel,
    getBookings: getBookings,
    addBooking: addBooking,
    cancelBooking: cancelBooking,
    getActiveTrip: getActiveTrip,
    getBudget: getBudget,
    saveBudget: saveBudget,
    resetBudget: resetBudget,
    getItinerary: getItinerary,
    saveItinerary: saveItinerary,
    resetItinerary: resetItinerary,
    getFeedbacks: getFeedbacks,
    addFeedback: addFeedback,
    getContactMessages: getContactMessages,
    addContactMessage: addContactMessage,
    getCurrentUser: getCurrentUser,
    registerUser: registerUser,
    loginUser: loginUser,
    loginDemoAccount: loginDemoAccount,
    logoutUser: logoutUser,
    updateProfile: updateProfile,
    saveNewsletterEmail: saveNewsletterEmail,
    resetAllDemoData: resetAllDemoData
  };
})(window);
