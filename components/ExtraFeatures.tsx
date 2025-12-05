import React, { useState } from 'react';
import { UserProfile, MoodResponse, ApprovalResponse, RoastResponse, CringeResponse, BudgetResponse, GlowUpResponse, SocialResponse, SkincareResponse, OutfitItem, SkinTone, Gender } from '../types';
import { getMoodBasedFit, getApprovedFit, getRoast, checkCringe, getBudgetFits, getGlowUpPlan, getSocialFit, getSkincareRoutine, generateOutfitImage } from '../services/gemini';
import { ArrowLeft, Loader2, Sparkles, CheckCircle2, AlertTriangle, Shirt, Wallet, Tag, Banknote, Sun, Moon, Droplets, User, Palette } from 'lucide-react';

interface FeatureProps {
  profile: UserProfile;
  onBack: () => void;
}

const SingleOutfitVisualizer: React.FC<{ outfit: OutfitItem; profile: UserProfile }> = ({ outfit, profile }) => {
  const [image, setImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleGen = async () => {
    setLoading(true);
    try {
      const desc = `${outfit.top}, ${outfit.bottom}, ${outfit.shoes}. Color: ${outfit.colorPalette}`;
      const img = await generateOutfitImage(desc, profile);
      setImage(img);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  if (image) return <img src={image} className="w-full rounded-2xl mt-6 shadow-md border border-gray-100" alt="Generated Fit" />;

  return (
    <button onClick={handleGen} className="mt-6 w-full py-3 bg-white/50 hover:bg-white rounded-xl border border-dashed border-gray-300 text-gray-400 hover:text-[#C8A2FF] hover:border-[#C8A2FF] transition-all flex items-center justify-center gap-2 text-xs font-bold shadow-sm hover:shadow-md">
      {loading ? <Loader2 className="animate-spin w-4 h-4" /> : <Sparkles className="w-4 h-4" />} Visualize
    </button>
  );
};

export const MoodStylist: React.FC<FeatureProps> = ({ profile, onBack }) => {
  const [mood, setMood] = useState<string>('');
  const [data, setData] = useState<MoodResponse | null>(null);
  const [loading, setLoading] = useState(false);

  const moods = [
    { label: '😎 Confident', val: 'Confident, Boss Energy', color: 'bg-blue-50 text-blue-500' },
    { label: '🙂 Chill', val: 'Relaxed, Low-key', color: 'bg-green-50 text-green-500' },
    { label: '🔥 Attractive', val: 'Hot, Flirty', color: 'bg-red-50 text-red-500' },
    { label: '🤓 Study', val: 'Focused, Comfy', color: 'bg-yellow-50 text-yellow-600' },
    { label: '🎉 Party', val: 'Wild, Night out', color: 'bg-purple-50 text-purple-500' },
  ];

  const handleSelect = async (m: string) => {
    setLoading(true);
    const res = await getMoodBasedFit(profile, m);
    setData(res);
    setLoading(false);
  };

  return (
    <div className="max-w-2xl mx-auto p-6 animate-fade-in">
      <button onClick={onBack} className="mb-8 flex items-center gap-2 text-gray-400 hover:text-[#C8A2FF] font-bold text-sm"><ArrowLeft className="w-4 h-4" /> Back</button>
      <h2 className="text-4xl font-display font-black text-[#2A2A2A] mb-8">Mood Mirror</h2>
      
      {!data ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {moods.map((m) => (
            <button key={m.label} disabled={loading} onClick={() => handleSelect(m.val)} className={`p-6 rounded-[2rem] border-2 border-transparent hover:border-current hover:shadow-lg transition-all text-xl font-bold text-left ${m.color}`}>
              {loading ? 'Thinking...' : m.label}
            </button>
          ))}
        </div>
      ) : (
        <div className="bg-white p-8 rounded-[3rem] shadow-xl border border-gray-100">
          <h3 className="text-2xl font-bold text-[#C8A2FF] mb-2">{data.vibeDescription}</h3>
          <div className="bg-gray-50 p-6 rounded-2xl mb-6">
            <p className="text-gray-800 font-bold text-lg mb-1">{data.outfit.top} + {data.outfit.bottom}</p>
            <p className="text-gray-500 text-sm">{data.outfit.shoes} • {data.outfit.accessories}</p>
          </div>
          <div className="grid grid-cols-2 gap-4 mb-4">
             <div className="bg-[#F0FFF4] p-4 rounded-2xl"><span className="text-[10px] text-green-600 uppercase font-bold block mb-1">Hair</span><span className="text-gray-700 font-medium">{data.hairstyle}</span></div>
             <div className="bg-[#FFF5F5] p-4 rounded-2xl"><span className="text-[10px] text-red-400 uppercase font-bold block mb-1">Scent</span><span className="text-gray-700 font-medium">{data.perfume}</span></div>
          </div>
          <SingleOutfitVisualizer outfit={data.outfit} profile={profile} />
          <button onClick={() => setData(null)} className="mt-8 w-full py-4 bg-gray-100 hover:bg-gray-200 rounded-2xl font-bold text-gray-600 transition-colors">Try Another Mood</button>
        </div>
      )}
    </div>
  );
};

export const ApprovalMode: React.FC<FeatureProps> = ({ profile, onBack }) => {
  const [data, setData] = useState<ApprovalResponse | null>(null);
  const [loading, setLoading] = useState(false);

  const handleGen = async (c: string) => {
    setLoading(true);
    const res = await getApprovedFit(profile, c);
    setData(res);
    setLoading(false);
  };

  return (
    <div className="max-w-2xl mx-auto p-6 animate-fade-in">
      <button onClick={onBack} className="mb-8 flex items-center gap-2 text-gray-400 hover:text-[#C8A2FF] font-bold text-sm"><ArrowLeft className="w-4 h-4" /> Back</button>
      <h2 className="text-3xl font-display font-black text-[#2A2A2A] mb-2">Teacher Approved 🎒</h2>
      <p className="text-gray-500 mb-8 font-medium">Look smart, stay out of trouble.</p>

      {!data ? (
        <div className="grid gap-4">
          {['School / High School', 'College / University', 'Tuition / Coaching'].map(c => (
             <button key={c} disabled={loading} onClick={() => handleGen(c)} className="p-6 rounded-[2rem] bg-white border border-gray-200 shadow-sm hover:shadow-lg hover:border-[#F6E05E] text-left font-bold text-lg text-gray-700 transition-all">
                {loading ? 'Checking rules...' : c}
             </button>
          ))}
        </div>
      ) : (
        <div className="bg-white p-8 rounded-[3rem] shadow-xl border border-gray-100">
           <div className="flex items-center gap-3 mb-6 bg-[#FFFFF0] p-4 rounded-2xl border border-[#F6E05E]">
              <CheckCircle2 className="text-[#F6E05E] w-6 h-6" />
              <p className="text-yellow-800 font-bold">"{data.teacherVerdict}"</p>
           </div>
           <h3 className="text-gray-800 font-bold text-xl mb-4">The Safe Fit:</h3>
           <ul className="space-y-3 text-gray-600 mb-6 font-medium">
              <li className="flex gap-2 items-center"><span className="w-2 h-2 rounded-full bg-gray-300"></span> {data.outfit.top}</li>
              <li className="flex gap-2 items-center"><span className="w-2 h-2 rounded-full bg-gray-300"></span> {data.outfit.bottom}</li>
              <li className="flex gap-2 items-center"><span className="w-2 h-2 rounded-full bg-gray-300"></span> {data.outfit.shoes}</li>
           </ul>
           <div className="bg-gray-50 p-6 rounded-2xl">
             <p className="text-xs uppercase font-bold text-gray-400 mb-3">Grooming Checklist</p>
             {data.groomingTips.map((t, i) => <div key={i} className="flex gap-2 text-sm text-gray-700 mb-2"><CheckCircle2 className="w-4 h-4 text-[#68D391]"/> {t}</div>)}
           </div>
           <SingleOutfitVisualizer outfit={data.outfit} profile={profile} />
           <button onClick={() => setData(null)} className="mt-6 w-full py-4 bg-gray-100 rounded-2xl font-bold text-gray-600">Reset</button>
        </div>
      )}
    </div>
  );
};

export const RoastMode: React.FC<FeatureProps> = ({ profile, onBack }) => {
  const [input, setInput] = useState('');
  const [data, setData] = useState<RoastResponse | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if(!input) return;
    setLoading(true);
    const res = await getRoast(profile, input);
    setData(res);
    setLoading(false);
  };

  return (
    <div className="max-w-2xl mx-auto p-6 animate-fade-in">
      <button onClick={onBack} className="mb-8 flex items-center gap-2 text-gray-400 hover:text-[#C8A2FF] font-bold text-sm"><ArrowLeft className="w-4 h-4" /> Back</button>
      <h2 className="text-3xl font-display font-black text-[#2A2A2A] mb-2">AI Roast 🔥</h2>
      <p className="text-gray-500 mb-8 font-medium">Warning: I won't hold back.</p>

      {!data ? (
        <form onSubmit={handleSubmit} className="bg-white p-8 rounded-[3rem] shadow-lg border border-gray-100">
           <label className="block text-gray-700 font-bold mb-3">Describe your outfit:</label>
           <textarea 
             value={input} onChange={e=>setInput(e.target.value)} 
             className="w-full bg-gray-50 border border-gray-200 rounded-2xl p-4 text-gray-800 focus:border-[#FFB7A5] outline-none h-32 mb-6 font-medium"
             placeholder="e.g. I'm wearing neon green crocs with skinny jeans..."
           />
           <button type="submit" disabled={loading} className="w-full bg-[#FFB7A5] hover:bg-[#F6AD55] text-white font-bold py-4 rounded-2xl transition-all shadow-md">
             {loading ? 'Preparing insults...' : 'Roast Me'}
           </button>
        </form>
      ) : (
        <div className="space-y-6">
           <div className="bg-[#FFB7A5] text-white p-8 rounded-[3rem] shadow-xl">
              <h3 className="text-2xl font-black uppercase mb-4">💀 The Verdict</h3>
              <p className="text-lg font-medium leading-relaxed opacity-90">"{data.roast}"</p>
              <div className="mt-6 inline-block bg-white/20 px-4 py-1 rounded-full text-sm font-bold">
                Drip Score: {data.score}/10
              </div>
           </div>
           <div className="bg-white p-8 rounded-[3rem] shadow-lg">
              <h4 className="text-[#68D391] font-bold uppercase tracking-wider mb-4">How to fix it</h4>
              <ul className="space-y-4">
                 {data.improvementTips.map((tip, i) => (
                   <li key={i} className="flex gap-3 text-gray-600 font-medium"><span className="text-[#FFB7A5] font-bold">{i+1}.</span> {tip}</li>
                 ))}
              </ul>
              <button onClick={() => {setData(null); setInput('');}} className="mt-8 w-full py-4 bg-gray-100 rounded-2xl font-bold text-gray-600">Roast Another</button>
           </div>
        </div>
      )}
    </div>
  );
};

export const CringeCheck: React.FC<FeatureProps> = ({ profile, onBack }) => {
  const [input, setInput] = useState('');
  const [data, setData] = useState<CringeResponse | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if(!input) return;
    setLoading(true);
    const res = await checkCringe(profile, input);
    setData(res);
    setLoading(false);
  };

  return (
    <div className="max-w-2xl mx-auto p-6 animate-fade-in">
      <button onClick={onBack} className="mb-8 flex items-center gap-2 text-gray-400 hover:text-[#C8A2FF] font-bold text-sm"><ArrowLeft className="w-4 h-4" /> Back</button>
      <h2 className="text-3xl font-display font-black text-[#2A2A2A] mb-2">Cringe Detector 😭</h2>

      {!data ? (
        <form onSubmit={handleSubmit} className="bg-white p-8 rounded-[3rem] shadow-lg border border-gray-100 mt-6">
           <label className="block text-gray-700 font-bold mb-3">What do you want to wear?</label>
           <textarea 
             value={input} onChange={e=>setInput(e.target.value)} 
             className="w-full bg-gray-50 border border-gray-200 rounded-2xl p-4 text-gray-800 focus:border-[#FC8181] outline-none h-32 mb-6 font-medium"
             placeholder="e.g. Fedora hat with a tank top..."
           />
           <button type="submit" disabled={loading} className="w-full bg-[#FC8181] hover:bg-red-400 text-white font-bold py-4 rounded-2xl transition-all shadow-md">
             {loading ? 'Analyzing...' : 'Check It'}
           </button>
        </form>
      ) : (
        <div className="bg-white p-10 rounded-[3rem] text-center shadow-xl mt-6">
           <div className={`inline-block p-6 rounded-full mb-6 ${data.verdict === 'Fire' || data.verdict === 'Elegant' ? 'bg-green-100 text-green-500' : 'bg-red-100 text-red-500'}`}>
              {data.verdict === 'Fire' ? <Sparkles className="w-12 h-12" /> : <AlertTriangle className="w-12 h-12" />}
           </div>
           <h3 className="text-4xl font-black text-gray-800 mb-4 uppercase tracking-tight">{data.verdict}</h3>
           <p className="text-gray-500 text-lg mb-8 font-medium">"{data.explanation}"</p>
           
           <div className="bg-gray-50 p-8 rounded-[2rem] text-left">
             <p className="text-xs uppercase font-bold text-gray-400 mb-4">Try these instead:</p>
             <ul className="space-y-3">
               {data.alternatives.map((alt, i) => (
                 <li key={i} className="flex gap-2 text-gray-700 font-medium"><CheckCircle2 className="w-5 h-5 text-[#68D391] flex-shrink-0" /> {alt}</li>
               ))}
             </ul>
           </div>
           <button onClick={() => {setData(null); setInput('');}} className="mt-8 w-full py-4 bg-gray-100 rounded-2xl font-bold text-gray-600">Check Another</button>
        </div>
      )}
    </div>
  );
};

