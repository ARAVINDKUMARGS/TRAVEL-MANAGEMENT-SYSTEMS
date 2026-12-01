/* ==========================================================
   VOYAGE LUXE — DESTINATION EXPLORER MODULE (ARAVIND)
   ========================================================== */
(function () {
  "use strict";

  const data = window.VoyageData;
  const store = window.VoyageStore;
  const ui = window.VoyageUI;
  if (!data || !store) return;

  const grid = document.getElementById("dest-grid");
  const countEl = document.getElementById("dest-count");
  const emptyEl = document.getElementById("dest-empty");
  const searchInput = document.getElementById("dest-search");
  const countrySelect = document.getElementById("dest-country");
  const sortSelect = document.getElementById("dest-sort");
  const clearBtn = document.getElementById("dest-clear-btn");
  const emptyResetBtn = document.getElementById("dest-empty-reset");
  const chipsContainer = document.getElementById("dest-category-chips");
  const filterForm = document.getElementById("dest-filter-form");

  const modal = document.getElementById("dest-modal");
  const modalClose = document.getElementById("dest-modal-close");

  let activeCategory = "All";

  function escape(str) {
    return ui ? ui.escapeHtml(str) : String(str || "");
  }

  function populateCountryFilter() {
    if (!countrySelect) return;
    const countries = Array.from(new Set(data.DESTINATIONS.map((d) => d.country))).sort();
    countries.forEach((country) => {
      const opt = document.createElement("option");
      opt.value = country;
      opt.textContent = country;
      countrySelect.appendChild(opt);
    });
  }

  function applyQueryParams() {
    const params = new URLSearchParams(window.location.search);
    const q = params.get("q");
    const cat = params.get("category");
    const openId = params.get("open");

    if (q && searchInput) searchInput.value = q;
    if (cat) setCategory(cat, false);
    renderDestinations();
    if (openId) openModal(openId);
  }

  function setCategory(category, shouldRender) {
    activeCategory = category || "All";
    if (chipsContainer) {
      chipsContainer.querySelectorAll(".hm-chip").forEach((btn) => {
        const isMatch = btn.dataset.category === activeCategory;
        btn.classList.toggle("is-active", isMatch);
        btn.setAttribute("aria-pressed", String(isMatch));
      });
    }
    if (shouldRender !== false) renderDestinations();
  }

  function renderDestinations() {
    if (!grid) return;
    const query = searchInput ? searchInput.value.trim().toLowerCase() : "";
    const country = countrySelect ? countrySelect.value : "All";
    const sort = sortSelect ? sortSelect.value : "recommended";
    const favorites = new Set(store.getFavorites());

    let filtered = data.DESTINATIONS.filter((dest) => {
      const matchCat = activeCategory === "All" || dest.category === activeCategory;
      const matchCountry = country === "All" || dest.country === country;
      const haystack = [
        dest.name,
        dest.country,
        dest.region,
        dest.category,
        dest.summary,
        dest.description,
        dest.bestTime,
        dest.attractions.join(" ")
      ]
        .join(" ")
        .toLowerCase();
      const matchQuery = !query || haystack.includes(query);
      return matchCat && matchCountry && matchQuery;
    });

    if (sort === "budget-low") {
      filtered.sort((a, b) => a.budgetPerPerson - b.budgetPerPerson);
    } else if (sort === "budget-high") {
      filtered.sort((a, b) => b.budgetPerPerson - a.budgetPerPerson);
    } else if (sort === "rating") {
      filtered.sort((a, b) => b.rating - a.rating);
    }

    if (countEl) countEl.textContent = String(filtered.length);
    if (emptyEl) emptyEl.hidden = filtered.length > 0;

    grid.innerHTML = filtered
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
              <div class="hm-card-highlights">
                <span>Best: ${escape(dest.bestTime)}</span>
                <span>${escape(dest.duration)}</span>
              </div>
              <div class="hm-card-footer">
                <div class="hm-card-price">
                  <strong>${data.formatCurrency(dest.budgetPerPerson)}</strong>
                  <span>est. / person</span>
                </div>
                <button type="button" class="vl-btn vl-btn-sm vl-btn-navy" data-open-dest="${escape(dest.id)}">
                  Details ↗
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function resetAllFilters() {
    if (searchInput) searchInput.value = "";
    if (countrySelect) countrySelect.value = "All";
    if (sortSelect) sortSelect.value = "recommended";
    setCategory("All", true);
    if (searchInput) searchInput.focus();
  }

  function openModal(destId) {
    if (!modal) return;
    const dest = data.DESTINATIONS.find((d) => d.id === destId);
    if (!dest) return;

    store.setSelectedDestination(dest);

    const imgEl = document.getElementById("dest-modal-image");
    const catEl = document.getElementById("dest-modal-category");
    const titleEl = document.getElementById("dest-modal-title");
    const descEl = document.getElementById("dest-modal-desc");
    const metaEl = document.getElementById("dest-modal-meta");
    const attrEl = document.getElementById("dest-modal-attractions");
    const actionsEl = document.getElementById("dest-modal-actions");

    if (imgEl) imgEl.style.backgroundImage = `url("${dest.image}")`;
    if (catEl) catEl.textContent = `${dest.category} · ${dest.country} (${dest.region})`;
    if (titleEl) titleEl.textContent = dest.name;
    if (descEl) descEl.textContent = dest.description;
    if (metaEl) {
      metaEl.innerHTML = `
        <span>Duration: ${escape(dest.duration)}</span>
        <span>Best Time: ${escape(dest.bestTime)}</span>
        <span>Approx. Budget: ${data.formatCurrency(dest.budgetPerPerson)} / person</span>
        <span>Rating: ★ ${dest.rating}</span>
      `;
    }
    if (attrEl) {
      attrEl.innerHTML = dest.attractions.map((a) => `<span>✦ ${escape(a)}</span>`).join("");
    }
    if (actionsEl) {
      actionsEl.innerHTML = `
        <a class="vl-btn vl-btn-gold" href="hotels.html?destination=${encodeURIComponent(dest.id)}">Explore Hotels →</a>
        <a class="vl-btn vl-btn-navy" href="trip-planner.html?destination=${encodeURIComponent(dest.id)}">Book Trip Here</a>
        <a class="vl-btn vl-btn-outline" href="budget.html?destination=${encodeURIComponent(dest.id)}">Estimate Budget</a>
        <a class="vl-btn vl-btn-outline" href="travel-chef.html?country=${encodeURIComponent(dest.country)}">Local Food</a>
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

  if (chipsContainer) {
    chipsContainer.addEventListener("click", (event) => {
      const chip = event.target.closest("[data-category]");
      if (chip) setCategory(chip.dataset.category, true);
    });
  }

  if (searchInput) searchInput.addEventListener("input", renderDestinations);
  if (countrySelect) countrySelect.addEventListener("change", renderDestinations);
  if (sortSelect) sortSelect.addEventListener("change", renderDestinations);
  if (filterForm) {
    filterForm.addEventListener("submit", (event) => {
      event.preventDefault();
      renderDestinations();
    });
  }
  if (clearBtn) clearBtn.addEventListener("click", resetAllFilters);
  if (emptyResetBtn) emptyResetBtn.addEventListener("click", resetAllFilters);

  if (grid) {
    grid.addEventListener("click", (event) => {
      const favBtn = event.target.closest("[data-fav]");
      if (favBtn) {
        store.toggleFavorite(favBtn.dataset.fav);
        renderDestinations();
        return;
      }
      const openBtn = event.target.closest("[data-open-dest]");
      if (openBtn) {
        openModal(openBtn.dataset.openDest);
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
    if (
      event.key === "/" &&
      searchInput &&
      document.activeElement &&
      !["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName)
    ) {
      event.preventDefault();
      searchInput.focus();
    }
  });

  populateCountryFilter();
  applyQueryParams();
})();
