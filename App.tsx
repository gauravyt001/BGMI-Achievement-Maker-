import React, { useState, useRef, useEffect } from 'react';
import { BadgeData, AppState } from './types';
import { editBadgeWithGemini } from './services/geminiService';
import { 
  TacticalBadge, RoyalBadge, CyberBadge, WinnerBadge, PredatorBadge,
  InfernoBadge, FrozenBadge, StealthBadge, SniperBadge, ConquerorBadge,
  BiohazardBadge, MechaBadge, PhantomBadge, SamuraiBadge, NeonSpeedBadge
} from './components/BadgeTemplates';
import { 
  Download, Share2, Wand2, ChevronRight, ChevronDown, User, RefreshCcw, Instagram, AlertCircle, Info, X, 
  Trophy, Target, Crown, Skull, Swords, Flame, Snowflake, EyeOff, Crosshair, Medal, Radiation, Bot, Ghost, Zap, Sword,
  Calendar, Flag, MapPin
} from 'lucide-react';

// Declaration for external library loaded via CDN
declare const html2canvas: any;

const DEFAULT_BADGE: BadgeData = {
  playerName: '',
  teamName: '',
  achievement: 'Chicken Dinner',
  matchName: 'Squad Rank Push',
  date: new Date().toISOString().split('T')[0],
  templateId: 'tactical',
};

const TEMPLATES = [
  { 
    id: 'tactical', 
    name: 'Tactical Ops', 
    description: 'Military grade visuals',
    Icon: Target,
    styleClass: 'bg-slate-900 border-orange-500',
    iconColor: 'text-orange-500'
  },
  { 
    id: 'royal', 
    name: 'Royal Elite', 
    description: 'Gold & Luxury for Kings',
    Icon: Crown,
    styleClass: 'bg-indigo-950 border-yellow-400',
    iconColor: 'text-yellow-400'
  },
  { 
    id: 'cyber', 
    name: 'Cyber Glitch', 
    description: 'Neon punk aesthetics',
    Icon: Skull,
    styleClass: 'bg-black border-cyan-500',
    iconColor: 'text-cyan-500'
  },
  { 
    id: 'winner', 
    name: 'Victory Green', 
    description: 'Classic winner style',
    Icon: Trophy,
    styleClass: 'bg-gradient-to-br from-green-900 to-black border-green-400',
    iconColor: 'text-green-400'
  },
  { 
    id: 'predator', 
    name: 'Predator Red', 
    description: 'Aggressive elite style',
    Icon: Swords,
    styleClass: 'bg-slate-950 border-red-600',
    iconColor: 'text-red-600'
  },
  { 
    id: 'inferno', 
    name: 'Inferno', 
    description: 'Blazing fire & magma',
    Icon: Flame,
    styleClass: 'bg-orange-950 border-orange-600',
    iconColor: 'text-orange-500'
  },
  { 
    id: 'frozen', 
    name: 'Zero Kelvin', 
    description: 'Icy cold aesthetics',
    Icon: Snowflake,
    styleClass: 'bg-cyan-950 border-cyan-300',
    iconColor: 'text-cyan-300'
  },
  { 
    id: 'stealth', 
    name: 'Stealth Ops', 
    description: 'Hidden in shadows',
    Icon: EyeOff,
    styleClass: 'bg-stone-900 border-emerald-700',
    iconColor: 'text-emerald-500'
  },
  { 
    id: 'sniper', 
    name: 'Sniper Scope', 
    description: 'Target acquired',
    Icon: Crosshair,
    styleClass: 'bg-black border-green-500',
    iconColor: 'text-green-500'
  },
  { 
    id: 'conqueror', 
    name: 'Conqueror', 
    description: 'Ultimate rank style',
    Icon: Medal,
    styleClass: 'bg-red-900 border-yellow-500',
    iconColor: 'text-yellow-500'
  },
  { 
    id: 'biohazard', 
    name: 'Biohazard', 
    description: 'Toxic zone warning',
    Icon: Radiation,
    styleClass: 'bg-yellow-500 border-black',
    iconColor: 'text-black'
  },
  { 
    id: 'mecha', 
    name: 'Mecha Steel', 
    description: 'Robotic future tech',
    Icon: Bot,
    styleClass: 'bg-slate-300 border-slate-500',
    iconColor: 'text-slate-700'
  },
  { 
    id: 'phantom', 
    name: 'Phantom', 
    description: 'Mysterious purple haze',
    Icon: Ghost,
    styleClass: 'bg-purple-950 border-purple-500',
    iconColor: 'text-purple-400'
  },
  { 
    id: 'samurai', 
    name: 'Ronin', 
    description: 'Japanese warrior style',
    Icon: Sword,
    styleClass: 'bg-red-900 border-black',
    iconColor: 'text-red-500'
  },
  { 
    id: 'neonspeed', 
    name: 'Neon Speed', 
    description: 'Retro synthwave vibes',
    Icon: Zap,
    styleClass: 'bg-slate-900 border-pink-500',
    iconColor: 'text-pink-500'
  },
];

