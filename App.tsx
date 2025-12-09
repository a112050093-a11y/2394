import React, { useState, useEffect } from 'react';
import { AppStatus, WeatherData } from './types';
import { fetchWeather } from './services/weatherService';
import { fetchCityImage } from './services/imageService';
import SearchBar from './components/SearchBar';
import WeatherCard from './components/WeatherCard';
import DetailGrid from './components/DetailGrid';
import LoadingSpinner from './components/LoadingSpinner';

const App: React.FC = () => {
  const [status, setStatus] = useState<AppStatus>(AppStatus.IDLE);
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [bgImage, setBgImage] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState<string>('');

  // Default atmospheric background
  const defaultBg = 'https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?q=80&w=2070&auto=format&fit=crop';

  const handleSearch = async (city: string) => {
    setStatus(AppStatus.LOADING);
    setErrorMsg('');
    setBgImage(''); // Clear previous specific image to show overlay or default for a moment

    try {
      // 1. Fetch Weather
      const data = await fetchWeather(city);
      setWeatherData(data);

      // 2. Fetch Background Image (Parallel or after)
      // We pass the condition to get a mood-matching image
      fetchCityImage(data.city, data.condition).then(url => {
        if (url) {
           // Preload image before setting to avoid flickering
           const img = new Image();
           img.src = url;
           img.onload = () => setBgImage(url);
        }
      });

      setStatus(AppStatus.SUCCESS);
    } catch (err) {
      console.error(err);
      setStatus(AppStatus.ERROR);
      setErrorMsg('City not found');
      // Reset after a few seconds so user can try again easily or keep error state visible
      // Keeping it simple: status error allows SearchBar to show error state
    }
  };

  // Dynamic Background Style
  const backgroundStyle = {
    backgroundImage: `url(${bgImage || defaultBg})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    transition: 'background-image 1s ease-in-out',
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden font-sans text-white transition-all duration-1000" style={backgroundStyle}>
      {/* Dark Overlay for readability */}
      <div className="absolute inset-0 bg-black/40 md:bg-black/50 backdrop-blur-[2px] z-0 transition-opacity duration-1000"></div>

      {/* Main Content */}
      <div className="relative z-10 container mx-auto px-4 h-screen flex flex-col py-6 md:py-10">
        
        {/* Header Section */}
        <header className={`flex flex-col md:flex-row items-center justify-between w-full transition-all duration-500 ${status === AppStatus.IDLE ? 'h-full justify-center' : 'mb-8 md:mb-12'}`}>
           
           {/* If IDLE, show large centered branding/search */}
           {status === AppStatus.IDLE && (
             <div className="flex flex-col items-center w-full max-w-2xl text-center space-y-8 animate-fade-in">
               <div>
                  <h1 className="text-6xl md:text-7xl font-bold tracking-tighter mb-4 drop-shadow-2xl">Ambient</h1>
                  <p className="text-xl text-white/70 tracking-widest uppercase">Immersive Weather Experience</p>
               </div>
               <div className="w-full">
                 <SearchBar onSearch={handleSearch} />
               </div>
             </div>
           )}

           {/* If NOT IDLE, show compact header */}
           {status !== AppStatus.IDLE && (
             <>
               <div className="order-2 md:order-1 mb-4 md:mb-0 w-full md:w-auto flex justify-center md:block">
                  <div className="text-2xl font-bold tracking-tight md:hidden mb-2">Ambient</div>
               </div>
               
               <div className="order-1 md:order-2 w-full md:w-auto mb-6 md:mb-0">
                 <SearchBar 
                    onSearch={handleSearch} 
                    isCompact={true} 
                    isLoading={status === AppStatus.LOADING} 
                    hasError={status === AppStatus.ERROR}
                 />
               </div>
             </>
           )}
        </header>

        {/* Content Body */}
        <main className="flex-1 w-full max-w-6xl mx-auto flex flex-col justify-center">
          
          {status === AppStatus.LOADING && (
            <div className="flex-1 flex items-center justify-center">
              <LoadingSpinner />
            </div>
          )}

          {status === AppStatus.SUCCESS && weatherData && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 w-full animate-fade-in h-auto lg:h-[500px]">
              {/* Main Weather Card - Takes up 2 cols on Desktop */}
              <div className="lg:col-span-2 h-full">
                <WeatherCard data={weatherData} />
              </div>
              
              {/* Details Grid - Takes up 1 col */}
              <div className="lg:col-span-1 h-full">
                <DetailGrid data={weatherData} />
              </div>
            </div>
          )}

          {/* Spacer for bottom alignment in some views */}
          <div className="h-8 md:h-0"></div>
        </main>

        {/* Footer / Credits */}
        <footer className="w-full text-center text-white/30 text-xs py-4">
           {status !== AppStatus.IDLE && <span>Weather Data by OpenWeatherMap • Images by Pollinations.ai</span>}
        </footer>

      </div>
    </div>
  );
};

export default App;