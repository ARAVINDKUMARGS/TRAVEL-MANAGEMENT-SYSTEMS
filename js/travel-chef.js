/* ==========================================================
   VOYAGE LUXE — TRAVEL CHEF MODULE (SAADULLAH)
   ========================================================== */
(function () {
  "use strict";

  const data = window.VoyageData;
  const store = window.VoyageStore;
  const ui = window.VoyageUI;
  if (!data || !store) return;

  const foodGrid = document.getElementById("food-grid");
  if (!foodGrid) return;

  const searchInput = document.getElementById("food-search");
  const countryFilter = document.getElementById("country-filter");
  const cuisineFilter = document.getElementById("cuisine-filter");
  const dietaryFilter = document.getElementById("dietary-filter");
  const resetBtn = document.getElementById("food-reset-btn");
  const emptyResetBtn = document.getElementById("food-empty-reset");
  const emptyEl = document.getElementById("food-empty");
  const countEl = document.getElementById("food-count");
  const filterForm = document.getElementById("food-filter-form");

  function escape(str) {
    return ui ? ui.escapeHtml(str) : String(str || "");
  }

  function populateDropdowns() {
    if (countryFilter) {
      const countries = Array.from(new Set(data.DISHES.map((d) => d.country))).sort();
      countries.forEach((c) => {
        const opt = document.createElement("option");
        opt.value = c;
        opt.textContent = c;
        countryFilter.appendChild(opt);
      });
    }

    if (cuisineFilter) {
      const cuisines = Array.from(new Set(data.DISHES.map((d) => d.cuisine))).sort();
      cuisines.forEach((c) => {
        const opt = document.createElement("option");
        opt.value = c;
        opt.textContent = c;
        cuisineFilter.appendChild(opt);
      });
    }
  }

  function applyContextFilter() {
    const params = new URLSearchParams(window.location.search);
    const paramCountry = params.get("country");
    const countries = data.DISHES.map((d) => d.country);

    if (paramCountry && countries.includes(paramCountry) && countryFilter) {
      countryFilter.value = paramCountry;
      return;
    }

    const activeDest = store.getSelectedDestination();
    if (activeDest && activeDest.country && countries.includes(activeDest.country) && countryFilter) {
      countryFilter.value = activeDest.country;
    }
  }

  function renderDishes() {
    const query = searchInput ? searchInput.value.trim().toLowerCase() : "";
    const selectedCountry = countryFilter ? countryFilter.value : "all";
    const selectedCuisine = cuisineFilter ? cuisineFilter.value : "all";
    const selectedDietary = dietaryFilter ? dietaryFilter.value : "all";

    const filtered = data.DISHES.filter((dish) => {
      const haystack = [dish.name, dish.country, dish.cuisine, dish.category, dish.description]
        .join(" ")
        .toLowerCase();
      const matchSearch = !query || haystack.includes(query);
      const matchCountry = selectedCountry === "all" || dish.country === selectedCountry;
      const matchCuisine = selectedCuisine === "all" || dish.cuisine === selectedCuisine;
      const matchDietary = selectedDietary === "all" || dish.dietary === selectedDietary;
      return matchSearch && matchCountry && matchCuisine && matchDietary;
    });

    if (countEl) countEl.textContent = String(filtered.length);
    if (emptyEl) emptyEl.hidden = filtered.length > 0;

    foodGrid.innerHTML = filtered
      .map((dish) => {
        const isVeg = dish.dietary === "Veg";
        return `
          <article class="tc-food-card">
            <div class="tc-food-media">
              <img src="${dish.image}" alt="${escape(dish.name)}" loading="lazy">
              <span class="tc-diet-badge ${isVeg ? "tc-diet-veg" : "tc-diet-nonveg"}">
                ${isVeg ? "● Veg" : "▲ Non-Veg"}
              </span>
            </div>
            <div class="tc-food-body">
              <div class="tc-food-meta">
                <span>${escape(dish.country)}</span>
                <span>${escape(dish.cuisine)}</span>
              </div>
              <h3>${escape(dish.name)}</h3>
              <p>${escape(dish.description)}</p>
              <div class="tc-food-footer">
                <span class="vl-badge vl-badge-gold">${escape(dish.category)}</span>
                <a href="schedule.html" style="color:var(--vl-navy);font-weight:600;">Add to Plan →</a>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function resetFilters() {
    if (searchInput) searchInput.value = "";
    if (countryFilter) countryFilter.value = "all";
    if (cuisineFilter) cuisineFilter.value = "all";
    if (dietaryFilter) dietaryFilter.value = "all";
    renderDishes();
  }

  if (filterForm) {
    filterForm.addEventListener("submit", (event) => {
      event.preventDefault();
      renderDishes();
    });
  }

  if (searchInput) searchInput.addEventListener("input", renderDishes);
  if (countryFilter) countryFilter.addEventListener("change", renderDishes);
  if (cuisineFilter) cuisineFilter.addEventListener("change", renderDishes);
  if (dietaryFilter) dietaryFilter.addEventListener("change", renderDishes);
  if (resetBtn) resetBtn.addEventListener("click", resetFilters);
  if (emptyResetBtn) emptyResetBtn.addEventListener("click", resetFilters);

  populateDropdowns();
  applyContextFilter();
  renderDishes();
})();
