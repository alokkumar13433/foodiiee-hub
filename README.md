# 🍽️ Foodie Hub — Premium Multi-Restaurant Food Ordering Platform

> *"Good food. Better moods."*

Foodie Hub is a fully functional, production-quality **frontend-only** web application built for a premium multi-restaurant food ordering experience. Designed as an academic project, it delivers real-world product quality — editorial typography, selective liquid-glass morphism, working cart and order flow, and persistent frontend state — all without a backend or database.

---

## 🚀 Quick Start

```bash
# 1. Clone or navigate to the project folder
cd "FOODIE HUB"

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Then open **http://localhost:5173** in your browser.

---

## 🔐 Demo Credentials

Since authentication is fully simulated on the frontend (no real server), you need to **register once** to create an account stored in your browser's `localStorage`.

### Register a Demo Account

Go to **http://localhost:5173/register** and use these details:

| Field            | Value              |
|------------------|--------------------|
| Full Name        | Demo User          |
| Email            | demo@foodiehub.com |
| Phone            | 9876543210         |
| Password         | demo@1234          |
| Confirm Password | demo@1234          |

After registering, you are logged in automatically.

### Login with the Demo Account

Go to **http://localhost:5173/login** and enter:

| Field    | Value              |
|----------|--------------------|
| Email    | demo@foodiehub.com |
| Password | demo@1234          |

> **Note:** Credentials are stored in `localStorage` under the key `fh_users`. They persist across page refreshes but are browser and device specific. Clearing browser storage will erase them — just register again.

---

## 📋 Available Coupon Codes

Use these at the payment step during checkout:

| Code          | Offer                                      | Min Order |
|---------------|--------------------------------------------|-----------|
| `WEEKEND25`   | 25% off (max ₹150) — Spice Route Kitchen   | ₹499      |
| `FRIDAY49`    | Free delivery — Urban Bites Diner          | None      |
| `FIRST100`    | Flat ₹100 off — All Restaurants            | ₹249      |
| `BIRYANIPAIR` | 15% off on two Biryani dishes              | ₹598      |
| `LUNCH20`     | 20% off on bowls — Urban Bites Diner       | ₹299      |
| `SWEETDEAL`   | Free dessert combo — Urban Bites Diner     | ₹449      |
| `ROYAL30`     | 30% off (max ₹300) — Spice Route Kitchen   | ₹799      |
| `STUDENT75`   | Flat ₹75 off — All Restaurants             | ₹299      |

---

## 🗂️ Project Structure

```
FOODIE HUB/
├── public/
├── src/
│   ├── components/          # Shared UI components
│   │   ├── Navbar.jsx       # Floating glass navbar with mobile drawer
│   │   ├── Footer.jsx       # Footer with newsletter
│   │   ├── FoodCard.jsx     # Food item card with cart controls
│   │   ├── CartDrawer.jsx   # Sliding glass cart drawer
│   │   ├── SearchOverlay.jsx # Global search overlay
│   │   └── Toast.jsx        # Toast notification system
│   │
│   ├── pages/               # Route-level page components
│   │   ├── Home.jsx         # Homepage with hero, quiz, categories
│   │   ├── Restaurants.jsx  # Menu with filters and search
│   │   ├── Offers.jsx       # Deals and coupon codes
│   │   ├── Gallery.jsx      # Visual lookbook + plating showcase
│   │   ├── Blog.jsx         # Food journal listing
│   │   ├── BlogDetails.jsx  # Individual article page
│   │   ├── Reviews.jsx      # Reviews with submission form
│   │   ├── Login.jsx        # Authentication (simulated)
│   │   ├── Register.jsx     # Registration (simulated)
│   │   ├── Order.jsx        # 6-step order flow
│   │   └── NotFound.jsx     # 404 page
│   │
│   ├── context/
│   │   ├── CartContext.jsx  # Cart state + localStorage persistence
│   │   └── AuthContext.jsx  # Auth state + localStorage simulation
│   │
│   ├── data/                # All mock data (no API calls)
│   │   ├── restaurants.js   # 2 restaurants with full metadata
│   │   ├── menu.js          # 20 menu items across both restaurants
│   │   ├── offers.js        # 8 promotional offers
│   │   ├── reviews.js       # 12 seed customer reviews
│   │   ├── blogs.js         # 8 full food journal articles
│   │   └── gallery.js       # 22 gallery images + 6 showcase slides
│   │
│   ├── styles/              # Vanilla CSS (no CSS framework)
│   │   ├── global.css       # Design system: tokens, reset, utilities
│   │   ├── navbar.css
│   │   ├── home.css
│   │   ├── restaurants.css
│   │   ├── offers.css
│   │   ├── gallery.css
│   │   ├── blog.css
│   │   ├── reviews.css
│   │   ├── auth.css
│   │   └── order.css
│   │
│   ├── App.jsx              # Router setup, layout wrapper
│   └── main.jsx             # React entry point
│
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

