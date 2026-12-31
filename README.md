# The Platter House — Catering & Food Delivery System

> A luxury catering e-commerce storefront and real-time admin operations portal built for small chops, party platters, pastries, and full-service event catering in Lagos, Nigeria.

---

## 📌 Project Overview

**The Platter House** is an end-to-end food ordering and kitchen operations platform engineered to bridge upscale customer presentation with real-time, cross-device kitchen fulfillment.

It pairs a responsive customer storefront (integrated with **Paystack**, **Direct Bank Transfer with receipt upload**, and **WhatsApp/Email event concierge**) with a **Supabase-backed Admin Dashboard** featuring two-factor device authorization, live menu management, light/dark mode, and animated 80mm POS thermal kitchen slips.

---

## ✨ Core Features

### 🛍️ 1. Customer Storefront
* **Curated Collections & Shop (`#collections`, `#shop`):** Signature Small Chops, Platters & Trays, Pastries & Desserts, and Event Packages synced live with the Admin Menu Catalog (including real-time **Sold Out** badges and price updates).
* **Unified Responsive Navigation:** Shared mobile-first header ([`SiteHeader.jsx`](./SiteHeader.jsx)) and footer ([`SiteFooter.jsx`](./SiteFooter.jsx)) across all pages, plus a mobile sticky checkout bar on the Shop page.
* **Smart Cart & Multi-Step Checkout (`#cart`):** Real-time quantity controls, Lagos Delivery vs. Self Pickup fee calculation, persistent form state, and automated dual confirmation emails (customer receipt + seller alert).
* **Flexible Payment Methods:**
  * **Paystack (Online):** Card, Bank Transfer, and USSD with automatic confirmation.
  * **Direct Bank Transfer (Manual):** Live-synced bank account details with 1-click account copy, compressed in-app **transfer receipt image upload**, or WhatsApp proof dispatch.
  * **Quick Test Simulation Mode:** Instant zero-cost checkout flow for portfolio reviewers and testers.
* **Events & Catering Concierge (`#events`):** Tailored wedding, corporate, and milestone packages with pre-filled WhatsApp and Email booking links.
* **Real-Time Order Tracking (`#track`):** Live 4-stage progress tracker (*Order Confirmed ➔ Preparing ➔ Out for Delivery ➔ Delivered*) powered by **Supabase Realtime** — status updates pushed from the Admin Dashboard appear automatically on another browser or device without refreshing.

### 🔐 2. Admin & Kitchen Operations Portal (`#admin`)
* **Two-Tier Security & Portfolio Demo Access:**
  * **Tier 1 (2FA Email OTP):** Whitelisted staff email authorization with 6-digit OTP verification and trusted-device certification.
  * **Tier 2 (4-Digit Security PIN):** Default PIN **`0000`** with auto-verification on the 4th digit, touch numpad + physical keyboard support, brute-force lockout, customizable inactivity auto-lock timer, and 24-hour "Remember this device" option.
  * **1-Click Demo Admin Login:** Instant reviewer sign-in (`demo@theplatterhouse.com` / PIN `0000`) when showcase mode is enabled.
* **Responsive Mobile Drawer & Light / Dark Mode:**
  * Clean single-row mobile header with slide-out navigation drawer, unread notifications popover, and account menu.
  * **Warm Light** and **Espresso Dark** admin themes switchable from the top header, mobile drawer, or Settings (persisted per device while keeping thermal receipts crisp white).
* **Live Order Lifecycle & Transfer Verification:** Filter orders by stage (*Pending, Confirmed, Preparing, Out for Delivery, Delivered*), inspect uploaded bank transfer receipts in a zoom lightbox, approve transfers in 1 click, edit order details, or message customers directly on WhatsApp.
* **Menu Catalog & Dish Studio:** Add, edit, or delete menu items, toggle **In Stock / Sold Out** availability in 1 click, and upload compressed device/camera dish photos synced live to Supabase.
* **Customers, Payments Ledger & Sales Analytics:** Track repeat customers, lifetime spend, Paystack/transfer settlement logs, gross revenue, average order value (AOV), and delivery vs. pickup breakdown.
* **Editable Store Settings:** Customize **Bank Transfer Details** (live-synced to Customer Checkout), manage the authorized staff roster, update the master security PIN, and configure inactivity auto-lock timeouts.
* **Animated POS Thermal Receipt Dispenser:**
  * Stepped mechanical paper feed animation with perforated tear-off edge.
  * **1-Click Dual Ticket Switcher:** **Customer Receipt** (branded totals, payment reference, vector barcode) and **Kitchen Prep Slip (KOT)** (delivery time, dish checkboxes, dietary warnings, packaging checklist).
  * Pure `@media print` rules formatted for 80mm thermal printers and PDF export.

