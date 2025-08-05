import React from 'react';

interface Star {
  id: number;
  x: number;
  y: number;
  size: number;
  opacity: number;
  twinkleDelay: number;
  speed: number;
}

const StarField: React.FC = () => {
  // Generate stars with varied speeds for more natural movement
  const generateStars = (count: number, offset: number = 0): Star[] => {
    return Array.from({ length: count }, (_, i) => ({
      id: i + offset,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2.5 + 0.5,
      opacity: Math.random() * 0.7 + 0.3,
      twinkleDelay: Math.random() * 6,
      speed: Math.random() * 0.5 + 0.5
    }));
  };

  // Create multiple layers of stars for seamless animation
  const starLayer1 = generateStars(80, 0);
  const starLayer2 = generateStars(80, 100);
  const starLayer3 = generateStars(80, 200);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      {/* Layer 1 - Slow moving stars */}
      <div className="absolute inset-0 animate-drift-1">
        {starLayer1.map((star) => (
          <div
            key={star.id}
            className="absolute rounded-full bg-white animate-twinkle-continuous"
            style={{
              left: `${star.x}%`,
              top: `${star.y}%`,
              width: `${star.size}px`,
              height: `${star.size}px`,
              opacity: star.opacity,
              animationDelay: `${star.twinkleDelay}s`,
              boxShadow: `0 0 ${star.size * 3}px rgba(255, 255, 255, 0.6), 0 0 ${star.size * 6}px rgba(147, 51, 234, 0.3)`
            }}
          />
        ))}
      </div>
      
      {/* Layer 2 - Medium speed stars */}
      <div className="absolute inset-0 animate-drift-2">
        {starLayer2.map((star) => (
          <div
            key={star.id}
            className="absolute rounded-full bg-white animate-twinkle-continuous"
            style={{
              left: `${star.x}%`,
              top: `${star.y}%`,
              width: `${star.size}px`,
              height: `${star.size}px`,
              opacity: star.opacity * 0.8,
              animationDelay: `${star.twinkleDelay}s`,
              boxShadow: `0 0 ${star.size * 3}px rgba(255, 255, 255, 0.5), 0 0 ${star.size * 6}px rgba(147, 51, 234, 0.2)`
            }}
          />
        ))}
      </div>
      
      {/* Layer 3 - Fast moving stars */}
      <div className="absolute inset-0 animate-drift-3">
        {starLayer3.map((star) => (
          <div
            key={star.id}
            className="absolute rounded-full bg-white animate-twinkle-continuous"
            style={{
              left: `${star.x}%`,
              top: `${star.y}%`,
              width: `${star.size}px`,
              height: `${star.size}px`,
              opacity: star.opacity * 0.6,
              animationDelay: `${star.twinkleDelay}s`,
              boxShadow: `0 0 ${star.size * 2}px rgba(255, 255, 255, 0.4), 0 0 ${star.size * 4}px rgba(147, 51, 234, 0.15)`
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default StarField;