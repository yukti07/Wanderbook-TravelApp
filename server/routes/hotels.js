const express = require('express');
const hotels = require('../data/hotels.json');

const router = express.Router();

// GET /api/hotels — all hotels, with optional filters:
//   ?destinationId=  ?minPrice=  ?maxPrice=  ?stars=
router.get('/', (req, res) => {
  const { destinationId, minPrice, maxPrice, stars } = req.query;
  let results = [...hotels];

  if (destinationId) {
    results = results.filter((h) => h.destinationId === destinationId);
  }
  if (minPrice !== undefined) {
    results = results.filter((h) => h.pricePerNight >= Number(minPrice));
  }
  if (maxPrice !== undefined) {
    results = results.filter((h) => h.pricePerNight <= Number(maxPrice));
  }
  if (stars !== undefined) {
    results = results.filter((h) => h.stars === Number(stars));
  }

  res.json(results);
});

// GET /api/hotels/:id — single hotel
router.get('/:id', (req, res) => {
  const hotel = hotels.find((h) => h.id === req.params.id);
  if (!hotel) {
    return res.status(404).json({ error: 'Hotel not found' });
  }
  res.json(hotel);
});

module.exports = router;