---

## 🛠️ Tech Stack

* **Frontend Framework:** React 18
* **Build Tooling:** Vite 6
* **Database & Real-Time Sync:** **Supabase** (PostgreSQL + **Supabase Realtime** `postgres_changes` WebSocket subscriptions for live cross-device orders and menu updates, with `localStorage` / `sessionStorage` offline fallback)
* **Styling & Design System:** Tailwind CSS 3, Scoped Admin Dark Theme, Custom Print & Keyframe Animations (`@keyframes dispenseReceipt`)
* **Typography:** Fraunces (Display Serif) & Work Sans (UI Sans)
* **Payments & Messaging:** Paystack Inline JS SDK, WhatsApp Business deep linking, FormSubmit email notifications
* **Hosting & CI/CD:** Netlify (`netlify.toml` SPA redirects) & GitHub Pages workflow

---

## 🚀 Getting Started

### 1. Clone the repository
```bash
git clone https://github.com/YOUR_USERNAME/THE-PLATTER-HOUSE.git
cd THE-PLATTER-HOUSE
```

### 2. Install dependencies
```bash
npm install
```

### 3. Configure Supabase (Cloud Database & Realtime)
1. Create a free project at [supabase.com](https://supabase.com).
2. Open the **SQL Editor** in your Supabase Dashboard and run [`supabase_schema.sql`](./supabase_schema.sql) — this creates the `orders` and `products` tables, Row Level Security policies, and enables `supabase_realtime` broadcasting for both tables.
3. Add your project URL, anon key, Paystack public key, and business contact info in [`config.js`](./config.js).

### 4. Run the development server
```bash
npm run dev
```
Open `http://localhost:5173` in your browser.

### 5. Build for production
```bash
npm run build
```

---

## 🔑 Routes & Default Demo Credentials

| Route | Purpose | Access / Credentials |
| :--- | :--- | :--- |
| `/#` | Main Customer Landing Page | Public |
| `/#shop` | Full Live Menu & Ordering Catalog | Public |
| `/#collections` | Curated Catering Collections | Public |
| `/#events` | Event Catering Concierge (WhatsApp & Email) | Public |
| `/#cart` | Cart Review & Multi-Method Checkout | Public |
| `/#track` | Real-Time Customer Order Tracking | Public (`TPH-10482` for offline demo) |
| `/#admin` | Admin & Kitchen Operations Portal | **1-Click Demo** or `demo@theplatterhouse.com` / **PIN: `0000`** |

---

## 🧪 Testing Live Cross-Device Order Tracking

1. **Place a Test Order (Device / Browser A):** Go to `/#shop`, add items to your cart, proceed to `/#cart`, fill in checkout details (remember your email), and complete payment using **Quick Test Simulation Mode** or **Direct Bank Transfer**. Note the generated Order Number (e.g., `TPH-58321`).
2. **Open Order Tracking (Device / Browser B):** Open `/#track` on another browser or phone, enter that Order Number and email, and click **Track order**.
3. **Update Live from Admin (Device / Browser A):** Open `/#admin` (1-Click Demo Login, PIN `0000`), select the new order, and advance its stage (*Preparing ➔ Out for Delivery ➔ Delivered*) or approve a manual transfer.
4. **Watch Instant Sync:** The tracking progress bar and payment badge on Device B update **automatically in real time** via Supabase Realtime — no page refresh needed.
5. **Try the Thermal Printer & Dark Mode:** Click **Print Slip** on any order to toggle between **Customer** and **Kitchen** receipts, and click the header **Moon/Sun** icon to test **Espresso Dark Mode**.
