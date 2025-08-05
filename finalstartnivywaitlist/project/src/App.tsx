import React from 'react';
import StarField from './components/StarField';
import NivyLogo from './components/NivyLogo';
import WaitlistForm from './components/WaitlistForm';
import AnimatedText from './components/AnimatedText';

function App() {
  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Enhanced gradient background with purple glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-950 via-purple-950 to-black">
        {/* Purple glow overlay */}
        <div className="absolute inset-0 bg-gradient-radial from-purple-900/30 via-purple-950/20 to-transparent opacity-60" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-1/3 right-1/3 w-80 h-80 bg-indigo-600/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '3s' }} />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-700/5 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '1.5s' }} />
      </div>
      
      {/* Star field animation */}
      <StarField />
      
      {/* Main content */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-6">
        <div className="text-center max-w-4xl mx-auto">
          {/* Logo */}
          <NivyLogo />
          
          {/* Main heading */}
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-light text-white/90 mb-4 leading-relaxed">
            Experience the tomorrow of commerce today — built for
          </h2>
          
          {/* Highlighted word */}
          <AnimatedText />
          
          {/* Waitlist form */}
          <WaitlistForm />
        </div>
      </div>
      
      {/* Subtle overlay for depth */}
      <div className="absolute inset-0 bg-black/20 pointer-events-none" />
    </div>
  );
}

export default App;