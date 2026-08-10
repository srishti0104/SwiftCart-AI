# SwiftCart-AI

A full-stack MERN e-commerce backend with AI-powered product search, real-time stock updates via Socket.IO, and **ACID-compliant checkout** using MongoDB replica set transactions.

---

## Table of Contents

- [Overview](#overview)
- [Tech Stack](#tech-stack)
- [Architecture](#architecture)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Environment Variables](#environment-variables)
  - [MongoDB Replica Set Setup](#mongodb-replica-set-setup)
  - [Seed the Database](#seed-the-database)
  - [Run the Server](#run-the-server)
- [API Reference](#api-reference)
  - [Auth](#auth)
  - [Products](#products)
  - [Orders & Checkout](#orders--checkout)
- [ACID Transactions](#acid-transactions)
- [Data Models](#data-models)
  - [User](#user)
  - [Product](#product)
  - [Order](#order)
- [Authentication & Authorization](#authentication--authorization)
- [AI Search](#ai-search)
- [Real-Time Stock (Socket.IO)](#real-time-stock-socketio)
- [npm Scripts](#npm-scripts)

---

## Overview

SwiftCart-AI started as a vanilla JS storefront and has been migrated to a production-grade MERN backend. Key capabilities:

- **Secure auth** — JWT issued on login/register, stored in an `httpOnly` cookie and validated on every protected route.
- **ACID checkout** — every order placement runs inside a MongoDB multi-document transaction. Stock decrements and the Order insert either all succeed or all roll back — no partial writes, no overselling.
- **Idempotent orders** — clients send a unique `idempotencyKey`; duplicate submissions are detected and rejected before any DB write.
- **AI search** — natural-language queries are resolved by Gemini 2.5 Flash against the live product catalogue, with a regex fallback when the model is unavailable.
- **Real-time stock** — Socket.IO pushes `update-stock` events to all connected clients whenever stock changes.
- **Role-based access** — `customer` vs `admin` roles enforced at the route level via `restrictTo()` middleware.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Runtime | Node.js ≥ 18 |
| Framework | Express 5 |
| Database | MongoDB 8 (replica set) |
| ODM | Mongoose 8 |
| Auth | JSON Web Tokens + bcryptjs |
| Real-time | Socket.IO 4 |
| AI Search | Google Gemini 2.5 Flash (`@google/generative-ai`) |
| Config | dotenv |

---

## Architecture

```
┌─────────────────────────────────────────────────────────┐
│                        Clients                          │
│         Browser (HTML/CSS/JS)  ·  REST client           │
└──────────────┬──────────────────────────┬───────────────┘
               │ HTTP/REST                │ WebSocket
               ▼                          ▼
┌─────────────────────────────────────────────────────────┐
│                   Express 5  +  Socket.IO               │
│                                                         │
│  /api/auth        /api/products        /api/orders      │
│   authRoutes       productRoutes        orderRoutes     │
│       │                 │                   │           │
│  authController  productController  checkoutController  │
│                                       (ACID tx)         │
└──────────────────────────┬──────────────────────────────┘
                           │ Mongoose
                           ▼
┌─────────────────────────────────────────────────────────┐
│              MongoDB  ·  Replica Set rs0                │
│                                                         │
│   users          products          orders               │
└─────────────────────────────────────────────────────────┘
```

---

## Project Structure

```
SwiftCart-AI/
├── src/
│   ├── config/
│   │   └── db.js                    # Mongoose connect with linear back-off retry
│   ├── controllers/
│   │   ├── authController.js        # register, login, logout, /me
│   │   ├── checkoutController.js    # ACID transaction checkout
│   │   └── productController.js     # CRUD + text search + pagination
│   ├── middleware/
│   │   └── auth.js                  # protect (JWT) + restrictTo (RBAC)
│   ├── models/
│   │   ├── Order.js                 # Order + OrderItem sub-document schemas
│   │   ├── Product.js               # Product schema + decrementStock static
│   │   └── User.js                  # User schema + bcrypt hooks
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── orderRoutes.js
│   │   └── productRoutes.js
│   └── scripts/
│       └── seedProducts.js          # Bulk-upsert 1 000 products
├── products.js                      # Source product catalogue (flat array)
├── server.js                        # App entry point
├── index.html                       # Legacy frontend
├── script.js                        # Legacy frontend JS
├── style.css                        # Legacy frontend CSS
├── .env.example                     # Environment variable template
├── enable-replset.ps1               # One-time Windows replica set helper
└── package.json
```

---

## Getting Started

### Prerequisites

- **Node.js** ≥ 18 — [nodejs.org](https://nodejs.org)
- **MongoDB Community** ≥ 6 configured as a **replica set** — [mongodb.com](https://www.mongodb.com/try/download/community)
  *(Transactions require a replica set — standalone `mongod` is not supported)*
- **Gemini API key** (free) — [aistudio.google.com/app/apikey](https://aistudio.google.com/app/apikey)

### Installation

```bash
git clone https://github.com/srishti0104/SwiftCart-AI.git
cd SwiftCart-AI
npm install
```

### Environment Variables

Copy the template and fill in your values:

```bash
cp .env.example .env
```

| Variable | Required | Description |
|---|---|---|
| `MONGO_URI` | Yes | MongoDB connection string — **must include** `?replicaSet=rs0` |
| `JWT_SECRET` | Yes | Long random string for signing tokens. Generate: `node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"` |
| `JWT_EXPIRES_IN` | No | Token lifetime. Default: `7d` |
| `GEMINI_API_KEY` | Yes | Google AI Studio API key |
| `PORT` | No | HTTP port. Default: `3000` |
| `NODE_ENV` | No | `development` or `production` |
| `CLIENT_ORIGIN` | No | CORS allowed origin. Default: `*` |

### MongoDB Replica Set Setup

Transactions require MongoDB to run as a replica set. If you installed MongoDB as a Windows service, run the provided helper **once as Administrator**:

```powershell
# Right-click PowerShell → Run as Administrator
cd "C:\path\to\SwiftCart-AI"
.\enable-replset.ps1
```

The script stops the service, adds `replication: replSetName: "rs0"` to `mongod.cfg`, restarts the service, and calls `rs.initiate()`.

**Linux / macOS:**

```bash
# Start mongod with replica set flag
mongod --replSet rs0 --dbpath /data/db

# In a separate terminal — one-time init
mongosh --eval "rs.initiate()"
```

**MongoDB Atlas** (cloud): any M10+ cluster or free M0 already runs as a replica set — no extra setup needed. Use your Atlas connection string as `MONGO_URI`.

### Seed the Database

Loads all 1,000 products from `products.js` into MongoDB via safe bulk upsert. Safe to run multiple times.

```bash
npm run seed
```

To wipe the collection first and re-seed from scratch:

```bash
npm run seed:wipe
```

### Run the Server

```bash
# Production
npm start

# Development (auto-restarts on file change — Node 18+ built-in watch)
npm run dev
```

Server starts at `http://localhost:3000`.

---

## API Reference

All endpoints return JSON. Protected routes require a valid JWT — pass it as:
- `Authorization: Bearer <token>` header, **or**
- `jwt` cookie (set automatically by login/register)

---

### Auth

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `POST` | `/api/auth/register` | Public | Create a new customer account |
| `POST` | `/api/auth/login` | Public | Log in, receive JWT |
| `POST` | `/api/auth/logout` | Public | Clear the JWT cookie |
| `GET` | `/api/auth/me` | 🔒 Customer | Get current user profile |
| `PUT` | `/api/auth/me` | 🔒 Customer | Update name / address |

**Register / Login request body:**

```json
{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "password": "mypassword"
}
```

**Response (register & login):**

```json
{
  "success": true,
  "token": "<jwt>",
  "user": {
    "_id": "...",
    "name": "Jane Doe",
    "email": "jane@example.com",
    "role": "customer"
  }
}
```

---

### Products

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `GET` | `/api/products` | Public | List products with pagination |
| `GET` | `/api/products/:id` | Public | Get single product (ObjectId or legacyId) |
| `POST` | `/api/products/search` | Public | Keyword / text search |
| `POST` | `/api/products` | 🔒 Admin | Create a product |
| `PUT` | `/api/products/:id` | 🔒 Admin | Update a product |
| `DELETE` | `/api/products/:id` | 🔒 Admin | Soft-delete a product |

**GET /api/products — query parameters:**

| Param | Type | Default | Description |
|---|---|---|---|
| `page` | number | `1` | Page number |
| `limit` | number | `50` | Items per page (max 100) |
| `tags` | string | — | Partial tag match (case-insensitive) |
| `inStock` | boolean | — | `true` to return only in-stock items |

**POST /api/products/search:**

```json
{ "query": "wireless camera" }
```

Returns up to 20 products ranked by text score, with regex fallback.

---

### Orders & Checkout

All order routes require authentication.

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `POST` | `/api/orders/checkout` | 🔒 Customer | Place an order (ACID transaction) |
| `GET` | `/api/orders` | 🔒 Customer | Order history (paginated) |
| `GET` | `/api/orders/:id` | 🔒 Customer | Single order detail |
| `GET` | `/api/orders/admin/all` | 🔒 Admin | All orders with optional status filter |
| `PATCH` | `/api/orders/:id/status` | 🔒 Admin | Update order status |

**POST /api/orders/checkout — request body:**

```json
{
  "cart": [
    { "productId": "64a1f...", "quantity": 2 },
    { "productId": "64a2c...", "quantity": 1 }
  ],
  "shippingAddress": {
    "street": "12 MG Road",
    "city": "Bangalore",
    "state": "Karnataka",
    "pincode": "560001",
    "country": "India"
  },
  "paymentMethod": "upi",
  "idempotencyKey": "550e8400-e29b-41d4-a716-446655440000"
}
```

| Field | Required | Description |
|---|---|---|
| `cart` | Yes | Array of `{ productId, quantity }`. Must be non-empty. |
| `shippingAddress` | No | Falls back to user's saved address |
| `paymentMethod` | No | `cod` \| `upi` \| `card` \| `netbanking` \| `wallet`. Default: `cod` |
| `idempotencyKey` | Recommended | UUID generated client-side. Prevents duplicate orders on network retry. |

**Success response (HTTP 201):**

```json
{
  "success": true,
  "message": "Order placed successfully",
  "orderId": "64f3a...",
  "totalAmount": 1450,
  "status": "confirmed",
  "items": [...]
}
```

**Error responses:**

| Status | Cause |
|---|---|
| `400` | Empty cart, invalid ObjectId, or quantity < 1 |
| `401` | Missing or expired JWT |
| `409` | Insufficient stock, duplicate `idempotencyKey`, or duplicate order |
| `500` | Unexpected server error — transaction fully rolled back |

---

## ACID Transactions

The checkout endpoint is the core of the backend's data integrity guarantee.

```
POST /api/orders/checkout
         │
         ├─ 1. Validate input (outside tx — fast fail)
         ├─ 2. Check idempotency key (outside tx)
         │
         ├─ mongoose.startSession()
         │   session.startTransaction({ readConcern: 'snapshot', writeConcern: 'majority' })
         │
         ├─ 3. Fetch all products in one query        ─┐
         ├─ 4. Verify all products are active          │  Inside
         ├─ 5. Product.decrementStock() × N items      │  transaction
         │      └─ findOneAndUpdate with stock ≥ qty   │  session
         ├─ 6. Order.create([...], { session })        │
         │                                             │
         ├─ commitTransaction()  ◄────────────────────┘
         │       │
         │    success → HTTP 201
         │
         └─ abortTransaction()  (on ANY error)
                 │
              all writes rolled back → HTTP 409 / 500
```

**What each ACID property means here:**

- **Atomicity** — stock decrements and the Order document are written together or not at all. A crash mid-transaction leaves zero trace.
- **Consistency** — `decrementStock` uses `{ stock: { $gte: qty } }` as a filter guard. If stock is 0, the update matches no document and throws, triggering rollback. Stock can never go below 0.
- **Isolation** — the session uses `snapshot` read concern. Two concurrent checkouts for the same product each read the committed stock value — the second one loses cleanly rather than both succeeding.
- **Durability** — `writeConcern: 'majority'` means MongoDB acknowledges only after the write has been committed to the replica set oplog. Committed orders survive a primary failover.

---

## Data Models

### User

| Field | Type | Notes |
|---|---|---|
| `name` | String | 2–100 chars, required |
| `email` | String | Unique, lowercase, validated |
| `password` | String | Bcrypt hashed (12 rounds), `select: false` |
| `role` | String | `customer` (default) \| `admin` |
| `address` | Object | `street, city, state, pincode, country` |
| `isActive` | Boolean | Soft-disable accounts |
| `createdAt / updatedAt` | Date | Auto-managed by Mongoose |

Password is hashed in a `pre('save')` hook — plain text is never stored. The `toJSON()` method strips the hash from all serialised responses.

### Product

| Field | Type | Notes |
|---|---|---|
| `legacyId` | Number | Unique — maps to original `products.js` `id` |
| `name` | String | Required, max 200 chars |
| `price` | Number | ≥ 0, required |
| `stock` | Number | ≥ 0, required. Never written directly during checkout |
| `tags` | String | Comma-separated; part of the text index |
| `image` | String | URL |
| `isActive` | Boolean | Soft-delete flag |

A compound text index on `{ name, tags }` powers the fallback keyword search. The `decrementStock` static method performs an atomic `findOneAndUpdate` with a stock guard, inside the caller's transaction session.

### Order

| Field | Type | Notes |
|---|---|---|
| `user` | ObjectId → User | Indexed |
| `items` | [OrderItem] | At least one required |
| `totalAmount` | Number | Auto-computed by `pre('validate')` hook |
| `status` | String | `pending` → `confirmed` → `shipped` → `delivered` → `cancelled` → `refunded` |
| `shippingAddress` | Object | Snapshot at time of order |
| `paymentMethod` | String | `cod \| upi \| card \| netbanking \| wallet` |
| `paymentStatus` | String | `pending \| paid \| failed \| refunded` |
| `idempotencyKey` | String | Unique sparse index — prevents duplicate orders |
| `createdAt / updatedAt` | Date | Auto-managed |

**OrderItem sub-document** (no `_id`):

| Field | Notes |
|---|---|
| `product` | ObjectId ref — for population |
| `name` | Price snapshot — unaffected by later catalogue edits |
| `price` | Price snapshot |
| `quantity` | ≥ 1 |
| `subtotal` | `price × quantity` |

---

## Authentication & Authorization

The `protect` middleware accepts tokens in two ways, checked in order:

1. `Authorization: Bearer <token>` header
2. `jwt` httpOnly cookie (set automatically by login and register)

On success it attaches the full user document to `req.user` and calls `next()`. On failure it returns HTTP 401 with a descriptive message (`Session expired`, `Invalid token`, `User no longer exists`).

The `restrictTo(...roles)` factory is composable:

```js
// Only admin can create products
router.post('/', protect, restrictTo('admin'), createProduct);

// Admin can update order status
router.patch('/:id/status', restrictTo('admin'), updateOrderStatus);
```

---

## AI Search

**Endpoint:** `POST /api/search-smart`

```json
{ "query": "something to keep my home safe at night" }
```

1. Fetches the full product catalogue (`legacyId`, `name`, `tags`) from MongoDB.
2. Sends a structured prompt to **Gemini 2.5 Flash** asking for the top 3 matching `legacyId` values as a JSON array.
3. Fetches the matching products from MongoDB by `legacyId`.
4. If the model is unavailable or returns no results, falls back to a case-insensitive `$regex` search on `name` and `tags`.

Response shape matches the legacy frontend format (`id, name, price, stock, tags, image`).

---

## Real-Time Stock (Socket.IO)

The server broadcasts stock changes to all connected clients via Socket.IO.

**Client events (emit to server):**

| Event | Payload | Description |
|---|---|---|
| `purchase` | `legacyId` (number) | Decrement stock by 1 (UI-driven, pre-checkout) |
| `return-item` | `legacyId` (number) | Increment stock by 1 |
| `checkout` | cart array | Broadcast-only notification — no DB write (use REST) |

**Server events (broadcast to all clients):**

| Event | Payload | Description |
|---|---|---|
| `update-stock` | `{ id, newStock }` | Fired after any stock change |

> The authoritative stock decrement happens inside the ACID checkout transaction via REST. The Socket.IO `purchase` event is for optimistic UI updates only.

---

## npm Scripts

| Script | Command | Description |
|---|---|---|
| `npm start` | `node server.js` | Start in production mode |
| `npm run dev` | `node --watch server.js` | Start with auto-restart on file change |
| `npm run seed` | `node src/scripts/seedProducts.js` | Upsert 1,000 products (safe to re-run) |
| `npm run seed:wipe` | `node src/scripts/seedProducts.js --wipe` | Drop products collection then re-seed |

---

## License

ISC
