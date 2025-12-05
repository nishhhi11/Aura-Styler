import React, { useState } from 'react';
import { Ruler, Weight, Palette, Scissors, Eye, ArrowRight, ArrowLeft } from 'lucide-react';
import { UserProfile, SkinTone, HairLength, HairColor, EyeColor } from '../types';

interface DetailsFormProps {
  initialData: Partial<UserProfile>;
  onSubmit: (details: Partial<UserProfile>) => void;
  onBack: () => void;
}

const DetailsForm: React.FC<DetailsFormProps> = ({ initialData, onSubmit, onBack }) => {
  const [height, setHeight] = useState(initialData.height || '');
  const [weight, setWeight] = useState(initialData.weight || '');
  const [skinTone, setSkinTone] = useState<SkinTone | ''>(initialData.skinTone || '');
  const [hairColor, setHairColor] = useState<HairColor | ''>(initialData.hairColor || '');
  const [hairLength, setHairLength] = useState<HairLength | ''>(initialData.hairLength || '');
  const [eyeColor, setEyeColor] = useState<EyeColor | ''>(initialData.eyeColor || '');

  const skinTones: { value: SkinTone; color: string }[] = [
    { value: 'Fair', color: '#FFF5EB' },
    { value: 'Light', color: '#FFDFC4' },
    { value: 'Medium', color: '#E0AC69' },
    { value: 'Olive', color: '#C68642' },
    { value: 'Tan', color: '#8D5524' },
    { value: 'Dark', color: '#583E2A' },
    { value: 'Deep', color: '#3B2219' },
  ];

  const hairColors: HairColor[] = ['Black', 'Brown', 'Blonde', 'Red', 'Gray', 'White', 'Colorful'];
  const hairLengths: HairLength[] = ['Bald', 'Short', 'Medium', 'Long'];
  const eyeColors: EyeColor[] = ['Brown', 'Blue', 'Green', 'Hazel', 'Gray', 'Amber'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      height,
      weight,
      skinTone: skinTone as SkinTone,
      hairColor: hairColor as HairColor,
      hairLength: hairLength as HairLength,
      eyeColor: eyeColor as EyeColor,
    });
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[90vh] px-6 max-w-4xl mx-auto py-10 animate-fade-in-up">
      <div className="w-full glass-card p-10 rounded-[3rem] shadow-xl bg-white/70">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-display font-bold text-[#2A2A2A] mb-2">Complete Your Profile</h2>
          <p className="text-gray-500 font-medium">Refining the details for the perfect look</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-10">
          {/* Measurements */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <label className="flex items-center gap-2 text-sm font-bold uppercase text-gray-400 mb-4 tracking-wider">
                <Ruler className="w-4 h-4 text-[#C8A2FF]" /> Height
              </label>
              <input
                type="text"
                value={height}
                onChange={(e) => setHeight(e.target.value)}
                placeholder="e.g. 5'9 or 175cm"
                className="w-full px-6 py-4 rounded-2xl bg-gray-50 border border-gray-100 text-gray-800 focus:border-[#C8A2FF] focus:ring-2 focus:ring-[#C8A2FF]/20 outline-none transition-all placeholder:text-gray-300 font-medium shadow-sm"
              />
            </div>
            <div>
              <label className="flex items-center gap-2 text-sm font-bold uppercase text-gray-400 mb-4 tracking-wider">
                <Weight className="w-4 h-4 text-[#C8A2FF]" /> Weight (Optional)
              </label>
              <input
                type="text"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                placeholder="e.g. 150lbs or 70kg"
                className="w-full px-6 py-4 rounded-2xl bg-gray-50 border border-gray-100 text-gray-800 focus:border-[#C8A2FF] focus:ring-2 focus:ring-[#C8A2FF]/20 outline-none transition-all placeholder:text-gray-300 font-medium shadow-sm"
              />
            </div>
          </div>

          {/* Skin Tone */}
          <div>
            <label className="flex items-center gap-2 text-sm font-bold uppercase text-gray-400 mb-4 tracking-wider">
              <Palette className="w-4 h-4 text-[#FFB7A5]" /> Skin Tone
            </label>
            <div className="grid grid-cols-4 md:grid-cols-7 gap-4">
              {skinTones.map((tone) => (
                <button
                  key={tone.value}
                  type="button"
                  onClick={() => setSkinTone(tone.value)}
                  className={`flex flex-col items-center gap-3 p-3 rounded-2xl transition-all border-2 ${
                    skinTone === tone.value 
                      ? 'border-[#C8A2FF] bg-white shadow-md transform scale-105' 
                      : 'border-transparent hover:bg-white hover:shadow-sm'
                  }`}
                >
                  <div
                    className="w-10 h-10 rounded-full shadow-inner ring-2 ring-white"
                    style={{ backgroundColor: tone.color }}
                  />
                  <span className={`text-[10px] font-bold uppercase ${skinTone === tone.value ? 'text-[#C8A2FF]' : 'text-gray-400'}`}>
                    {tone.value}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Hair */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
             <div>
                <label className="flex items-center gap-2 text-sm font-bold uppercase text-gray-400 mb-4 tracking-wider">
                  <Scissors className="w-4 h-4 text-[#A8F0D0]" /> Hair Color
                </label>
                <div className="flex flex-wrap gap-3">
                  {hairColors.map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setHairColor(c)}
                      className={`px-4 py-2 text-sm rounded-xl border transition-all font-semibold ${
                        hairColor === c 
                          ? 'bg-[#A8F0D0] text-[#2A6B53] border-[#A8F0D0] shadow-md' 
                          : 'bg-white border-gray-100 text-gray-500 hover:border-[#A8F0D0] hover:text-[#2A6B53]'
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
             </div>
             <div>
                <label className="flex items-center gap-2 text-sm font-bold uppercase text-gray-400 mb-4 tracking-wider">
                  <Scissors className="w-4 h-4 text-[#A8F0D0]" /> Hair Length
                </label>
                <div className="flex flex-wrap gap-3">
                  {hairLengths.map((l) => (
                    <button
                      key={l}
                      type="button"
                      onClick={() => setHairLength(l)}
                      className={`px-4 py-2 text-sm rounded-xl border transition-all font-semibold ${
                        hairLength === l
                          ? 'bg-[#A8F0D0] text-[#2A6B53] border-[#A8F0D0] shadow-md' 
                          : 'bg-white border-gray-100 text-gray-500 hover:border-[#A8F0D0] hover:text-[#2A6B53]'
                      }`}
                    >
                      {l}
                    </button>
                  ))}
                </div>
             </div>
          </div>

          {/* Eye Color */}
          <div>
            <label className="flex items-center gap-2 text-sm font-bold uppercase text-gray-400 mb-4 tracking-wider">
              <Eye className="w-4 h-4 text-[#C8A2FF]" /> Eye Color
            </label>
            <div className="flex flex-wrap gap-3">
              {eyeColors.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setEyeColor(c)}
                  className={`px-4 py-2 text-sm rounded-xl border transition-all font-semibold ${
                    eyeColor === c
                      ? 'bg-[#C8A2FF] text-white border-[#C8A2FF] shadow-md' 
                      : 'bg-white border-gray-100 text-gray-500 hover:border-[#C8A2FF] hover:text-[#C8A2FF]'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div className="flex gap-4 pt-6">
             <button
              type="button"
              onClick={onBack}
              className="px-8 py-4 rounded-2xl text-gray-500 font-bold hover:bg-gray-100 transition-colors flex items-center gap-2"
            >
              <ArrowLeft className="w-5 h-5" /> Back
            </button>
            <button
              type="submit"
              className="flex-1 pastel-gradient text-white font-bold py-4 rounded-2xl transition-all flex items-center justify-center gap-2 group shadow-lg hover:shadow-[0_10px_20px_rgba(200,162,255,0.4)] hover:-translate-y-1 text-lg tracking-wide"
            >
              Generate Style
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default DetailsForm;