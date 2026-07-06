import { useState } from 'react';

// Booking form for a hotel. The JSX and controlled state are wired up; the
// submission logic is left for the candidate (FEAT-02).
export default function BookingForm({ hotelId }) {
  const [form, setForm] = useState({
    guestName: '',
    checkIn: '',
    checkOut: '',
    guests: 1,
  });
  const [status, setStatus] = useState(null); // { type: 'success' | 'error', message: string }
  const [submitting, setSubmitting] = useState(false);

  function updateField(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function isValidDate(){
    if(form.checkIn==null || form.checkOut==null || form.checkOut<form.checkIn || form.checkIn=='' || form.checkOut=='') return false;
    return true;
  }

  async function handleSubmit(e) {
    // FEAT-02
    // TODO: Implement handleSubmit.
    // It should:
    // 1. Prevent default form submission
    // 2. Validate that guestName, checkIn, checkOut, guests are filled
    // 3. POST to /api/bookings with the form data (include hotelId)
    // 4. On success (201), show a success message and reset the form
    // 5. On error, display the error message to the user
    // Use async/await and handle both network errors and API errors.
    // The `submitting`, `status`, `form` and `setForm` state above is provided
    // for you — use it to drive the UI states below.
    e.preventDefault();
    if(form.guestName.trim() ==="" || !isValidDate() || form.guests<1) return;
    setSubmitting(true);
    const bookingsData ={...form, hotelId };
    try{
      const response = await api.post('/api/bookings', bookingsData);
      if(response.status==201) {
        setStatus({ type: 'success', message: 'Reserved! See it under My Bookings.' });
        setForm({
          guestName: '',
          checkIn: '',
          checkOut: '',
          guests: 1,
        });
      }
      else{
        setStatus({ type: 'error', message: 'Could not complete the reservation.' });
      }
    }
    catch(e){
      setStatus({ type: 'error', message: 'Could not complete the reservation.' });
    }
    finally{
      setSubmitting(false);
    }
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h3>Book this hotel</h3>

      {status && (
        <div className={`alert alert--${status.type === 'success' ? 'success' : 'error'}`}>
          {status.message}
        </div>
      )}

      <label>
        Guest name
        <input
          type="text"
          value={form.guestName}
          onChange={(e) => updateField('guestName', e.target.value)}
          placeholder="Jane Traveler"
        />
      </label>

      <label>
        Check-in
        <input
          type="date"
          value={form.checkIn}
          onChange={(e) => updateField('checkIn', e.target.value)}
        />
      </label>

      <label>
        Check-out
        <input
          type="date"
          value={form.checkOut}
          onChange={(e) => updateField('checkOut', e.target.value)}
        />
      </label>

      <label>
        Guests
        <input
          type="number"
          min="1"
          max="10"
          value={form.guests}
          onChange={(e) => updateField('guests', Number(e.target.value))}
        />
      </label>

      <button className="btn" type="submit" disabled={submitting}>
        {submitting ? 'Booking…' : 'Confirm Booking'}
      </button>
    </form>
  );
}
