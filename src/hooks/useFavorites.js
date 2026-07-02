import { useState, useEffect } from 'react';

const FAVORITES_KEY = 'weather_spa_favorites';

export const useFavorites = () => {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem(FAVORITES_KEY);
    if (saved) {
      try {
        setFavorites(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to parse favorites from localStorage', e);
      }
    }
  }, []);

  const addFavorite = (city) => {
    if (!city || !city.name || !city.lat || !city.lon) return;
    
    // Prevent duplicates based on name and approximate coordinates
    const exists = favorites.some(f => 
      f.name === city.name && 
      Math.abs(f.lat - city.lat) < 0.1 && 
      Math.abs(f.lon - city.lon) < 0.1
    );

    if (!exists) {
      const updated = [...favorites, city];
      setFavorites(updated);
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(updated));
    }
  };

  const removeFavorite = (city) => {
    const updated = favorites.filter(f => 
      !(f.name === city.name && 
        Math.abs(f.lat - city.lat) < 0.1 && 
        Math.abs(f.lon - city.lon) < 0.1)
    );
    setFavorites(updated);
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(updated));
  };

  const isFavorite = (city) => {
    if (!city) return false;
    return favorites.some(f => 
      f.name === city.name && 
      Math.abs(f.lat - city.lat) < 0.1 && 
      Math.abs(f.lon - city.lon) < 0.1
    );
  };

  return { favorites, addFavorite, removeFavorite, isFavorite };
};
