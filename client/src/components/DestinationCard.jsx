import { useNavigate } from 'react-router-dom';

export default function DestinationCard({ destination }) {
  const navigate = useNavigate();

  return (
    <article className="card">
      <img className="card__img" src={destination.imageUrl} alt={destination.name} />
      <div className="card__body">
        <h3 className="card__title">{destination.name}</h3>
        <span className="card__meta">{destination.country} · {destination.climate}</span>
        <p className="card__meta">{destination.description}</p>
        <div className="card__footer">
          <span className="rating">★ {destination.rating}</span>
          <button
            className="btn"
            onClick={() => navigate(`/destinations/${destination.id}/hotels`)}
          >
            View Hotels
          </button>
        </div>
      </div>
    </article>
  );
}
