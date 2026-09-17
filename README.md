# 👻 Ghost Customer — Modern Multi-Vendor Creator Marketplace

[![React](https://img.shields.io/badge/React-18.x-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-5.x-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?logo=javascript&logoColor=black)](https://developer.mozilla.org/)
[![Razorpay](https://img.shields.io/badge/Payments-Razorpay%20%2B%20UPI-0C2340?logo=razorpay&logoColor=white)](https://razorpay.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](https://opensource.org/licenses/MIT)

> **Ghost Customer** is a modern, design-forward multi-vendor e-commerce marketplace connecting independent creators and
> artisan studios with shoppers worldwide.Powered by an intelligent conversational AI Shopping Concierge,
> multi-rail payments (Razorpay, UPI QR, 3D-Secure Cards), and dedicated Merchant Portals.

## 🌟 Key Features
### 1. 🤖 Ghost AI Shopping Concierge (v2.0)
An intelligent conversational assistant that eliminates repeated templated answers and understands user intent in real time:
- **Budget-Aware Search**: Filters items strictly within bounds (*"mechanical keyboards under ₹4,000"*, *"desk accessories between ₹1,000 and ₹3,000"*).
- **Persona & Situational Recommendations**: Curated setups for **Programmers/Developers**, **Artisan Gifts**, **Workstations/WFH**, **Gym/Athletics**, **Streetwear**, and **Morning Coffee Routines**.
- **Store Policy Expert**: Instantly answers questions regarding express delivery, 30-day GhostShield returns, active promo codes (`GHOST20`, `NEO50`), and payment rails.
- **Head-to-Head Comparisons**: Side-by-side technical specification breakdowns (e.g. ANC Headphones vs. Mechanical Keyboards).
- **Dynamic Follow-Up Chips**: Provides 1-click contextual suggestions after every reply.
### 2. 🏪 Multi-Vendor Creator Ecosystem
- **Vendor Profiles**: Independent creator storefronts (e.g. *TechNova Store*, *Aura Apparel*, *Nordic Nest Living*, *GlowLab Botanicals*).
- **Verified Badges & Metrics**: Displays creator ratings, location, fulfillment statistics, and verified seller status.
- **Dedicated Creator Storefronts**: Filter products by creator, view studio bios, and discover brand releases.
### 3. 💳 Multi-Rail Payment Gateway
- **Official Razorpay SDK**: Integrated checkout flow with support for test-mode cards, NetBanking, and wallets.
- **Instant Dynamic UPI QR**: Generates scannable simulated QR codes compatible with Google Pay, PhonePe, Paytm, and BHIM.
- **3D-Secure Card Simulation**: 256-bit encrypted card entry with OTP verification modal (Demo OTP: `123456`).
- **Cash on Delivery (COD)**: Optional physical payment rail with automated order confirmation receipts.
- ### 4. 🛍️ End-to-End E-Commerce Experience
- **Live Catalog & Faceted Filters**: Filter by 8+ categories, price range, ratings, and sort by price/bestsellers.
- **Shopping Bag & Coupon Engine**: Real-time tax & subtotal calculations with discount coupons (`GHOST20` for 20% off sitewide, `NEO50` for 50% VIP discount).
- **Seller Hub**: Merchant dashboard to view gross sales metrics, order fulfillment pipelines, and publish new products with instant persistence.


## 🛠️ Tech Stack
| Domain | Technologies |
| :--- | :--- |
| **Frontend Framework** | React 18, Vite (Fast HMR) |
| **Vanilla Frontend** | HTML5, CSS3 (Custom Variables & Glassmorphism), Modern ES6+ JavaScript |
| **State & Data Flow** | React Context API (`ShopContext`) + LocalStorage persistence |
| **Payments** | Razorpay Checkout SDK, Simulated UPI Dynamic QR, 3D-Secure Card OTP |
| **Icons & Typography** | FontAwesome 6, Inter & Plus Jakarta Sans fonts |
| **Deployment Ready** | Pre-configured for **Vercel** (`vercel.json`) & **Netlify** (`netlify.toml`) |
---



## 📁 Project Structure
```text
GhostCustomer/
├── react-app/               # ⚛️ Modern React 18 + Vite Application
│   ├── public/              # Static public assets
│   ├── src/
│   │   ├── components/      # UI components (Navbar, Footer, GhostAI, etc.)
│   │   ├── context/         # React Context (ShopContext, Cart, Orders)
│   │   ├── data/            # Seed data (products, vendors, categories)
│   │   ├── pages/           # Pages (Home, Products, Details, Vendors, Cart, Checkout, Seller)
│   │   ├── styles/          # Global theme and styling
│   │   └── utils/           # AI Engine, NLP matching & helpers
│   ├── package.json         # React dependencies & scripts
│   └── vite.config.js       # Vite configuration
│
├── js/                      # 📜 Vanilla JS Standalone Engine
│   ├── script.js            # Marketplace logic, cart, storage, and UI handlers
│   └── ai-assistant.js      # Standalone Ghost AI Concierge engine
├── css/                     # Standalone CSS design system
│   └── style.css            # Responsive Glassmorphic Dark UI styles
│
├── index.html               # Homepage (Vanilla HTML)
├── products.html            # Products catalog
├── product-details.html     # Single product overview
├── vendors.html             # Verified creator directory
├── vendor-store.html        # Individual vendor storefront
├── cart.html                # Shopping cart
├── checkout.html            # Multi-rail checkout & payment modal
├── seller-dashboard.html    # Creator hub & sales management
│
├── package.json             # Root runner (delegates npm run dev to react-app)
├── vercel.json              # Vercel deployment configuration
├── netlify.toml             # Netlify deployment configuration
└── README.md                # Project documentation