---

## 🛠️ Tech Stack

| Technology        | Version  | Purpose                              |
|-------------------|----------|--------------------------------------|
| React             | 19.x     | UI component library                 |
| Vite              | 8.x      | Build tool and dev server            |
| JavaScript (ESM)  | —        | No TypeScript                        |
| React Router DOM  | 7.x      | Client-side routing                  |
| Framer Motion     | 14.x     | Animations and page transitions      |
| Lucide React      | 1.x      | Icon system                          |
| Vanilla CSS       | —        | No Tailwind, no Bootstrap            |
| localStorage      | Browser  | Cart, auth, reviews, newsletter      |

---

## 🎨 Design System

### Colour Palette

| Token             | Value       | Usage                              |
|-------------------|-------------|-------------------------------------|
| `--bg`            | `#F8F5EF`   | Page background (warm cream)        |
| `--surface`       | `#FFFFFF`   | Cards, modals, inputs               |
| `--surface-soft`  | `#F1EAE1`   | Subtle backgrounds                  |
| `--primary`       | `#E84B2C`   | CTA buttons, accents, links         |
| `--primary-dark`  | `#C93A22`   | Hover state for primary             |
| `--secondary`     | `#F3A43B`   | Star ratings, badges, highlights    |
| `--text-primary`  | `#24211E`   | Main body text                      |
| `--text-secondary`| `#77716A`   | Secondary text, metadata            |
| `--dark`          | `#211B17`   | Footer, dark sections               |

### Typography

| Role              | Font                 |
|-------------------|----------------------|
| Display / Headlines | Instrument Serif (Google Fonts) |
| Body / Interface  | DM Sans (Google Fonts)          |

### Liquid Glass

Used **selectively** on: Navbar, Cart Drawer, Search Overlay, Floating Hero Cards. Implemented with:

```css
background: rgba(255, 255, 255, 0.68);
backdrop-filter: blur(22px) saturate(160%);
border: 1px solid rgba(255, 255, 255, 0.65);
box-shadow: 0 10px 40px rgba(45, 30, 20, 0.06),
            inset 0 1px 0 rgba(255, 255, 255, 0.85);
```

---

## 📄 Pages & Features

### Home (`/`)
- Asymmetric hero with editorial headline, floating glass info card, and delivery badge
- Featured restaurant cards (Spice Route Kitchen + Urban Bites Diner)
- Horizontal category selector (Starters, Biryani, Breads, Desserts, Beverages)
- Popular dishes grid with live cart controls
- **Craving Quiz** — 3-step interactive quiz with rule-based personalised recommendations
- Trust / feature strip
- Promotional CTA banner

### Restaurants & Menu (`/restaurants`)
- Full menu of 20 items across both restaurants
- **Filters:** Restaurant, Category, Vegetarian/Non-vegetarian, Max Price (slider)
- **Sort:** Most Popular, Highest Rated, Price Low–High, Price High–Low
- Instant search
- Active filter chips with individual clear controls
- Load More pagination
- Mobile filter drawer
- Empty state UI

### Offers (`/offers`)
- 2 featured full-width promotional banners
- 6 standard offer cards with type icons (percentage, flat, free delivery, combo)
- **Copy coupon code** — clipboard copy with button state change and toast feedback

### Gallery (`/gallery`)
- **Chef's Plating Showcase** — animated horizontal carousel with 6 signature dish slides
- **Dish Lookbook** — masonry-style grid of 22 images
- Category filter (All, Starters, Main Course, Desserts, Drinks)
- **Lightbox** — full-screen image viewer with previous/next navigation and keyboard support (← → Esc)

