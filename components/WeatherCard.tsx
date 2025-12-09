import React from 'react';
import { WeatherData } from '../types';
import GlassContainer from './GlassContainer';
import { formatLocalTime } from '../services/weatherService';
import { Cloud, CloudRain, Sun, CloudLightning, CloudSnow, Wind, CloudDrizzle } from 'lucide-react';

interface WeatherCardProps {
  data: WeatherData;
}

// Map icon codes to Lucide components
const WeatherIcon: React.FC<{ code: string; className?: string }> = ({ code, className }) => {
  // Simple mapping based on OpenWeatherMap icon codes
  const iconProps = { className, strokeWidth: 1.5 };
  
  if (code.startsWith('01')) return <Sun {...iconProps} className={`${className} animate-pulse-slow text-yellow-300`} />;
  if (code.startsWith('02')) return <Cloud {...iconProps} className={`${className} text-yellow-100`} />;
  if (code.startsWith('03') || code.startsWith('04')) return <Cloud {...iconProps} className={`${className} text-gray-200`} />;
  if (code.startsWith('09')) return <CloudDrizzle {...iconProps} className={`${className} text-blue-200`} />;
  if (code.startsWith('10')) return <CloudRain {...iconProps} className={`${className} text-blue-300`} />;
  if (code.startsWith('11')) return <CloudLightning {...iconProps} className={`${className} text-purple-300`} />;
  if (code.startsWith('13')) return <CloudSnow {...iconProps} className={`${className} text-white`} />;
  if (code.startsWith('50')) return <Wind {...iconProps} className={`${className} text-gray-300`} />;
  
  return <Sun {...iconProps} />;
};

const WeatherCard: React.FC<WeatherCardProps> = ({ data }) => {
  return (
    <GlassContainer intensity="medium" className="p-8 md:p-12 flex flex-col items-start justify-between min-h-[300px] md:min-h-[400px] animate-slide-up relative overflow-hidden group">
      {/* Decorative background glow inside the card */}
      <div className="absolute -top-20 -right-20 w-64 h-64 bg-white/20 blur-[100px] rounded-full pointer-events-none group-hover:bg-white/30 transition-all duration-700"></div>

      <div className="z-10 w-full">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-2 drop-shadow-md">
              {data.city}
            </h1>
            <p className="text-lg md:text-xl text-white/80 font-light tracking-wide">
              {formatLocalTime(data.timezone)}
            </p>
          </div>
          <div className="hidden md:block">
            <WeatherIcon code={data.iconCode} className="w-24 h-24 drop-shadow-lg" />
          </div>
        </div>
      </div>

      <div className="z-10 w-full mt-auto flex items-end justify-between">
        <div>
          <div className="flex items-start">
            <span className="text-8xl md:text-9xl font-bold tracking-tighter drop-shadow-xl">
              {data.temperature}
            </span>
            <span className="text-4xl md:text-5xl font-thin mt-4 ml-1">°</span>
          </div>
          <p className="text-2xl md:text-3xl font-medium capitalize mt-[-10px] text-white/90">
            {data.description}
          </p>
        </div>
        
        {/* Mobile Icon shown at bottom instead */}
        <div className="md:hidden">
           <WeatherIcon code={data.iconCode} className="w-20 h-20 drop-shadow-lg" />
        </div>
      </div>
    </GlassContainer>
  );
};

export default WeatherCard;