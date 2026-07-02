import React, { useState } from 'react';
import { Loader2, AlertCircle } from 'lucide-react';
import Header from './components/Header/Header';
import SearchBar from './components/SearchBar/SearchBar';
import SavedCities from './components/SavedCities/SavedCities';
import CurrentWeather from './components/CurrentWeather/CurrentWeather';
import RainChart from './components/RainChart/RainChart';
import ForecastChart from './components/ForecastChart/ForecastChart';
import MapPickerModal from './components/MapPickerModal/MapPickerModal';
import ForecastAccordion from './components/ForecastAccordion/ForecastAccordion';

import { useWeather } from './hooks/useWeather';
import { useFavorites } from './hooks/useFavorites';
import styles from './App.module.css';

function App() {
  const { 
    currentWeather, 
    forecast,
    rainTimeline,
    activeCity, 
    isLoading, 
    error, 
    geoError, 
    loadWeatherForLocation,
    detectLocation
  } = useWeather();
  
  const [isMapPickerOpen, setIsMapPickerOpen] = useState(false);
  
  const { 
    favorites, 
    addFavorite, 
    removeFavorite, 
    isFavorite 
  } = useFavorites();

  const handleCitySelect = (lat, lon, name) => {
    loadWeatherForLocation(lat, lon, name);
  };

  const handleToggleFavorite = (city) => {
    if (isFavorite(city)) {
      removeFavorite(city);
    } else {
      addFavorite(city);
    }
  };

  return (
    <div className={styles.appContainer}>
      <div className={styles.maxLayout}>
        <Header />
        
        <SearchBar 
          onCitySelect={handleCitySelect} 
          onLocationDetect={detectLocation} 
          onOpenMapPicker={() => setIsMapPickerOpen(true)}
        />
        
        <SavedCities 
          favorites={favorites} 
          onSelect={handleCitySelect} 
          onRemove={removeFavorite} 
        />

        {error && (
          <div className={`${styles.errorAlert} glass-panel animate-fade-in`}>
            <AlertCircle size={24} />
            <p>{error}</p>
          </div>
        )}

        {(!currentWeather && geoError && !isLoading && !error) && (
          <div className={`${styles.infoAlert} glass-panel animate-fade-in`}>
            <p>{geoError}</p>
          </div>
        )}

        {isLoading ? (
          <div className={styles.loadingContainer}>
            <Loader2 className={styles.spinner} size={48} />
            <p>Gathering atmospheric data...</p>
          </div>
        ) : (
          currentWeather && (
            <div className={styles.weatherDashboard}>
              <CurrentWeather 
                weather={currentWeather} 
                activeCity={activeCity}
                isFavorite={isFavorite(activeCity)}
                onToggleFavorite={handleToggleFavorite}
              />
              <RainChart rainTimeline={rainTimeline} />

              <div className={styles.forecastSection}>
                <ForecastChart forecast={forecast} />
                <ForecastAccordion forecast={forecast} />
              </div>
            </div>
          )
        )}
      </div>

      <MapPickerModal
        isOpen={isMapPickerOpen}
        onClose={() => setIsMapPickerOpen(false)}
        initialPosition={activeCity ? { lat: activeCity.lat, lon: activeCity.lon } : null}
        onSelectLocation={(lat, lon) => loadWeatherForLocation(lat, lon)}
      />
    </div>
  );
}

export default App;