export const BudgetStylist: React.FC<FeatureProps> = ({ profile, onBack }) => {
  const [budget, setBudget] = useState('');
  const [data, setData] = useState<BudgetResponse | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if(!budget) return;
    setLoading(true);
    const res = await getBudgetFits(profile, budget);
    setData(res);
    setLoading(false);
  };

  return (
    <div className="max-w-4xl mx-auto p-6 animate-fade-in">
      <button onClick={onBack} className="mb-8 flex items-center gap-2 text-gray-400 hover:text-[#68D391] font-bold text-sm"><ArrowLeft className="w-4 h-4" /> Back</button>
      <div className="text-center mb-10">
        <h2 className="text-4xl font-display font-black text-[#2A2A2A] mb-2">Budget Stylist 🪙</h2>
        <p className="text-gray-500 font-medium">Slay the look without breaking the bank.</p>
      </div>
      
      {!data ? (
        <form onSubmit={handleSubmit} className="max-w-xl mx-auto bg-white p-10 rounded-[3rem] shadow-xl border border-gray-100">
           <div className="text-center mb-6">
             <Wallet className="w-12 h-12 text-[#68D391] mx-auto mb-4" />
             <label className="block text-gray-700 font-bold mb-2">What is your total budget?</label>
             <p className="text-xs text-gray-400">e.g. ₹1000, $50, £30</p>
           </div>
           
           <input 
             type="text" value={budget} onChange={e=>setBudget(e.target.value)} 
             className="w-full bg-gray-50 border border-gray-200 rounded-2xl p-4 text-center text-gray-800 font-black text-2xl focus:border-[#68D391] focus:ring-4 focus:ring-[#68D391]/10 outline-none mb-8 placeholder:text-gray-300"
             placeholder="₹1000"
           />
           <button type="submit" disabled={loading} className="w-full bg-[#68D391] hover:bg-green-500 text-white font-bold py-4 rounded-2xl transition-all shadow-md hover:shadow-lg hover:-translate-y-1">
             {loading ? <div className="flex items-center justify-center gap-2"><Loader2 className="animate-spin w-5 h-5" /> Finds Deals...</div> : 'Find My Fits'}
           </button>
        </form>
      ) : (
        <div className="space-y-10 animate-fade-in-up">
           <div className="bg-[#F0FFF4] border border-[#68D391] p-8 rounded-[3rem] flex flex-col md:flex-row justify-between items-center text-center md:text-left gap-6 shadow-sm">
              <div>
                <span className="text-green-600 font-bold uppercase text-xs tracking-widest block mb-1">Wardrobe Total Estimate</span>
                <span className="text-green-800 font-black text-4xl">{data.totalCostEstimate}</span>
              </div>
              <div className="bg-white/60 p-4 rounded-2xl">
                 <p className="text-sm font-bold text-green-700">✅ {data.outfits.length} Affordable Looks Generated</p>
              </div>
           </div>

           <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {data.outfits.map((fit, i) => (
                <div key={i} className="bg-white p-6 rounded-[2rem] shadow-sm hover:shadow-lg transition-all border border-gray-100 flex flex-col h-full">
                   <div className="flex justify-between items-start mb-4">
                     <span className="bg-[#E6FFFA] text-[#38B2AC] px-3 py-1 rounded-full text-xs font-bold uppercase">Look {i+1}</span>
                     {fit.outfitCost && (
                       <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold border border-green-200">
                         {fit.outfitCost}
                       </span>
                     )}
                   </div>
                   
                   <h4 className="font-display font-bold text-xl text-gray-800 mb-2 leading-tight">{fit.top} + {fit.bottom}</h4>
                   <p className="text-gray-500 text-sm mb-4 flex-grow">{fit.shoes}</p>
                   
                   {fit.costBreakdown && (
                     <div className="bg-green-50 p-4 rounded-xl mb-4 border border-green-100">
                        <div className="flex items-center gap-2 mb-2">
                           <Banknote className="w-4 h-4 text-green-600" />
                           <span className="text-xs font-bold text-green-700 uppercase">Cost Breakdown</span>
                        </div>
                        <p className="text-xs text-gray-600 font-medium leading-relaxed">{fit.costBreakdown}</p>
                     </div>
                   )}

                   <div className="bg-gray-50 p-3 rounded-xl mb-4">
                     <div className="flex items-start gap-2">
                       <Tag className="w-3 h-3 text-[#68D391] mt-1 flex-shrink-0" />
                       <p className="text-xs text-gray-600 italic">{fit.reason}</p>
                     </div>
                   </div>
                   
                   <SingleOutfitVisualizer outfit={fit} profile={profile} />
                </div>
              ))}
           </div>

           <div className="bg-gradient-to-br from-white to-gray-50 p-10 rounded-[3rem] shadow-lg border border-gray-100">
              <h4 className="text-gray-800 font-display font-bold text-2xl mb-6 flex items-center gap-3">
                <div className="bg-[#68D391] p-2 rounded-lg"><Sparkles className="w-6 h-6 text-white" /></div>
                Money Saving Hacks
              </h4>
              <div className="grid md:grid-cols-2 gap-4">
                {data.moneySavingHacks.map((h, i) => (
                  <div key={i} className="flex items-start gap-3 bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
                    <div className="bg-green-100 w-6 h-6 rounded-full flex items-center justify-center text-green-600 font-bold text-xs flex-shrink-0">{i+1}</div>
                    <p className="text-sm text-gray-600 font-medium leading-relaxed">{h}</p>
                  </div>
                ))}
              </div>
           </div>
           
           <div className="text-center">
             <button onClick={() => {setData(null);}} className="px-8 py-3 bg-white hover:bg-gray-50 border border-gray-200 rounded-full font-bold text-gray-500 transition-colors shadow-sm">
               Check Another Budget
             </button>
           </div>
        </div>
      )}
    </div>
  );
};

