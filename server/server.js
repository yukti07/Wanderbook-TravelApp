const express = require('express');
const cors = require('cors');

const requestLogger = require('./middleware/logger');
const destinationsRouter = require('./routes/destinations');
const hotelsRouter = require('./routes/hotels');
const bookingsRouter = require('./routes/bookings');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use(requestLogger);

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'wanderbook-api' });
});

app.use('/api/destinations', destinationsRouter);
app.use('/api/hotels', hotelsRouter);
app.use('/api/bookings', bookingsRouter);

// 404 for unknown API routes
app.use('/api', (req, res) => {
  res.status(404).json({ error: 'Not found' });
});

app.listen(PORT, () => {
  console.log(`WanderBook API listening on http://localhost:${PORT}`);
});
