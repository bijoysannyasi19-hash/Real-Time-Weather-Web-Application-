import React from 'react';
import { Star, X } from 'lucide-react';
import styles from './SavedCities.module.css';

const SavedCities = ({ favorites, onSelect, onRemove }) => {
  if (favorites.length === 0) return null;

  return (
    <div className={`${styles.container} glass-panel animate-fade-in`}>
      <h3 className={styles.title}>
        <Star size={16} className={styles.icon} />
        Saved Locations
      </h3>
      <div className={styles.citiesList}>
        {favorites.map((city, index) => (
          <div key={index} className={styles.cityBadge}>
            <button 
              className={styles.cityBtn}
              onClick={() => onSelect(city.lat, city.lon, city.name)}
            >
              {city.name}
            </button>
            <button 
              className={styles.removeBtn}
              onClick={() => onRemove(city)}
              aria-label="Remove favorite"
            >
              <X size={14} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SavedCities;
