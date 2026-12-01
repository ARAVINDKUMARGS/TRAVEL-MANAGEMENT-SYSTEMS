/* ==========================================================
   VOYAGE LUXE — HOME LANDING PAGE LOGIC (ARAVIND)
   ========================================================== */
(function () {
  "use strict";

  const data = window.VoyageData;
  const store = window.VoyageStore;
  const ui = window.VoyageUI;
  if (!data || !store) return;

  const destGrid = document.getElementById("home-destination-grid");
  const hotelGrid = document.getElementById("home-hotel-grid");
  const testimonialGrid = document.getElementById("home-testimonials");
  const heroSearchForm = document.getElementById("hero-search-form");
  const heroSearchInput = document.getElementById("hero-search-input");
  const newsletterForm = document.getElementById("newsletter-form");
  const newsletterEmail = document.getElementById("newsletter-email");
  const newsletterStatus = document.getElementById("newsletter-status");

  const modal = document.getElementById("home-dest-modal");
  const modalClose = document.getElementById("home-modal-close");

  function escape(str) {
    return ui ? ui.escapeHtml(str) : String(str || "");
  }

  function renderFeaturedDestinations() {
    if (!destGrid) return;
    const favorites = new Set(store.getFavorites());
    const featured = data.DESTINATIONS.filter((d) => d.featured).slice(0, 4);
    const items = featured.length ? featured : data.DESTINATIONS.slice(0, 4);

    destGrid.innerHTML = items
      .map((dest) => {
        const isFav = favorites.has(dest.id);
        return `
          <article class="hm-dest-card">
            <div class="hm-card-media">
              <img src="${dest.image}" alt="${escape(dest.alt)}" loading="lazy">
              <span class="hm-card-tag">${escape(dest.category)}</span>
              <button type="button" class="hm-fav-btn" data-fav="${escape(dest.id)}"
                aria-label="${isFav ? "Remove" : "Save"} ${escape(dest.name)} ${isFav ? "from" : "to"} favorites"
                aria-pressed="${isFav}">${isFav ? "♥" : "♡"}</button>
            </div>
            <div class="hm-card-body">
              <div class="hm-card-meta-top">
                <span>${escape(dest.country)} · ${escape(dest.region)}</span>
                <span class="hm-card-rating"><span>★</span> ${dest.rating}</span>
              </div>
              <h3 class="hm-card-title">${escape(dest.name)}</h3>
              <p class="hm-card-desc">${escape(dest.summary)}</p>
              <div class="hm-card-footer">
                <div class="hm-card-price">
                  <strong>${data.formatCurrency(dest.budgetPerPerson)}</strong>
                  <span>est. / person</span>
                </div>
                <button type="button" class="vl-btn vl-btn-sm vl-btn-navy" data-open-dest="${escape(dest.id)}">
                  Explore ↗
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function renderFeaturedHotels() {
    if (!hotelGrid) return;
    const featuredHotels = data.HOTELS.slice(0, 3);
    hotelGrid.innerHTML = featuredHotels
      .map(
        (hotel) => `
        <article class="hm-dest-card">
          <div class="hm-card-media">
            <img src="${hotel.image}" alt="${escape(hotel.name)}" loading="lazy">
            <span class="hm-card-tag">${escape(hotel.type)}</span>
          </div>
          <div class="hm-card-body">
            <div class="hm-card-meta-top">
              <span>⌖ ${escape(hotel.location)}</span>
              <span class="hm-card-rating"><span>★</span> ${hotel.rating}</span>
            </div>
            <h3 class="hm-card-title">${escape(hotel.name)}</h3>
            <p class="hm-card-desc">${escape(hotel.description)}</p>
            <div class="hm-card-footer">
              <div class="hm-card-price">
                <strong>${data.formatCurrency(hotel.price)}</strong>
                <span>starting / night</span>
              </div>
              <a class="vl-btn vl-btn-sm vl-btn-gold" href="hotel-details.html?id=${hotel.id}">
                View Details →
              </a>
            </div>
          </div>
        </article>
      `
      )
      .join("");
  }

  function renderTestimonials() {
    if (!testimonialGrid) return;
    testimonialGrid.innerHTML = data.TESTIMONIALS.map(
      (t) => `
      <article class="vl-card hm-testimonial">
        <div>
          <div class="hm-stars" aria-label="${t.rating} out of 5 stars">${"★".repeat(t.rating)}</div>
          <blockquote>"${escape(t.quote)}"</blockquote>
        </div>
        <div class="hm-testimonial-author">
          <strong>${escape(t.name)}</strong>
          <span>${escape(t.trip)}</span>
        </div>
      </article>
    `
    ).join("");
  }

  function openDestinationModal(destId) {
    if (!modal) return;
    const dest = data.DESTINATIONS.find((d) => d.id === destId);
    if (!dest) return;

    store.setSelectedDestination(dest);

    const imgEl = document.getElementById("home-modal-image");
    const catEl = document.getElementById("home-modal-category");
    const titleEl = document.getElementById("home-modal-title");
    const descEl = document.getElementById("home-modal-desc");
    const metaEl = document.getElementById("home-modal-meta");
    const attrEl = document.getElementById("home-modal-attractions");
    const actionsEl = document.getElementById("home-modal-actions");

    if (imgEl) imgEl.style.backgroundImage = `url("${dest.image}")`;
    if (catEl) catEl.textContent = `${dest.category} · ${dest.country}`;
    if (titleEl) titleEl.textContent = dest.name;
    if (descEl) descEl.textContent = dest.description;
    if (metaEl) {
      metaEl.innerHTML = `
        <span>Duration: ${escape(dest.duration)}</span>
        <span>Best Time: ${escape(dest.bestTime)}</span>
        <span>Est. Budget: ${data.formatCurrency(dest.budgetPerPerson)} / person</span>
        <span>★ ${dest.rating}</span>
      `;
    }
    if (attrEl) {
      attrEl.innerHTML = dest.attractions.map((a) => `<span>✦ ${escape(a)}</span>`).join("");
    }
    if (actionsEl) {
      actionsEl.innerHTML = `
        <a class="vl-btn vl-btn-gold" href="hotels.html?destination=${encodeURIComponent(dest.id)}">Explore Hotels in ${escape(dest.name)}</a>
        <a class="vl-btn vl-btn-navy" href="trip-planner.html?destination=${encodeURIComponent(dest.id)}">Book Trip Here</a>
        <a class="vl-btn vl-btn-outline" href="travel-chef.html?country=${encodeURIComponent(dest.country)}">Local Cuisine</a>
      `;
    }

    modal.classList.add("is-open");
    document.body.style.overflow = "hidden";
    if (modalClose) modalClose.focus();
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove("is-open");
    document.body.style.overflow = "";
  }

  if (destGrid) {
    destGrid.addEventListener("click", (event) => {
      const favBtn = event.target.closest("[data-fav]");
      if (favBtn) {
        store.toggleFavorite(favBtn.dataset.fav);
        renderFeaturedDestinations();
        return;
      }
      const openBtn = event.target.closest("[data-open-dest]");
      if (openBtn) {
        openDestinationModal(openBtn.dataset.openDest);
      }
    });
  }

  if (modalClose) modalClose.addEventListener("click", closeModal);
  if (modal) {
    modal.addEventListener("click", (event) => {
      if (event.target === modal) closeModal();
    });
  }
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal && modal.classList.contains("is-open")) {
      closeModal();
    }
  });

  if (heroSearchForm && heroSearchInput) {
    heroSearchForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const q = heroSearchInput.value.trim();
      window.location.href = q
        ? `destinations.html?q=${encodeURIComponent(q)}`
        : "destinations.html";
    });
  }

  if (newsletterForm && newsletterEmail && newsletterStatus) {
    newsletterForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const email = newsletterEmail.value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        newsletterStatus.textContent = "Please enter a valid email address.";
        newsletterEmail.focus();
        return;
      }
      store.saveNewsletterEmail(email);
      newsletterStatus.textContent =
        "Subscribed in demo mode! Your email was saved locally on this browser.";
      newsletterForm.reset();
      if (ui) ui.toast("Subscribed to Voyage Luxe travel dispatch (demo).", "success");
    });
  }

  renderFeaturedDestinations();
  renderFeaturedHotels();
  renderTestimonials();
})();
