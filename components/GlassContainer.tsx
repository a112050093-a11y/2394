import React from 'react';

interface GlassContainerProps {
  children: React.ReactNode;
  className?: string;
  intensity?: 'low' | 'medium' | 'high';
}

const GlassContainer: React.FC<GlassContainerProps> = ({ 
  children, 
  className = '', 
  intensity = 'medium' 
}) => {
  const intensityClasses = {
    low: 'bg-white/5 backdrop-blur-sm border-white/10',
    medium: 'bg-white/10 backdrop-blur-md border-white/20',
    high: 'bg-white/20 backdrop-blur-lg border-white/30',
  };

  return (
    <div className={`
      rounded-3xl border shadow-lg 
      ${intensityClasses[intensity]} 
      text-white 
      transition-all duration-300
      ${className}
    `}>
      {children}
    </div>
  );
};

export default GlassContainer;