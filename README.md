# Rosha Digital Store

A full-stack **Persian (RTL) digital e-commerce storefront and admin panel** built with **Python (Starlette + Uvicorn)**, **SQLite3**, and vanilla **HTML5 / CSS3 / JavaScript**.

Rosha includes a multi-page online store for digital products (smartphones, laptops, headphones, smartwatches, accessories, and smart gadgets), a shopping cart and checkout workflow with coupon validation, a simulated payment gateway, order tracking, customer reviews, newsletter signup, and a dedicated admin dashboard backed by a local SQLite database (`rosha_store.db`).

---

## Features

### Storefront
- **Responsive RTL Design** with Vazirmatn typography and **Light / Dark mode** toggle
- **Iconsax Icon System** served locally from `css/iconsax.css` and `css/fonts/`
- **Product Catalog** (`products.html`) with category filtering, search, and sorting
- **Product Details** (`product-detail.html`) with specifications, ratings, and customer reviews
- **Live Search** in desktop and mobile headers
- **Wishlist & Shopping Cart** (`cart.html`) with persistent state
- **Checkout Flow** (`checkout.html`) with shipping options and discount coupon validation
- **Payment Gateway Simulation** (`gateway.html`) for completing order payments
- **Order Tracking** (`tracking.html`) by tracking code
- **User Profile** (`profile.html`) with order history lookup by phone number
- **Static & Support Pages**: About (`about.html`), Contact (`contact.html`), FAQ (`faq.html`)

