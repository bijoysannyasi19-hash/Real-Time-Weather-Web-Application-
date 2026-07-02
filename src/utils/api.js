import axios from 'axios';

const OPENWEATHER_API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;
const GEODB_API_KEY = import.meta.env.VITE_GEODB_API_KEY;

const openWeatherApi = axios.create({
  baseURL: 'https://api.openweathermap.org/data/2.5',
  params: {
    appid: OPENWEATHER_API_KEY,
    units: 'metric', // use metric by default
  },
});

console.log("Currently Loaded OpenWeather API Key:", OPENWEATHER_API_KEY);



export const fetchCitySuggestions = async (query) => {
  if (!query) return [];
  try {
    const response = await axios.get('https://api.openweathermap.org/geo/1.0/direct', {
      params: {
        q: query,
        limit: 5,
        appid: OPENWEATHER_API_KEY,
      },
    });
    
    return response.data.map((city, index) => ({
      id: `${city.lat}-${city.lon}-${index}`,
      name: city.name,
      countryCode: city.country,
      lat: city.lat,
      lon: city.lon,
    }));
  } catch (error) {
    console.error('Error fetching cities:', error);
    return [];
  }
};

export const fetchWeatherData = async (lat, lon) => {
  try {
    // Fetch Current Weather and AQI in parallel
    const [weatherRes, aqiRes] = await Promise.all([
      openWeatherApi.get('/weather', { params: { lat, lon } }),
      openWeatherApi.get('/air_pollution', { params: { lat, lon } })
    ]);

    return {
      current: weatherRes.data,
      aqi: aqiRes.data.list[0].main.aqi,
    };
  } catch (error) {
    console.error('Error fetching weather data:', error);
    throw error;
  }
};

export const fetchForecastData = async (lat, lon) => {
  try {
    const response = await openWeatherApi.get('/forecast', { params: { lat, lon } });
    
    // Group the 3-hour forecast by day to get a multi-day forecast summary
    const dailyData = {};
    
    response.data.list.forEach(item => {
      const date = new Date(item.dt * 1000).toISOString().split('T')[0];
      if (!dailyData[date]) {
        dailyData[date] = {
          date,
          temps: [],
          humidities: [],
          pressures: [],
          clouds: [],
          icons: {},
        };
      }
      dailyData[date].temps.push(item.main.temp);
      dailyData[date].humidities.push(item.main.humidity);
      dailyData[date].pressures.push(item.main.pressure);
      dailyData[date].clouds.push(item.clouds.all);
      
      const icon = item.weather[0].icon;
      dailyData[date].icons[icon] = (dailyData[date].icons[icon] || 0) + 1;
    });

    const formattedForecast = Object.values(dailyData).map(day => {
      // Find the most frequent icon for the day
      const mostFrequentIcon = Object.keys(day.icons).reduce((a, b) => day.icons[a] > day.icons[b] ? a : b);
      
      return {
        date: day.date,
        minTemp: Math.min(...day.temps),
        maxTemp: Math.max(...day.temps),
        avgTemp: day.temps.reduce((a, b) => a + b, 0) / day.temps.length,
        avgHumidity: Math.round(day.humidities.reduce((a, b) => a + b, 0) / day.humidities.length),
        avgPressure: Math.round(day.pressures.reduce((a, b) => a + b, 0) / day.pressures.length),
        avgCloudCover: Math.round(day.clouds.reduce((a, b) => a + b, 0) / day.clouds.length),
        icon: mostFrequentIcon,
      };
    }).slice(0, 7); // Ensure up to 7 days

    const rainTimeline = response.data.list.slice(0, 8).map(item => {
      const dateObj = new Date(item.dt * 1000);
      let hours = dateObj.getHours();
      const ampm = hours >= 12 ? 'PM' : 'AM';
      hours = hours % 12;
      hours = hours ? hours : 12; 
      const timeString = `${hours} ${ampm}`;
      
      return {
        time: timeString,
        pop: Math.round(item.pop * 100),
        rain: item.rain?.['3h'] || 0,
        temp: Math.round(item.main.temp),
      };
    });

    return {
      daily: formattedForecast,
      rainTimeline
    };
  } catch (error) {
    console.error('Error fetching forecast:', error);
    throw error;
  }
};

export const fetchReverseGeocoding = async (lat, lon) => {
  try {
    // Using BigDataCloud for reliable, free client-side reverse geocoding without localhost restrictions
    const response = await axios.get('https://api.bigdatacloud.net/data/reverse-geocode-client', {
      params: {
        latitude: lat,
        longitude: lon,
        localityLanguage: 'en',
      },
    });
    
    if (response.data) {
      // BigDataCloud provides locality or city
      const localName = response.data.locality || response.data.city || response.data.principalSubdivision;
      
      return {
        name: localName,
        countryCode: response.data.countryCode,
        lat,
        lon
      };
    }
    throw new Error('No location found for coordinates');
  } catch (error) {
    console.error('Error reverse geocoding:', error);
    // Fallback to openweather if primary fails
    const fallbackResponse = await axios.get('https://api.openweathermap.org/geo/1.0/reverse', {
      params: { lat, lon, limit: 1, appid: OPENWEATHER_API_KEY }
    });
    if (fallbackResponse.data && fallbackResponse.data.length > 0) {
      return {
        name: fallbackResponse.data[0].name,
        countryCode: fallbackResponse.data[0].country,
        lat,
        lon
      };
    }
    throw error;
  }
};
