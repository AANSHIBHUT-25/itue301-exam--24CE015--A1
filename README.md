# SwiftParcel Courier Booking & Tracking System

**Course:** ITUE301 — Advanced Web Development Frameworks (Open-Book Practical Examination, AY 2026–27)  
**Set:** Set A  
**Student:** 24CE015 (Batch A1)  
**Tech Stack:** React (Vite) + Express.js + MongoDB (Mongoose) · `jsonwebtoken`, `bcrypt`, `node-cache`, Node.js `EventEmitter`

---

## Project Structure

```text
.
├── backend/                # Express.js REST API, Mongoose models, middleware, caching & events
│   ├── cache/              # node-cache wrapper (hubCache.js)
│   ├── config/             # MongoDB connection (db.js)
│   ├── events/             # Custom EventEmitter (parcelEvents.js)
│   ├── listeners/          # Async background listeners (notificationListener.js)
│   ├── middleware/         # requestLogger, authGuard, authorize, validateParcel, notFound, errorHandler
│   ├── models/             # Customer, Hub, Parcel Mongoose schemas
│   ├── routes/             # Auth, Hub, and Parcel API routes (/api/v1/*)
│   ├── .env.example        # Backend environment template
│   ├── seed.js             # Database seed script for hubs and demo accounts
│   └── server.js           # Express application entry point
├── frontend/               # React (Vite) single-page application
│   ├── .env.example        # Frontend environment template
│   └── src/
│       ├── components/     # NavBar, ParcelCard, ProtectedRoute
│       ├── context/        # AuthContext
│       └── pages/          # LoginPage, BookParcelPage, MyParcelsPage, AgentPanel (lazy-loaded)
├── .env.example            # Root environment variables template
└── README.md               # Documentation, run steps, and measured analysis
```

---

## MongoDB Setup & Prerequisites

1. **Node.js** (v18+ recommended) and **npm**
2. **MongoDB** running locally (`mongodb://127.0.0.1:27017/swiftparcel`) or MongoDB Atlas.
   - Start local `mongod` service (verified with `mongosh --eval "db.runCommand({ ping: 1 })"`).
   - You can inspect collections (`customers`, `hubs`, `parcels`) in MongoDB Compass or `mongosh`.
3. Create `backend/.env` from `backend/.env.example`:
   ```env
   MONGO_URI=mongodb://127.0.0.1:27017/swiftparcel
   JWT_SECRET=your_jwt_secret_key
   PORT=5000
   ```
4. Create `frontend/.env` from `frontend/.env.example`:
   ```env
   VITE_API_URL=http://localhost:5000
   ```

---

## Run Instructions

### Backend
```bash
cd backend
npm install
node seed.js        # Seeds 4 hubs (including 1 non-operational hub) and demo customer/agent accounts
npm start           # Or: node server.js (starts on http://localhost:5000)
```

Demo seeded credentials:
- **Customer:** `customer@swiftparcel.in` / `Customer@123`
- **Agent:** `agent@swiftparcel.in` / `Agent@123`

### Frontend
```bash
cd frontend
npm install
npm run dev         # Starts Vite dev server on http://localhost:5173
```

---

## Task 2: Lazy Loading & Bundle Size Evidence

`AgentPanel` is loaded via `React.lazy(() => import('./pages/AgentPanel'))` and wrapped in `<Suspense fallback={...}>` so its chunk is only fetched when `/agent` is opened.

| Build Configuration | Main JS Bundle (`dist/assets/index-*.js`) | Main JS Gzip Size | Separate `AgentPanel` Chunk |
| --- | --- | --- | --- |
| **Before Lazy Loading** (static import) | `276.65 kB` | `87.33 kB` | None (bundled in main entry) |
| **After Lazy Loading** (`React.lazy` + `Suspense`) | `277.22 kB` | `87.58 kB` | `AgentPanel-BiUVAAfc.js` (`0.85 kB` / `0.50 kB` gzip) |

*Note: Vite splits `AgentPanel` into a dedicated `AgentPanel-*.js` chunk so customers never download agent-only code on initial load; the tiny increase in the main entry size (`+0.57 kB`) comes from Vite's async modulepreload chunk loader helper, which yields net savings as lazy routes grow.*

---

## Task 3: Richardson Maturity Model Assessment

**Level Reached:** **Level 2 (HTTP Verbs & Status Codes)**  
The SwiftParcel API exposes distinct resource-oriented endpoints under `/api/v1/` (`/auth`, `/hubs`, `/parcels`), uses appropriate HTTP methods (`GET`, `POST`, `PATCH`) aligned with their semantics, and returns accurate HTTP status codes (`200`, `201`, `400`, `401`, `403`, `404`, `409`, `500`). It does not include hypermedia controls (`_links` / HATEOAS) in JSON payloads, which would be required for Level 3.

---

## Task 5(b): In-Memory Cache Response-Time Evidence (`GET /api/v1/hubs`)

Measured server-side response times from `requestLogger` across 3 cache-invalidated `MISS` requests (served from MongoDB) and 3 subsequent `HIT` requests (served from `node-cache`, 60s TTL):

| Run | `X-Cache: MISS` (ms) | `X-Cache: HIT` (ms) |
| --- | --- | --- |
| Run 1 | `4.05 ms` | `0.56 ms` |
| Run 2 | `2.08 ms` | `0.41 ms` |
| Run 3 | `2.46 ms` | `0.50 ms` |
| **Average** | **`2.86 ms`** | **`0.49 ms`** |

**Interpretation:** Cached `HIT` responses are nearly **5.8× faster** on average (`0.49 ms` vs `2.86 ms`) because `node-cache` serves the hub list directly from in-process RAM without incurring MongoDB query execution, BSON deserialization, or database socket round-trip latency.

---

## Task 5(d): Scaling Analysis (3 Backend Instances Behind a Load Balancer)

Running SwiftParcel across 3 backend instances behind a load balancer breaks both `node-cache` and the in-process `EventEmitter` because each instance maintains isolated local memory: a `PATCH /api/v1/hubs/:id` cache invalidation only clears the cache on the single instance that handled the write, leaving the other 2 instances serving stale hub data until their 60-second TTL expires, while `EventEmitter` notifications are trapped inside the emitting process and lost if that instance restarts or crashes mid-delay. To achieve **stateless service design**, replace `node-cache` with a centralized external cache such as **Redis** so all 3 instances share one consistent cache and invalidation state, and replace the in-process `EventEmitter` with a durable distributed message queue or pub/sub system (such as **BullMQ/Redis** or **RabbitMQ**) so background notification jobs are persisted and processed independently of any single API instance.
