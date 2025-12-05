import React from 'react';
import { Loader2 } from 'lucide-react';

const LoadingScreen: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] px-6 text-center relative overflow-hidden rounded-[3rem] w-full">
      {/* Dynamic Background Animation */}
      <div 
        className="absolute inset-0 z-0 opacity-30"
        style={{
          background: 'linear-gradient(-45deg, #C8A2FF, #A8F0D0, #FFB7A5, #D6BCFA)',
          backgroundSize: '400% 400%',
          animation: 'gradientBG 15s ease infinite'
        }}
      />
      
      {/* Inline Keyframes for specific gradient animation */}
      <style>
        {`
          @keyframes gradientBG {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }
        `}
      </style>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center">
        <div className="relative mb-8">
            {/* Glowing blur behind the loader */}
            <div className="absolute inset-0 bg-gradient-to-tr from-[#C8A2FF] to-[#A8F0D0] rounded-full blur-2xl opacity-60 animate-pulse"></div>
            <div className="bg-white/80 p-6 rounded-full shadow-2xl border border-white/50 relative z-10 backdrop-blur-md">
                <Loader2 className="w-12 h-12 text-[#C8A2FF] animate-spin" />
            </div>
        </div>
        
        <h2 className="text-4xl font-display font-black text-transparent bg-clip-text bg-gradient-to-r from-[#C8A2FF] to-[#2A2A2A] mb-3 tracking-tight animate-pulse">
          Designing...
        </h2>
        <p className="text-gray-500 max-w-xs mx-auto text-lg font-medium">
          Curating the perfect look for you.
        </p>
      </div>
    </div>
  );
};

export default LoadingScreen;