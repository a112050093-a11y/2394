import { WeatherData } from '../types';

const API_KEY = process.env.REACT_APP_OPENWEATHER_API_KEY || 'YOUR_API_KEY_HERE'; // User to replace or env var
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

export const fetchWeather = async (city: string): Promise<WeatherData> => {
  try {
    // Check if we are in a "no key" environment for demo purposes.
    // In a real scenario, we would just fetch.
    // Here we attempt fetch, if 401/404 we might throw specific errors.
    
    // Construct URL
    const url = `${BASE_URL}?q=${encodeURIComponent(city)}&units=metric&appid=${API_KEY}`;

    const response = await fetch(url);

    // MOCK FALLBACK TRIGGER (For Vibe Coding Demo purposes if Key is missing/invalid)
    // If the API key is the placeholder or response is 401 (Unauthorized), return mock data
    if (response.status === 401 || API_KEY === 'YOUR_API_KEY_HERE') {
      console.warn("Using Mock Data: Invalid or missing API Key.");
      return getMockData(city);
    }

    if (!response.ok) {
      if (response.status === 404) {
        throw new Error('City not found');
      }
      throw new Error('Weather service unavailable');
    }

    const data = await response.json();

    return {
      city: data.name,
      country: data.sys.country,
      temperature: Math.round(data.main.temp),
      feelsLike: Math.round(data.main.feels_like),
      humidity: data.main.humidity,
      windSpeed: data.wind.speed, // m/s
      description: data.weather[0].description,
      iconCode: data.weather[0].icon,
      condition: data.weather[0].main,
      timestamp: data.dt,
      timezone: data.timezone,
    };
  } catch (error) {
    // If it's a network error, we rethrow. If it's a specific API error we handle it.
    // For this specific demo, we let "City not found" propagate to UI.
    // But other errors might be mocked for a smoother preview if desired.
    throw error;
  }
};

// Helper for formatted date
export const formatLocalTime = (timezoneOffset: number): string => {
  // Get current UTC time in ms
  const now = new Date();
  const utcTime = now.getTime() + (now.getTimezoneOffset() * 60000);
  
  // New date with local offset
  const localDate = new Date(utcTime + (1000 * timezoneOffset));

  return localDate.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};


const getMockData = async (city: string): Promise<WeatherData> => {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 1500));

  // Pseudo-random data based on city name length to be deterministic-ish
  const baseTemp = city.length % 2 === 0 ? 12 : 24;
  
  return {
    city: city.charAt(0).toUpperCase() + city.slice(1),
    country: 'MK', // Mock Country
    temperature: baseTemp,
    feelsLike: baseTemp - 2,
    humidity: 65,
    windSpeed: 4.5,
    description: city.length % 2 === 0 ? 'light rain' : 'scattered clouds',
    iconCode: city.length % 2 === 0 ? '10d' : '03d',
    condition: city.length % 2 === 0 ? 'Rain' : 'Clouds',
    timestamp: Date.now() / 1000,
    timezone: 3600, // UTC+1
  };
}