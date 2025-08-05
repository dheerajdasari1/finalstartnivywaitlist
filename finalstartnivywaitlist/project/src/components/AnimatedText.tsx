import React, { useState, useEffect } from 'react';

const AnimatedText: React.FC = () => {
  const words = ['Personalization', 'Discovery', 'Collaboration', 'Automation'];
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsVisible(false);
      
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % words.length);
        setIsVisible(true);
      }, 300); // Half of transition duration
      
    }, 3000); // Change word every 3 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative h-16 flex items-center justify-center mb-16">
      <div 
        className={`text-3xl md:text-4xl lg:text-5xl font-medium text-transparent bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text transition-all duration-300 ${
          isVisible ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-2'
        }`}
      >
        {words[currentIndex]}
      </div>
    </div>
  );
};

export default AnimatedText;