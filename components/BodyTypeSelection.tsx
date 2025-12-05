import React from 'react';
import { Ruler, Dumbbell, Activity, User, Star } from 'lucide-react';
import { BodyType, Gender } from '../types';

interface BodyTypeSelectionProps {
  gender: Gender;
  onSelect: (bodyType: BodyType) => void;
}

const BodyTypeSelection: React.FC<BodyTypeSelectionProps> = ({ gender, onSelect }) => {
  const allTypes: { value: BodyType; icon: React.ReactNode; desc: string }[] = [
    { value: 'Tall', icon: <Ruler className="w-8 h-8" />, desc: 'Above average height' },
    { value: 'Short', icon: <Ruler className="w-8 h-8 rotate-90" />, desc: 'Petite / Compact' },
    { value: 'Average', icon: <User className="w-8 h-8" />, desc: 'Proportionate' },
    { value: 'Skinny', icon: <User className="w-8 h-8 scale-x-75" />, desc: 'Lean frame' },
    { value: 'Athletic', icon: <Activity className="w-8 h-8" />, desc: 'Sporty build' },
    { value: 'Muscular', icon: <Dumbbell className="w-8 h-8" />, desc: 'Defined muscles' },
    { value: 'Curvy', icon: <Star className="w-8 h-8" />, desc: 'Fuller figure' },
  ];

  const filteredTypes = allTypes.filter(t => {
    if (gender === 'Male' && t.value === 'Curvy') return false;
    return true;
  });

  return (
    <div className="flex flex-col items-center justify-center min-h-[90vh] px-6 max-w-5xl mx-auto py-10 animate-fade-in">
      <h2 className="text-3xl font-display font-bold text-center text-[#2A2A2A] mb-3">
        Choose Your Body Type
      </h2>
      <p className="text-gray-500 text-center mb-10 font-medium">
        Helping us curate the perfect fit for you
      </p>

      {/* Horizontal Scroll / Flex Wrap Container */}
      <div className="flex flex-wrap justify-center gap-6 w-full">
        {filteredTypes.map((type) => (
          <button
            key={type.value}
            onClick={() => onSelect(type.value)}
            className="relative w-40 h-52 glass-card rounded-[2rem] flex flex-col items-center justify-center gap-4 transition-all duration-300 group border-2 border-transparent hover:border-[#C8A2FF] hover:shadow-[0_0_20px_rgba(200,162,255,0.4)] hover:-translate-y-2 bg-white"
          >
            <div className="bg-gray-50 p-4 rounded-2xl text-gray-400 group-hover:bg-[#C8A2FF] group-hover:text-white transition-colors duration-300 shadow-sm">
              {type.icon}
            </div>
            <div className="text-center px-2">
              <span className="block font-display font-bold text-gray-800 text-lg group-hover:text-[#9F7AEA]">{type.value}</span>
              <span className="text-[10px] text-gray-400 font-medium uppercase tracking-wide mt-1">{type.desc}</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default BodyTypeSelection;