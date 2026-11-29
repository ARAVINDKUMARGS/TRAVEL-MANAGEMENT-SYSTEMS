const destinations = [
  {
    name: "Amalfi Coast",
    country: "Italy",
    region: "Southern Europe",
    category: "Beach",
    price: 1890,
    rating: "4.98",
    duration: "7 nights",
    season: "May – October",
    image: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=850&q=85",
    alt: "Bright Mediterranean village overlooking the sea",
    description: "Follow the coast road past lemon groves and cliffside villages. Make time for long lunches, a boat ride, and the blue water that somehow looks even bluer in person.",
    summary: "Cliffside villages, lemon groves, and the deep blue of the Tyrrhenian Sea."
  },
  {
    name: "Dolomites",
    country: "Italy",
    region: "Northern Italy",
    category: "Mountains",
    price: 1640,
    rating: "4.96",
    duration: "6 nights",
    season: "June – September",
    image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=850&q=85",
    alt: "Jagged mountain peaks beneath a starry alpine sky",
    description: "Wake to pale pink peaks, wander alpine meadows, and settle into a mountain lodge after a day outside. The Dolomites are made for unhurried days with a view.",
    summary: "Alpine meadows, quiet trails, and dramatic peaks that catch the evening light."
  },
  {
    name: "Kyoto",
    country: "Japan",
    region: "East Asia",
    category: "Heritage",
    price: 2150,
    rating: "4.99",
    duration: "8 nights",
    season: "March – May",
    image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=850&q=85",
    alt: "Traditional Japanese street and temple architecture in Kyoto",
    description: "Slip down lantern-lit lanes, visit quiet gardens before the day begins, and discover the small neighborhood spots that make Kyoto feel like its own world.",
    summary: "Temple paths, tucked-away tea houses, and a city that rewards a slower pace."
  },
  {
    name: "Marrakech",
    country: "Morocco",
    region: "North Africa",
    category: "City",
    price: 1320,
    rating: "4.91",
    duration: "5 nights",
    season: "October – April",
    image: "https://images.unsplash.com/photo-1539020140153-e479b8c22e70?auto=format&fit=crop&w=850&q=85",
    alt: "Warm colors and intricate architecture in Marrakech",
    description: "Find your way through the medina, pause for mint tea in a leafy riad, and let the evening sounds of Jemaa el-Fnaa lead you to dinner.",
    summary: "Garden courtyards, winding souks, and the heady colors of the medina."
  },
  {
    name: "Bali",
    country: "Indonesia",
    region: "Southeast Asia",
    category: "Adventure",
    price: 1780,
    rating: "4.94",
    duration: "9 nights",
    season: "April – October",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=850&q=85",
    alt: "Lush Balinese temple surrounded by tropical greenery",
    description: "Balance slow mornings among rice terraces with days chasing waterfalls, visiting family-run craft studios, and catching the sunset from a black-sand beach.",
    summary: "Emerald rice terraces, waterfalls, and island days with room to roam."
  },
  {
    name: "Patagonia",
    country: "Argentina",
    region: "South America",
    category: "Adventure",
    price: 2480,
    rating: "4.97",
    duration: "10 nights",
    season: "November – March",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=850&q=85",
    alt: "Towering snow-covered mountain peaks in Patagonia",
    description: "Go where the road thins out and the landscape opens wide. Walk beneath granite towers, share a fireside meal, and give the wild its full attention.",
    summary: "Granite spires, open skies, and trail days in the wild south."
  },
  {
    name: "Lisbon",
    country: "Portugal",
    region: "Western Europe",
    category: "City",
    price: 1180,
    rating: "4.93",
    duration: "5 nights",
    season: "April – June",
    image: "https://images.unsplash.com/photo-1555881400-74d7acaacd8b?auto=format&fit=crop&w=850&q=85",
    alt: "Lisbon rooftops and historic architecture in warm afternoon light",
    description: "Climb the hills at your own pace, take the scenic tram, and follow the smell of something wonderful into a neighborhood tasca. Lisbon is a city for lingering.",
    summary: "Tile-lined lanes, golden light, and little cafés just around the corner."
  },
  {
    name: "Seychelles",
    country: "Seychelles",
    region: "Indian Ocean",
    category: "Beach",
    price: 2890,
    rating: "4.99",
    duration: "7 nights",
    season: "April – May",
    image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=850&q=85",
    alt: "Aerial view of a tropical island with bright turquoise water",
    description: "Trade the clock for warm water, granite coves, and a different stretch of sand every day. Let island time set the pace, with nature always close by.",
    summary: "Granite-framed coves, luminous water, and barefoot island living."
  }
];

const destinationGrid = document.querySelector("#destination-grid");
const searchInput = document.querySelector("#destination-search");
const sortSelect = document.querySelector("#destination-sort");
const countOutput = document.querySelector("#destination-count");
const emptyState = document.querySelector("#empty-state");
const dialog = document.querySelector("#destination-dialog");
const favoriteIds = new Set();
let activeCategory = "All";

