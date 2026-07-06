import { useState, useEffect } from 'react';
import api from '../api/client.js';
import DestinationCard from '../components/DestinationCard.jsx';
import LoadingSpinner from '../components/LoadingSpinner.jsx';

export default function DestinationsPage() {
  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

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

  return (
    <>
      <h2 className="section-title">All Destinations</h2>
      {loading && <LoadingSpinner label="Loading destinations…" />}
      {error && <div className="alert alert--error">{error}</div>}
      {!loading && !error && (
        <div className="grid">
          {destinations.map((d) => (
            <DestinationCard key={d.id} destination={d} />
          ))}
        </div>
      )}
    </>
  );
}
