

const dishes = [
  // PAKISTAN
  {
    name: "Chicken Biryani",
    country: "Pakistan",
    description: "Traditional spicy rice cooked with tender chicken, herbs and aromatic spices.",
    image: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=800&q=85"
  },
  {
    name: "Chicken Karahi",
    country: "Pakistan",
    description: "A popular Pakistani chicken curry cooked with tomatoes, green chilies and spices.",
    image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=800&q=85"
  },

  // ITALY
  {
    name: "Pizza",
    country: "Italy",
    description: "A classic Italian favorite with cheese, tomato and fresh toppings.",
    image: "https://images.unsplash.com/photo-1579751626657-72bc17010498?auto=format&fit=crop&w=800&q=85"
  },
  {
    name: "Pasta",
    country: "Italy",
    description: "Delicious Italian pasta served with a rich and flavorful sauce.",
    image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=800&q=85"
  },

  // JAPAN
  {
    name: "Sushi",
    country: "Japan",
    description: "Traditional Japanese rice rolls prepared with fresh ingredients.",
    image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=800&q=85"
  },
  {
    name: "Ramen",
    country: "Japan",
    description: "Japanese noodle soup served in a flavorful broth with delicious toppings.",
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=800&q=85"
  },

  // TURKEY
  {
    name: "Kebab",
    country: "Turkey",
    description: "Grilled meat seasoned with traditional Turkish spices.",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=85"
  },
  {
    name: "Baklava",
    country: "Turkey",
    description: "Sweet pastry layered with nuts and soaked in delicious syrup.",
    image: "https://images.unsplash.com/photo-1519676867240-f03562e64548?auto=format&fit=crop&w=800&q=85"
  },

  // MEXICO
  {
    name: "Tacos",
    country: "Mexico",
    description: "Delicious tortillas filled with flavorful vegetables and meat.",
    image: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?auto=format&fit=crop&w=800&q=85"
  },
  {
    name: "Burrito",
    country: "Mexico",
    description: "A soft tortilla filled with rice, beans, vegetables and seasoned meat.",
    image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=800&q=85"
  },

  // INDIA
  {
    name: "Butter Chicken",
    country: "India",
    description: "Creamy tomato-based curry served with traditional Indian spices.",
    image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=800&q=85"
  },
  {
    name: "Masala Dosa",
    country: "India",
    description: "Crispy rice crepe filled with spiced potatoes and served with chutneys.",
    image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=800&q=85"
  },

  // SAUDI ARABIA
  {
    name: "Chicken Mandi",
    country: "Saudi Arabia",
    description: "Traditional Arabian rice with tender chicken and fragrant spices.",
    image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=800&q=85"
  },
  {
    name: "Kabsa",
    country: "Saudi Arabia",
    description: "A famous Saudi rice dish cooked with meat and a blend of spices.",
    image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=800&q=85"
  },

  // CHINA
  {
    name: "Fried Rice",
    country: "China",
    description: "Stir-fried rice prepared with vegetables, eggs and savory sauces.",
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=800&q=85"
  },
  {
    name: "Dumplings",
    country: "China",
    description: "Traditional Chinese dumplings filled with meat or vegetables.",
    image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=800&q=85"
  },

  // THAILAND
  {
    name: "Pad Thai",
    country: "Thailand",
    description: "Popular Thai stir-fried noodles with vegetables, peanuts and tangy sauce.",
    image: "https://images.unsplash.com/photo-1559314809-0d155014e29e?auto=format&fit=crop&w=800&q=85"
  },
  {
    name: "Thai Green Curry",
    country: "Thailand",
    description: "Aromatic green curry prepared with coconut milk and Thai herbs.",
    image: "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?auto=format&fit=crop&w=800&q=85"
  },

  // FRANCE
  {
    name: "Croissant",
    country: "France",
    description: "A buttery, flaky French pastry enjoyed for breakfast.",
    image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=800&q=85"
  },
  {
    name: "Crème Brûlée",
    country: "France",
    description: "A classic French dessert with creamy custard and a caramelized sugar top.",
    image: "https://images.unsplash.com/photo-1470324161839-ce2bb6fa6bc3?auto=format&fit=crop&w=800&q=85"
  }
];


const foodGrid = document.getElementById("food-grid");
const searchInput = document.getElementById("food-search");
const countryFilter = document.getElementById("country-filter");
const searchButton = document.getElementById("food-search-btn");
const emptyMessage = document.getElementById("food-empty");

function displayDishes() {
  const searchText = searchInput.value.trim().toLowerCase();
  const selectedCountry = countryFilter.value;

  const filteredDishes = dishes.filter((dish) => {
    const matchesSearch =
      dish.name.toLowerCase().includes(searchText) ||
      dish.country.toLowerCase().includes(searchText);

    const matchesCountry =
      selectedCountry === "all" || dish.country === selectedCountry;

    return matchesSearch && matchesCountry;
  });

  foodGrid.innerHTML = "";

  emptyMessage.hidden = filteredDishes.length !== 0;

  filteredDishes.forEach((dish) => {
    const card = document.createElement("article");
    card.className = "tc-food-card";

    card.innerHTML = `
      <img src="${dish.image}" alt="${dish.name}" loading="lazy">
      <div class="tc-food-info">
        <span class="tc-food-country">${dish.country}</span>
        <h3>${dish.name}</h3>
        <p>${dish.description}</p>
      </div>
    `;

    foodGrid.appendChild(card);
  });
}

searchButton.addEventListener("click", displayDishes);

searchInput.addEventListener("input", displayDishes);

countryFilter.addEventListener("change", displayDishes);

document.getElementById("tc-year").textContent =
  new Date().getFullYear();

displayDishes();
