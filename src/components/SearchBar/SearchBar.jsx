import React, { useState, useEffect, useCallback } from 'react';
import { Search, MapPin, Loader2, Locate, Map } from 'lucide-react';
import debounce from 'lodash.debounce';
import { fetchCitySuggestions } from '../../utils/api';
import styles from './SearchBar.module.css';

const SearchBar = ({ onCitySelect, onLocationDetect, onOpenMapPicker }) => {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);

  const loadSuggestions = useCallback(
    debounce(async (searchValue) => {
      if (searchValue.trim().length < 2) {
        setSuggestions([]);
        setIsLoading(false);
        return;
      }
      setIsLoading(true);
      const results = await fetchCitySuggestions(searchValue);
      setSuggestions(results);
      setIsLoading(false);
      setShowDropdown(true);
    }, 600),
    []
  );

  useEffect(() => {
    loadSuggestions(query);
    return () => loadSuggestions.cancel();
  }, [query, loadSuggestions]);

  const handleSelect = (city) => {
    setQuery('');
    setShowDropdown(false);
    onCitySelect(city.lat, city.lon, `${city.name}, ${city.countryCode}`);
  };

  return (
    <div className={styles.searchContainer}>
      <div className={styles.inputWrapper}>
        <Search className={styles.searchIcon} size={20} />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setShowDropdown(true)}
          onBlur={() => setTimeout(() => setShowDropdown(false), 200)}
          placeholder="Search for a city..."
          className={styles.searchInput}
        />
        {isLoading ? (
          <Loader2 className={styles.spinnerIcon} size={20} />
        ) : (
          <div className={styles.actions}>
            <button 
              className={styles.iconBtn} 
              onClick={onLocationDetect}
              aria-label="Use my location"
              title="Use my location"
            >
              <Locate size={20} />
            </button>
            <button 
              className={styles.iconBtn} 
              onClick={onOpenMapPicker}
              aria-label="Pick location on map"
              title="Pick location on map"
            >
              <Map size={20} />
            </button>
          </div>
        )}
      </div>

      {showDropdown && suggestions.length > 0 && (
        <ul className={`${styles.dropdown} glass-panel`}>
          {suggestions.map((city) => (
            <li
              key={city.id}
              className={styles.dropdownItem}
              onMouseDown={() => handleSelect(city)}
            >
              <MapPin size={16} className={styles.itemIcon} />
              <span>{city.name}, {city.countryCode}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default SearchBar;