export const GlowUpPlan: React.FC<FeatureProps> = ({ profile, onBack }) => {
  const [style, setStyle] = useState('');
  const [data, setData] = useState<GlowUpResponse | null>(null);
  const [loading, setLoading] = useState(false);

  const handleGen = async () => {
    if(!style) return;
    setLoading(true);
    const res = await getGlowUpPlan(profile, style);
    setData(res);
    setLoading(false);
  };

  return (
    <div className="max-w-3xl mx-auto p-6 animate-fade-in">
      <button onClick={onBack} className="mb-8 flex items-center gap-2 text-gray-400 hover:text-[#C8A2FF] font-bold text-sm"><ArrowLeft className="w-4 h-4" /> Back</button>
      <h2 className="text-3xl font-display font-black text-[#2A2A2A] mb-8">30-Day Glow Up ⭐</h2>
      
      {!data ? (
         <div className="bg-white p-8 rounded-[3rem] shadow-lg border border-gray-100">
           <label className="block text-gray-700 font-bold mb-3">Describe your CURRENT style/problems:</label>
           <textarea 
             value={style} onChange={e=>setStyle(e.target.value)} 
             className="w-full bg-gray-50 border border-gray-200 rounded-2xl p-4 text-gray-800 focus:border-[#D6BCFA] outline-none h-32 mb-6 font-medium"
             placeholder="e.g. I dress lazy, wear oversized hoodies, bad posture..."
           />
           <button onClick={handleGen} disabled={loading} className="w-full bg-[#D6BCFA] hover:bg-purple-400 text-white font-bold py-4 rounded-2xl transition-all shadow-md">
             {loading ? 'Creating Roadmap...' : 'Start Transformation'}
           </button>
         </div>
      ) : (
        <div className="space-y-6">
           <div className="grid md:grid-cols-2 gap-6">
              {[data.week1, data.week2, data.week3, data.week4].map((week, i) => (
                <div key={i} className="bg-white p-6 rounded-[2rem] shadow-sm border border-gray-100 relative overflow-hidden">
                   <div className="absolute top-0 right-0 p-4 opacity-10 font-black text-6xl text-[#D6BCFA]">{i+1}</div>
                   <h4 className="text-[#9F7AEA] font-black uppercase text-sm mb-4 tracking-wider">Week {i+1}</h4>
                   <ul className="space-y-3 text-sm text-gray-600 font-medium">
                     {week.map((task, j) => <li key={j}>• {task}</li>)}
                   </ul>
                </div>
              ))}
           </div>
           <div className="bg-white p-8 rounded-[3rem] shadow-lg">
              <h4 className="text-gray-800 font-bold mb-6">Daily Grooming Checklist</h4>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600 font-medium">
                {data.groomingChecklist.map((h, i) => <li key={i} className="flex gap-2 items-center"><CheckCircle2 className="w-4 h-4 text-[#D6BCFA]"/> {h}</li>)}
              </ul>
           </div>
        </div>
      )}
    </div>
  );
};

