# Travel App — Senior Frontend Engineer Assessment

**Time limit: 90 minutes**

## Overview

You are working on **WanderBook** — a travel booking platform built with React
(Vite) on the frontend and Node.js + Express on the backend. The codebase has
some pre-built features, a few bugs, and a few incomplete features. Your job is
to **fix the bugs** and **implement the missing features**.

The backend uses in-memory JSON data (no database), so everything is ready to
run immediately.

## How to run

From the project root:

```bash
npm run install:all   # installs root, server, and client dependencies
npm run dev            # starts the API (http://localhost:5000) and client (http://localhost:5173)
```

Then open **http://localhost:5173** in your browser. The Vite dev server proxies
all `/api/*` requests to the Express server, so the frontend uses relative URLs.

> Tip: every planted bug is tagged with `// BUG:` and every unfinished feature
> with `// TODO:`. Search the codebase for those markers to find your work.

---

## Tasks

### Bug Fixes (fix all 3)

**BUG-01: Search Results Go Stale**
File: `client/src/components/SearchBar.jsx`
The search bar on the Home page stops updating results after the first
keystroke. Find the root cause and fix it. *Hint: check the `useEffect`
dependency array.*

**BUG-02: Favorites Don't Persist Across Re-renders**
File: `client/src/context/FavoritesContext.jsx`
Clicking the heart (favorites) button on a hotel card appears to work once, but
the favorites list never updates correctly when adding. Fix the state update
logic.

**BUG-03: Booking Form Submits But Nothing Is Saved**
File: `client/src/pages/HotelDetailPage.jsx`
On a hotel detail page, the **Quick Reserve** form shows a success message but
the booking never appears in `GET /api/bookings`. Debug and fix the issue.
*Hint: look closely at the async call in the submit handler.*

### Feature Implementation (implement both)

**FEAT-01: `useHotels` Custom Hook**
File: `client/src/hooks/useHotels.js`
Implement the custom hook. Hotels should load and re-load when the destination
changes. `HotelsPage` already uses this hook — once implemented, the hotel
listing (open a destination → "View Hotels") should work end-to-end.

**FEAT-02: Booking Form Submission**
File: `client/src/components/BookingForm.jsx`
Implement the `handleSubmit` function. Validate inputs, POST to the API, and
handle success and error states. The form UI and controlled state are already
built. This is the full booking form shown on each hotel detail page.

---

## Bonus (if time permits)

- **Price/Star filter on HotelsPage** — File: `client/src/pages/HotelsPage.jsx`.
  The filter panel UI is built and its state is wired up. Apply the filters to
  the hotel list (by price range and star rating). The backend also supports
  `GET /api/hotels?minPrice=&maxPrice=&stars=` if you prefer server-side
  filtering.
- **Cancel Booking on BookingsPage** — File: `client/src/pages/BookingsPage.jsx`.
  After implementing the bookings list, add a "Cancel Booking" button that calls
  `DELETE /api/bookings/:id` and removes the booking from the list.

---

## API Reference

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/destinations` | All destinations |
| GET | `/api/destinations/:id` | Single destination |
| GET | `/api/hotels` | All hotels; supports `?destinationId=&minPrice=&maxPrice=&stars=` |
| GET | `/api/hotels/:id` | Single hotel |
| POST | `/api/bookings` | Create a booking (`hotelId, guestName, checkIn, checkOut, guests`) |
| GET | `/api/bookings` | All bookings |
| DELETE | `/api/bookings/:id` | Cancel a booking |
