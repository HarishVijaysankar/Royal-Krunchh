# ROYAL KRUNCHH - Production-Ready MERN Stack B2B Platform

A full-stack MERN (MongoDB, Express, React, Node.js) web platform engineered for **ROYAL KRUNCHH**, a manufacturer and wholesale supplier of premium Samosa Sheets (Samosa Patti), Veg Roll Sheets, and Chicken Roll Sheets based in **Karur, Tamil Nadu, India**.

Primary Business Model: **B2B Food Manufacturing & Wholesale Lead Generation**  
Primary Conversion Funnel: **Visitor → Product / Cut Selection → Bulk Enquiry Form → Database (MongoDB) → WhatsApp Sales Desk (+91 9843417540)**

---

## 🌟 Key Features

### Frontend (Client)
- **Modern Responsive Design**: Food-industry tailored visual aesthetic with Deep Green, Fresh Green, and Golden Amber tones. Fully responsive across 320px, 375px, 425px, 768px, 1024px, 1440px, and 1920px.
- **Conversion-Optimized Bulk Orders**: Two-column wholesale supply layout with business segment tags, client validation, double-submission prevention, and direct WhatsApp URL-encoded routing.
- **Dynamic Product Catalogue**: Samosa Sheets (Standard Restaurant, Large, Regular, Mini) and Roll Sheets (Standard Veg/Chicken, Compact) fetched dynamically from MongoDB.
- **Floating WhatsApp Widget**: Persistent bottom-right quick enquiry launcher with ping animation.
- **Interactive FAQ Accordion**: 8 comprehensive operational and procurement FAQs with instant search filter.
- **B2B Knowledge Base**: 5 industry-specific commercial kitchen guides and individual article views.
- **SEO Ready**: React Helmet Async meta headers, OpenGraph, JSON-LD Schema markup (`LocalBusiness`), `robots.txt`, and `sitemap.xml`.
- **Admin Dashboard**: Secure management portal with JWT auth, enquiry tracking, status workflows, and product CRUD.

### Backend (Server)
- **RESTful Architecture**: Clean separation of routes, controllers, middleware, models, and config.
- **MongoDB & Mongoose**: Auto-connecting database layer with retry mechanisms and graceful shutdown handling (`SIGINT`, `SIGTERM`).
- **Production Security**:
  - `helmet` for secure HTTP headers
  - `cors` whitelist restricting origin to client URL
  - `express-rate-limit` for DDoS prevention and anti-spam on public forms
  - `bcryptjs` password hashing (passwords never stored plain text)
  - `jsonwebtoken` (JWT) token protection for admin routes
- **Centralized Error Handling**: Unified JSON error envelope without raw Mongo error leaks.
- **Automated Database Seeder**: One-command seed script (`npm run seed`) populating 6 products, 8 FAQs, 5 blogs, and default admin user.

---

## 📁 Project Architecture

```
royal-krunchh/
│
├── client/                     # Frontend Application (React + Vite + Tailwind)
│   ├── src/
│   │   ├── assets/             # Brand logos & media
│   │   ├── components/         # Reusable UI (Navbar, Footer, FloatingWhatsApp, SEO, etc.)
│   │   ├── layouts/            # AdminLayout & PublicLayout
│   │   ├── pages/              # Home, About, Products, BulkOrders, Blog, Contact, FAQ
│   │   │   └── admin/          # AdminLogin, AdminDashboard, AdminOrders, AdminProducts, etc.
│   │   ├── services/           # Axios REST services (product, bulkOrder, contact, auth)
│   │   ├── utils/              # WhatsApp formatter, date/status helpers
│   │   ├── App.jsx             # Route definitions & scroll handlers
│   │   ├── main.jsx            # Entry point with HelmetProvider
│   │   └── index.css           # Tailwind base & brand directives
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── .env                    # Environment variables (VITE_API_URL)
│   └── package.json
│
├── server/                     # Backend REST API (Node.js + Express + MongoDB)
│   ├── config/
│   │   └── db.js               # Mongoose connection with graceful shutdown
│   ├── controllers/            # auth, product, bulkOrder, contact, faq, blog controllers
│   ├── middleware/             # authMiddleware, errorHandler, rateLimiter
│   ├── models/                 # Product, BulkOrder, Contact, FAQ, Blog, Admin models
│   ├── routes/                 # health, auth, product, bulkOrder, contact, faq, blog routes
│   ├── seed.js                 # Database seeder script
│   ├── server.js               # Express application entry point
│   ├── .env                    # Server environment variables
│   └── package.json
│
├── .gitignore
└── README.md
```

---

## 🚀 Quick Start & Local Setup

### Prerequisites
- **Node.js**: v18.x or newer (tested on v22.14.0)
- **npm**: v9.x or newer
- **MongoDB**: Local MongoDB instance running on default port `27017` (e.g. `mongodb://127.0.0.1:27017`) or a MongoDB Atlas URI.

---

### Step 1: Configure Backend Environment

