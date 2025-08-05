import React from 'react';

const NivyLogo: React.FC = () => {
  return (
    <div className="flex items-center justify-center gap-3 mb-8">
      {/* Custom asterisk logo */}
      <div className="relative w-6 h-6">
        <svg viewBox="0 0 24 24" className="w-full h-full">
          {/* Horizontal line */}
          <line
            x1="4" y1="12" x2="20" y2="12"
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
            className="drop-shadow-lg animate-pulse"
            style={{
              filter: 'drop-shadow(0 0 8px rgba(255, 255, 255, 0.8))'
            }}
          />
          {/* Vertical line */}
          <line
            x1="12" y1="4" x2="12" y2="20"
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
            className="drop-shadow-lg animate-pulse"
            style={{
              filter: 'drop-shadow(0 0 8px rgba(255, 255, 255, 0.8))',
              animationDelay: '0.5s'
            }}
          />
          {/* Diagonal line 1 (25% shorter) */}
          <line
            x1="6" y1="6" x2="18" y2="18"
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
            className="drop-shadow-lg animate-pulse"
            style={{
              filter: 'drop-shadow(0 0 8px rgba(255, 255, 255, 0.8))',
              animationDelay: '1s'
            }}
          />
          {/* Diagonal line 2 (25% shorter) */}
          <line
            x1="18" y1="6" x2="6" y2="18"
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
            className="drop-shadow-lg animate-pulse"
            style={{
              filter: 'drop-shadow(0 0 8px rgba(255, 255, 255, 0.8))',
              animationDelay: '1.5s'
            }}
          />
        </svg>
      </div>
      <h1 className="text-6xl font-light text-white tracking-tight">Nivy</h1>
    </div>
  );
};

export default NivyLogo;