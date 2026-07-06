import axios from 'axios';

// Shared axios instance. Base URL is empty because Vite proxies /api to the
// Express server (see vite.config.js).
const api = axios.create({
  baseURL: '/',
  headers: { 'Content-Type': 'application/json' },
});

export default api;
