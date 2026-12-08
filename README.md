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
│   ├── config/             # MongoDB connection
│   ├── events/             # Custom EventEmitter (parcelEvents.js)
│   ├── listeners/          # Async background listeners (notificationListener.js)
│   ├── middleware/         # requestLogger, authGuard, authorize, validateParcel, error handlers
│   ├── models/             # Customer, Hub, Parcel Mongoose schemas
│   ├── routes/             # Auth, Hub, and Parcel API routes (/api/v1/*)
│   ├── seed.js             # Database seed script for hubs and sample agent/customer
│   └── server.js           # Express application entry point
├── frontend/               # React (Vite) single-page application
│   └── src/
│       ├── components/     # NavBar, ParcelCard, ProtectedRoute
│       ├── context/        # AuthContext
│       └── pages/          # LoginPage, BookParcelPage, MyParcelsPage, AgentPanel
├── .env.example            # Sample environment variables
└── README.md               # Documentation, setup steps, and measured analysis
```

---

## Prerequisites & MongoDB Setup

1. **Node.js** (v18+ recommended) and **npm**
2. **MongoDB** running locally (`mongodb://127.0.0.1:27017/swiftparcel`) or a MongoDB Atlas connection string.
   - Start local MongoDB service (`mongod`) or connect via MongoDB Compass / `mongosh`.
3. Copy `.env.example` to `backend/.env` and configure:
   - `MONGO_URI`
   - `JWT_SECRET`
   - `PORT` (default: `5000`)
4. Copy `frontend/.env.example` to `frontend/.env` and configure:
   - `VITE_API_URL=http://localhost:5000`

---

## Run Instructions

### Backend
```bash
cd backend
npm install
node seed.js        # Seeds at least 3 hubs (including one non-operational hub)
npm start           # Or: node server.js
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

---

## Architecture & Analysis (Tasks 2, 3, and 5)

> *Measurement tables, Richardson Maturity Model analysis, and scaling analysis will be populated as each task is implemented and verified.*

### 1. Bundle Size Evidence (Task 2)
*Pending Task 2 build comparison.*

### 2. Richardson Maturity Model (Task 3)
*Pending Task 3 API verification.*

### 3. Cache Response-Time Evidence (Task 5)
*Pending Task 5 Postman/API measurements.*

### 4. Scaling Analysis (Task 5)
*Pending Task 5 completion.*