const AI_PROMPTS = [
  "Add a holographic rainbow finish",
  "Make it look like a worn-out metallic sticker",
  "Add intense fire flames in the background",
  "Add a frozen ice effect with snowflakes",
  "Make it look like a neon sign glowing in the dark",
  "Turn it into a gold metal medal"
];

export const App = () => {
  const [appState, setAppState] = useState<AppState>(AppState.INPUT);
  const [badgeData, setBadgeData] = useState<BadgeData>(DEFAULT_BADGE);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [editedImage, setEditedImage] = useState<string | null>(null);
  const [aiPrompt, setAiPrompt] = useState<string>('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showAbout, setShowAbout] = useState(false);
  const [isTemplateMenuOpen, setIsTemplateMenuOpen] = useState(false);

  const badgeRef = useRef<HTMLDivElement>(null);

  // Helper to get currently selected template object
  const selectedTemplate = TEMPLATES.find(t => t.id === badgeData.templateId) || TEMPLATES[0];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setBadgeData(prev => ({ ...prev, [name]: value }));
  };

  const generateBaseBadge = async () => {
    if (!badgeData.playerName) {
        setError("Player Name is required!");
        return;
    }
    setError(null);
    setAppState(AppState.PREVIEW);
    // We need a slight delay to let React render the preview in the hidden or visible DOM before capturing
    setTimeout(captureBadge, 500); 
  };

  const captureBadge = async () => {
    if (badgeRef.current) {
      try {
        const canvas = await html2canvas(badgeRef.current, {
          backgroundColor: null, // Preserve transparency if any
          scale: 2, // Higher quality
          useCORS: true,
          logging: false
        });
        const image = canvas.toDataURL('image/png');
        setGeneratedImage(image);
      } catch (err) {
        console.error("Failed to capture badge:", err);
        setError("Could not generate image preview.");
      }
    }
  };

  const handleAiEdit = async () => {
    if (!generatedImage) return;
    if (!aiPrompt.trim()) {
        setError("Please enter a prompt for the AI.");
        return;
    }
    
    setIsProcessing(true);
    setError(null);
    
    try {
      const resultBase64 = await editBadgeWithGemini(generatedImage, aiPrompt);
      setEditedImage(`data:image/png;base64,${resultBase64}`);
      setAppState(AppState.RESULT);
    } catch (e) {
      setError("AI generation failed. Please try again.");
    } finally {
      setIsProcessing(false);
    }
  };

  const handleDownload = (imageUrl: string) => {
    const link = document.createElement('a');
    link.href = imageUrl;
    link.download = `bgmi-badge-${badgeData.playerName}-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleShare = async (imageUrl: string) => {
      if (navigator.share) {
          try {
              // Convert base64 to blob for sharing
              const res = await fetch(imageUrl);
              const blob = await res.blob();
              const file = new File([blob], "badge.png", { type: "image/png" });
              
              await navigator.share({
                  title: 'My BGMI Achievement Badge',
                  text: `Check out my ${badgeData.achievement} badge! Created by BGMI Achievement Maker.`,
                  files: [file]
              });
          } catch (err) {
              console.log('Share failed or cancelled', err);
          }
      } else {
          alert("Sharing is not supported on this browser/device. Please download the image first.");
      }
  };

  const resetApp = () => {
    setAppState(AppState.INPUT);
    setGeneratedImage(null);
    setEditedImage(null);
    setAiPrompt('');
    setError(null);
  };

  // Helper to render the correct template
  const renderTemplate = () => {
    const props = { data: badgeData, ref: badgeRef };
    switch (badgeData.templateId) {
      case 'royal': return <RoyalBadge {...props} />;
      case 'cyber': return <CyberBadge {...props} />;
      case 'winner': return <WinnerBadge {...props} />;
      case 'predator': return <PredatorBadge {...props} />;
      case 'inferno': return <InfernoBadge {...props} />;
      case 'frozen': return <FrozenBadge {...props} />;
      case 'stealth': return <StealthBadge {...props} />;
      case 'sniper': return <SniperBadge {...props} />;
      case 'conqueror': return <ConquerorBadge {...props} />;
      case 'biohazard': return <BiohazardBadge {...props} />;
      case 'mecha': return <MechaBadge {...props} />;
      case 'phantom': return <PhantomBadge {...props} />;
      case 'samurai': return <SamuraiBadge {...props} />;
      case 'neonspeed': return <NeonSpeedBadge {...props} />;
      case 'tactical':
      default: return <TacticalBadge {...props} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0f1c] text-gray-100 flex flex-col font-sans bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-[#0a0f1c] to-black selection:bg-orange-500 selection:text-white">
      
      {/* Background Ambience */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-0 w-full h-[500px] bg-gradient-to-b from-blue-500/5 to-transparent opacity-50 blur-3xl"></div>
        <div className="absolute bottom-0 right-[-10%] w-[500px] h-[500px] bg-orange-500/5 rounded-full blur-[100px]"></div>
        <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-[#0a0f1c]/70 border-b border-white/5 shadow-2xl">
        <div className="max-w-xl mx-auto p-4 flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer group" onClick={resetApp}>
            <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-yellow-500 rounded-xl flex items-center justify-center shadow-lg shadow-orange-500/20 group-hover:shadow-orange-500/40 transition-all duration-300">
                <Wand2 className="text-white group-hover:rotate-12 transition-transform" size={20} />
            </div>
            <h1 className="text-xl font-gaming font-bold tracking-wider uppercase leading-tight">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-yellow-300">BGMI</span> <br />
              <span className="text-xs tracking-[0.3em] text-slate-400">Achievement</span>
            </h1>
          </div>
          <div className="flex items-center gap-2">
            {appState !== AppState.INPUT && (
                <button onClick={resetApp} className="p-2 rounded-lg hover:bg-white/5 text-slate-400 hover:text-white transition-all">
                    <RefreshCcw size={20} />
                </button>
            )}
            <button onClick={() => setShowAbout(true)} className="p-2 rounded-lg hover:bg-white/5 text-slate-400 hover:text-white transition-all">
                <Info size={20} />
            </button>
          </div>
        </div>
      </header>

      {/* About Modal */}
      {showAbout && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-4 animate-fade-in-up">
           <div className="absolute inset-0 bg-black/80 backdrop-blur-md" onClick={() => setShowAbout(false)}></div>
           <div className="glass-panel rounded-3xl p-8 max-w-md w-full relative shadow-[0_0_50px_rgba(0,0,0,0.5)] overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-orange-500 via-yellow-500 to-orange-500"></div>
                <button onClick={() => setShowAbout(false)} className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors bg-white/5 p-2 rounded-full">
                    <X size={20} />
                </button>

                <div className="text-center mb-8">
                    <div className="w-16 h-16 bg-gradient-to-tr from-orange-500 to-yellow-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-orange-500/30">
                        <Wand2 className="text-white" size={32} />
                    </div>
                    <h2 className="text-3xl font-gaming font-bold text-white uppercase tracking-wide">About Us</h2>
                </div>

                <div className="space-y-6">
                    <div className="bg-white/5 p-5 rounded-2xl border border-white/5 hover:border-white/10 transition-colors">
                         <h3 className="text-orange-400 font-bold uppercase tracking-wider text-[10px] mb-3">Developer & Owner</h3>
                         <div className="flex items-center justify-between">
                             <div>
                                 <p className="text-white text-xl font-bold font-gaming">Gaurav</p>
                                 <p className="text-slate-400 text-xs">Full Stack Developer</p>
                             </div>
                             <a 
                                href="https://instagram.com/gauravyt_" 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 bg-gradient-to-tr from-purple-600 to-pink-600 text-white pl-3 pr-4 py-2 rounded-xl hover:scale-105 transition-all shadow-lg shadow-purple-900/30 font-bold text-xs group"
                            >
                                <Instagram size={16} className="group-hover:rotate-12 transition-transform" /> <span>Direct</span>
                            </a>
                         </div>
                    </div>

                    <div>
                         <h3 className="text-slate-500 font-bold uppercase tracking-wider text-[10px] mb-3 text-center">Disclaimer & Policy</h3>
                         <div className="text-slate-400 text-xs space-y-3 leading-relaxed text-center bg-black/30 p-4 rounded-2xl">
                            <p>© {new Date().getFullYear()} BGMI Achievement Maker.</p>
                            <p>
                                This is a fan-made application. <br />
                                <strong>BGMI</strong> and related assets are trademarks of <strong>KRAFTON, Inc.</strong>
                            </p>
                            <p className="text-orange-500/80">Not affiliated with or endorsed by Krafton.</p>
                         </div>
                    </div>
                </div>
                
                <div className="mt-8 pt-4 border-t border-white/5 text-center">
                    <p className="text-slate-600 text-[10px]">Version 1.0.0 • Powered by Gemini 2.5 Flash Image</p>
                </div>
           </div>
        </div>
      )}

      {/* Main Content */}
      <main className="relative z-10 flex-grow p-4 max-w-xl mx-auto w-full flex flex-col items-center gap-6">
        
        {/* Error Display */}
        {error && (
            <div className="w-full bg-red-500/10 border border-red-500/20 backdrop-blur-md text-red-200 p-4 rounded-2xl flex items-center gap-3 text-sm animate-fade-in-up shadow-lg shadow-red-900/10">
                <AlertCircle size={20} className="text-red-400 shrink-0" />
                <span className="font-medium">{error}</span>
            </div>
        )}

        {/* STEP 1: INPUT FORM */}
        {appState === AppState.INPUT && (
          <div className="w-full space-y-6 animate-fade-in-up">
            
            <div className="glass-panel p-1 rounded-3xl shadow-2xl">
              <div className="bg-[#0a0f1c]/80 rounded-[20px] p-6 space-y-5">
                
                <div className="flex items-center gap-2 mb-2">
                   <div className="h-6 w-1 bg-orange-500 rounded-full"></div>
                   <h2 className="text-lg font-gaming text-white uppercase tracking-widest font-bold">Soldier Intel</h2>
                </div>
                
                {/* Player Name */}
                <div className="space-y-2">
                  <label className="text-[10px] text-slate-400 uppercase font-bold tracking-wider pl-1">Player Name</label>
                  <div className="relative group">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-orange-500 transition-colors">
                        <User size={18} />
                    </div>
                    <input
                      type="text"
                      name="playerName"
                      placeholder="e.g. Mortal"
                      value={badgeData.playerName}
                      onChange={handleInputChange}
                      className="w-full bg-white/5 border border-white/5 rounded-xl py-4 pl-12 pr-4 focus:outline-none focus:bg-white/10 focus:border-orange-500/50 focus:ring-1 focus:ring-orange-500/50 transition-all text-white placeholder-slate-600 font-medium"
                    />
                  </div>
                </div>

                {/* Achievement & Team Row */}
                <div className="grid grid-cols-1 gap-5">
                    <div className="space-y-2">
                        <label className="text-[10px] text-slate-400 uppercase font-bold tracking-wider pl-1">Achievement</label>
                        <div className="relative group">
                            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-orange-500 transition-colors">
                                <Trophy size={18} />
                            </div>
                            <select
                            name="achievement"
                            value={badgeData.achievement}
                            onChange={handleInputChange}
                            className="w-full bg-white/5 border border-white/5 rounded-xl py-4 pl-12 pr-4 focus:outline-none focus:bg-white/10 focus:border-orange-500/50 text-white appearance-none cursor-pointer font-medium"
                            >
                            <option>Winner Winner Chicken Dinner</option>
                            <option>MVP</option>
                            <option>Top Fragger</option>
                            <option>Squad Wipe</option>
                            <option>Conqueror</option>
                            <option>Terminator</option>
                            <option>Gunslinger</option>
                            </select>
                            <div className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none">
                                <ChevronDown size={16} />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                     <div className="space-y-2">
                        <label className="text-[10px] text-slate-400 uppercase font-bold tracking-wider pl-1">Clan / Team</label>
                        <div className="relative group">
                            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-orange-500 transition-colors">
                                <Flag size={18} />
                            </div>
                            <input
                                type="text"
                                name="teamName"
                                placeholder="Soul"
                                value={badgeData.teamName}
                                onChange={handleInputChange}
                                className="w-full bg-white/5 border border-white/5 rounded-xl py-4 pl-12 pr-4 focus:outline-none focus:bg-white/10 focus:border-orange-500/50 transition-all text-white placeholder-slate-600 text-sm font-medium"
                            />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <label className="text-[10px] text-slate-400 uppercase font-bold tracking-wider pl-1">Date</label>
                        <div className="relative group">
                            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-orange-500 transition-colors">
                                <Calendar size={18} />
                            </div>
                            <input
                                type="date"
                                name="date"
                                value={badgeData.date}
                                onChange={handleInputChange}
                                className="w-full bg-white/5 border border-white/5 rounded-xl py-4 pl-10 pr-2 focus:outline-none focus:bg-white/10 focus:border-orange-500/50 transition-all text-white text-sm font-mono"
                            />
                        </div>
                    </div>
                </div>

                <div className="space-y-2">
                    <label className="text-[10px] text-slate-400 uppercase font-bold tracking-wider pl-1">Map / Event</label>
                     <div className="relative group">
                        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-orange-500 transition-colors">
                            <MapPin size={18} />
                        </div>
                        <input
                        type="text"
                        name="matchName"
                        placeholder="e.g. Erangel Ranked"
                        value={badgeData.matchName}
                        onChange={handleInputChange}
                        className="w-full bg-white/5 border border-white/5 rounded-xl py-4 pl-12 pr-4 focus:outline-none focus:bg-white/10 focus:border-orange-500/50 transition-all text-white placeholder-slate-600 font-medium"
                        />
                    </div>
                </div>

              </div>
            </div>

            {/* Template Selector */}
            <div className="space-y-2 relative z-20">
               <div className="flex items-center gap-2 mb-2 ml-2">
                   <div className="h-6 w-1 bg-blue-500 rounded-full"></div>
                   <h2 className="text-lg font-gaming text-white uppercase tracking-widest font-bold">Loadout Style</h2>
                </div>

              <div className="relative">
                <button
                  onClick={() => setIsTemplateMenuOpen(!isTemplateMenuOpen)}
                  className="w-full glass-panel bg-[#0a0f1c]/80 rounded-2xl p-3 flex items-center justify-between hover:border-orange-500/50 transition-all shadow-lg group"
                >
                   <div className="flex items-center gap-4 overflow-hidden">
                       <div className={`w-14 h-14 rounded-xl border-2 flex items-center justify-center shadow-lg shrink-0 ${selectedTemplate.styleClass}`}>
                          <selectedTemplate.Icon size={28} className={`${selectedTemplate.iconColor} drop-shadow-md`} />
                       </div>
                       <div className="text-left min-w-0 flex flex-col gap-0.5">
                          <div className="text-white font-gaming font-bold text-xl uppercase tracking-wide truncate group-hover:text-orange-400 transition-colors">{selectedTemplate.name}</div>
                          <div className="text-xs text-slate-400 truncate font-mono">{selectedTemplate.description}</div>
                       </div>
                   </div>
                   <div className="pr-2">
                        <ChevronDown className={`text-slate-500 transition-transform duration-300 shrink-0 group-hover:text-white ${isTemplateMenuOpen ? 'rotate-180' : ''}`} size={24} />
                   </div>
                </button>

                {/* Dropdown Content */}
                {isTemplateMenuOpen && (
                    <div className="absolute top-full left-0 w-full mt-3 bg-[#0f172a] border border-slate-700 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.8)] max-h-[350px] overflow-y-auto animate-fade-in-up z-50 p-2">
                        <div className="grid gap-1">
                          {TEMPLATES.map((t) => (
                              <button
                                  key={t.id}
                                  onClick={() => {
                                      setBadgeData({ ...badgeData, templateId: t.id });
                                      setIsTemplateMenuOpen(false);
                                  }}
                                  className={`w-full p-2 rounded-xl flex items-center gap-3 transition-all border ${
                                      badgeData.templateId === t.id 
                                      ? 'bg-white/5 border-orange-500/40' 
                                      : 'hover:bg-white/5 border-transparent'
                                  }`}
                              >
                                  <div className={`w-10 h-10 rounded-lg border flex items-center justify-center shrink-0 ${t.styleClass}`}>
                                      <t.Icon size={18} className={t.iconColor} />
                                  </div>
                                  <div className="text-left min-w-0">
                                      <div className={`font-gaming font-bold uppercase text-sm truncate ${badgeData.templateId === t.id ? 'text-orange-400' : 'text-slate-200'}`}>
                                          {t.name}
                                      </div>
                                  </div>
                                  {badgeData.templateId === t.id && <div className="ml-auto w-2 h-2 rounded-full bg-orange-500 shrink-0 mr-2 box-content border-2 border-orange-500/20 shadow-[0_0_10px_rgba(249,115,22,0.8)]"></div>}
                              </button>
                          ))}
                        </div>
                    </div>
                )}
              </div>
            </div>

            <button
              onClick={generateBaseBadge}
              className="w-full group relative overflow-hidden bg-gradient-to-r from-orange-600 to-yellow-500 hover:from-orange-500 hover:to-yellow-400 text-white font-gaming font-black text-2xl py-5 rounded-2xl shadow-[0_0_20px_rgba(249,115,22,0.3)] transition-all active:scale-[0.98] mt-4"
            >
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 skew-y-12"></div>
              <div className="relative flex items-center justify-center gap-3">
                 <span>INITIALIZE BADGE</span>
                 <ChevronRight size={28} className="group-hover:translate-x-1 transition-transform" />
              </div>
            </button>
          </div>
        )}

        {/* HIDDEN RENDER AREA */}
        <div className="absolute top-0 left-0 -z-50 opacity-0 pointer-events-none transform scale-100 origin-top-left">
             {renderTemplate()}
        </div>

        {/* STEP 2: PREVIEW & AI EDIT */}
        {appState === AppState.PREVIEW && generatedImage && (
          <div className="w-full space-y-6 animate-fade-in-up flex flex-col items-center">
            
            <div className="text-center space-y-1 mb-2">
                <h2 className="font-gaming text-2xl text-white uppercase tracking-[0.2em]">Preview Acquired</h2>
                <div className="h-1 w-24 bg-orange-500 mx-auto rounded-full"></div>
            </div>
            
            <div className="relative group perspective-1000">
                <div className="absolute -inset-4 bg-gradient-to-b from-orange-500/20 to-blue-500/20 rounded-full blur-3xl opacity-50"></div>
                <img src={generatedImage} alt="Badge Preview" className="relative w-[300px] rounded-lg shadow-2xl border border-slate-700 transition-transform transform group-hover:scale-[1.02] duration-500" />
            </div>

            <div className="w-full glass-panel bg-[#0a0f1c]/80 p-6 rounded-3xl border border-slate-700/50 shadow-2xl space-y-4">
                <div className="flex items-center gap-3 mb-2 border-b border-white/5 pb-4">
                    <div className="p-2 bg-purple-500/10 rounded-lg">
                        <Wand2 className="text-purple-400" size={24} />
                    </div>
                    <div>
                        <h3 className="text-white font-bold text-lg font-gaming uppercase tracking-wide">Gemini AI Polish</h3>
                        <p className="text-xs text-slate-400">Enhance visuals with GenAI</p>
                    </div>
                </div>
                
                <div className="relative">
                    <input
                        type="text"
                        value={aiPrompt}
                        onChange={(e) => setAiPrompt(e.target.value)}
                        placeholder="Describe effect (e.g. 'Electric sparks')"
                        className="w-full bg-black/30 border border-white/10 rounded-xl p-4 pr-10 text-white focus:border-purple-500/50 focus:ring-1 focus:ring-purple-500/50 focus:outline-none transition-all placeholder-slate-600"
                        disabled={isProcessing}
                    />
                </div>

                <div className="flex flex-wrap gap-2">
                    {AI_PROMPTS.map((prompt, i) => (
                        <button
                            key={i}
                            onClick={() => setAiPrompt(prompt)}
                            className="text-[10px] uppercase tracking-wider font-bold bg-white/5 hover:bg-purple-500/20 hover:text-purple-300 hover:border-purple-500/30 text-slate-400 py-2 px-3 rounded-lg border border-transparent transition-all"
                            disabled={isProcessing}
                        >
                            {prompt}
                        </button>
                    ))}
                </div>

                <button
                    onClick={handleAiEdit}
                    disabled={isProcessing}
                    className={`w-full font-bold py-4 rounded-xl transition-all flex items-center justify-center gap-2 text-lg mt-2 ${
                        isProcessing 
                        ? 'bg-slate-800 text-slate-500 cursor-not-allowed' 
                        : 'bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white shadow-lg shadow-purple-900/30 hover:shadow-purple-900/50'
                    }`}
                >
                    {isProcessing ? (
                        <>
                            <div className="animate-spin rounded-full h-5 w-5 border-2 border-white/20 border-t-white"></div>
                            <span className="animate-pulse">PROCESSING...</span>
                        </>
                    ) : (
                        <>
                            <Wand2 size={20} />
                            APPLY MAGIC
                        </>
                    )}
                </button>
            </div>
            
            <div className="w-full">
                 <button 
                    onClick={() => handleDownload(generatedImage)}
                    className="w-full bg-transparent hover:bg-white/5 border border-slate-700 hover:border-slate-500 text-slate-300 font-bold py-4 rounded-2xl flex items-center justify-center gap-2 transition-all"
                 >
                    <Download size={20} /> SKIP & DOWNLOAD
                 </button>
            </div>
          </div>
        )}

        {/* STEP 3: FINAL RESULT */}
        {appState === AppState.RESULT && editedImage && (
             <div className="w-full space-y-8 animate-fade-in-up flex flex-col items-center pt-4">
                <div className="text-center space-y-2 relative">
                    <div className="absolute -inset-10 bg-orange-500/20 blur-3xl rounded-full opacity-50"></div>
                    <h2 className="font-gaming text-4xl text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-yellow-200 to-orange-400 uppercase tracking-widest font-black drop-shadow-sm relative z-10 text-shadow-glow">
                        Legendary
                    </h2>
                    <p className="text-slate-400 text-sm font-mono relative z-10 tracking-widest">ITEM CRAFTED SUCCESSFULLY</p>
                </div>

                <div className="relative p-[2px] bg-gradient-to-b from-yellow-400 via-orange-500 to-transparent rounded-2xl shadow-[0_0_50px_rgba(234,179,8,0.3)]">
                    <div className="bg-slate-950 rounded-xl overflow-hidden relative">
                        <div className="absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent pointer-events-none z-20"></div>
                        <img src={editedImage} alt="AI Edited Badge" className="w-[320px] block" />
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4 w-full">
                    <button
                        onClick={() => handleDownload(editedImage)}
                        className="bg-slate-800 hover:bg-slate-700 border border-slate-600 hover:border-slate-500 text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2 transition-all active:scale-95"
                    >
                        <Download size={20} /> SAVE
                    </button>
                    <button
                        onClick={() => handleShare(editedImage)}
                        className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500 text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2 transition-all shadow-lg shadow-green-900/20 active:scale-95"
                    >
                        <Share2 size={20} /> SHARE
                    </button>
                </div>

                <button
                    onClick={() => setAppState(AppState.PREVIEW)}
                    className="text-slate-500 hover:text-orange-400 text-xs uppercase tracking-widest transition-colors py-2"
                >
                    Try different parameters
                </button>
             </div>
        )}

      </main>

      {/* Footer */}
      <footer className="border-t border-white/5 p-8 bg-[#0a0f1c]/80 backdrop-blur-sm mt-auto">
        <div className="max-w-xl mx-auto flex flex-col items-center text-center space-y-3">
            <div className="flex items-center gap-2 text-slate-500 text-sm">
                <span>Designed by</span>
                <span className="text-white font-bold font-gaming tracking-wider bg-white/5 px-2 py-0.5 rounded">GAURAV</span>
            </div>
            
            <a 
                href="https://instagram.com/gauravyt_" 
                target="_blank" 
                rel="noopener noreferrer"
                className="group flex items-center gap-2 text-orange-500 hover:text-orange-400 font-bold transition-colors bg-orange-500/5 hover:bg-orange-500/10 px-4 py-2 rounded-full border border-orange-500/20"
            >
                <Instagram size={16} className="group-hover:scale-110 transition-transform" /> 
                <span className="text-xs tracking-wide">@gauravyt_</span>
            </a>
            
            <button onClick={() => setShowAbout(true)} className="text-[10px] text-slate-600 mt-2 hover:text-slate-400 transition-colors">
                © {new Date().getFullYear()} • Fan Content Policy
            </button>
        </div>
      </footer>
    </div>
  );
};