import React from 'react';
import { Star, Droplets, Wind, Thermometer, Eye } from 'lucide-react';
import clsx from 'clsx';
import styles from './CurrentWeather.module.css';

const getAqiDetails = (aqi) => {
  switch (aqi) {
    case 1: return { label: 'Good', className: styles.aqiGood };
    case 2: return { label: 'Fair', className: styles.aqiFair };
    case 3: return { label: 'Moderate', className: styles.aqiFair };
    case 4: return { label: 'Poor', className: styles.aqiPoor };
    case 5: return { label: 'Very Poor', className: styles.aqiPoor };
    default: return { label: 'Unknown', className: '' };
  }
};

const CurrentWeather = ({ weather, activeCity, isFavorite, onToggleFavorite }) => {
  if (!weather || !activeCity) return null;

  const { current, aqi } = weather;
  const aqiInfo = getAqiDetails(aqi);
  const visibilityKm = (current.visibility / 1000).toFixed(1);

  return (
    <div className={`${styles.card} glass-panel animate-fade-in`}>
      <div className={styles.header}>
        <div className={styles.titleSection}>
          <h2 className={styles.cityName}>
            {activeCity.name} {activeCity.countryCode ? `, ${activeCity.countryCode}` : ''}
          </h2>
          <button 
            onClick={() => onToggleFavorite(activeCity)}
            className={clsx(styles.starBtn, isFavorite && styles.starActive)}
            aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
          >
            <Star size={24} fill={isFavorite ? 'currentColor' : 'none'} />
          </button>
        </div>
        <div className={clsx(styles.aqiBadge, aqiInfo.className)}>
          AQI: {aqiInfo.label}
        </div>
      </div>

      <div className={styles.mainInfo}>
        <div className={styles.tempSection}>
          <img 
            src={`https://openweathermap.org/img/wn/${current.weather[0].icon}@4x.png`}
            alt={current.weather[0].description}
            className={styles.weatherIcon}
          />
          <div className={styles.tempDisplay}>
            <span className={styles.temperature}>{Math.round(current.main.temp)}°</span>
            <span className={styles.description}>{current.weather[0].description}</span>
          </div>
        </div>

        <div className={styles.detailsGrid}>
          <div className={styles.detailItem}>
            <Thermometer size={20} className={styles.detailIcon} />
            <div className={styles.detailText}>
              <span className={styles.detailLabel}>Feels Like</span>
              <span className={styles.detailValue}>{Math.round(current.main.feels_like)}°C</span>
            </div>
          </div>
          <div className={styles.detailItem}>
            <Droplets size={20} className={styles.detailIcon} />
            <div className={styles.detailText}>
              <span className={styles.detailLabel}>Humidity</span>
              <span className={styles.detailValue}>{current.main.humidity}%</span>
            </div>
          </div>
          <div className={styles.detailItem}>
            <Wind size={20} className={styles.detailIcon} />
            <div className={styles.detailText}>
              <span className={styles.detailLabel}>Wind</span>
              <span className={styles.detailValue}>{Math.round(current.wind.speed * 3.6)} km/h</span>
            </div>
          </div>
          <div className={styles.detailItem}>
            <Eye size={20} className={styles.detailIcon} />
            <div className={styles.detailText}>
              <span className={styles.detailLabel}>Visibility</span>
              <span className={styles.detailValue}>{visibilityKm} km</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CurrentWeather;
