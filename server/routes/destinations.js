const express = require('express');
const destinations = require('../data/destinations.json');

const router = express.Router();

// GET /api/destinations — all destinations
router.get('/', (req, res) => {
  res.json(destinations);
});

// GET /api/destinations/:id — single destination
router.get('/:id', (req, res) => {
  const destination = destinations.find((d) => d.id === req.params.id);
  if (!destination) {
    return res.status(404).json({ error: 'Destination not found' });
  }
  res.json(destination);
});

module.exports = router;