### Journal (`/journal`)
- Featured article hero
- Article card grid with category and search filters
- Displays: author, date, reading time, category tag

### Journal Article (`/journal/:slug`)
- Full article with cover hero, author metadata, structured content (headings, paragraphs, pull quotes)
- Related articles section

### Reviews (`/reviews`)
- Overall rating score with 5-star distribution bar chart
- 12 seed reviews + user-submitted reviews (persisted to localStorage)
- **Filters:** Restaurant, Star rating, Sort (Newest / Highest / Most Helpful)
- **Review submission modal** with form validation (name, restaurant, dish, rating, review text)

### Login (`/login`)
- Split-screen layout (form + food photography)
- Email + password with show/hide toggle
- Remember me checkbox
- Forgot password UI (demo notice)
- Validation with inline error messages

### Register (`/register`)
- Full name, email, 10-digit Indian phone, password, confirm password
- Real-time validation (email format, phone regex, min password length, password match)
- Auto-login on successful registration

### Order Flow (`/order`)

A 6-step interactive checkout process:

| Step | Screen            | Description                                                   |
|------|-------------------|---------------------------------------------------------------|
| 1    | Select Restaurant | Choose Spice Route Kitchen or Urban Bites Diner               |
| 2    | Menu & Cart       | Browse items, add/remove, adjust quantities                   |
| 3    | Delivery Address  | 8-field form with full validation                             |
| 4    | Delivery Time     | ASAP or Schedule (date picker + time slot selector)           |
| 5    | Payment           | COD / UPI / Card (UI simulation) + coupon code entry          |
| 6    | Success Screen    | Order ID, summary, estimated delivery, navigation options     |

Orders are saved to `localStorage` under `fh_orders`.

### 404 (`/*`)
- Custom "This page is off the menu." not-found screen

---

## 🛒 Cart System

- Powered by React Context + `useReducer`
- Persisted to `localStorage` (`fh_cart`)
- **Multi-restaurant guard:** adding items from a different restaurant triggers a confirmation dialog before clearing the existing cart
- Live calculation: Subtotal + Delivery fee − Loyalty discount (5% on orders ≥ ₹599) = Total
- Animated glass drawer with per-item quantity controls

---

## 🔍 Global Search

- Opens via the navbar search icon or **Ctrl + K** (Windows) / **Cmd + K** (Mac)
- Searches menu items, restaurants, and categories simultaneously
- Instant results with text highlighting
- Quick-search suggestion chips
- Keyboard navigation: **Esc** to close

---

## 💾 localStorage Keys

| Key               | Contents                                      |
|-------------------|-----------------------------------------------|
| `fh_cart`         | Current cart items, restaurant, quantities    |
| `fh_users`        | Registered user accounts (array)              |
| `fh_session`      | Currently logged-in user (without password)   |
| `fh_reviews`      | All reviews including user-submitted ones     |
| `fh_newsletter_subs` | Newsletter subscriber emails              |
| `fh_orders`       | Placed order history                          |

---

## 🍴 Mock Data Summary

### Restaurants

| Name                  | Location                       | Rating | Cuisine                        |
|-----------------------|--------------------------------|--------|--------------------------------|
| Spice Route Kitchen   | Connaught Place, New Delhi     | 4.8 ⭐ | North Indian, Mughlai, Tandoor |
| Urban Bites Diner     | Koramangala, Bengaluru         | 4.6 ⭐ | Continental, Asian, Healthy    |

### Menu Items (20 total)

**Spice Route Kitchen (10 items)**

| Dish                | Category        | Price  | Veg |
|---------------------|-----------------|--------|-----|
| Dum Biryani         | Biryani & Rice  | ₹349   | ❌  |
| Butter Chicken      | Main Course     | ₹299   | ❌  |
| Paneer Tikka Masala | Main Course     | ₹269   | ✅  |
| Seekh Kebab Platter | Starters        | ₹319   | ❌  |
| Garlic Naan         | Breads          | ₹69    | ✅  |
| Gulab Jamun         | Desserts        | ₹149   | ✅  |
| Dal Makhani         | Main Course     | ₹219   | ✅  |
| Masala Chai         | Beverages       | ₹79    | ✅  |
| Hara Bhara Kebab    | Starters        | ₹189   | ✅  |
| Kashmiri Pulao      | Biryani & Rice  | ₹259   | ✅  |

