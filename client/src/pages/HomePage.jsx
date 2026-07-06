import { useState, useEffect, useMemo } from 'react';
import api from '../api/client.js';
import SearchBar from '../components/SearchBar.jsx';
import DestinationCard from '../components/DestinationCard.jsx';
import LoadingSpinner from '../components/LoadingSpinner.jsx';

export default function HomePage() {
  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');

  useEffect(() => {
    let active = true;
    api
      .get('/api/destinations')
      .then((res) => {
        if (active) setDestinations(res.data);
      })
      .catch(() => {
        if (active) setError('Could not load destinations.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return destinations;
    return destinations.filter(
      (d) => d.name.toLowerCase().includes(q) || d.country.toLowerCase().includes(q)
    );
  }, [search, destinations]);

  return (
    <>
      <section className="hero">
        <h1>Find your next escape</h1>
        <p>Discover handpicked destinations and book the perfect stay with WanderBook.</p>
        <SearchBar onSearch={setSearch} placeholder="Search destinations…" />
      </section>

      <h2 className="section-title">Popular Destinations</h2>
      {loading && <LoadingSpinner label="Loading destinations…" />}
      {error && <div className="alert alert--error">{error}</div>}
      {!loading && !error && (
        <div className="grid">
          {filtered.map((d) => (
            <DestinationCard key={d.id} destination={d} />
          ))}
        </div>
      )}
    </>
  );
}
