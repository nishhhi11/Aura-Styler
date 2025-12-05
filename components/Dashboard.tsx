

import React from 'react';
import { 
  Sparkles, Smile, GraduationCap, Flame, AlertTriangle, 
  Wallet, TrendingUp, Camera, User, Droplets
} from 'lucide-react';
import { UserProfile } from '../types';

interface DashboardProps {
  profile: UserProfile;
  onSelectFeature: (feature: string) => void;
  onEditProfile: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ profile, onSelectFeature, onEditProfile }) => {
  const features = [
    {
      id: 'full_report',
      title: 'Full Style Report',
      desc: 'Complete analysis & rotation.',
      icon: <Sparkles className="w-6 h-6 text-white" />,
      color: 'bg-[#C8A2FF]',
      lightColor: 'bg-[#F3E8FF]',
      border: 'hover:border-[#C8A2FF]'
    },
    {
      id: 'mood',
      title: 'Mood Mirror',
      desc: 'Style based on emotion.',
      icon: <Smile className="w-6 h-6 text-white" />,
      color: 'bg-[#A8F0D0]',
      lightColor: 'bg-[#E6FFFA]',
      border: 'hover:border-[#A8F0D0]'
    },
    {
      id: 'skincare',
      title: 'Skincare Coach',
      desc: 'Glow up your skin routine.',
      icon: <Droplets className="w-6 h-6 text-white" />,
      color: 'bg-[#4FD1C5]',
      lightColor: 'bg-[#E6FFFA]',
      border: 'hover:border-[#4FD1C5]'
    },
    {
      id: 'approval',
      title: 'Teacher Approved',
      desc: 'School/Uni safe outfits.',
      icon: <GraduationCap className="w-6 h-6 text-white" />,
      color: 'bg-[#F6E05E]',
      lightColor: 'bg-[#FFFFF0]',
      border: 'hover:border-[#F6E05E]'
    },
    {
      id: 'roast',
      title: 'AI Roast Mode',
      desc: 'Funny fashion critique.',
      icon: <Flame className="w-6 h-6 text-white" />,
      color: 'bg-[#FFB7A5]',
      lightColor: 'bg-[#FFF5F5]',
      border: 'hover:border-[#FFB7A5]'
    },
    {
      id: 'cringe',
      title: 'Anti-Cringe',
      desc: 'Avoid fashion disasters.',
      icon: <AlertTriangle className="w-6 h-6 text-white" />,
      color: 'bg-[#FC8181]',
      lightColor: 'bg-[#FFF5F5]',
      border: 'hover:border-[#FC8181]'
    },
    {
      id: 'budget',
      title: 'Budget Stylist',
      desc: 'Look rich for less.',
      icon: <Wallet className="w-6 h-6 text-white" />,
      color: 'bg-[#68D391]',
      lightColor: 'bg-[#F0FFF4]',
      border: 'hover:border-[#68D391]'
    },
    {
      id: 'glowup',
      title: '30-Day Glow Up',
      desc: 'Your evolution roadmap.',
      icon: <TrendingUp className="w-6 h-6 text-white" />,
      color: 'bg-[#D6BCFA]',
      lightColor: 'bg-[#FAF5FF]',
      border: 'hover:border-[#D6BCFA]'
    },
    {
      id: 'social',
      title: 'Social Analyzer',
      desc: 'Perfect for the gram.',
      icon: <Camera className="w-6 h-6 text-white" />,
      color: 'bg-[#F687B3]',
      lightColor: 'bg-[#FFF5F7]',
      border: 'hover:border-[#F687B3]'
    },
  ];

  return (
    <div className="max-w-6xl mx-auto px-6 py-10 pb-20 animate-fade-in">
      <div className="flex justify-between items-center mb-12">
        <div>
           <h1 className="text-4xl font-display font-black text-[#2A2A2A] tracking-tight mb-2">Style Hub</h1>
           <p className="text-gray-500 font-medium">Hello, {profile.name || profile.gender}. Ready to elevate your look?</p>
        </div>
        <button 
          onClick={onEditProfile} 
          className="bg-white px-5 py-3 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-all flex items-center gap-2 text-sm font-bold text-gray-600 hover:text-[#C8A2FF]"
        >
          <User className="w-4 h-4" /> Edit Profile
        </button>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((feat) => (
          <button
            key={feat.id}
            onClick={() => onSelectFeature(feat.id)}
            className={`group relative p-6 rounded-[2rem] bg-white border-2 border-transparent ${feat.border} transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(0,0,0,0.05)] text-left flex flex-col h-full overflow-hidden`}
          >
            {/* Background Decor */}
            <div className={`absolute top-0 right-0 w-24 h-24 rounded-bl-[4rem] opacity-20 transition-all group-hover:scale-150 ${feat.lightColor.replace('bg-', 'bg-')}`} style={{ background: 'currentColor' }} />
            
            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 ${feat.color} shadow-md group-hover:scale-110 transition-transform`}>
              {feat.icon}
            </div>
            
            <h3 className="text-lg font-display font-bold text-gray-800 mb-2 leading-tight">{feat.title}</h3>
            <p className="text-gray-400 text-sm font-medium">{feat.desc}</p>
          </button>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
