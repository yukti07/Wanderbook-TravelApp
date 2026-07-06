import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../api/client.js';
import { useHotels } from '../hooks/useHotels.js';
import HotelCard from '../components/HotelCard.jsx';
import LoadingSpinner from '../components/LoadingSpinner.jsx';
import { useDebounce } from '../hooks/useDebounce.js';

export default function HotelsPage() {
  const { destinationId } = useParams();
  const [destination, setDestination] = useState(null);

  // FEAT-01: this hook is a stub and currently returns an empty list.
  // Once useHotels is implemented, hotels will load here.
  //const { hotels, loading, error } = useHotels(destinationId,filters);
  // Filter panel state (the panel UI is wired up; applying it is the TODO below).
  const [filters, setFilters] = useState({ minPrice: '', maxPrice: '', stars: '' });
  const debouncedFilters = useDebounce(filters,400);
  const { hotels, loading, error } = useHotels(destinationId,debouncedFilters);
  useEffect(() => {
    api
      .get(`/api/destinations/${destinationId}`)
      .then((res) => setDestination(res.data))
      .catch(() => setDestination(null));
  }, [destinationId]);

  function updateFilter(field, value) {
    setFilters((prev) => ({ ...prev, [field]: value }));
  }

  // TODO (Bonus): Apply the filter-panel values to `hotels` before rendering.
  // Filter by price range (minPrice/maxPrice) and star rating using the
  // `filters` state above. Return the filtered array as `visibleHotels`.
  const visibleHotels = hotels;

  // useEffect(() => {
  //   let active = true;
  //   let url = `/api/hotels?destinationId=${destinationId}`;
  //   if(filters.minPrice)  url=url.concat(`&minPrice=${filters.minPrice}`);
  //   if(filters.maxPrice)  url=url.concat(`&maxPrice=${filters.maxPrice}`);
  //   if(filters.stars)  url=url.concat(`&stars=${filters.stars}`);
  //   api
  //     .get(url)
  //     .then((res) => {
  //       if (active) visibleHotels = res.data;
  //     })
  //     .catch(() => {
  //       if (active) setError('Could not load filtered hotels');
  //     })
  //     .finally(() => {
  //       //if (active) setLoading(false);
  //     });
  //   return () => {
  //     active = false;
  //   };
  // }, [destinationId, filters]);

  return (
    <>
      <Link to="/destinations" className="btn btn--ghost" style={{ marginBottom: 16 }}>
        ← All destinations
      </Link>
      <h2 className="section-title">
        Hotels in {destination ? destination.name : destinationId}
      </h2>

      <div className="filter-panel">
        <label>
          Min price (₹)
          <input
            type="number"
            value={filters.minPrice}
            onChange={(e) => updateFilter('minPrice', e.target.value)}
            placeholder="0"
          />
        </label>
        <label>
          Max price (₹)
          <input
            type="number"
            value={filters.maxPrice}
            onChange={(e) => updateFilter('maxPrice', e.target.value)}
            placeholder="20000"
          />
        </label>
        <label>
          Stars
          <select value={filters.stars} onChange={(e) => updateFilter('stars', e.target.value)}>
            <option value="">Any</option>
            <option value="3">3 stars</option>
            <option value="4">4 stars</option>
            <option value="5">5 stars</option>
          </select>
        </label>
      </div>

      {loading && <LoadingSpinner label="Loading hotels…" />}
      {error && <div className="alert alert--error">{error}</div>}
      {!loading && !error && visibleHotels.length === 0 && (
        <div className="empty">
          <p>No hotels match the filters.</p>
          {/* <p className="card__meta">
            (Implement the <code>useHotels</code> hook — FEAT-01 — to load hotels here.)
          </p> */}
        </div>
      )}
      {!loading && !error && visibleHotels.length > 0 && (
        <div className="grid">
          {visibleHotels.map((h) => (
            <HotelCard key={h.id} hotel={h} />
          ))}
        </div>
      )}
    </>
  );
}
