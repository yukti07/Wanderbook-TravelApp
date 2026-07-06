import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../api/client.js';
import BookingForm from '../components/BookingForm.jsx';
import FavoritesButton from '../components/FavoritesButton.jsx';
import LoadingSpinner from '../components/LoadingSpinner.jsx';

export default function HotelDetailPage() {
  const { hotelId } = useParams();
  const [hotel, setHotel] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // State for the "Quick Reserve" panel below.
  const [quickGuest, setQuickGuest] = useState('');
  const [quickStatus, setQuickStatus] = useState(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    api
      .get(`/api/hotels/${hotelId}`)
      .then((res) => {
        if (active) setHotel(res.data);
      })
      .catch(() => {
        if (active) setError('Could not load this hotel.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [hotelId]);

  // Quick Reserve uses today + tomorrow as default dates so it's a one-click booking.
  async function handleQuickReserve(e) {
    e.preventDefault();
    const today = new Date();
    const tomorrow = new Date(today.getTime() + 24 * 60 * 60 * 1000);
    const bookingData = {
      hotelId,
      guestName: quickGuest,
      checkIn: today.toISOString().slice(0, 10),
      checkOut: tomorrow.toISOString().slice(0, 10),
      guests: 1,
    };

    // BUG: Missing await causes booking to silently fail — UI shows success but no booking is saved
    const response = await api.post('/api/bookings', bookingData);
    if (response.status === 201) {
      setQuickStatus({ type: 'success', message: 'Reserved! See it under My Bookings.' });
      setQuickGuest('');
    } else {
      setQuickStatus({ type: 'error', message: 'Could not complete the reservation.' });
    }
  }

  if (loading) return <LoadingSpinner label="Loading hotel…" />;
  if (error) return <div className="alert alert--error">{error}</div>;
  if (!hotel) return <div className="empty">Hotel not found.</div>;

  return (
    <>
      <Link
        to={`/destinations/${hotel.destinationId}/hotels`}
        className="btn btn--ghost"
        style={{ marginBottom: 16 }}
      >
        ← Back to hotels
      </Link>

      <div className="detail">
        <img className="detail__img" src={hotel.imageUrl} alt={hotel.name} />
        <div>
          <div className="card__footer" style={{ marginTop: 0 }}>
            <h1 style={{ margin: 0 }}>{hotel.name}</h1>
            <FavoritesButton hotelId={hotel.id} />
          </div>
          <p className="card__meta">
            {'★'.repeat(hotel.stars)} · {hotel.rating} ({hotel.reviewCount} reviews)
          </p>
          <p className="price">
            ₹{hotel.pricePerNight.toLocaleString('en-IN')}
            <span className="card__meta"> / night</span>
          </p>
          <div className="chips">
            {hotel.amenities.map((a) => (
              <span className="chip" key={a}>
                {a}
              </span>
            ))}
          </div>
          <p className="card__meta">
            {hotel.available ? 'Available for your dates.' : 'Currently unavailable.'}
          </p>

          {/* Quick Reserve — one-click booking (see BUG-03). */}
          <form className="form" onSubmit={handleQuickReserve} style={{ marginTop: 24 }}>
            <h3>Quick Reserve (1 night, 1 guest)</h3>
            {quickStatus && (
              <div
                className={`alert alert--${quickStatus.type === 'success' ? 'success' : 'error'}`}
              >
                {quickStatus.message}
              </div>
            )}
            <label>
              Guest name
              <input
                type="text"
                value={quickGuest}
                onChange={(e) => setQuickGuest(e.target.value)}
                placeholder="Jane Traveler"
              />
            </label>
            <button className="btn" type="submit">
              Quick Reserve
            </button>
          </form>
        </div>
      </div>

      {/* Full booking form — its submission logic is FEAT-02. */}
      <div style={{ marginTop: 40 }}>
        <BookingForm hotelId={hotel.id} />
      </div>
    </>
  );
}
