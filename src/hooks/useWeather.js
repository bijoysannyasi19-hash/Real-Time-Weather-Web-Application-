import { useState, useEffect, useCallback } from 'react';
import { fetchWeatherData, fetchForecastData, fetchReverseGeocoding } from '../utils/api';
import { updateTheme } from '../utils/theme';

export const useWeather = () => {
  const [currentWeather, setCurrentWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [rainTimeline, setRainTimeline] = useState(null);
  const [activeCity, setActiveCity] = useState(null); // { name, lat, lon }
  
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [geoError, setGeoError] = useState(null);

  const loadWeatherForLocation = useCallback(async (lat, lon, cityName = null) => {
    setIsLoading(true);
    setError(null);
    try {
      // If we don't have a city name, reverse geocode it
      let cityMeta = { lat, lon, name: cityName };
      if (!cityName) {
        cityMeta = await fetchReverseGeocoding(lat, lon);
      }
      
      const [weatherData, forecastData] = await Promise.all([
        fetchWeatherData(lat, lon),
        fetchForecastData(lat, lon)
      ]);

      setCurrentWeather(weatherData);
      setForecast(forecastData.daily);
      setRainTimeline(forecastData.rainTimeline);
      setActiveCity(cityMeta);

      // Update Theme dynamically based on current weather condition
      const conditionCode = weatherData.current.weather[0].id;
      updateTheme(conditionCode);

    } catch (err) {
      setError(err.message || 'Failed to fetch weather data.');
      updateTheme(null); // reset theme
    } finally {
      setIsLoading(false);
    }
  }, []);

  const detectLocation = useCallback(() => {
    if ('geolocation' in navigator) {
      setGeoError(null);
      setIsLoading(true);
      navigator.geolocation.getCurrentPosition(
        (position) => {
          loadWeatherForLocation(position.coords.latitude, position.coords.longitude);
        },
        (error) => {
          setIsLoading(false);
          setGeoError('Geolocation permission denied or unavailable. Please search for a city.');
        }
      );
    } else {
      setGeoError('Geolocation is not supported by your browser.');
    }
  }, [loadWeatherForLocation]);

  // Geolocation auto-load on mount
  useEffect(() => {
    let mounted = true;
    if (mounted) {
      detectLocation();
    }
    return () => {
      mounted = false;
    };
  }, [detectLocation]);

  return {
    currentWeather,
    forecast,
    rainTimeline,
    activeCity,
    isLoading,
    error,
    geoError,
    loadWeatherForLocation,
    detectLocation
  };
};
