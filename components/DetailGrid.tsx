import React from 'react';
import { WeatherData } from '../types';
import GlassContainer from './GlassContainer';
import { Droplets, Wind, Umbrella, Thermometer } from 'lucide-react';

interface DetailGridProps {
  data: WeatherData;
}

const DetailItem: React.FC<{ 
  icon: React.ReactNode; 
  label: string; 
  value: string | number; 
  delayClass: string;
}> = ({ icon, label, value, delayClass }) => (
  <GlassContainer intensity="low" className={`p-6 flex flex-col justify-center items-center text-center hover:bg-white/10 transition-all duration-300 ${delayClass} animate-slide-up`}>
    <div className="mb-3 text-white/80">
      {icon}
    </div>
    <span className="text-sm uppercase tracking-widest text-white/60 mb-1">{label}</span>
    <span className="text-2xl font-semibold">{value}</span>
  </GlassContainer>
);

const DetailGrid: React.FC<DetailGridProps> = ({ data }) => {
  return (
    <div className="grid grid-cols-2 gap-4 h-full">
      <DetailItem 
        icon={<Droplets size={28} />} 
        label="Humidity" 
        value={`${data.humidity}%`} 
        delayClass="animation-delay-100"
      />
      <DetailItem 
        icon={<Wind size={28} />} 
        label="Wind" 
        value={`${Math.round(data.windSpeed)} m/s`} 
        delayClass="animation-delay-200"
      />
      <DetailItem 
        icon={<Umbrella size={28} />} 
        label="Rain Chance" 
        // OpenWeatherMap free API doesn't always give pop, using mock or simple logic for "Vibe"
        // If description mentions rain, we show high %. Otherwise low.
        // This is a visual approximation for the Vibe Spec purpose if API data is thin.
        value={data.description.includes('rain') ? 'High' : 'Low'} 
        delayClass="animation-delay-300"
      />
      <DetailItem 
        icon={<Thermometer size={28} />} 
        label="Feels Like" 
        value={`${data.feelsLike}°`} 
        delayClass="animation-delay-400"
      />
    </div>
  );
};

export default DetailGrid;