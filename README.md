# WanderBook — Travel Booking Platform

A small full-stack travel booking app used as a **Senior Frontend Engineer**
coding assessment. React (Vite) frontend + Node.js/Express backend with
in-memory JSON data (no database required).

> **Assessment candidates:** see [`TASKS.md`](./TASKS.md) for what to do.

## Prerequisites

- Node.js 18+ (tested on Node 22)
- npm 9+

## Setup & Run

```bash
# 1. Install all dependencies (root + server + client)
npm run install:all

# 2. Start both servers together
npm run dev
```

- Client (Vite): http://localhost:5173
- API (Express): http://localhost:5000

The Vite dev server proxies `/api/*` to the Express server, so the frontend
calls relative paths like `/api/hotels`.

You can also run the halves independently:

```bash
npm --prefix server run dev   # API only (nodemon)
npm --prefix client run dev   # client only
```

## Project Structure

```
travel-assessment/
├── client/                  # React frontend (Vite + React 18)
│   ├── src/
│   │   ├── api/             # axios instance
│   │   ├── components/      # Navbar, cards, SearchBar, BookingForm, etc.
│   │   ├── context/         # FavoritesContext
│   │   ├── hooks/           # useHotels, useDebounce
│   │   ├── pages/           # route-level pages
│   │   └── App.jsx
│   ├── index.html
│   └── package.json
├── server/                  # Node + Express backend
│   ├── data/                # destinations.json, hotels.json, bookings.json
│   ├── middleware/          # request logger
│   ├── routes/              # destinations, hotels, bookings
│   └── server.js
├── TASKS.md                 # assessment task sheet
└── README.md
```

## Data

Mock data lives in `server/data/`. Bookings are held **in memory** — restarting
the server resets bookings to empty.