export const SocialAnalyzer: React.FC<FeatureProps> = ({ profile, onBack }) => {
  const [event, setEvent] = useState('');
  const [data, setData] = useState<SocialResponse | null>(null);
  const [loading, setLoading] = useState(false);

  const handleGen = async (evt: string) => {
    setLoading(true);
    const res = await getSocialFit(profile, evt);
    setData(res);
    setLoading(false);
  };

  const events = ['Instagram Reel', 'Party / Club', 'Family Function', 'Library / College', 'Date Night'];

  return (
    <div className="max-w-2xl mx-auto p-6 animate-fade-in">
      <button onClick={onBack} className="mb-8 flex items-center gap-2 text-gray-400 hover:text-[#C8A2FF] font-bold text-sm"><ArrowLeft className="w-4 h-4" /> Back</button>
      <h2 className="text-3xl font-display font-black text-[#2A2A2A] mb-8">Social Analyzer 📸</h2>
      
      {!data ? (
        <div className="grid grid-cols-1 gap-4">
          {events.map((e) => (
            <button key={e} disabled={loading} onClick={() => handleGen(e)} className="p-6 rounded-[2rem] bg-white border border-gray-200 shadow-sm hover:shadow-lg hover:border-[#F687B3] text-lg font-bold text-left text-gray-700 transition-all">
              {loading ? 'Analyzing Lighting...' : e}
            </button>
          ))}
        </div>
      ) : (
        <div className="bg-white p-8 rounded-[3rem] shadow-xl border border-gray-100">
          <div className="mb-8 text-center">
             <h3 className="text-2xl font-bold text-gray-800 mb-2">{data.outfit.top} + {data.outfit.bottom}</h3>
             <p className="text-[#F687B3] font-bold text-sm uppercase tracking-wide">Best for {event}</p>
          </div>

          <div className="space-y-4 mb-8">
             <div className="bg-[#FFF5F7] p-5 rounded-2xl">
                <span className="text-xs text-[#F687B3] uppercase font-bold block mb-1">Best Pose</span>
                <p className="text-gray-700 font-medium">{data.bestPose}</p>
             </div>
             <div className="bg-[#FFF5F7] p-5 rounded-2xl">
                <span className="text-xs text-[#F687B3] uppercase font-bold block mb-1">Lighting Hack</span>
                <p className="text-gray-700 font-medium">{data.lightingTip}</p>
             </div>
             <div className="bg-[#FFF5F7] p-5 rounded-2xl">
                <span className="text-xs text-[#F687B3] uppercase font-bold block mb-1">Camera Angle</span>
                <p className="text-gray-700 font-medium">{data.cameraAngle}</p>
             </div>
          </div>
          
          <SingleOutfitVisualizer outfit={data.outfit} profile={profile} />
          <button onClick={() => setData(null)} className="mt-8 w-full py-4 bg-gray-100 rounded-2xl font-bold text-gray-600">Check Another Event</button>
        </div>
      )}
    </div>
  );
};