function formatPrice(price) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0
  }).format(price);
}

function createDestinationCard(destination, index) {
  const isFavorite = favoriteIds.has(destination.name);
  return `
    <article class="hm-destination-card">
      <div class="hm-card-image-wrap">
        <img class="hm-card-image" src="${destination.image}" alt="${destination.alt}" loading="lazy">
        <span class="hm-card-label">${destination.category}</span>
        <button class="hm-card-favorite" type="button" data-favorite="${destination.name}" aria-label="${isFavorite ? "Remove" : "Add"} ${destination.name} ${isFavorite ? "from" : "to"} favorites" aria-pressed="${isFavorite}">${isFavorite ? "♥" : "♡"}</button>
      </div>
      <div class="hm-card-body">
        <p class="hm-card-region">${destination.country} · ${destination.region}</p>
        <div class="hm-card-title-row">
          <h3 class="hm-card-title">${destination.name}</h3>
          <span class="hm-card-rating"><span aria-hidden="true">★</span> ${destination.rating}</span>
        </div>
        <p class="hm-card-description">${destination.summary}</p>
        <div class="hm-card-footer">
          <span class="hm-card-price"><strong>${formatPrice(destination.price)}</strong> / person</span>
          <button class="hm-card-details" type="button" data-details="${index}">View details ↗</button>
        </div>
      </div>
    </article>`;
}

function updateDestinations() {
  const query = searchInput.value.trim().toLocaleLowerCase();
  const filtered = destinations
    .map((destination, index) => ({ destination, index }))
    .filter(({ destination }) => {
      const matchesCategory = activeCategory === "All" || destination.category === activeCategory;
      const searchable = [
        destination.name,
        destination.country,
        destination.region,
        destination.category,
        destination.summary
      ].join(" ").toLocaleLowerCase();
      return matchesCategory && searchable.includes(query);
    });

  if (sortSelect.value === "price-low") {
    filtered.sort((a, b) => a.destination.price - b.destination.price);
  } else if (sortSelect.value === "price-high") {
    filtered.sort((a, b) => b.destination.price - a.destination.price);
  }

  destinationGrid.innerHTML = filtered
    .map(({ destination, index }) => createDestinationCard(destination, index))
    .join("");
  countOutput.textContent = String(filtered.length);
  emptyState.hidden = filtered.length !== 0;
}

function setCategory(category) {
  activeCategory = category;
  document.querySelectorAll(".hm-filter-chip").forEach((button) => {
    const isActive = button.dataset.category === category;
    button.classList.toggle("hm-filter-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
  updateDestinations();
}

function openDestination(index) {
  const destination = destinations[index];
  if (!destination) return;

  dialog.querySelector(".hm-dialog-image").style.backgroundImage = `url("${destination.image}")`;
  dialog.querySelector(".hm-dialog-category").textContent = `${destination.category} · ${destination.country}`;
  dialog.querySelector("#dialog-title").textContent = destination.name;
  dialog.querySelector(".hm-dialog-description").textContent = destination.description;
  dialog.querySelector(".hm-dialog-meta").innerHTML = `
    <span>${destination.duration}</span>
    <span>Best: ${destination.season}</span>
    <span>From ${formatPrice(destination.price)} / person</span>`;
  dialog.showModal();
}

document.querySelectorAll(".hm-filter-chip").forEach((button) => {
  button.addEventListener("click", () => setCategory(button.dataset.category));
});

document.querySelectorAll(".hm-style-item").forEach((item) => {
  item.addEventListener("click", () => setCategory(item.dataset.style));
});

searchInput.addEventListener("input", updateDestinations);
sortSelect.addEventListener("change", updateDestinations);

document.querySelector("#destination-search-form").addEventListener("submit", (event) => {
  event.preventDefault();
  updateDestinations();
});

document.querySelector("#clear-destinations").addEventListener("click", () => {
  searchInput.value = "";
  sortSelect.value = "recommended";
  setCategory("All");
  searchInput.focus();
});

destinationGrid.addEventListener("click", (event) => {
  const favoriteButton = event.target.closest("[data-favorite]");
  if (favoriteButton) {
    const name = favoriteButton.dataset.favorite;
    if (favoriteIds.has(name)) favoriteIds.delete(name);
    else favoriteIds.add(name);
    updateDestinations();
    return;
  }

  const detailsButton = event.target.closest("[data-details]");
  if (detailsButton) openDestination(Number(detailsButton.dataset.details));
});

dialog.querySelector(".hm-dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});

const menuToggle = document.querySelector(".hm-menu-toggle");
const navigation = document.querySelector(".hm-navigation");
menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") !== "true";
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  navigation.classList.toggle("hm-navigation-open", isOpen);
});

navigation.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    navigation.classList.remove("hm-navigation-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "/" && !["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName)) {
    event.preventDefault();
    searchInput.focus();
  }
});

document.querySelector("#current-year").textContent = String(new Date().getFullYear());
updateDestinations();
