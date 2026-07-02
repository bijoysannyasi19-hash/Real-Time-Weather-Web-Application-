export const updateTheme = (weatherConditionCode) => {
  const root = document.documentElement;

  // Default / Clear Day
  let gradientStart = '#4facfe';
  let gradientEnd = '#00f2fe';

  if (!weatherConditionCode) {
    root.style.setProperty('--bg-gradient-start', gradientStart);
    root.style.setProperty('--bg-gradient-end', gradientEnd);
    return;
  }

  // OpenWeather Condition Codes: https://openweathermap.org/weather-conditions
  const id = weatherConditionCode;

  if (id >= 200 && id < 300) {
    // Thunderstorm
    gradientStart = '#373B44';
    gradientEnd = '#4286f4';
  } else if (id >= 300 && id < 600) {
    // Drizzle / Rain
    gradientStart = '#8e9eab';
    gradientEnd = '#eef2f3';
  } else if (id >= 600 && id < 700) {
    // Snow
    gradientStart = '#E0EAFC';
    gradientEnd = '#CFDEF3';
    // Darker text for snow background for better contrast
    root.style.setProperty('--color-text-primary', '#1f2937');
    root.style.setProperty('--color-text-secondary', 'rgba(31, 41, 55, 0.7)');
    root.style.setProperty('--color-text-muted', 'rgba(31, 41, 55, 0.5)');
    root.style.setProperty('--card-bg', 'rgba(255, 255, 255, 0.4)');
  } else if (id >= 700 && id < 800) {
    // Atmosphere (Fog, Mist, etc.)
    gradientStart = '#606c88';
    gradientEnd = '#3f4c6b';
  } else if (id === 800) {
    // Clear
    gradientStart = '#4facfe';
    gradientEnd = '#00f2fe';
    // Reset text colors
    root.style.setProperty('--color-text-primary', '#ffffff');
    root.style.setProperty('--color-text-secondary', 'rgba(255, 255, 255, 0.7)');
    root.style.setProperty('--color-text-muted', 'rgba(255, 255, 255, 0.5)');
    root.style.setProperty('--card-bg', 'rgba(255, 255, 255, 0.15)');
  } else if (id > 800) {
    // Clouds
    gradientStart = '#bdc3c7';
    gradientEnd = '#2c3e50';
    // Reset text colors
    root.style.setProperty('--color-text-primary', '#ffffff');
    root.style.setProperty('--color-text-secondary', 'rgba(255, 255, 255, 0.7)');
    root.style.setProperty('--color-text-muted', 'rgba(255, 255, 255, 0.5)');
    root.style.setProperty('--card-bg', 'rgba(255, 255, 255, 0.15)');
  }

  root.style.setProperty('--bg-gradient-start', gradientStart);
  root.style.setProperty('--bg-gradient-end', gradientEnd);
};
