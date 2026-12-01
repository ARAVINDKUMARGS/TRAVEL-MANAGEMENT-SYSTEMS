/* ==========================================================
   VOYAGE LUXE — COMMON HEADER, FOOTER, TOASTS & IMAGE FALLBACKS
   Renders consistent navigation and footer on every page.
   ========================================================== */
(function (global) {
  "use strict";

  const NAV_ITEMS = [
    { id: "home", label: "Home", href: "index.html" },
    { id: "destinations", label: "Destinations", href: "destinations.html" },
    { id: "hotels", label: "Hotels", href: "hotels.html" },
    { id: "trip-planner", label: "Trip Planner", href: "trip-planner.html" },
    { id: "budget", label: "Budget", href: "budget.html" },
    { id: "schedule", label: "Schedule", href: "schedule.html" },
    { id: "travel-chef", label: "Travel Chef", href: "travel-chef.html" },
    { id: "bookings", label: "My Bookings", href: "bookings.html" },
    { id: "contact", label: "Contact", href: "contact.html" }
  ];

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function renderHeader() {
    const mount = document.getElementById("vl-header");
    if (!mount) return;

    const activePage = document.body.dataset.page || "";
    const user = global.VoyageStore ? global.VoyageStore.getCurrentUser() : null;

    const linksHtml = NAV_ITEMS.map((item) => {
      const isActive =
        activePage === item.id ||
        (activePage === "hotel-details" && item.id === "hotels");
      return `<a class="vl-nav-link${isActive ? " is-active" : ""}" href="${item.href}"${
        isActive ? ' aria-current="page"' : ""
      }>${item.label}</a>`;
    }).join("");

    const authHtml = user
      ? `<div class="vl-nav-user">
           <a class="vl-nav-cta${activePage === "profile" ? " is-active" : ""}" href="profile.html"${
             activePage === "profile" ? ' aria-current="page"' : ""
           }>Profile (${escapeHtml(user.name.split(" ")[0])})</a>
           <button type="button" class="vl-nav-logout" id="vl-logout-btn">Logout</button>
         </div>`
      : `<div class="vl-nav-user">
           <a class="vl-nav-link${activePage === "login" ? " is-active" : ""}" href="login.html"${
             activePage === "login" ? ' aria-current="page"' : ""
           }>Login</a>
           <a class="vl-nav-cta${activePage === "register" ? " is-active" : ""}" href="register.html"${
             activePage === "register" ? ' aria-current="page"' : ""
           }>Register</a>
         </div>`;

    mount.className = "vl-header";
    mount.innerHTML = `
      <div class="vl-container vl-header-inner">
        <a class="vl-brand" href="index.html" aria-label="Voyage Luxe Home">
          <img src="images/brand-mark.svg" alt="" width="32" height="32">
          <span>voyage<span class="vl-brand-accent">luxe</span></span>
        </a>

        <button class="vl-menu-toggle" type="button" id="vl-menu-toggle"
          aria-expanded="false" aria-controls="vl-primary-nav" aria-label="Open navigation menu">
          <span></span><span></span><span></span>
        </button>

        <nav class="vl-nav" id="vl-primary-nav" aria-label="Primary navigation">
          ${linksHtml}
          ${authHtml}
        </nav>
      </div>
    `;

    const toggle = document.getElementById("vl-menu-toggle");
    const nav = document.getElementById("vl-primary-nav");

    function closeMenu() {
      if (!nav || !toggle) return;
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open navigation menu");
    }

    if (toggle && nav) {
      toggle.addEventListener("click", () => {
        const nextOpen = !nav.classList.contains("is-open");
        nav.classList.toggle("is-open", nextOpen);
        toggle.setAttribute("aria-expanded", String(nextOpen));
        toggle.setAttribute(
          "aria-label",
          nextOpen ? "Close navigation menu" : "Open navigation menu"
        );
      });

      nav.addEventListener("click", (event) => {
        if (event.target.closest("a") || event.target.closest("button")) {
          closeMenu();
        }
      });

      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && nav.classList.contains("is-open")) {
          closeMenu();
          toggle.focus();
        }
      });
    }

    const logoutBtn = document.getElementById("vl-logout-btn");
    if (logoutBtn && global.VoyageStore) {
      logoutBtn.addEventListener("click", () => {
        global.VoyageStore.logoutUser();
        toast("You have been signed out.", "success");
        renderHeader();
        if (activePage === "profile") {
          global.location.href = "login.html";
        }
      });
    }
  }

  function renderFooter() {
    const mount = document.getElementById("vl-footer");
    if (!mount) return;
    const year = new Date().getFullYear();
    const user = global.VoyageStore ? global.VoyageStore.getCurrentUser() : null;

    mount.className = "vl-footer";
    mount.innerHTML = `
      <div class="vl-container">
        <div class="vl-footer-grid">
          <div class="vl-footer-brand">
            <a class="vl-brand" href="index.html">
              <img src="images/brand-mark.svg" alt="" width="32" height="32">
              <span>voyage<span class="vl-brand-accent">luxe</span></span>
            </a>
            <p>Curated luxury destinations, handpicked stays, smart budgeting, and day-wise itineraries in one connected travel planner.</p>
            <span class="vl-footer-demo-tag">Demo Mode · Local Browser Storage</span>
          </div>

          <div class="vl-footer-col">
            <h3>Explore</h3>
            <div class="vl-footer-links">
              <a href="index.html">Home</a>
              <a href="destinations.html">Destination Explorer</a>
              <a href="hotels.html">Hotel Listings</a>
              <a href="travel-chef.html">Travel Chef</a>
            </div>
          </div>

          <div class="vl-footer-col">
            <h3>Plan &amp; Manage</h3>
            <div class="vl-footer-links">
              <a href="trip-planner.html">Trip Planner &amp; Booking</a>
              <a href="budget.html">Budget Calculator</a>
              <a href="schedule.html">Day-wise Schedule</a>
              <a href="bookings.html">My Bookings</a>
            </div>
          </div>

          <div class="vl-footer-col">
            <h3>Account &amp; Support</h3>
            <div class="vl-footer-links">
              <a href="${user ? "profile.html" : "login.html"}">${user ? "My Profile" : "Login / Sign In"}</a>
              ${user ? "" : '<a href="register.html">Create Account</a>'}
              <a href="contact.html">Contact &amp; Feedback</a>
              <a href="contact.html#faq">Travel FAQs</a>
            </div>
          </div>
        </div>

        <div class="vl-footer-bottom">
          <span>&copy; <span id="vl-current-year">${year}</span> Voyage Luxe. All rights reserved.</span>
          <div class="vl-footer-bottom-links">
            <a href="contact.html">Support</a>
            <a href="bookings.html">Manage Bookings</a>
            <a href="#top">Back to top ↑</a>
          </div>
        </div>
      </div>
    `;
  }

  function ensureToastContainer() {
    let container = document.getElementById("vl-toast-container");
    if (!container) {
      container = document.createElement("div");
      container.id = "vl-toast-container";
      container.className = "vl-toast-container";
      container.setAttribute("aria-live", "polite");
      document.body.appendChild(container);
    }
    return container;
  }

  function toast(message, type) {
    const container = ensureToastContainer();
    const el = document.createElement("div");
    el.className = "vl-toast" + (type ? " is-" + type : "");
    el.textContent = message;
    container.appendChild(el);
    setTimeout(() => {
      el.remove();
    }, 4200);
  }

  function installImageFallback() {
    const fallback = global.VoyageData ? global.VoyageData.FALLBACK_IMAGE : "";
    if (!fallback) return;
    document.addEventListener(
      "error",
      (event) => {
        const target = event.target;
        if (target && target.tagName === "IMG" && !target.dataset.fallbackApplied) {
          target.dataset.fallbackApplied = "1";
          target.src = fallback;
        }
      },
      true
    );
  }

  function init() {
    if (!document.body.id) document.body.id = "top";
    renderHeader();
    renderFooter();
    installImageFallback();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

  global.VoyageUI = {
    renderHeader: renderHeader,
    renderFooter: renderFooter,
    toast: toast,
    escapeHtml: escapeHtml
  };
})(window);