### Admin Panel (`/admin`)
- Dashboard statistics and overview
- Full CRUD management for **products**
- **Order management** (status updates and deletion)
- **Coupon management** (create, toggle active/inactive, delete)
- **Customer review moderation**
- **Contact message** and **newsletter subscriber** management
- **Site settings** configuration (announcement bar, phone, email, address, free shipping threshold, admin credentials)

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| Backend | Python 3, [Starlette](https://www.starlette.io/), [Uvicorn](https://www.uvicorn.org/) |
| Database | SQLite3 (`rosha_store.db`, auto-initialized with seed data) |
| Frontend | Vanilla HTML5, CSS3, JavaScript (ES6+) |
| Typography | Vazirmatn (Google Fonts) |
| Icons | Iconsax webfont (`woff` / `woff2`) |

---

## Project Structure

```text
claude_project/
├── index.py                # Starlette backend server, REST API & SQLite init
├── rosha_store.db          # SQLite database (created/seeded automatically)
├── index.html              # Homepage
├── products.html           # Product listing & filters
├── product-detail.html     # Single product view & reviews
├── cart.html               # Shopping cart
├── checkout.html           # Checkout & coupon validation
├── gateway.html            # Simulated payment gateway
├── tracking.html           # Order tracking
├── profile.html            # User profile & order history
├── about.html              # About page
├── contact.html            # Contact form
├── faq.html                # Frequently asked questions
├── admin.html              # Admin dashboard
├── css/
│   ├── style.css           # Core storefront styles
│   ├── responsive.css      # Responsive layout rules
│   ├── admin.css           # Admin panel styles
│   ├── iconsax.css         # Iconsax icon classes
│   └── fonts/              # Iconsax woff/woff2 font files
├── js/
│   ├── app.js              # Global app initialization & theme/nav logic
│   ├── products.js         # Product catalog data & helpers
│   ├── cart.js             # Cart management
│   └── ui.js               # UI components, drawers & interactions
└── assets/
    ├── hero-showcase.jpg
    ├── promo-laptop.jpg
    └── products/           # Product images (p01.jpg - p14.jpg)
```

---

## Getting Started

### Prerequisites
- Python 3.10+
- `starlette` and `uvicorn`

### Installation

```bash
pip install starlette uvicorn
```

### Run the Server

```bash
python index.py
```

The database (`rosha_store.db`) is automatically created and seeded on first launch with:
- **14 sample products** across 6 categories (`mobile`, `laptop`, `headphone`, `watch`, `accessory`, `gadget`)
- **5 sample reviews**
- **4 active discount coupons**
- **Default store settings & admin account**

Open your browser and visit:
- **Storefront:** `http://127.0.0.1:8000`
- **Admin Panel:** `http://127.0.0.1:8000/admin`
- **Health Check:** `http://127.0.0.1:8000/api/health`

---

## Default Credentials & Sample Coupons

### Admin Panel
- **URL:** `http://127.0.0.1:8000/admin`
- **Username:** `admin`
- **Password:** `admin123`

> Change these credentials from the **Settings** tab inside the admin panel before exposing the app outside local development.

### Sample Coupon Codes

| Code | Discount | Max Discount (Toman) | Min Order (Toman) |
| --- | --- | --- | --- |
| `ROSHA40` | 40% | 1,000,000 | 2,000,000 |
| `NOROOZ` | 20% | 800,000 | 1,500,000 |
| `DIGITAL` | 15% | 600,000 | 1,000,000 |
| `FIRST` | 10% | 300,000 | 500,000 |

---

## REST API Reference

### Public Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/health` | Server health check |
| `GET` | `/api/settings` | Retrieve public store settings |
| `GET` | `/api/products` | List products (supports filtering/search) |
| `GET` | `/api/products/{id}` | Get product details and reviews |
| `GET` | `/api/categories` | List product categories |
| `POST` | `/api/coupon/validate` | Validate a discount coupon code |
| `POST` | `/api/orders` | Create a new order |
| `GET` | `/api/orders/{tracking_code}` | Fetch order status by tracking code |
| `POST` | `/api/orders/{tracking_code}/pay` | Mark an order as paid (simulated gateway) |
| `GET` | `/api/orders/user/{phone}` | Get order history for a phone number |
| `POST` | `/api/reviews` | Submit a product review |
| `POST` | `/api/contact` | Submit a contact message |
| `POST` | `/api/newsletter` | Subscribe an email to the newsletter |

### Admin Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| `POST` | `/api/admin/login` | Authenticate admin user |
| `GET` | `/api/admin/stats` | Get dashboard analytics & stats |
| `GET` | `/api/admin/products` | List all products |
| `POST` | `/api/admin/products` | Create a new product |
| `PUT` | `/api/admin/products/{id}` | Update a product |
| `DELETE` | `/api/admin/products/{id}` | Delete a product |
| `GET` | `/api/admin/orders` | List all orders |
| `PUT` | `/api/admin/orders/{id}/status` | Update order status |
| `DELETE` | `/api/admin/orders/{id}` | Delete an order |
| `GET` | `/api/admin/coupons` | List all coupons |
| `POST` | `/api/admin/coupons` | Create a coupon |
| `PUT` | `/api/admin/coupons/{code}` | Toggle coupon active status |
| `DELETE` | `/api/admin/coupons/{code}` | Delete a coupon |
| `GET` | `/api/admin/reviews` | List all reviews |
| `DELETE` | `/api/admin/reviews/{id}` | Delete a review |
| `GET` | `/api/admin/contacts` | List contact messages |
| `DELETE` | `/api/admin/contacts/{id}` | Delete a contact message |
| `GET` | `/api/admin/newsletter` | List newsletter subscribers |
| `DELETE` | `/api/admin/newsletter/{id}` | Remove a newsletter subscriber |
| `POST` | `/api/admin/settings` | Update store & admin settings |

---

## Database Schema

`rosha_store.db` contains the following tables:

- `products` — Product catalog metadata, pricing, ratings, sales, and JSON specs
- `orders` — Customer details, shipping, payment status, order status, items JSON, and totals
- `coupons` — Discount codes, percentages, caps, minimums, and active flag
- `reviews` — Customer ratings and comments linked to products
- `contacts` — Submitted contact form inquiries
- `settings` — Key-value store configuration and admin credentials
- `newsletter` — Subscribed email addresses

---

## Development Notes

- This project is configured for **local development** (`debug=True`, `host="127.0.0.1"`, `port=8000`).
- Admin credentials are stored as plain text in SQLite for simplicity; for production use, add password hashing, session/token-based authentication, strict CORS rules, and disable debug mode.
- The `scratch/` directory contains helper scripts used during Iconsax integration and backend updates and is not required to run the server.
