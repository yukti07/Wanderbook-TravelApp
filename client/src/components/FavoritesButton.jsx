import { useFavorites } from '../context/FavoritesContext.jsx';

// Heart toggle for a hotel. The state-update bug lives in FavoritesContext
// (see BUG-02); this component simply reads and calls into the context.
export default function FavoritesButton({ hotelId }) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const active = isFavorite(hotelId);

  return (
    <button
      type="button"
      className={`fav-btn ${active ? 'is-fav' : ''}`}
      aria-pressed={active}
      aria-label={active ? 'Remove from favorites' : 'Add to favorites'}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleFavorite(hotelId);
      }}
    >
      {active ? '♥' : '♡'}
    </button>
  );
}
