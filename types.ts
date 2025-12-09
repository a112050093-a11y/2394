export interface WeatherData {
  city: string;
  country: string;
  temperature: number;
  feelsLike: number;
  humidity: number;
  windSpeed: number;
  description: string;
  iconCode: string; // OpenWeatherMap icon code (e.g., '01d')
  condition: string; // Main condition (e.g., 'Rain', 'Clear')
  timestamp: number; // Unix timestamp
  timezone: number; // Shift in seconds from UTC
}

export enum AppStatus {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR',
}

export interface AppError {
  message: string;
}

export interface WeatherConditionConfig {
  iconName: string;
  gradientFrom: string;
  gradientTo: string;
}