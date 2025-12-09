import React, { useState, FormEvent } from 'react';
import { Search } from 'lucide-react';

interface SearchBarProps {
  onSearch: (city: string) => void;
  isCompact?: boolean;
  isLoading?: boolean;
  hasError?: boolean;
}

const SearchBar: React.FC<SearchBarProps> = ({ 
  onSearch, 
  isCompact = false, 
  isLoading = false,
  hasError = false
}) => {
  const [query, setQuery] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query.trim());
    }
  };

  return (
    <form 
      onSubmit={handleSubmit} 
      className={`
        relative transition-all duration-500 ease-in-out
        ${isCompact ? 'w-full md:w-80' : 'w-full max-w-lg mx-auto transform hover:scale-[1.02]'}
        ${hasError ? 'animate-shake' : ''}
      `}
    >
      <div className={`
        relative flex items-center
        bg-white/10 backdrop-blur-md border
        ${hasError ? 'border-red-400/50 bg-red-900/10' : 'border-white/20 hover:border-white/40 focus-within:border-white/60'}
        rounded-full overflow-hidden transition-colors
        ${isCompact ? 'h-10' : 'h-14 shadow-2xl'}
      `}>
        <div className={`pl-4 ${isCompact ? 'text-white/50' : 'text-white/70'}`}>
          <Search size={isCompact ? 18 : 24} />
        </div>
        
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Enter city name..."
          disabled={isLoading}
          className={`
            w-full bg-transparent border-none outline-none text-white placeholder-white/40
            ${isCompact ? 'px-3 text-sm' : 'px-4 text-lg'}
          `}
        />
        
        {isLoading && (
          <div className="pr-4">
             <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
          </div>
        )}
      </div>
      
      {!isCompact && hasError && (
        <div className="absolute top-full mt-2 w-full text-center text-red-200 text-sm font-medium animate-fade-in">
          City not found, please try again.
        </div>
      )}
    </form>
  );
};

export default SearchBar;