# Voyage Luxe – Travel & Hotel Booking System

**Voyage Luxe** is a responsive, integrated static frontend web application for luxury travel discovery, hotel exploration, trip booking, budget estimation, day-wise itinerary planning, culinary recommendations, and traveler account management.

> **Demo Mode Notice:** This project is a static HTML/CSS/JavaScript frontend submission. Authentication, hotel inventory/pricing, bookings, cancellations, budgets, itineraries, and contact/feedback submissions are simulated locally using browser `localStorage` and `sessionStorage`.

---

## Project Objectives

- Provide a unified, cohesive luxury travel experience under the **Voyage Luxe** brand (**Midnight Navy** `#101B35`, **Champagne Gold** `#D6B36A`, **Warm Cream** `#F8F6F1`, and **Soft Gray** `#E8EAF0`).
- Connect all individual team modules into a single continuous user journey from **Home → Destination Explorer → Hotels → Hotel Details → Trip Planner → Budget Calculator → Day-wise Schedule → Travel Chef → My Bookings**.
- Ensure responsive layouts across desktop, laptop, tablet, and mobile viewports with accessible navigation, form validation, and image fallbacks.

---

## Modules & Pages

| Page | Module | Description |
| --- | --- | --- |
| `index.html` | **Home Page** | Hero search & CTAs, destination highlights, featured hotels, Why Choose Us, popular experiences, testimonials, and newsletter dispatch. |
| `destinations.html` | **Destination Explorer** | Search, category chips, country filter, sorting, favorites, and destination detail modal linking directly to Hotels, Trip Planner, Budget, and Travel Chef. |
| `hotels.html` | **Hotel Listings** | Search by destination/hotel, date validation, category pills, location, price range, rating, facilities filters, sorting, and quick booking. |
| `hotel-details.html` | **Hotel Details** | Interactive 3-photo gallery, facilities, check-in/out timings, room selection with capacity & pricing, and Trip Planner handoff. |
| `trip-planner.html` | **Trip Planner & Booking** | Full booking workflow with validation, live price summary, unique reference generation (`VL-XXXXXX`), persistent storage, and confirmation view. |
| `budget.html` | **Budget Calculator** | Instant real-time totals, per-person/per-day metrics, percentage category breakdown bars, and 1-click sync from selected hotel/booking. |
| `schedule.html` | **Day-wise Travel Schedule** | Timeline view, add/edit/delete activities, dynamic days (`+ Add Day`), categories, duration/notes, save/restore/reset persistence. |
| `travel-chef.html` | **Travel Chef** | 20 curated dishes across 10 countries with search, country, cuisine, and Veg/Non-Veg filters, auto-synced with selected destination. |
| `contact.html` | **Contact & Feedback** | Validated contact form, interactive 5-star feedback form with persisted review history, contact info cards, and FAQ accordion. |
| `login.html` / `register.html` | **Demo Authentication** | Client-side registration & login with password strength meter, show/hide toggles, SHA-256 local hashing, and 1-click Demo Traveler login. |
| `profile.html` | **User Profile** | Protected profile view & edit mode, trip summary stats, logout, and demo data reset utility. |
| `bookings.html` | **My Bookings & Cancellation** | Search & status tabs (`All`, `Upcoming`, `Completed`, `Cancelled`), booking detail modal, and confirmed demo cancellation workflow. |

---

## Project Structure

