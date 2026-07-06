import { createContext, useContext, useState } from 'react';

const FavoritesContext = createContext(null);

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState([]);

  function toggleFavorite(hotelId) {
    if (favorites.includes(hotelId)) {
      // Removing works via filter (creates a new array)...
      setFavorites((prev) => prev.filter((id) => id !== hotelId));
    } else {
      // BUG: Direct state mutation — React won't re-render when favorites change
      //favorites.push(hotelId);
      setFavorites(favorites => [...favorites,hotelId]);
    }
  }

  function isFavorite(hotelId) {
    return favorites.includes(hotelId);
  }

  return (
    <FavoritesContext.Provider value={{ favorites, toggleFavorite, isFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const ctx = useContext(FavoritesContext);
  if (!ctx) {
    throw new Error('useFavorites must be used within a FavoritesProvider');
  }
  return ctx;
}