Navigate to `/server` and review `.env`:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/royal_krunchh
JWT_SECRET=<long-random-secret>
CLIENT_URL=http://localhost:5173
ADMIN_EMAIL=admin@royalkrunchh.com
ADMIN_PASSWORD=<new-strong-password-at-least-12-characters>
```

Install backend dependencies:
```bash
cd server
npm install
```

Seed the MongoDB database with initial products, FAQs, blogs, and admin user.
`ADMIN_PASSWORD` must be set (minimum 12 characters); there is no default password.
Warning: seeding **replaces** products, FAQs and blogs.
```bash
npm run seed
```

Start the backend server:
```bash
# Production mode
npm start

# Or development watch mode
npm run dev
```
Backend runs at: `http://localhost:5000`  
Health check: `http://localhost:5000/api/health`

---

### Step 2: Configure Frontend Environment

Navigate to `/client` and review `.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

Install frontend dependencies:
```bash
cd client
npm install
```

Start the Vite development server:
```bash
npm run dev
```

Frontend runs at: `http://localhost:5173`

---

## 🔐 Admin Portal

- **Local URL**: `http://localhost:5173/admin/login`
- **Live URL**: `https://royalkrunchh.netlify.app/admin/login` (also linked as “Admin Portal” in the footer)
- Sign in with the `ADMIN_EMAIL` / `ADMIN_PASSWORD` values set in the backend environment and seeded into MongoDB.
- **Never put the admin password or JWT secret in this repo.** A previous password was published here: treat it as compromised, do not reuse it, and seed a new one.

---

## 🚀 Production Deployment (Netlify frontend + Render API + MongoDB Atlas)

The Netlify site alone cannot run the Express/MongoDB backend. Public pages
show bundled fallback products/blogs/FAQs and forms open WhatsApp until the
API below is connected; the Admin Portal needs the live API + database.

1. **MongoDB Atlas**: create a free cluster + database user, allow network
   access from Render, and copy the `mongodb+srv://...` connection string.
2. **Render**: New → Blueprint, select this repo (`render.yaml` is included),
   then set `MONGODB_URI`, `ADMIN_EMAIL`, and a **new** `ADMIN_PASSWORD`
   (12+ characters). `JWT_SECRET` is generated by Render and
   `CLIENT_URL=https://royalkrunchh.netlify.app` is preset. When a custom
   domain is added later, append it to `CLIENT_URL` (comma-separated).
3. **Seed once** (replaces products/FAQs/blogs and creates the admin):
   in the Render service shell, or locally with the production env vars set:
   ```bash
   SEED_CONFIRM=yes npm run seed
   ```
   Remove `SEED_CONFIRM` afterwards. Verify `https://<render-service>.onrender.com/api/health`
   returns `success: true` and `database: connected`.
4. **Netlify**: Site settings → Environment variables → set
   `VITE_API_URL=https://<render-service>.onrender.com/api`, then redeploy
   (Vite env vars are baked in at build time).
5. **Verify**: products/blog/FAQ load from the API, a bulk enquiry appears in
   Admin → Orders, and `https://royalkrunchh.netlify.app/admin/login` signs in
   with the new admin password.

Note: Render's free tier sleeps when idle, so the first API/admin request
after a quiet period can take ~30–60 seconds. Public pages fall back to
bundled content if the API is slow/unavailable; admin screens do not.

---

## 📡 REST API Reference

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `GET` | `/api/health` | Public | Server health & timestamp |
| `POST` | `/api/auth/login` | Public (Rate-limited) | Admin JWT login |
| `GET` | `/api/auth/me` | Protected (Admin) | Current admin profile |
| `GET` | `/api/products` | Public | List active products (supports category filter) |
| `GET` | `/api/products/slug/:slug` | Public | Get product details by slug |
| `POST` | `/api/products` | Protected (Admin) | Create product |
| `PUT` | `/api/products/:id` | Protected (Admin) | Update product |
| `DELETE` | `/api/products/:id` | Protected (Admin) | Delete product |
| `POST` | `/api/bulk-orders` | Public (Rate-limited) | Submit wholesale lead |
| `GET` | `/api/bulk-orders` | Protected (Admin) | List wholesale leads with status filter |
| `PATCH` | `/api/bulk-orders/:id/status` | Protected (Admin) | Update enquiry status (`new`→`completed`) |
| `DELETE` | `/api/bulk-orders/:id` | Protected (Admin) | Remove enquiry |
| `POST` | `/api/contact` | Public (Rate-limited) | Submit general enquiry message |
| `GET` | `/api/contact` | Protected (Admin) | List contact messages |
| `GET` | `/api/faqs` | Public | List active FAQs sorted by display order |
| `GET` | `/api/blogs` | Public | List published industry articles |
| `GET` | `/api/blogs/:slug` | Public | Get individual article by slug |

---

## 📞 Business Contacts

- **Brand**: ROYAL KRUNCHH
- **Facility Location**: Karur, Tamil Nadu, India
- **Wholesale Helpline**: +91 98434 17540
- **Email**: royalkrunchh@gmail.com
- **WhatsApp**: [https://wa.me/919843417540](https://wa.me/919843417540)
