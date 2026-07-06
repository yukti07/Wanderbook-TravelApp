const express = require('express');
const { v4: uuidv4 } = require('uuid');
const hotels = require('../data/hotels.json');

const router = express.Router();

// In-memory bookings store (seeded from bookings.json, kept in memory only).
const bookings = require('../data/bookings.json');

// GET /api/bookings — all bookings
router.get('/', (req, res) => {
  res.json(bookings);
});

// POST /api/bookings — create a booking
// body: { hotelId, guestName, checkIn, checkOut, guests }
router.post('/', (req, res) => {
  const { hotelId, guestName, checkIn, checkOut, guests } = req.body || {};

  if (!hotelId || !guestName || !checkIn || !checkOut || !guests) {
    return res.status(400).json({
      error: 'hotelId, guestName, checkIn, checkOut and guests are all required',
    });
  }

  const hotel = hotels.find((h) => h.id === hotelId);
  if (!hotel) {
    return res.status(404).json({ error: 'Hotel not found' });
  }

  const booking = {
    id: uuidv4(),
    hotelId,
    hotelName: hotel.name,
    guestName,
    checkIn,
    checkOut,
    guests: Number(guests),
    createdAt: new Date().toISOString(),
  };

  bookings.push(booking);
  res.status(201).json(booking);
});

// DELETE /api/bookings/:id — cancel a booking
router.delete('/:id', (req, res) => {
  const index = bookings.findIndex((b) => b.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ error: 'Booking not found' });
  }
  const [removed] = bookings.splice(index, 1);
  res.json(removed);
});

module.exports = router;
