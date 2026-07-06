import { useState, useEffect } from 'react';
import api from '../api/client.js';
import LoadingSpinner from '../components/LoadingSpinner.jsx';

export default function BookingsPage() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  // FEAT / TODO: Fetch and render the user's bookings.
  // 1. On mount, GET /api/bookings and store the result in `bookings`
  // 2. Show a LoadingSpinner while the request is in flight
  // 3. Render each booking (hotelName, guestName, checkIn → checkOut, guests)
  //    using the `.booking-row` markup below as a guide
  // 4. If there are no bookings, show the empty state
  // Bonus: add a "Cancel Booking" button that calls DELETE /api/bookings/:id
  //        and removes the booking from the list on success.
  useEffect(()=>{
    let active=true;
    api
      .get('/api/bookings')
      .then((res)=>{if(active) setBookings(res.data);})
      .catch(()=>{if(active)   setError('Could not load bookings.');})
      .finally(()=>{if(active) setLoading(false);})
    return() =>{active=false;}
  },[]);

  async function handleCancelBooking(cancelId){
    await api
      .delete('/api/bookings/'+cancelId)
      .then((res)=>{ if(res.status==200) setBookings(bookings.filter(b=>b.id!=cancelId));})
      .catch(()=>{ setError('Could not delete booking.');})
      .finally(()=>{ setLoading(false);})
  }

  return (
    <>
      <h2 className="section-title">My Bookings</h2>
      {loading && <LoadingSpinner label="Loading destinations…" />}
      {error && <div className="alert alert--error">{error}</div>}
      {bookings.length === 0 ? (
        <div className="empty">
          <p>You have no bookings yet.</p>
          <p className="card__meta">(Implement the data fetch — this page is a TODO.)</p>
        </div>
      ) : (
        <div className="bookings-list">
          {bookings.map((b) => (
            <div className="booking-row" key={b.id}>
              <div className="booking-row__info">
                <h3>{b.hotelName}</h3>
                <span className="card__meta">
                  {b.guestName} · {b.checkIn} → {b.checkOut} · {b.guests} guest(s)
                </span>
              </div>
              {/* Bonus: wire up cancel */}
              <button className="btn btn--danger" onClick={()=>handleCancelBooking(b.id)}>Cancel</button>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
