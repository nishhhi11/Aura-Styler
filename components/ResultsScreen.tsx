import React, { useEffect, useState } from 'react';
import { UserProfile, StylistResponse, OutfitItem } from '../types';
import { getStyleAdvice, generateOutfitImage } from '../services/gemini';
import LoadingScreen from './LoadingScreen';
import { 
  Shirt, Briefcase, Scissors, Footprints, 
  Palette, Lightbulb, ShoppingBag, ArrowLeft, RotateCcw,
  Sparkles, Loader2, LayoutGrid, Star
} from 'lucide-react';

interface ResultsScreenProps {
  profile: UserProfile;
  onReset: () => void;
}

const OutfitVisualizer: React.FC<{ 
  outfit: OutfitItem; 
  profile: UserProfile;
  className?: string;
}> = ({ outfit, profile, className = "" }) => {
  const [image, setImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);
    setError(false);
    try {
      const desc = `${outfit.top} paired with ${outfit.bottom}, ${outfit.layer ? `layered with ${outfit.layer},` : ''} ${outfit.shoes}, and ${outfit.accessories}. Theme: ${outfit.colorPalette}`;
      const img = await generateOutfitImage(desc, profile);
      setImage(img);
    } catch (e) {
      console.error(e);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  if (image) {
    return (
      <div className={`relative overflow-hidden rounded-2xl shadow-md ${className}`}>
        <img src={image} alt="Outfit visualization" className="w-full h-full object-cover animate-fade-in" />
        <div className="absolute top-3 right-3 bg-white/80 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-[#C8A2FF] shadow-sm flex items-center gap-1">
          <Sparkles className="w-3 h-3" /> AI Look
        </div>
      </div>
    );
  }

  return (
    <div className={`relative bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200 flex flex-col items-center justify-center text-center p-4 transition-all hover:border-[#C8A2FF] group ${className}`}>
      {loading ? (
        <>
          <Loader2 className="w-8 h-8 text-[#C8A2FF] animate-spin mb-2" />
          <p className="text-xs font-bold text-[#C8A2FF] uppercase tracking-wide">Sketching...</p>
        </>
      ) : error ? (
        <button onClick={handleGenerate} className="flex flex-col items-center gap-2 w-full h-full justify-center text-red-400">
           <span className="text-xs font-bold">Try Again</span>
        </button>
      ) : (
        <button 
          onClick={handleGenerate} 
          className="flex flex-col items-center gap-2 w-full h-full justify-center group-hover:scale-105 transition-transform"
        >
          <div className="bg-white p-3 rounded-full text-gray-400 shadow-sm group-hover:text-[#C8A2FF] group-hover:shadow-md transition-all">
            <Sparkles className="w-5 h-5" />
          </div>
          <span className="text-sm font-bold text-gray-400 group-hover:text-[#C8A2FF]">Visualize</span>
        </button>
      )}
    </div>
  );
};

const ResultsScreen: React.FC<ResultsScreenProps> = ({ profile, onReset }) => {
  const [data, setData] = useState<StylistResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    const fetchData = async () => {
      try {
        const result = await getStyleAdvice(profile);
        if (mounted) {
          setData(result);
          setLoading(false);
        }
      } catch (err) {
        if (mounted) {
          setError("Failed to generate style advice. Check your connection.");
          setLoading(false);
        }
      }
    };
    fetchData();
    return () => { mounted = false; };
  }, [profile]);

  if (loading) return <LoadingScreen />;

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] px-6 text-center">
        <p className="text-red-400 font-semibold mb-4">{error}</p>
        <button onClick={onReset} className="text-[#C8A2FF] font-bold underline">Try Again</button>
      </div>
    );
  }

  if (!data) return null;

  const SectionHeader = ({ title, subtitle }: { title: string, subtitle: string }) => (
    <div className="text-center mb-10 mt-16">
      <h3 className="text-3xl font-display font-black text-[#2A2A2A] mb-2">{title}</h3>
      <div className="w-16 h-1 bg-[#C8A2FF] mx-auto rounded-full mb-3"></div>
      <p className="text-gray-400 font-medium uppercase tracking-widest text-xs">{subtitle}</p>
    </div>
  );

  return (
    <div className="max-w-6xl mx-auto px-6 py-10 pb-20 animate-fade-in bg-white/50 rounded-[3rem] shadow-xl my-10 border border-white">
      {/* Magazine Header */}
      <div className="flex justify-between items-center mb-16 border-b border-gray-100 pb-6">
        <div>
          <button onClick={onReset} className="text-gray-400 hover:text-[#C8A2FF] flex items-center gap-2 text-sm font-bold mb-4 transition-colors">
            <LayoutGrid className="w-4 h-4" /> Dashboard
          </button>
          <h1 className="text-5xl font-display font-black text-[#2A2A2A] tracking-tighter mb-2">THE EDIT</h1>
          <p className="text-gray-500 font-medium flex items-center gap-2">
            <Star className="w-4 h-4 text-[#FFB7A5] fill-[#FFB7A5]" />
            Curated exclusively for you
          </p>
        </div>
        <div className="hidden md:block text-right">
           <p className="text-xs font-bold text-gray-300 uppercase tracking-widest mb-1">Issue #01</p>
           <p className="text-lg font-bold text-[#C8A2FF]">{new Date().toLocaleDateString()}</p>
        </div>
      </div>

      {/* Casual Outfits - Pastel Cards */}
      <SectionHeader title="Everyday Essentials" subtitle="Casual Collection" />
      <div className="grid gap-8 md:grid-cols-3">
        {data.casualOutfits.map((outfit, idx) => (
          <div key={idx} className={`rounded-[2rem] p-6 transition-all hover:-translate-y-2 hover:shadow-xl ${idx === 1 ? 'bg-[#F0FFF4]' : idx === 2 ? 'bg-[#FFF5F5]' : 'bg-[#F3E8FF]'}`}>
            <div className="flex justify-between items-center mb-4">
               <span className="font-display font-bold text-gray-800 text-lg">Look {idx + 1}</span>
               <div className="bg-white/50 p-2 rounded-full">
                 <Shirt className="w-4 h-4 text-gray-600" />
               </div>
            </div>
            
            <OutfitVisualizer outfit={outfit} profile={profile} className="w-full aspect-[3/4] mb-6 bg-white shadow-sm" />

            <div className="space-y-3">
              <div className="bg-white/60 p-4 rounded-xl">
                 <p className="text-gray-800 font-medium text-sm leading-relaxed">{outfit.top} + {outfit.bottom}</p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                  <div className="bg-white/60 p-3 rounded-xl">
                     <span className="text-[10px] text-gray-400 font-bold uppercase block mb-1">Shoes</span>
                     <p className="text-gray-700 text-xs font-semibold">{outfit.shoes}</p>
                  </div>
                  <div className="bg-white/60 p-3 rounded-xl">
                     <span className="text-[10px] text-gray-400 font-bold uppercase block mb-1">Accs</span>
                     <p className="text-gray-700 text-xs font-semibold">{outfit.accessories}</p>
                  </div>
              </div>
            </div>
            <p className="mt-4 text-xs text-gray-500 italic text-center">"{outfit.reason}"</p>
          </div>
        ))}
      </div>

      {/* Formal Outfits - Elegant Blocks */}
      <SectionHeader title="Formal & Sharp" subtitle="Elevated Attire" />
      <div className="space-y-8">
        {data.formalOutfits.map((outfit, idx) => (
          <div key={idx} className="bg-white border border-gray-100 p-8 rounded-[2rem] shadow-sm hover:shadow-lg transition-all flex flex-col md:flex-row gap-8 items-center">
             <div className="md:w-1/3 w-full">
                 <OutfitVisualizer outfit={outfit} profile={profile} className="w-full aspect-[3/4] rounded-2xl shadow-md" />
             </div>

             <div className="md:w-2/3 flex flex-col justify-center">
                <div className="mb-6">
                   <span className="text-[#C8A2FF] font-bold text-xs uppercase tracking-widest mb-2 block">Option {idx + 1}</span>
                   <h4 className="font-display font-bold text-3xl text-gray-800 mb-4 leading-tight">{outfit.top} <span className="text-gray-300">&</span> {outfit.bottom}</h4>
                   <p className="text-gray-500 font-medium"><span className="text-[#FFB7A5]">Palette:</span> {outfit.colorPalette}</p>
                </div>
                
                <div className="flex flex-wrap gap-4 mb-6">
                    <span className="px-4 py-2 bg-gray-50 rounded-full text-sm font-semibold text-gray-600 border border-gray-100">{outfit.shoes}</span>
                    <span className="px-4 py-2 bg-gray-50 rounded-full text-sm font-semibold text-gray-600 border border-gray-100">{outfit.accessories}</span>
                </div>
                
                <div className="pl-4 border-l-4 border-[#A8F0D0]">
                  <p className="text-gray-400 text-sm italic">"{outfit.reason}"</p>
                </div>
             </div>
          </div>
        ))}
      </div>

      {/* Hair & Shoes */}
      <div className="grid md:grid-cols-2 gap-10 mt-10">
        
        {/* Hair - Circular Cards */}
        <div>
          <SectionHeader title="Hair Studio" subtitle="Signature Cuts" />
          <div className="grid grid-cols-2 gap-4">
            {data.hairStyles.map((hair, idx) => (
              <div key={idx} className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-md transition-all text-center flex flex-col items-center">
                 <div className="w-12 h-12 bg-[#F3E8FF] rounded-full flex items-center justify-center text-[#C8A2FF] mb-4">
                    <Scissors className="w-6 h-6" />
                 </div>
                 <h5 className="font-bold text-gray-800 mb-1">{hair.name}</h5>
                 <p className="text-xs text-gray-400 mb-3 line-clamp-2">{hair.reason}</p>
                 <span className={`text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wide 
                    ${hair.maintenance === 'Easy' ? 'bg-green-100 text-green-600' : 
                      hair.maintenance === 'Medium' ? 'bg-yellow-100 text-yellow-600' : 'bg-red-100 text-red-500'}`}>
                   {hair.maintenance}
                 </span>
              </div>
            ))}
          </div>
        </div>

        {/* Shoes - Horizontal Cards */}
        <div>
          <SectionHeader title="Shoe Rotation" subtitle="Footwear Edit" />
          <div className="space-y-4">
            {data.shoeRecommendations.map((shoe, idx) => (
              <div key={idx} className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-5 hover:scale-[1.02] transition-transform">
                 <div className="bg-[#E6FFFA] p-3 rounded-xl text-[#4FD1C5]">
                   <Footprints className="w-6 h-6" />
                 </div>
                 <div>
                   <h5 className="font-bold text-gray-800 text-lg">{shoe.type}</h5>
                   <p className="text-xs text-gray-400">{shoe.reason}</p>
                 </div>
                 <span className="ml-auto text-[10px] font-bold bg-gray-50 text-gray-400 px-2 py-1 rounded border border-gray-100 uppercase">{shoe.occasion}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Color Palette */}
      <SectionHeader title="Color Theory" subtitle="Your Spectrum" />
      <div className="glass-card p-8 rounded-[3rem] bg-white/60">
        <div className="flex flex-col md:flex-row gap-8 items-center justify-between">
            <div className="flex-1 space-y-8 w-full">
                {[
                    { label: 'Tops', items: data.colorAnalysis.tops },
                    { label: 'Bottoms', items: data.colorAnalysis.bottoms },
                ].map((cat, i) => (
                    <div key={i}>
                        <h5 className="font-bold text-gray-400 mb-3 uppercase text-xs tracking-wider">{cat.label}</h5>
                        <div className="flex flex-wrap gap-3">
                            {cat.items.slice(0, 4).map((col, j) => (
                                <div key={j} className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-full shadow-sm border border-gray-100">
                                    <div className="w-4 h-4 rounded-full bg-gradient-to-br from-gray-200 to-gray-300" />
                                    <span className="text-xs font-semibold text-gray-600">{col}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
            
            <div className="w-full md:w-auto bg-white p-6 rounded-[2rem] shadow-sm border border-gray-100">
                <h5 className="font-bold text-gray-400 mb-4 uppercase text-xs tracking-wider text-center">Recommended Palettes</h5>
                <div className="space-y-3">
                    {data.colorAnalysis.bestPalettes.map((p, i) => (
                        <div key={i} className="flex items-center gap-3">
                            <div className="flex -space-x-2">
                                <div className="w-8 h-8 rounded-full bg-[#C8A2FF] border-2 border-white"></div>
                                <div className="w-8 h-8 rounded-full bg-[#A8F0D0] border-2 border-white"></div>
                                <div className="w-8 h-8 rounded-full bg-[#FFB7A5] border-2 border-white"></div>
                            </div>
                            <span className="text-sm font-semibold text-gray-600">{p}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
      </div>

      {/* Pro Tips & Shopping */}
      <div className="grid md:grid-cols-2 gap-8 mt-16">
        <div className="bg-gradient-to-br from-[#C8A2FF] to-[#9F7AEA] text-white p-10 rounded-[3rem] shadow-xl relative overflow-hidden">
           <div className="absolute top-[-20%] right-[-20%] w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
           <div className="flex items-center gap-3 mb-8 relative z-10">
             <div className="bg-white/20 p-2 rounded-lg"><Lightbulb className="w-6 h-6 text-white" /></div>
             <h3 className="text-2xl font-display font-bold">Stylist Secrets</h3>
           </div>
           <ul className="space-y-5 relative z-10">
             {data.proTips.map((tip, i) => (
               <li key={i} className="flex gap-4 text-sm font-medium text-white/90">
                 <span className="bg-white/20 w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold">{i+1}</span>
                 {tip}
               </li>
             ))}
           </ul>
        </div>

        <div className="bg-white p-10 rounded-[3rem] border border-gray-100 shadow-lg">
           <div className="flex items-center gap-3 mb-8">
             <div className="bg-[#FFF5F5] p-2 rounded-lg"><ShoppingBag className="w-6 h-6 text-[#FC8181]" /></div>
             <h3 className="text-2xl font-display font-bold text-gray-800">Shopping List</h3>
           </div>
           
           <div className="space-y-6">
             <div>
               <span className="font-bold text-[#68D391] block mb-2 uppercase text-xs tracking-wider">Must Haves</span>
               <p className="text-gray-600 leading-relaxed text-sm bg-gray-50 p-4 rounded-xl">{data.shoppingAdvice.buy.slice(0, 3).join(', ')}</p>
             </div>
             <div>
               <span className="font-bold text-[#FC8181] block mb-2 uppercase text-xs tracking-wider">Avoid</span>
               <p className="text-gray-600 leading-relaxed text-sm bg-gray-50 p-4 rounded-xl">{data.shoppingAdvice.avoid.slice(0, 3).join(', ')}</p>
             </div>
           </div>
        </div>
      </div>

      <div className="mt-20 text-center">
         <button onClick={onReset} className="inline-flex items-center gap-2 text-gray-400 hover:text-[#C8A2FF] transition-colors font-bold uppercase tracking-widest text-sm bg-white px-6 py-3 rounded-full shadow-sm">
           <RotateCcw className="w-4 h-4" /> Start New Consult
         </button>
      </div>

    </div>
  );
};

export default ResultsScreen;