**Urban Bites Diner (10 items)**

| Dish                  | Category    | Price  | Veg |
|-----------------------|-------------|--------|-----|
| Truffle Mushroom Burger | Main Course | ₹329 | ✅  |
| Teriyaki Chicken Bowl | Main Course | ₹289   | ❌  |
| Avocado Toast         | Starters    | ₹219   | ✅  |
| Chocolate Lava Cake   | Desserts    | ₹189   | ✅  |
| Mango Basil Cooler    | Beverages   | ₹149   | ✅  |
| Korean BBQ Sliders    | Starters    | ₹269   | ❌  |
| Mediterranean Bowl    | Main Course | ₹299   | ✅  |
| Artisan Focaccia      | Breads      | ₹129   | ✅  |
| Pesto Pasta           | Main Course | ₹259   | ✅  |
| Cold Brew Coffee      | Beverages   | ₹169   | ✅  |

### Blog Articles (8)

| Title                                    | Category     | Read Time |
|------------------------------------------|--------------|-----------|
| The Secret Behind Perfect Biryani        | Technique    | 8 min     |
| Why Fermentation Changes Everything      | Food Science | 6 min     |
| India's Regional Food Stories            | Culture      | 10 min    |
| Eating Well Without Compromising Taste   | Health       | 7 min     |
| The Art of a Perfect Dessert             | Desserts     | 6 min     |
| The Quiet Rise of Cloud Kitchens         | Industry     | 9 min     |
| Coffee: From Bean to Brew                | Beverages    | 7 min     |
| How to Host a Dinner Party Without Stress| Lifestyle    | 5 min     |

---

## 📱 Responsive Breakpoints

| Breakpoint  | Width    | Layout changes                                           |
|-------------|----------|----------------------------------------------------------|
| Desktop     | 1440px   | Full two-column layouts, side filter panel               |
| Laptop      | 1280px   | Slight padding reduction                                 |
| Tablet      | 1024px   | Hero collapses to single column, filter panel hidden     |
| Mobile      | 768px    | Hamburger nav, stacked grids, filter drawer              |
| Small Mobile| 390px    | Single-column throughout, touch-optimised controls       |
| Tiny        | 320px    | Minimum supported width                                  |

---

## ⚡ Scripts

```bash
npm run dev       # Start development server (http://localhost:5173)
npm run build     # Build for production (output: /dist)
npm run preview   # Preview the production build locally
npm run lint      # Run oxlint
```

---

## 🏗️ Architecture Notes

- **No backend, no API, no database.** All data is local JavaScript arrays in `src/data/`.
- **No TypeScript.** Plain JavaScript (ESM) throughout.
- **No CSS framework.** All styling is hand-written vanilla CSS with custom properties.
- **State management** is React Context + `useReducer` (cart) and `useState` (auth). No Redux.
- **Persistence** uses `localStorage` exclusively — cart, session, reviews, orders, newsletter.
- **Routing** uses React Router DOM v7 in browser history mode.
- **Animations** use Framer Motion selectively — page transitions, card reveals, drawer slides, quiz steps.
- **Icons** use Lucide React v1.x. Note: brand social icons (Instagram, Twitter, etc.) are not available in this version and have been replaced with generic equivalents.
- **Fonts** are loaded from Google Fonts via `@import` in `global.css` — internet connection required for the custom typefaces.

---

## 🖼️ Image Sources

All images are served from [Unsplash](https://unsplash.com) via direct CDN URLs (`images.unsplash.com`). An internet connection is required to display them. All `<img>` elements include `onError` fallback handlers so the UI degrades gracefully if an image fails to load.

---

## 🎓 Academic Context

This project was built as a frontend engineering and UI/UX design academic exercise. It demonstrates:

- Component-based architecture at scale
- Design system thinking (tokens, hierarchy, consistency)
- Complex state management without external libraries
- Multi-step user flows (order checkout)
- Frontend persistence patterns
- Responsive design across 5 breakpoints
- Accessibility considerations (focus-visible, reduced-motion support, semantic HTML)
- Animation design that enhances rather than distracts

---

## 👤 Author

Built with Kiro AI — a fully autonomous frontend build from a detailed product specification.

---

*Foodie Hub · Frontend Only · No real orders, payments, or accounts are processed.*
#   f o o d i i e e - h u b  
 