```text
TRAVEL-MANAGEMENT-SYSTEMS-main/
├── index.html
├── destinations.html
├── hotels.html
├── hotel-details.html
├── trip-planner.html
├── budget.html
├── schedule.html
├── travel-chef.html
├── contact.html
├── login.html
├── register.html
├── profile.html
├── bookings.html
├── .nojekyll
├── README.md
├── css/
│   ├── theme.css          # Shared Voyage Luxe design tokens, navbar, footer & components
│   ├── home.css           # Home & Destination Explorer styles
│   ├── hotels.css         # Hotel Listings & Hotel Details styles
│   ├── trip-planner.css   # Trip Planner & Confirmation styles
│   ├── budget.css         # Budget Calculator & Breakdown styles
│   ├── schedule.css       # Day-wise Schedule Timeline styles
│   ├── travel-chef.css    # Travel Chef culinary grid styles
│   ├── contact.css        # Contact, Feedback & FAQ styles
│   └── account.css        # Login, Register, Profile & Bookings styles
├── js/
│   ├── data.js            # Shared catalog (destinations, hotels, dishes, sample itinerary)
│   ├── store.js           # Safe localStorage/sessionStorage state & demo auth manager
│   ├── layout.js          # Shared header, mobile nav, footer, toast & image fallback
│   ├── home.js
│   ├── destinations.js
│   ├── hotels.js
│   ├── trip-planner.js
│   ├── budget.js
│   ├── schedule.js
│   ├── travel-chef.js
│   ├── contact.js
│   ├── auth.js
│   ├── profile.js
│   └── bookings.js
└── images/
    └── brand-mark.svg
```

---

## Technology Stack

- **HTML5** (Semantic landmarks, accessible forms & ARIA attributes)
- **CSS3** (Custom properties, CSS Grid, Flexbox, responsive breakpoints)
- **Vanilla JavaScript (ES6+)** (Modular IIFE architecture, `localStorage` & `sessionStorage`, Web Crypto API SHA-256 demo hashing)
- **Google Fonts** (`Playfair Display` & `Poppins`)

---

## Team Contributions

- **Aravind** – Home Page & Destination Explorer
- **Kavya** – Trip Planner & Booking Form
- **Urvashi** – Budget Calculator & Price Summary
- **Muskan** – Day-wise Travel Schedule
- **Prashansha** – Hotel Listings & Hotel Details
- **Saadullah** – Travel Chef / Guest Section
- **Afreen** – Response, Contact & Feedback

**Integrated Shared Infrastructure:** Login/Registration, User Profile, Booking History, Cancellation Workflow, Shared Navigation & Footer, Common Theme, and Cross-Module State Sync.

---

## Running Locally

Because Voyage Luxe is a static HTML/CSS/JavaScript site with relative paths, you can run it with any static HTTP server (recommended) or open `index.html` in a browser.

Using Python:
```bash
python -m http.server 8080
```
Then visit `http://localhost:8080/`.

Using Node.js:
```bash
npx serve .
```

---

## Demo Data & Storage Information

- **Sample Catalog:** Includes 12 destinations, 14 hotels with multiple room tiers, 20 dishes across 10 countries, 3-day default itinerary, and 1 completed sample booking (`VL-SAMPLE01`).
- **Persistence:** User actions are stored in `localStorage` keys prefixed with `vl_` (`vl_users`, `vl_session`, `vl_selected_destination`, `vl_selected_hotel`, `vl_bookings`, `vl_budget`, `vl_itinerary`, `vl_feedbacks`, `vl_contact_messages`, `vl_favorites`, `vl_newsletter`) plus `sessionStorage` sync keys (`selectedHotel`, `tripBooking`).
- **Reset:** Use **Reset All Demo Data** on `profile.html` or clear browser site storage to restore defaults.

---

## Deployment Instructions

### GitHub Pages
1. Push the repository to GitHub with `index.html` at the repository root (`.nojekyll` is already included).
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**, choose `main` and `/ (root)`, and save.

### Vercel / Netlify
1. Import the repository into Vercel or Netlify.
2. Set **Framework Preset** to `Other` (Static), **Build Command** to empty (none required), and **Output / Publish Directory** to `.` (root).
3. Deploy — `index.html` serves as the homepage and all relative `.html` routes work directly.

---

## Known Limitations

- **Frontend-only demo:** No backend server, real database, payment gateway, email SMTP service, or live hotel reservation API is connected.
- **Demo authentication:** User accounts and hashed credentials live solely in the current browser's `localStorage` and are not suitable for production security.
- **External images:** Destination, hotel, and dish photography loads from Unsplash URLs with an automatic inline SVG fallback if offline.
