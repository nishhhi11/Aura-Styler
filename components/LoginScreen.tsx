import React, { useState } from 'react';
import { Sparkles, ArrowRight, Lock, Mail, User } from 'lucide-react';

interface LoginScreenProps {
  onLogin: (name: string) => void;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && password && name) {
      onLogin(name);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[90vh] px-6 relative">
      {/* Decorative Elements */}
      <div className="absolute top-20 right-10 opacity-20 transform rotate-12">
        <Sparkles className="w-24 h-24 text-[#C8A2FF]" />
      </div>
      
      <div className="w-full max-w-md glass-card p-10 rounded-[2.5rem] shadow-2xl animate-fade-in-up">
        <div className="flex justify-center mb-6">
          <div className="bg-gradient-to-tr from-[#C8A2FF] to-[#A8F0D0] p-4 rounded-2xl shadow-lg transform -rotate-6">
            <Sparkles className="w-8 h-8 text-white" />
          </div>
        </div>
        
        <h1 className="text-4xl font-display font-black text-center mb-1 text-gradient">
          AuraStyler
        </h1>
        <p className="text-center text-gray-500 mb-10 font-medium">
          Level Up Your Aura ✨
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="relative group">
            <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-[#C8A2FF] transition-colors" />
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full pl-12 pr-4 py-4 rounded-2xl bg-[#1E1E26] border border-gray-700 text-white shadow-sm focus:border-[#C8A2FF] focus:ring-2 focus:ring-[#C8A2FF]/20 outline-none transition-all placeholder:text-gray-500 font-medium"
              placeholder="Your Name"
            />
          </div>
          <div className="relative group">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-[#C8A2FF] transition-colors" />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full pl-12 pr-4 py-4 rounded-2xl bg-[#1E1E26] border border-gray-700 text-white shadow-sm focus:border-[#C8A2FF] focus:ring-2 focus:ring-[#C8A2FF]/20 outline-none transition-all placeholder:text-gray-500 font-medium"
              placeholder="hello@style.com"
            />
          </div>
          <div className="relative group">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-[#C8A2FF] transition-colors" />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full pl-12 pr-4 py-4 rounded-2xl bg-[#1E1E26] border border-gray-700 text-white shadow-sm focus:border-[#C8A2FF] focus:ring-2 focus:ring-[#C8A2FF]/20 outline-none transition-all placeholder:text-gray-500 font-medium"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            className="w-full pastel-gradient text-white font-bold py-4 rounded-2xl transition-all flex items-center justify-center gap-2 group shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] mt-4 text-lg tracking-wide"
          >
            Login
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </form>
        
        <div className="mt-8 text-center text-sm text-gray-400">
          Join the aesthetic revolution
        </div>
      </div>
    </div>
  );
};

export default LoginScreen;