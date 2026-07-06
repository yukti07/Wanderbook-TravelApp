import { useNavigate } from 'react-router-dom';
import FavoritesButton from './FavoritesButton.jsx';

export default function HotelCard({ hotel }) {
  const navigate = useNavigate();

  return (
    <article className="card">
      <img className="card__img" src={hotel.imageUrl} alt={hotel.name} />
      <div className="card__body">
        <div className="card__footer" style={{ marginTop: 0 }}>
          <h3 className="card__title">{hotel.name}</h3>
          <FavoritesButton hotelId={hotel.id} />
        </div>
        <span className="card__meta">
          {'★'.repeat(hotel.stars)} · {hotel.rating} ({hotel.reviewCount} reviews)
        </span>
        <div className="chips">
          {hotel.amenities.slice(0, 4).map((a) => (
            <span className="chip" key={a}>
              {a}
            </span>
          ))}
        </div>
        <div className="card__footer">
          <span className="price">
            ₹{hotel.pricePerNight.toLocaleString('en-IN')}
            <span className="card__meta"> / night</span>
          </span>
          <button className="btn" onClick={() => navigate(`/hotels/${hotel.id}`)}>
            Book Now
          </button>
        </div>
      </div>
    </article>
  );
}
