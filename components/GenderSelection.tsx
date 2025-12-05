import React from 'react';
import { User, UserCheck, Users, Check } from 'lucide-react';
import { Gender } from '../types';

interface GenderSelectionProps {
  onSelect: (gender: Gender) => void;
}

const GenderSelection: React.FC<GenderSelectionProps> = ({ onSelect }) => {
  const options: { value: Gender; icon: React.ReactNode; label: string; color: string; border: string }[] = [
    { 
      value: 'Male', 
      icon: <User className="w-10 h-10" />, 
      label: 'Male',
      color: 'bg-blue-50 text-blue-400',
      border: 'hover:border-blue-200'
    },
    { 
      value: 'Female', 
      icon: <UserCheck className="w-10 h-10" />, 
      label: 'Female',
      color: 'bg-pink-50 text-pink-400',
      border: 'hover:border-pink-200'
    },
    { 
      value: 'Unisex', 
      icon: <Users className="w-10 h-10" />, 
      label: 'Unisex',
      color: 'bg-purple-50 text-purple-400',
      border: 'hover:border-purple-200'
    },
  ];

  return (
    <div className="flex flex-col items-center justify-center min-h-[90vh] px-6 max-w-4xl mx-auto animate-fade-in">
      <h2 className="text-3xl font-display font-bold text-center text-[#2A2A2A] mb-3">
        Select Your Gender
      </h2>
      <p className="text-gray-500 text-center mb-12 font-medium">
        To personalize your styling experience
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
        {options.map((opt) => (
          <button
            key={opt.value}
            onClick={() => onSelect(opt.value)}
            className={`relative glass-card p-10 rounded-[2rem] flex flex-col items-center gap-6 transition-all duration-300 group border-2 border-transparent ${opt.border} hover:shadow-xl hover:-translate-y-2 bg-white/80`}
          >
            <div className={`p-6 rounded-full ${opt.color} transition-transform duration-300 group-hover:scale-110`}>
              {opt.icon}
            </div>
            <span className="font-display font-bold text-xl text-gray-700">
              {opt.label}
            </span>
            
            {/* Hover overlay checkmark */}
            <div className="absolute inset-0 bg-[#C8A2FF]/10 rounded-[2rem] opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-[1px]">
              <div className="bg-white p-3 rounded-full shadow-md transform scale-0 group-hover:scale-100 transition-transform">
                <Check className="w-6 h-6 text-[#C8A2FF]" />
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default GenderSelection;