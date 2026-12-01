/* ==========================================================
   VOYAGE LUXE — SHARED DEMO CATALOG & DEFAULT DATA
   Used across Home, Destinations, Hotels, Trip Planner,
   Budget Calculator, Travel Schedule, and Travel Chef.
   ========================================================== */
(function (global) {
  "use strict";

  const FALLBACK_IMAGE =
    "data:image/svg+xml;utf8," +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500">
        <defs>
          <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#0b1326"/>
            <stop offset="100%" stop-color="#182747"/>
          </linearGradient>
        </defs>
        <rect width="800" height="500" fill="url(#g)"/>
        <circle cx="400" cy="215" r="56" fill="none" stroke="#d6b36a" stroke-width="2.5"/>
        <path d="M372 225 L400 182 L428 225 L400 212 Z" fill="#d6b36a"/>
        <text x="400" y="315" fill="#d6b36a" font-family="Georgia, serif" font-size="28" text-anchor="middle">Voyage Luxe</text>
        <text x="400" y="348" fill="#c4ccd8" font-family="Arial, sans-serif" font-size="14" text-anchor="middle">Luxury Curated Travel Preview</text>
      </svg>`
    );

  const DESTINATIONS = [
    {
      id: "amalfi-coast",
      name: "Amalfi Coast",
      country: "Italy",
      region: "Southern Europe",
      category: "Beach",
      budgetPerPerson: 95000,
      rating: 4.98,
      duration: "7 nights",
      bestTime: "May – October",
      image: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=900&q=85",
      alt: "Bright Mediterranean village overlooking the sea on the Amalfi Coast",
      summary: "Cliffside villages, lemon groves, and the deep blue of the Tyrrhenian Sea.",
      description:
        "Follow the dramatic coastal road past fragrant lemon groves and pastel cliffside villages. Make time for cliffside lunches, private boat rides to Capri, and sunsets above Positano.",
      attractions: ["Positano Cliffside", "Ravello Gardens", "Capri Blue Grotto", "Amalfi Cathedral"],
      featured: true
    },
    {
      id: "dolomites",
      name: "Dolomites",
      country: "Italy",
      region: "Northern Italy",
      category: "Mountains",
      budgetPerPerson: 86000,
      rating: 4.96,
      duration: "6 nights",
      bestTime: "June – September",
      image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=900&q=85",
      alt: "Jagged mountain peaks beneath a starry alpine sky in the Dolomites",
      summary: "Alpine meadows, quiet trails, and dramatic peaks that catch the evening light.",
      description:
        "Wake to pale rose peaks, wander high alpine meadows around Seceda, and unwind in a timber-and-stone mountain sanctuary after a day in crisp alpine air.",
      attractions: ["Lago di Braies", "Tre Cime di Lavaredo", "Alpe di Siusi", "Cortina d'Ampezzo"],
      featured: false
    },
    {
      id: "kyoto",
      name: "Kyoto",
      country: "Japan",
      region: "East Asia",
      category: "Cultural",
      budgetPerPerson: 112000,
      rating: 4.99,
      duration: "8 nights",
      bestTime: "March – May & Oct – Nov",
      image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=900&q=85",
      alt: "Traditional Japanese street and pagoda architecture in Kyoto",
      summary: "Temple paths, tucked-away tea houses, and a city that rewards a slower pace.",
      description:
        "Slip down lantern-lit stone lanes in Gion, visit quiet moss gardens before dawn, and experience seasonal kaiseki dining and traditional tea ceremonies.",
      attractions: ["Fushimi Inari Shrine", "Arashiyama Bamboo Grove", "Kinkaku-ji", "Gion District"],
      featured: true
    },
    {
      id: "marrakech",
      name: "Marrakech",
      country: "Morocco",
      region: "North Africa",
      category: "Cultural",
      budgetPerPerson: 68000,
      rating: 4.91,
      duration: "5 nights",
      bestTime: "October – April",
      image: "https://images.unsplash.com/photo-1539020140153-e479b8c22e70?auto=format&fit=crop&w=900&q=85",
      alt: "Warm sandstone colors and intricate architecture in Marrakech",
      summary: "Garden courtyards, winding souks, and the vibrant evening spirit of the medina.",
      description:
        "Find your way through artisan spice souks, pause for mint tea in a leafy courtyard riad, and enjoy sunset views across the Atlas foothills.",
      attractions: ["Jardin Majorelle", "Bahia Palace", "Jemaa el-Fnaa", "Atlas Foothills"],
      featured: false
    },
    {
      id: "bali",
      name: "Bali",
      country: "Indonesia",
      region: "Southeast Asia",
      category: "Adventure",
      budgetPerPerson: 74000,
      rating: 4.94,
      duration: "7 nights",
      bestTime: "April – October",
      image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=900&q=85",
      alt: "Lush Balinese temple surrounded by tropical greenery and water",
      summary: "Emerald rice terraces, hidden waterfalls, and island days with room to roam.",
      description:
        "Balance calm mornings overlooking Ubud's rice terraces with days exploring sea temples, jungle waterfalls, and oceanfront sunset cliffs in Uluwatu.",
      attractions: ["Tegallalang Rice Terraces", "Uluwatu Temple", "Nusa Penida", "Ubud Art Market"],
      featured: true
    },
    {
      id: "patagonia",
      name: "Patagonia",
      country: "Argentina",
      region: "South America",
      category: "Adventure",
      budgetPerPerson: 135000,
      rating: 4.97,
      duration: "9 nights",
      bestTime: "November – March",
      image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=85",
      alt: "Towering snow-covered mountain peaks in Patagonia",
      summary: "Granite spires, glacier lakes, and dramatic trail days in the wild south.",
      description:
        "Travel where roads open onto vast glacial valleys. Hike beneath granite towers, watch calving glaciers, and gather around warm timber lodges at night.",
      attractions: ["Perito Moreno Glacier", "Mount Fitz Roy", "El Chalten", "Beagle Channel"],
      featured: false
    },
    {
      id: "jaipur",
      name: "Jaipur",
      country: "India",
      region: "Rajasthan",
      category: "Heritage",
      budgetPerPerson: 34000,
      rating: 4.95,
      duration: "4 nights",
      bestTime: "October – March",
      image: "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=900&q=85",
      alt: "Sandstone heritage palace facade in Jaipur",
      summary: "Pink sandstone palaces, hilltop forts, and royal Rajasthani hospitality.",
      description:
        "Discover Amber Fort at sunrise, wander colorful bazaar lanes, and unwind inside heritage palace hotels rich with marble courtyards and live folk music.",
      attractions: ["Amber Fort", "Hawa Mahal", "City Palace", "Nahargarh Fort"],
      featured: true
    },
    {
      id: "goa",
      name: "Goa",
      country: "India",
      region: "Konkan Coast",
      category: "Beach",
      budgetPerPerson: 29000,
      rating: 4.88,
      duration: "4 nights",
      bestTime: "November – February",
      image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=900&q=85",
      alt: "Palm-fringed tropical beach coastline in Goa",
      summary: "Golden palms, heritage Latin quarters, and laid-back coastal sunsets.",
      description:
        "Enjoy serene southern beaches, spice plantation tours, Fontainhas heritage walks, and fresh coastal cuisine overlooking the Arabian Sea.",
      attractions: ["Palolem Beach", "Fontainhas Quarter", "Basilica of Bom Jesus", "Chapora Fort"],
      featured: false
    },
    {
      id: "manali",
      name: "Manali",
      country: "India",
      region: "Himachal Pradesh",
      category: "Mountains",
      budgetPerPerson: 32000,
      rating: 4.90,
      duration: "5 nights",
      bestTime: "March – June & Oct – Jan",
      image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=900&q=85",
      alt: "Snow-dusted Himalayan pines and valley in Manali",
      summary: "Cedar forests, snowy Himalayan passes, and cozy riverside retreats.",
      description:
        "Breathe crisp cedar-scented air along the Beas River, venture toward Solang Valley and Atal Tunnel, and savor warm Himachali hospitality.",
      attractions: ["Solang Valley", "Hadimba Temple", "Old Manali", "Rohtang Pass"],
      featured: false
    },
    {
      id: "udaipur",
      name: "Udaipur",
      country: "India",
      region: "Rajasthan",
      category: "Heritage",
      budgetPerPerson: 42000,
      rating: 4.97,
      duration: "4 nights",
      bestTime: "September – March",
      image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=900&q=85",
      alt: "Marble palace architecture reflecting over tranquil water",
      summary: "Marble lake palaces, sunset boat cruises, and timeless regal charm.",
      description:
        "Known as the City of Lakes, Udaipur blends white marble palaces, serene boat rides on Lake Pichola, and candlelit rooftop dining.",
      attractions: ["Lake Pichola", "City Palace", "Jag Mandir", "Sajjangarh Monsoon Palace"],
      featured: false
    },
    {
      id: "lisbon",
      name: "Lisbon",
      country: "Portugal",
      region: "Western Europe",
      category: "City",
      budgetPerPerson: 79000,
      rating: 4.93,
      duration: "5 nights",
      bestTime: "April – June & Sept – Oct",
      image: "https://images.unsplash.com/photo-1555881400-74d7acaacd8b?auto=format&fit=crop&w=900&q=85",
      alt: "Lisbon rooftops and historic terracotta architecture in golden light",
      summary: "Tile-lined lanes, vintage trams, and golden Atlantic viewpoints.",
      description:
        "Climb sunlit cobblestones aboard Tram 28, watch the Tagus shimmer from historic miradouros, and enjoy warm pastéis de nata in riverside cafés.",
      attractions: ["Alfama District", "Belém Tower", "Tram 28", "Sintra Day Trip"],
      featured: false
    },
    {
      id: "seychelles",
      name: "Seychelles",
      country: "Seychelles",
      region: "Indian Ocean",
      category: "Beach",
      budgetPerPerson: 128000,
      rating: 4.99,
      duration: "6 nights",
      bestTime: "April – May & Oct – Nov",
      image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=900&q=85",
      alt: "Aerial view of tropical Seychelles cove with turquoise water",
      summary: "Granite-framed coves, luminous water, and serene island sanctuaries.",
      description:
        "Trade schedules for turquoise lagoons, coral reefs, and granite-lined sands across Mahé, Praslin, and La Digue.",
      attractions: ["Anse Source d'Argent", "Vallée de Mai", "Beau Vallon", "Curieuse Island"],
      featured: false
    }
  ];

  const HOTELS = [
    {
      id: 1,
      name: "The Royal Palace",
      location: "Jaipur, Rajasthan",
      country: "India",
      destinationId: "jaipur",
      type: "Luxury",
      price: 8500,
      rating: 4.9,
      reviewCount: 318,
      checkInTime: "2:00 PM",
      checkOutTime: "11:00 AM",
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=85",
      images: [
        "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1000&q=85",
        "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=700&q=85",
        "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=700&q=85"
      ],
      description:
        "Enjoy royal hospitality, elegant sandstone courtyards, heritage interiors, and serene gardens in the heart of Jaipur.",
      amenities: ["Free Wi-Fi", "Swimming Pool", "Restaurant", "Spa", "Room Service", "Parking"],
      rooms: [
        { name: "Deluxe Heritage Room", price: 8500, capacity: 2, bed: "1 King Bed" },
        { name: "Premium Royal Suite", price: 12500, capacity: 4, bed: "1 King Bed + Lounge" }
      ]
    },
    {
      id: 2,
      name: "Ocean Pearl Resort",
      location: "Goa, India",
      country: "India",
      destinationId: "goa",
      type: "Resort",
      price: 7200,
      rating: 4.8,
      reviewCount: 264,
      checkInTime: "3:00 PM",
      checkOutTime: "11:00 AM",
      image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=900&q=85",
      images: [
        "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1000&q=85",
        "https://images.unsplash.com/photo-1575429198097-0414ec08e8cd?auto=format&fit=crop&w=700&q=85",
        "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=700&q=85"
      ],
      description:
        "Relax in a serene beachside resort featuring tropical palms, infinity pool views, coastal dining, and modern comfort.",
      amenities: ["Beach Access", "Swimming Pool", "Free Wi-Fi", "Restaurant", "Spa", "Parking"],
      rooms: [
        { name: "Garden View Room", price: 7200, capacity: 2, bed: "1 Queen Bed" },
        { name: "Sea View Suite", price: 11000, capacity: 3, bed: "1 King Bed + Balcony" }
      ]
    },
    {
      id: 3,
      name: "Mountain Escape Chalet",
      location: "Manali, Himachal Pradesh",
      country: "India",
      destinationId: "manali",
      type: "Luxury",
      price: 9500,
      rating: 4.9,
      reviewCount: 192,
      checkInTime: "1:00 PM",
      checkOutTime: "11:00 AM",
      image: "https://images.unsplash.com/photo-1518732714860-b62714ce0c59?auto=format&fit=crop&w=900&q=85",
      images: [
        "https://images.unsplash.com/photo-1518732714860-b62714ce0c59?auto=format&fit=crop&w=1000&q=85",
        "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=700&q=85",
        "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=700&q=85"
      ],
      description:
        "Wake up to snow-capped Himalayan vistas and enjoy a warm timber retreat surrounded by pine forests and fresh mountain air.",
      amenities: ["Mountain View", "Free Wi-Fi", "Restaurant", "Heating", "Room Service", "Parking"],
      rooms: [
        { name: "Mountain View Room", price: 9500, capacity: 2, bed: "1 King Bed" },
        { name: "Luxury Pine Cottage", price: 14500, capacity: 4, bed: "2 Queen Beds" }
      ]
    },
    {
      id: 4,
      name: "City Comfort Inn",
      location: "Varanasi, Uttar Pradesh",
      country: "India",
      destinationId: "jaipur",
      type: "Budget Friendly",
      price: 2800,
      rating: 4.5,
      reviewCount: 410,
      checkInTime: "12:00 PM",
      checkOutTime: "10:00 AM",
      image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=900&q=85",
      images: [
        "https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=1000&q=85",
        "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=700&q=85",
        "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=700&q=85"
      ],
      description:
        "A comfortable and budget-conscious stay offering spotless rooms, central city access, and attentive 24-hour hospitality.",
      amenities: ["Free Wi-Fi", "Restaurant", "Air Conditioning", "Room Service", "Parking"],
      rooms: [
        { name: "Standard Cozy Room", price: 2800, capacity: 2, bed: "1 Double Bed" },
        { name: "Deluxe Family Room", price: 3800, capacity: 3, bed: "1 Queen + 1 Twin" }
      ]
    },
    {
      id: 5,
      name: "Lakeview Grand Palace",
      location: "Udaipur, Rajasthan",
      country: "India",
      destinationId: "udaipur",
      type: "Luxury",
      price: 11500,
      rating: 4.9,
      reviewCount: 285,
      checkInTime: "2:00 PM",
      checkOutTime: "12:00 PM",
      image: "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=900&q=85",
      images: [
        "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1000&q=85",
        "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=700&q=85",
        "https://images.unsplash.com/photo-1575429198097-0414ec08e8cd?auto=format&fit=crop&w=700&q=85"
      ],
      description:
        "Experience an unforgettable lakeside escape overlooking Lake Pichola with marble terraces, wellness spa, and rooftop dining.",
      amenities: ["Lake View", "Swimming Pool", "Spa", "Restaurant", "Free Wi-Fi", "Room Service"],
      rooms: [
        { name: "Lake View Room", price: 11500, capacity: 2, bed: "1 King Bed" },
        { name: "Royal Heritage Suite", price: 16500, capacity: 4, bed: "1 King Bed + Terrace" }
      ]
    },
    {
      id: 6,
      name: "Green Valley Sanctuary",
      location: "Rishikesh, Uttarakhand",
      country: "India",
      destinationId: "manali",
      type: "Resort",
      price: 4500,
      rating: 4.6,
      reviewCount: 175,
      checkInTime: "1:00 PM",
      checkOutTime: "11:00 AM",
      image: "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=900&q=85",
      images: [
        "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=1000&q=85",
        "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=700&q=85",
        "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=700&q=85"
      ],
      description:
        "A tranquil nature-inspired retreat nestled in lush greenery offering open-air yoga decks, river breezes, and wholesome dining.",
      amenities: ["Garden", "Free Wi-Fi", "Restaurant", "Spa", "Parking"],
      rooms: [
        { name: "Garden View Room", price: 4500, capacity: 2, bed: "1 Queen Bed" },
        { name: "Premium Valley Cottage", price: 6500, capacity: 3, bed: "1 King Bed" }
      ]
    },
    {
      id: 7,
      name: "Villa Belvedere Amalfi",
      location: "Positano, Amalfi Coast, Italy",
      country: "Italy",
      destinationId: "amalfi-coast",
      type: "Luxury",
      price: 14800,
      rating: 4.95,
      reviewCount: 224,
      checkInTime: "3:00 PM",
      checkOutTime: "11:00 AM",
      image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=900&q=85",
      images: [
        "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1000&q=85",
        "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=700&q=85",
        "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=700&q=85"
      ],
      description:
        "Perched above terraced lemon groves with panoramic sea balconies, Mediterranean dining, and private boat concierge.",
      amenities: ["Sea View", "Swimming Pool", "Free Wi-Fi", "Restaurant", "Spa", "Airport Transfer"],
      rooms: [
        { name: "Coastal Terrace Room", price: 14800, capacity: 2, bed: "1 King Bed" },
        { name: "Amalfi Cliff Suite", price: 21500, capacity: 4, bed: "1 King + Sofa Bed" }
      ]
    },
    {
      id: 8,
      name: "Kyoto Lantern Ryokan",
      location: "Higashiyama, Kyoto, Japan",
      country: "Japan",
      destinationId: "kyoto",
      type: "Resort",
      price: 13200,
      rating: 4.94,
      reviewCount: 198,
      checkInTime: "3:00 PM",
      checkOutTime: "10:30 AM",
      image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=900&q=85",
      images: [
        "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1000&q=85",
        "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=700&q=85",
        "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=700&q=85"
      ],
      description:
        "Contemporary Japanese sanctuary with cedar soaking tubs, serene courtyard gardens, and curated multi-course kaiseki breakfasts.",
      amenities: ["Garden", "Spa", "Free Wi-Fi", "Restaurant", "Room Service"],
      rooms: [
        { name: "Zen Tatami Suite", price: 13200, capacity: 2, bed: "2 Japanese Futons" },
        { name: "Private Onsen Villa", price: 18900, capacity: 3, bed: "1 King + Tatami" }
      ]
    },
    {
      id: 9,
      name: "Ubud Canopy Haven",
      location: "Ubud, Bali, Indonesia",
      country: "Indonesia",
      destinationId: "bali",
      type: "Resort",
      price: 8900,
      rating: 4.89,
      reviewCount: 247,
      checkInTime: "2:00 PM",
      checkOutTime: "12:00 PM",
      image: "https://images.unsplash.com/photo-1575429198097-0414ec08e8cd?auto=format&fit=crop&w=900&q=85",
      images: [
        "https://images.unsplash.com/photo-1575429198097-0414ec08e8cd?auto=format&fit=crop&w=1000&q=85",
        "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=700&q=85",
        "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=700&q=85"
      ],
      description:
        "Tucked among tropical rainforest canopies with private plunge pools, holistic spa rituals, and open-air Balinese dining.",
      amenities: ["Swimming Pool", "Spa", "Free Wi-Fi", "Restaurant", "Airport Transfer"],
      rooms: [
        { name: "Canopy Villa", price: 8900, capacity: 2, bed: "1 King Bed" },
        { name: "Two-Bedroom Pool Estate", price: 14200, capacity: 4, bed: "2 King Beds" }
      ]
    },
    {
      id: 10,
      name: "Alpine Timber Lodge",
      location: "Cortina d'Ampezzo, Dolomites, Italy",
      country: "Italy",
      destinationId: "dolomites",
      type: "Luxury",
      price: 13800,
      rating: 4.92,
      reviewCount: 164,
      checkInTime: "2:00 PM",
      checkOutTime: "11:00 AM",
      image: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=900&q=85",
      images: [
        "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=1000&q=85",
        "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=700&q=85",
        "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=700&q=85"
      ],
      description:
        "Elevated alpine lodge featuring panoramic Dolomite balconies, wood-fired wellness sauna, and regional Tyrolean cuisine.",
      amenities: ["Mountain View", "Spa", "Heating", "Free Wi-Fi", "Restaurant", "Parking"],
      rooms: [
        { name: "Alpine Peak Suite", price: 13800, capacity: 2, bed: "1 King Bed" },
        { name: "Panorama Chalet Loft", price: 18500, capacity: 4, bed: "1 King + 2 Twins" }
      ]
    },
    {
      id: 11,
      name: "Riad Jardin d'Or",
      location: "Medina, Marrakech, Morocco",
      country: "Morocco",
      destinationId: "marrakech",
      type: "Resort",
      price: 7800,
      rating: 4.87,
      reviewCount: 215,
      checkInTime: "2:00 PM",
      checkOutTime: "12:00 PM",
      image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=900&q=85",
      images: [
        "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1000&q=85",
        "https://images.unsplash.com/photo-1539020140153-e479b8c22e70?auto=format&fit=crop&w=700&q=85",
        "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=700&q=85"
      ],
      description:
        "Restored courtyard riad with mosaic plunge pool, rooftop Atlas views, and traditional Moroccan mint tea service.",
      amenities: ["Garden", "Swimming Pool", "Free Wi-Fi", "Restaurant", "Airport Transfer"],
      rooms: [
        { name: "Courtyard Riad Room", price: 7800, capacity: 2, bed: "1 Queen Bed" },
        { name: "Atlas Terrace Suite", price: 11600, capacity: 3, bed: "1 King Bed" }
      ]
    },
    {
      id: 12,
      name: "Patagonia Glacier Camp",
      location: "El Chaltén, Patagonia, Argentina",
      country: "Argentina",
      destinationId: "patagonia",
      type: "Resort",
      price: 15400,
      rating: 4.94,
      reviewCount: 142,
      checkInTime: "2:00 PM",
      checkOutTime: "10:00 AM",
      image: "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=900&q=85",
      images: [
        "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=1000&q=85",
        "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=700&q=85",
        "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=700&q=85"
      ],
      description:
        "Architectural eco-lodges facing Fitz Roy peaks with hearthside dining, guided trail briefings, and heated suites.",
      amenities: ["Mountain View", "Heating", "Free Wi-Fi", "Restaurant", "Parking"],
      rooms: [
        { name: "Glacier View Dome", price: 15400, capacity: 2, bed: "1 King Bed" },
        { name: "Expedition Timber Cabin", price: 21000, capacity: 4, bed: "2 Queen Beds" }
      ]
    },
    {
      id: 13,
      name: "Casa Miradouro Lisbon",
      location: "Alfama, Lisbon, Portugal",
      country: "Portugal",
      destinationId: "lisbon",
      type: "Budget Friendly",
      price: 4900,
      rating: 4.82,
      reviewCount: 289,
      checkInTime: "2:00 PM",
      checkOutTime: "11:00 AM",
      image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=900&q=85",
      images: [
        "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1000&q=85",
        "https://images.unsplash.com/photo-1555881400-74d7acaacd8b?auto=format&fit=crop&w=700&q=85",
        "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=700&q=85"
      ],
      description:
        "Sunlit azulejo-tiled townhouse stay steps from Tram 28 with river-view breakfast terrace and walkable historic charm.",
      amenities: ["Free Wi-Fi", "Air Conditioning", "Restaurant", "Room Service"],
      rooms: [
        { name: "Alfama Heritage Room", price: 4900, capacity: 2, bed: "1 Queen Bed" },
        { name: "Tagus Terrace Studio", price: 7400, capacity: 3, bed: "1 King Bed" }
      ]
    },
    {
      id: 14,
      name: "Granite Cove Sanctuary",
      location: "Praslin Island, Seychelles",
      country: "Seychelles",
      destinationId: "seychelles",
      type: "Luxury",
      price: 17500,
      rating: 4.98,
      reviewCount: 186,
      checkInTime: "3:00 PM",
      checkOutTime: "11:00 AM",
      image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=900&q=85",
      images: [
        "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=1000&q=85",
        "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=700&q=85",
        "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=700&q=85"
      ],
      description:
        "Secluded beachfront villas framed by granite boulders, coral reefs, and sunset infinity pools over the Indian Ocean.",
      amenities: ["Beach Access", "Swimming Pool", "Spa", "Free Wi-Fi", "Restaurant", "Airport Transfer"],
      rooms: [
        { name: "Oceanfront Pool Villa", price: 17500, capacity: 2, bed: "1 King Bed" },
        { name: "Presidential Cove Residence", price: 24900, capacity: 4, bed: "2 King Beds" }
      ]
    }
  ];

  const DISHES = [
    {
      name: "Chicken Biryani",
      country: "Pakistan",
      cuisine: "South Asian",
      category: "Main Course",
      dietary: "Non-Veg",
      description: "Traditional spiced basmati rice layered with tender chicken, saffron, fresh mint, and aromatic whole spices.",
      image: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=800&q=85"
    },
    {
      name: "Chicken Karahi",
      country: "Pakistan",
      cuisine: "South Asian",
      category: "Main Course",
      dietary: "Non-Veg",
      description: "Wok-seared chicken simmered with vine-ripened tomatoes, ginger juliennes, green chilies, and crushed coriander.",
      image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=800&q=85"
    },
    {
      name: "Neapolitan Margherita Pizza",
      country: "Italy",
      cuisine: "Italian",
      category: "Main Course",
      dietary: "Veg",
      description: "Wood-fired artisan crust topped with San Marzano tomatoes, creamy mozzarella di bufala, and fresh sweet basil.",
      image: "https://images.unsplash.com/photo-1579751626657-72bc17010498?auto=format&fit=crop&w=800&q=85"
    },
    {
      name: "Handmade Truffle Pasta",
      country: "Italy",
      cuisine: "Italian",
      category: "Main Course",
      dietary: "Veg",
      description: "Silky ribbon pasta tossed with aged Parmigiano-Reggiano, wild mushrooms, and aromatic Italian herb butter.",
      image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=800&q=85"
    },
    {
      name: "Omakase Sushi",
      country: "Japan",
      cuisine: "Japanese",
      category: "Main Course",
      dietary: "Non-Veg",
      description: "Delicate Kyoto-style pressed and hand-rolled sushi prepared with seasonal catch and seasoned vinegared rice.",
      image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=800&q=85"
    },
    {
      name: "Artisan Ramen",
      country: "Japan",
      cuisine: "Japanese",
      category: "Main Course",
      dietary: "Non-Veg",
      description: "Slow-simmered broth poured over springy wheat noodles, soft-boiled ajitama egg, scallions, and toasted nori.",
      image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=800&q=85"
    },
    {
      name: "Charcoal Adana Kebab",
      country: "Turkey",
      cuisine: "Mediterranean & Middle Eastern",
      category: "Main Course",
      dietary: "Non-Veg",
      description: "Hand-minced spiced meat grilled over glowing charcoal and served with warm flatbread and sumac onions.",
      image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=85"
    },
    {
      name: "Pistachio Baklava",
      country: "Turkey",
      cuisine: "Mediterranean & Middle Eastern",
      category: "Pastry & Dessert",
      dietary: "Veg",
      description: "Crisp golden phyllo pastry layered with crushed roasted pistachios and delicately infused honey syrup.",
      image: "https://images.unsplash.com/photo-1519676867240-f03562e64548?auto=format&fit=crop&w=800&q=85"
    },
    {
      name: "Street-Style Tacos",
      country: "Mexico",
      cuisine: "Mexican",
      category: "Street Food",
      dietary: "Non-Veg",
      description: "Warm stone-ground corn tortillas filled with seared cuts, charred salsa verde, fresh cilantro, and lime.",
      image: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?auto=format&fit=crop&w=800&q=85"
    },
    {
      name: "Loaded Burrito Bowl",
      country: "Mexico",
      cuisine: "Mexican",
      category: "Main Course",
      dietary: "Non-Veg",
      description: "Soft flour wrap stuffed with cilantro-lime rice, slow-simmered black beans, roasted peppers, and guacamole.",
      image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=800&q=85"
    },
    {
      name: "Royal Butter Chicken",
      country: "India",
      cuisine: "Indian",
      category: "Main Course",
      dietary: "Non-Veg",
      description: "Char-grilled tandoori chicken folded into a velvety tomato, cashew, and fenugreek butter gravy.",
      image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=800&q=85"
    },
    {
      name: "Crispy Masala Dosa",
      country: "India",
      cuisine: "Indian",
      category: "Street Food",
      dietary: "Veg",
      description: "Golden fermented rice-and-lentil crepe filled with spiced potato masala, paired with coconut chutney and sambar.",
      image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=800&q=85"
    },
    {
      name: "Chicken Mandi",
      country: "Saudi Arabia",
      cuisine: "Mediterranean & Middle Eastern",
      category: "Main Course",
      dietary: "Non-Veg",
      description: "Slow-roasted spiced chicken served over smoky cardamom-and-clove basmati rice with roasted almonds.",
      image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=800&q=85"
    },
    {
      name: "Traditional Kabsa",
      country: "Saudi Arabia",
      cuisine: "Mediterranean & Middle Eastern",
      category: "Main Course",
      dietary: "Non-Veg",
      description: "Fragrant Arabian rice dish cooked with dried lime, saffron, cinnamon, and spiced braised meat.",
      image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=85"
    },
    {
      name: "Wok Fried Rice",
      country: "China",
      cuisine: "East Asian",
      category: "Main Course",
      dietary: "Veg",
      description: "High-heat wok-tossed jasmine rice with crisp seasonal vegetables, toasted sesame, and aromatic soy glaze.",
      image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=800&q=85"
    },
    {
      name: "Steamed Dim Sum Dumplings",
      country: "China",
      cuisine: "East Asian",
      category: "Appetizer",
      dietary: "Veg",
      description: "Hand-pleated translucent dumplings steamed in bamboo baskets and served with chili-garlic dipping oil.",
      image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=800&q=85"
    },
    {
      name: "Street Pad Thai",
      country: "Thailand",
      cuisine: "Southeast Asian",
      category: "Street Food",
      dietary: "Veg",
      description: "Tamarind-glazed rice noodles stir-fried with crispy tofu, bean sprouts, crushed roasted peanuts, and lime.",
      image: "https://images.unsplash.com/photo-1559314809-0d155014e29e?auto=format&fit=crop&w=800&q=85"
    },
    {
      name: "Thai Green Curry",
      country: "Thailand",
      cuisine: "Southeast Asian",
      category: "Main Course",
      dietary: "Veg",
      description: "Velvety coconut milk simmered with fresh green chilies, lemongrass, kaffir lime leaves, and sweet Thai basil.",
      image: "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?auto=format&fit=crop&w=800&q=85"
    },
    {
      name: "Artisan Butter Croissant",
      country: "France",
      cuisine: "French",
      category: "Pastry & Dessert",
      dietary: "Veg",
      description: "Flaky, honeycomb-layered French pastry baked with cultured Normandy butter to a delicate golden finish.",
      image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=800&q=85"
    },
    {
      name: "Classic Crème Brûlée",
      country: "France",
      cuisine: "French",
      category: "Pastry & Dessert",
      dietary: "Veg",
      description: "Madagascar vanilla bean custard crowned with a crisp torch-caramelized amber sugar crust.",
      image: "https://images.unsplash.com/photo-1470324161839-ce2bb6fa6bc3?auto=format&fit=crop&w=800&q=85"
    }
  ];

  const DEFAULT_ITINERARY = {
    tripName: "Signature Heritage & Luxury Escape",
    days: {
      1: [
        {
          id: "act-1",
          time: "09:00",
          duration: "1 hr",
          category: "Stay",
          name: "Private Arrival & Hotel Check-in",
          location: "Selected Resort / Heritage Hotel",
          notes: "Arrive at the property, enjoy a welcome refreshment, and settle into your suite."
        },
        {
          id: "act-2",
          time: "11:30",
          duration: "3 hrs",
          category: "Sightseeing",
          name: "Guided Landmark & Heritage Walk",
          location: "Historic Quarter",
          notes: "Explore iconic monuments with a local historian and capture golden-hour views."
        },
        {
          id: "act-3",
          time: "19:30",
          duration: "2 hrs",
          category: "Dining",
          name: "Candlelit Regional Tasting Dinner",
          location: "Courtyard Restaurant",
          notes: "Sample chef-curated specialties paired with local artisanal beverages."
        }
      ],
      2: [
        {
          id: "act-4",
          time: "08:30",
          duration: "3 hrs",
          category: "Adventure",
          name: "Morning Panorama & Cultural Excursion",
          location: "Scenic Overlook / Fort",
          notes: "Beat the midday rush for quiet views and guided cultural storytelling."
        },
        {
          id: "act-5",
          time: "13:00",
          duration: "1.5 hrs",
          category: "Dining",
          name: "Travel Chef Local Market Tasting",
          location: "Old Town Bazaar",
          notes: "Taste iconic street dishes and browse regional spice stalls."
        },
        {
          id: "act-6",
          time: "17:00",
          duration: "2 hrs",
          category: "Leisure",
          name: "Artisan Shopping & Sunset Promenade",
          location: "Waterfront Promenade",
          notes: "Pick up handcrafted souvenirs and watch the sunset."
        }
      ],
      3: [
        {
          id: "act-7",
          time: "09:00",
          duration: "1.5 hrs",
          category: "Dining",
          name: "Leisurely Terrace Breakfast",
          location: "Hotel Terrace",
          notes: "Enjoy fresh fruit, artisanal coffee, and local breakfast favorites."
        },
        {
          id: "act-8",
          time: "11:00",
          duration: "2 hrs",
          category: "Wellness",
          name: "Spa Retreat or Garden Stroll",
          location: "Resort Wellness Wing",
          notes: "Relax and recharge before departing for your return journey."
        },
        {
          id: "act-9",
          time: "15:00",
          duration: "1 hr",
          category: "Transit",
          name: "Hotel Check-out & Airport Transfer",
          location: "Main Lobby",
          notes: "Confirm luggage, settle incidentals, and board your private transfer."
        }
      ]
    }
  };

  const TESTIMONIALS = [
    {
      name: "Meera Nair",
      trip: "Kyoto Cultural Escape · 8 Nights",
      rating: 5,
      quote:
        "From selecting our ryokan to planning every temple walk in the day-wise schedule, Voyage Luxe made our entire family trip effortless."
    },
    {
      name: "Rohan Deshmukh",
      trip: "Jaipur Royal Heritage · 4 Nights",
      rating: 5,
      quote:
        "Seeing the hotel room cost flow straight into the budget calculator and trip summary saved us hours of spreadsheet work."
    },
    {
      name: "Elena Rossi",
      trip: "Amalfi Coast Retreat · 7 Nights",
      rating: 5,
      quote:
        "The Travel Chef recommendations led us to dishes we would never have found on our own. Every page feels cohesive and thoughtful."
    }
  ];

  const FAQS = [
    {
      q: "Is Voyage Luxe connected to live hotel inventory or payment gateways?",
      a: "This is a static frontend team demonstration project. Hotel availability, pricing, authentication, bookings, and feedback are simulated locally in your browser using localStorage and sessionStorage."
    },
    {
      q: "How does my selected hotel reach the Trip Planner and Budget Calculator?",
      a: "When you select a room on the Hotels or Hotel Details page, Voyage Luxe stores your stay details in browser storage and automatically pre-fills the Trip Planner and Budget Calculator."
    },
    {
      q: "Can I cancel a booking from My Bookings?",
      a: "Yes. Visit My Bookings to view active, completed, or cancelled demo reservations. Eligible upcoming bookings can be cancelled with confirmation, updating their status while preserving the record."
    },
    {
      q: "Will my itinerary and feedback stay saved if I refresh the page?",
      a: "Yes. Your itinerary, budget estimates, bookings, profile changes, and feedback submissions are persisted in browser localStorage on this device until cleared."
    }
  ];

  function formatCurrency(amount) {
    const num = Number(amount);
    if (!Number.isFinite(num)) return "₹0";
    return "₹" + Math.round(num).toLocaleString("en-IN");
  }

  global.VoyageData = {
    FALLBACK_IMAGE: FALLBACK_IMAGE,
    DESTINATIONS: DESTINATIONS,
    HOTELS: HOTELS,
    DISHES: DISHES,
    DEFAULT_ITINERARY: DEFAULT_ITINERARY,
    TESTIMONIALS: TESTIMONIALS,
    FAQS: FAQS,
    formatCurrency: formatCurrency
  };
})(window);