export const SkincareCoach: React.FC<FeatureProps> = ({ profile, onBack }) => {
  // Initialize with profile data or defaults
  const [gender, setGender] = useState<Gender>(profile.gender);
  const [skinTone, setSkinTone] = useState<SkinTone | ''>(profile.skinTone || '');
  const [skinType, setSkinType] = useState('');
  const [concerns, setConcerns] = useState<string[]>([]);
  const [data, setData] = useState<SkincareResponse | null>(null);
  const [loading, setLoading] = useState(false);

  const skinTypes = ['Oily', 'Dry', 'Combination', 'Normal', 'Sensitive'];
  const commonConcerns = ['Acne', 'Dark Circles', 'Pigmentation', 'Wrinkles', 'Texture', 'Dullness', 'Blackheads'];

  const skinToneOptions: { value: SkinTone; color: string }[] = [
    { value: 'Fair', color: '#FFF5EB' },
    { value: 'Light', color: '#FFDFC4' },
    { value: 'Medium', color: '#E0AC69' },
    { value: 'Olive', color: '#C68642' },
    { value: 'Tan', color: '#8D5524' },
    { value: 'Dark', color: '#583E2A' },
    { value: 'Deep', color: '#3B2219' },
  ];

  const toggleConcern = (c: string) => {
    setConcerns(prev => prev.includes(c) ? prev.filter(x => x !== c) : [...prev, c]);
  };

  const handleGen = async () => {
    if(!skinType || !gender || !skinTone) return;
    setLoading(true);
    const res = await getSkincareRoutine(profile, skinType, concerns, gender, skinTone);
    setData(res);
    setLoading(false);
  };

  return (
    <div className="max-w-4xl mx-auto p-6 animate-fade-in">
      <button onClick={onBack} className="mb-8 flex items-center gap-2 text-gray-400 hover:text-[#4FD1C5] font-bold text-sm"><ArrowLeft className="w-4 h-4" /> Back</button>
      <h2 className="text-3xl font-display font-black text-[#2A2A2A] mb-2">Skincare Coach 🫧</h2>
      <p className="text-gray-500 mb-8 font-medium">Personalized routine for your skin type.</p>

      {!data ? (
        <div className="bg-white p-8 rounded-[3rem] shadow-xl border border-gray-100 max-w-2xl mx-auto">
           {/* Section 1: Basics */}
           <div className="mb-8 border-b border-gray-100 pb-8">
              <label className="block text-gray-800 font-bold mb-4 flex items-center gap-2">
                <User className="w-5 h-5 text-[#4FD1C5]"/> About You
              </label>
              
              {/* Gender */}
              <div className="mb-4">
                 <span className="text-xs font-bold text-gray-400 uppercase tracking-wide block mb-2">Gender</span>
                 <div className="flex gap-2">
                   {['Male', 'Female', 'Unisex'].map((g) => (
                     <button
                       key={g}
                       onClick={() => setGender(g as Gender)}
                       className={`px-4 py-2 rounded-lg text-sm font-bold border transition-all ${gender === g ? 'bg-gray-800 text-white border-gray-800' : 'bg-white text-gray-500 border-gray-200'}`}
                     >
                       {g}
                     </button>
                   ))}
                 </div>
              </div>

              {/* Skin Tone */}
              <div>
                 <span className="text-xs font-bold text-gray-400 uppercase tracking-wide block mb-2">Skin Tone (Crucial for Sunscreen)</span>
                 <div className="flex flex-wrap gap-2">
                    {skinToneOptions.map((tone) => (
                      <button
                        key={tone.value}
                        onClick={() => setSkinTone(tone.value)}
                        className={`w-8 h-8 rounded-full border-2 transition-transform hover:scale-110 ${skinTone === tone.value ? 'border-[#4FD1C5] ring-2 ring-[#4FD1C5]/30' : 'border-transparent'}`}
                        style={{ backgroundColor: tone.color }}
                        title={tone.value}
                      />
                    ))}
                 </div>
                 {!skinTone && <p className="text-xs text-red-400 mt-2 font-medium">Please select a skin tone.</p>}
              </div>
           </div>

           {/* Skin Type */}
           <div className="mb-8">
             <label className="block text-gray-800 font-bold mb-4 flex items-center gap-2">
               <Palette className="w-5 h-5 text-[#4FD1C5]"/> Skin Type
             </label>
             <div className="flex flex-wrap gap-3">
                {skinTypes.map(t => (
                  <button 
                    key={t}
                    onClick={() => setSkinType(t)}
                    className={`px-6 py-3 rounded-xl border-2 font-bold transition-all ${skinType === t ? 'border-[#4FD1C5] bg-[#E6FFFA] text-[#2C7A7B]' : 'border-gray-100 bg-white text-gray-400 hover:border-gray-300'}`}
                  >
                    {t}
                  </button>
                ))}
             </div>
           </div>

           {/* Concerns */}
           <div className="mb-10">
             <label className="block text-gray-800 font-bold mb-4 flex items-center gap-2">
               <AlertTriangle className="w-5 h-5 text-[#4FD1C5]"/> Specific Concerns
             </label>
             <div className="flex flex-wrap gap-3">
                {commonConcerns.map(c => (
                  <button 
                    key={c}
                    onClick={() => toggleConcern(c)}
                    className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${concerns.includes(c) ? 'bg-[#4FD1C5] text-white shadow-md' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`}
                  >
                    {c}
                  </button>
                ))}
             </div>
           </div>

           <button 
             onClick={handleGen} 
             disabled={loading || !skinType || !gender || !skinTone} 
             className="w-full bg-gradient-to-r from-[#4FD1C5] to-[#81E6D9] text-white font-bold py-4 rounded-2xl transition-all shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
           >
             {loading ? 'Formulating Routine...' : 'Build My Routine'}
           </button>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-8">
           {/* Morning Routine */}
           <div className="bg-white p-8 rounded-[2.5rem] shadow-md border border-gray-100">
              <div className="flex items-center gap-3 mb-6">
                 <div className="bg-orange-100 p-2 rounded-lg"><Sun className="w-6 h-6 text-orange-400" /></div>
                 <h4 className="text-xl font-display font-bold text-gray-800">Morning Routine</h4>
              </div>
              <ul className="space-y-4">
                 {data.morningRoutine.map((step, i) => (
                   <li key={i} className="flex gap-4 items-start">
                      <span className="flex-shrink-0 w-6 h-6 rounded-full bg-orange-50 text-orange-400 font-bold text-xs flex items-center justify-center mt-0.5">{i+1}</span>
                      <p className="text-gray-600 font-medium text-sm leading-relaxed">{step}</p>
                   </li>
                 ))}
              </ul>
           </div>

           {/* Evening Routine */}
           <div className="bg-[#2D3748] p-8 rounded-[2.5rem] shadow-md text-white">
              <div className="flex items-center gap-3 mb-6">
                 <div className="bg-indigo-500/30 p-2 rounded-lg"><Moon className="w-6 h-6 text-indigo-200" /></div>
                 <h4 className="text-xl font-display font-bold">Evening Routine</h4>
              </div>
              <ul className="space-y-4">
                 {data.eveningRoutine.map((step, i) => (
                   <li key={i} className="flex gap-4 items-start">
                      <span className="flex-shrink-0 w-6 h-6 rounded-full bg-indigo-500/50 text-indigo-100 font-bold text-xs flex items-center justify-center mt-0.5">{i+1}</span>
                      <p className="text-gray-300 font-medium text-sm leading-relaxed">{step}</p>
                   </li>
                 ))}
              </ul>
           </div>

           {/* Products & Weekly */}
           <div className="md:col-span-2 grid md:grid-cols-2 gap-8">
              <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100">
                 <h4 className="font-bold text-gray-800 mb-4 flex items-center gap-2"><Tag className="w-4 h-4 text-[#4FD1C5]" /> Product Recommendations</h4>
                 <div className="flex flex-wrap gap-2">
                    {data.productRecommendations.map((p, i) => (
                      <span key={i} className="px-3 py-1 bg-[#E6FFFA] text-[#2C7A7B] text-xs font-bold rounded-lg border border-[#B2F5EA]">{p}</span>
                    ))}
                 </div>
              </div>
              <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100">
                 <h4 className="font-bold text-gray-800 mb-4 flex items-center gap-2"><Sparkles className="w-4 h-4 text-[#C8A2FF]" /> Weekly Treatments</h4>
                 <ul className="space-y-2">
                    {data.weeklyTreatments.map((t, i) => (
                      <li key={i} className="text-sm text-gray-600 font-medium">• {t}</li>
                    ))}
                 </ul>
              </div>
           </div>

           <button onClick={() => setData(null)} className="md:col-span-2 w-full py-4 bg-gray-100 rounded-2xl font-bold text-gray-600 hover:bg-gray-200 transition-colors">Start Over</button>
        </div>
      )}
    </div>
  );
};