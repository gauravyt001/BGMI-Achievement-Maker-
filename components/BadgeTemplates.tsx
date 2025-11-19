import React, { forwardRef } from 'react';
import { BadgeData } from '../types';
import { Trophy, Target, Crown, Skull, Swords, Flame, Snowflake, EyeOff, Crosshair, Medal, Radiation, Bot, Ghost, Zap, Sword } from 'lucide-react';

interface BadgeProps {
  data: BadgeData;
}

// Internal BGMI Logo Component
const BgmiLogo = ({ className = "text-white", subColor = "text-orange-500" }: { className?: string, subColor?: string }) => (
  <div className={`absolute top-3 left-1/2 -translate-x-1/2 flex flex-col items-center z-30 pointer-events-none select-none w-full`}>
      <span className={`text-[10px] font-black tracking-[0.2em] uppercase leading-none drop-shadow-md ${className}`}>BATTLEGROUNDS</span>
      <span className={`text-[7px] font-bold tracking-widest leading-none mt-[2px] drop-shadow-sm ${subColor}`}>MOBILE INDIA</span>
  </div>
);

// --- EXISTING TEMPLATES ---

export const TacticalBadge = forwardRef<HTMLDivElement, BadgeProps>(({ data }, ref) => (
  <div
    ref={ref}
    className="w-[320px] h-[400px] bg-slate-900 relative overflow-hidden border-4 border-orange-500 shadow-2xl flex flex-col items-center text-center p-6 select-none"
    style={{
        backgroundImage: 'linear-gradient(45deg, #1e293b 25%, transparent 25%, transparent 75%, #1e293b 75%, #1e293b), linear-gradient(45deg, #1e293b 25%, transparent 25%, transparent 75%, #1e293b 75%, #1e293b)',
        backgroundSize: '20px 20px',
        backgroundPosition: '0 0, 10px 10px'
    }}
  >
    <div className="absolute top-0 left-0 w-full h-2 bg-orange-500"></div>
    <BgmiLogo />
    
    <div className="mt-8 mb-2 text-orange-500">
      <Target size={64} />
    </div>
    <h2 className="text-white font-gaming text-3xl uppercase tracking-wider mb-1">{data.achievement}</h2>
    <div className="w-24 h-1 bg-orange-500 mb-4"></div>
    
    <div className="bg-slate-800/90 p-4 rounded-lg border border-slate-600 w-full backdrop-blur-sm relative z-10">
      <h3 className="text-xl font-bold text-white font-gaming uppercase">{data.playerName}</h3>
      {data.teamName && <p className="text-slate-400 text-sm font-gaming uppercase tracking-widest">{data.teamName}</p>}
    </div>

    <div className="mt-auto w-full">
        <div className="flex justify-between items-end text-xs text-slate-400 font-mono border-t border-slate-700 pt-2">
            <span>{data.date}</span>
            <span className="text-right">{data.matchName}</span>
        </div>
    </div>
    <div className="absolute bottom-0 right-0 w-12 h-12 border-r-4 border-b-4 border-orange-500"></div>
    <div className="absolute top-0 left-0 w-12 h-12 border-l-4 border-t-4 border-orange-500"></div>
  </div>
));

export const RoyalBadge = forwardRef<HTMLDivElement, BadgeProps>(({ data }, ref) => (
  <div
    ref={ref}
    className="w-[320px] h-[400px] bg-indigo-950 relative overflow-hidden border-4 border-yellow-400 shadow-2xl flex flex-col items-center text-center p-6 select-none rounded-t-full"
  >
     <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
     <BgmiLogo className="text-yellow-100" subColor="text-yellow-400" />

    <div className="mt-10 mb-4 text-yellow-400 relative z-10 animate-pulse">
      <Crown size={72} />
    </div>
    
    <h2 className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 to-yellow-500 font-gaming text-4xl uppercase font-bold mb-2 relative z-10 drop-shadow-sm">
      {data.achievement}
    </h2>

    <div className="mt-6 bg-black/40 w-full py-4 relative z-10 border-y border-yellow-400/30">
        <h3 className="text-2xl text-white font-serif tracking-wide">{data.playerName}</h3>
        {data.teamName && <p className="text-yellow-200/80 text-sm uppercase mt-1">{data.teamName}</p>}
    </div>

    <div className="mt-auto mb-4 relative z-10">
        <p className="text-yellow-100/60 text-sm font-gaming">{data.matchName}</p>
        <p className="text-yellow-100/40 text-xs">{data.date}</p>
    </div>
  </div>
));

export const CyberBadge = forwardRef<HTMLDivElement, BadgeProps>(({ data }, ref) => (
  <div
    ref={ref}
    className="w-[320px] h-[400px] bg-black relative overflow-hidden border-x-8 border-cyan-500 shadow-[0_0_20px_rgba(6,182,212,0.5)] flex flex-col items-center text-center p-0 select-none clip-path-polygon"
  >
    <div className="absolute inset-0 bg-gradient-to-b from-cyan-900/20 to-black"></div>
    <BgmiLogo className="text-cyan-100" subColor="text-cyan-500" />
    
    <div className="absolute top-10 left-[-10px] w-[120%] h-2 bg-cyan-500/20 transform -rotate-6"></div>
    <div className="absolute bottom-20 left-[-10px] w-[120%] h-2 bg-pink-500/20 transform rotate-3"></div>

    <div className="mt-12 relative z-10 text-cyan-400">
        <Skull size={64} />
    </div>

    <h2 className="text-white font-gaming text-5xl font-black italic uppercase tracking-tighter relative z-10 mt-4 transform -skew-x-12">
        <span className="text-cyan-500 text-stroke-1">{data.achievement}</span>
    </h2>

    <div className="mt-auto mb-0 bg-gradient-to-t from-cyan-900 to-transparent w-full pt-12 pb-8 px-4">
         <h3 className="text-3xl text-white font-gaming uppercase tracking-widest">{data.playerName}</h3>
         <div className="flex justify-center gap-2 items-center mt-2 text-cyan-300 text-xs font-mono">
             <span>[{data.matchName}]</span>
             <span>::</span>
             <span>{data.date}</span>
         </div>
    </div>
  </div>
));

export const WinnerBadge = forwardRef<HTMLDivElement, BadgeProps>(({ data }, ref) => (
  <div
    ref={ref}
    className="w-[320px] h-[400px] bg-gradient-to-br from-green-900 to-black relative overflow-hidden border-4 border-green-400 rounded-xl shadow-2xl flex flex-col items-center text-center p-6 select-none"
  >
    <div className="absolute top-[-50px] right-[-50px] w-32 h-32 bg-green-500 blur-3xl opacity-20"></div>
    <BgmiLogo className="text-green-50" subColor="text-green-400" />

    <div className="mt-8 mb-4 text-green-400 bg-green-900/50 p-4 rounded-full border border-green-500/50">
      <Trophy size={56} />
    </div>
    
    <div className="border-b-2 border-green-500 w-2/3 mb-4"></div>

    <h2 className="text-white font-gaming text-2xl uppercase font-bold">{data.achievement}</h2>
    
    <div className="my-6">
       <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-b from-white to-green-200 font-gaming">{data.playerName}</h1>
       {data.teamName && <span className="px-2 py-1 bg-green-800 text-green-100 text-xs rounded mt-2 inline-block">{data.teamName}</span>}
    </div>

    <div className="mt-auto text-green-400/60 text-xs font-mono w-full flex justify-between px-4">
        <span>EVENT: {data.matchName}</span>
        <span>{data.date}</span>
    </div>
  </div>
));

export const PredatorBadge = forwardRef<HTMLDivElement, BadgeProps>(({ data }, ref) => (
  <div
    ref={ref}
    className="w-[320px] h-[400px] bg-slate-950 relative overflow-hidden border-2 border-red-600 shadow-2xl flex flex-col items-center text-center p-6 select-none"
  >
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-red-900/20 via-slate-950 to-slate-950"></div>
    <div className="absolute top-0 left-0 w-full h-full opacity-20" 
         style={{ backgroundImage: 'repeating-linear-gradient(45deg, #ef4444 0, #ef4444 1px, transparent 0, transparent 50%)', backgroundSize: '10px 10px' }}></div>
    
    <BgmiLogo className="text-red-50" subColor="text-red-500" />

    <div className="mt-12 relative z-10 mb-4">
        <div className="w-24 h-24 bg-gradient-to-b from-red-600 to-red-900 rounded-xl rotate-45 flex items-center justify-center border-2 border-red-400 shadow-[0_0_20px_rgba(220,38,38,0.5)]">
            <div className="-rotate-45 text-white">
                <Swords size={48} />
            </div>
        </div>
    </div>

    <h2 className="text-3xl font-gaming font-black uppercase text-white tracking-wider relative z-10 mt-2 drop-shadow-[0_2px_0_rgba(220,38,38,1)]">
        {data.achievement}
    </h2>

    <div className="w-full bg-red-950/50 border-y border-red-600/30 mt-6 py-3 backdrop-blur-sm relative z-10">
        <h3 className="text-xl font-bold text-red-50 uppercase tracking-widest">{data.playerName}</h3>
        {data.teamName && <div className="text-red-400 text-xs font-mono mt-1">[{data.teamName}]</div>}
    </div>

    <div className="mt-auto w-full flex justify-between items-center px-2 text-[10px] text-red-300/60 font-mono uppercase relative z-10">
        <div className="flex flex-col items-start">
            <span>Confirmed Kill</span>
            <span className="text-white">{data.date}</span>
        </div>
        <div className="flex flex-col items-end">
            <span>Operation</span>
            <span className="text-white">{data.matchName}</span>
        </div>
    </div>

    <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-red-500"></div>
    <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-red-500"></div>
    <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-red-500"></div>
    <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-red-500"></div>
  </div>
));

// --- NEW TEMPLATES (10) ---

export const InfernoBadge = forwardRef<HTMLDivElement, BadgeProps>(({ data }, ref) => (
  <div ref={ref} className="w-[320px] h-[400px] bg-orange-950 relative overflow-hidden border-4 border-orange-600 flex flex-col items-center p-6 select-none">
    <div className="absolute inset-0 bg-gradient-to-t from-red-900 via-orange-900 to-black opacity-90"></div>
    <BgmiLogo className="text-orange-100" subColor="text-orange-500" />
    <div className="mt-12 relative z-10 text-orange-500 drop-shadow-[0_0_10px_rgba(249,115,22,0.8)]">
      <Flame size={80} />
    </div>
    <h2 className="relative z-10 text-4xl font-black italic uppercase text-transparent bg-clip-text bg-gradient-to-b from-yellow-300 to-red-600 mt-4 font-gaming transform -skew-x-6">
      {data.achievement}
    </h2>
    <div className="relative z-10 mt-6 bg-black/60 border-l-4 border-orange-500 w-full p-4 backdrop-blur-md">
      <h3 className="text-2xl text-white font-gaming font-bold tracking-widest">{data.playerName}</h3>
      {data.teamName && <p className="text-orange-400 text-xs font-bold uppercase">{data.teamName}</p>}
    </div>
    <div className="mt-auto relative z-10 flex gap-4 text-xs text-orange-300/70 font-mono">
      <span>{data.matchName}</span>
      <span>•</span>
      <span>{data.date}</span>
    </div>
  </div>
));

export const FrozenBadge = forwardRef<HTMLDivElement, BadgeProps>(({ data }, ref) => (
  <div ref={ref} className="w-[320px] h-[400px] bg-cyan-950 relative overflow-hidden border-4 border-cyan-300 rounded-3xl flex flex-col items-center p-6 select-none">
    <div className="absolute inset-0 bg-gradient-to-b from-cyan-100/10 to-blue-900/80"></div>
    <BgmiLogo className="text-cyan-50" subColor="text-cyan-300" />
    <div className="mt-10 relative z-10 text-cyan-200 animate-pulse">
      <Snowflake size={72} />
    </div>
    <h2 className="relative z-10 text-3xl font-bold text-white mt-4 font-gaming uppercase tracking-wider drop-shadow-lg">
      {data.achievement}
    </h2>
    <div className="relative z-10 mt-6 bg-white/10 w-full p-4 rounded-xl border border-white/20 backdrop-blur-sm text-center">
      <h3 className="text-2xl text-cyan-100 font-gaming font-bold">{data.playerName}</h3>
      {data.teamName && <p className="text-cyan-300 text-xs uppercase tracking-widest mt-1">{data.teamName}</p>}
    </div>
    <div className="mt-auto relative z-10 text-cyan-400 text-xs font-gaming">
      {data.matchName} | {data.date}
    </div>
  </div>
));

export const StealthBadge = forwardRef<HTMLDivElement, BadgeProps>(({ data }, ref) => (
  <div ref={ref} className="w-[320px] h-[400px] bg-stone-900 relative overflow-hidden border-4 border-emerald-700 flex flex-col items-center p-6 select-none">
    <div className="absolute inset-0 opacity-20" style={{backgroundImage: 'radial-gradient(#064e3b 1px, transparent 1px)', backgroundSize: '10px 10px'}}></div>
    <BgmiLogo className="text-emerald-100" subColor="text-emerald-600" />
    <div className="mt-12 relative z-10 text-emerald-600">
      <EyeOff size={64} />
    </div>
    <h2 className="relative z-10 text-3xl font-bold text-stone-300 mt-4 font-mono uppercase tracking-[0.2em] border-b-2 border-emerald-700 pb-2">
      {data.achievement}
    </h2>
    <div className="relative z-10 mt-6 w-full flex flex-col items-start pl-4 border-l-2 border-emerald-600">
      <h3 className="text-2xl text-emerald-50 font-gaming uppercase">{data.playerName}</h3>
      {data.teamName && <p className="text-stone-500 text-xs uppercase">UNIT: {data.teamName}</p>}
    </div>
    <div className="mt-auto relative z-10 w-full flex justify-between text-[10px] text-stone-600 font-mono uppercase">
      <span>LOC: {data.matchName}</span>
      <span>T: {data.date}</span>
    </div>
  </div>
));

export const SniperBadge = forwardRef<HTMLDivElement, BadgeProps>(({ data }, ref) => (
  <div ref={ref} className="w-[320px] h-[400px] bg-black relative overflow-hidden flex flex-col items-center p-6 select-none rounded-full border-4 border-gray-700">
    <div className="absolute inset-0 flex items-center justify-center opacity-30 pointer-events-none">
       <div className="w-[90%] h-[90%] border border-green-500 rounded-full"></div>
       <div className="w-full h-[1px] bg-green-500 absolute"></div>
       <div className="h-full w-[1px] bg-green-500 absolute"></div>
    </div>
    <BgmiLogo className="text-gray-300" subColor="text-green-500" />
    
    <div className="mt-16 relative z-10 text-green-500">
      <Crosshair size={64} />
    </div>
    <h2 className="relative z-10 text-2xl font-bold text-green-400 mt-2 font-gaming uppercase tracking-widest">
      {data.achievement}
    </h2>
    <div className="relative z-10 mt-4 text-center">
      <h3 className="text-3xl text-white font-gaming uppercase tracking-wider">{data.playerName}</h3>
      {data.teamName && <p className="text-gray-500 text-xs mt-1">CLAN: {data.teamName}</p>}
    </div>
    <div className="mt-auto relative z-10 text-green-800 font-mono text-xs mb-8">
       TARGET ACQUIRED: {data.date}
    </div>
  </div>
));

export const ConquerorBadge = forwardRef<HTMLDivElement, BadgeProps>(({ data }, ref) => (
  <div ref={ref} className="w-[320px] h-[400px] bg-gradient-to-br from-red-900 to-yellow-900 relative overflow-hidden border-8 border-double border-yellow-500 flex flex-col items-center p-6 select-none shadow-2xl">
    <BgmiLogo className="text-yellow-200" subColor="text-yellow-500" />
    <div className="mt-8 relative z-10 text-yellow-400 drop-shadow-lg">
      <Medal size={80} />
    </div>
    <h2 className="relative z-10 text-3xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 via-yellow-400 to-yellow-200 mt-4 uppercase tracking-widest text-center">
      {data.achievement}
    </h2>
    <div className="relative z-10 mt-6 border-t border-b border-yellow-500/50 py-3 w-full text-center bg-black/20">
      <h3 className="text-2xl text-white font-gaming uppercase">{data.playerName}</h3>
      {data.teamName && <p className="text-yellow-300/80 text-xs uppercase font-serif mt-1">{data.teamName}</p>}
    </div>
    <div className="mt-auto relative z-10 text-yellow-600 text-xs font-serif italic">
      {data.matchName} • {data.date}
    </div>
  </div>
));

export const BiohazardBadge = forwardRef<HTMLDivElement, BadgeProps>(({ data }, ref) => (
  <div ref={ref} className="w-[320px] h-[400px] bg-yellow-500 relative overflow-hidden border-4 border-black flex flex-col items-center p-6 select-none">
    <div className="absolute inset-0" style={{backgroundImage: 'repeating-linear-gradient(45deg, #000 0, #000 10px, #eab308 10px, #eab308 20px)', opacity: 0.1}}></div>
    <div className="absolute top-0 left-0 w-full h-8 bg-black flex items-center justify-center">
         <span className="text-yellow-500 font-bold tracking-widest text-xs">CAUTION // CAUTION // CAUTION</span>
    </div>
    <div className="mt-8">
        <BgmiLogo className="text-black" subColor="text-slate-800" />
    </div>
    
    <div className="mt-8 relative z-10 text-black animate-pulse">
      <Radiation size={72} />
    </div>
    <h2 className="relative z-10 text-4xl font-black text-black mt-2 font-gaming uppercase tracking-tighter">
      {data.achievement}
    </h2>
    <div className="relative z-10 mt-4 bg-black text-yellow-500 w-full p-4 transform -rotate-1 text-center shadow-xl">
      <h3 className="text-2xl font-gaming uppercase">{data.playerName}</h3>
    </div>
     {data.teamName && <p className="relative z-10 mt-2 text-black font-bold uppercase tracking-widest text-sm">{data.teamName}</p>}
    
    <div className="mt-auto relative z-10 w-full flex justify-between text-[10px] font-bold text-black border-t-2 border-black pt-2">
       <span>ZONE: {data.matchName}</span>
       <span>{data.date}</span>
    </div>
  </div>
));

export const MechaBadge = forwardRef<HTMLDivElement, BadgeProps>(({ data }, ref) => (
  <div ref={ref} className="w-[320px] h-[400px] bg-slate-300 relative overflow-hidden border-4 border-slate-500 flex flex-col items-center p-6 select-none">
    <div className="absolute inset-0 grid grid-cols-6 grid-rows-6">
        {Array.from({length: 36}).map((_,i) => <div key={i} className="border border-slate-400/30"></div>)}
    </div>
    <BgmiLogo className="text-slate-800" subColor="text-slate-600" />
    
    <div className="mt-10 relative z-10 text-slate-700 p-4 border-2 border-slate-500 rounded-full bg-slate-200 shadow-inner">
      <Bot size={56} />
    </div>
    <h2 className="relative z-10 text-3xl font-bold text-slate-800 mt-4 font-gaming uppercase tracking-widest">
      {data.achievement}
    </h2>
    
    <div className="relative z-10 mt-6 w-full bg-slate-800 text-slate-200 p-3 clip-path-polygon text-center border-l-4 border-blue-500">
      <h3 className="text-xl font-mono uppercase">{data.playerName}</h3>
    </div>
    {data.teamName && <div className="relative z-10 mt-2 text-slate-600 font-mono text-xs">[UNIT: {data.teamName}]</div>}
    
    <div className="mt-auto relative z-10 text-slate-500 text-[10px] font-mono w-full text-right">
       SYS.LOG: {data.date} // {data.matchName}
    </div>
  </div>
));

export const PhantomBadge = forwardRef<HTMLDivElement, BadgeProps>(({ data }, ref) => (
  <div ref={ref} className="w-[320px] h-[400px] bg-purple-950 relative overflow-hidden border-x-4 border-purple-500 flex flex-col items-center p-6 select-none">
    <div className="absolute inset-0 bg-gradient-to-t from-black via-purple-900/50 to-transparent"></div>
    <BgmiLogo className="text-purple-200" subColor="text-purple-500" />
    
    <div className="mt-12 relative z-10 text-purple-400 opacity-80">
      <Ghost size={72} />
    </div>
    <h2 className="relative z-10 text-4xl font-thin text-purple-100 mt-2 font-gaming uppercase tracking-[0.3em] text-center blur-[0.5px]">
      {data.achievement}
    </h2>
    
    <div className="relative z-10 mt-8 w-full text-center">
      <h3 className="text-3xl text-white font-gaming uppercase tracking-widest drop-shadow-[0_0_10px_rgba(168,85,247,0.8)]">{data.playerName}</h3>
      {data.teamName && <p className="text-purple-400 text-xs uppercase mt-2 tracking-widest">{data.teamName}</p>}
    </div>

    <div className="mt-auto relative z-10 w-full text-center text-purple-500/60 text-xs font-gaming">
        {data.matchName} • {data.date}
    </div>
  </div>
));

export const SamuraiBadge = forwardRef<HTMLDivElement, BadgeProps>(({ data }, ref) => (
  <div ref={ref} className="w-[320px] h-[400px] bg-red-900 relative overflow-hidden border-4 border-black flex flex-col items-center p-6 select-none">
    <div className="absolute inset-0 bg-white clip-path-polygon-diag"></div>
    <div className="absolute top-4 right-4 w-20 h-20 bg-red-600 rounded-full opacity-80"></div>
    <BgmiLogo className="text-black" subColor="text-red-900" />
    
    <div className="mt-12 relative z-10 text-black drop-shadow-md">
      <Sword size={72} />
    </div>
    <h2 className="relative z-10 text-4xl font-black text-black mt-4 font-gaming uppercase tracking-tighter drop-shadow-sm">
      {data.achievement}
    </h2>
    
    <div className="relative z-10 mt-6 bg-black text-white py-2 px-8 skew-x-12 border-l-4 border-red-600">
      <h3 className="text-xl font-gaming uppercase -skew-x-12">{data.playerName}</h3>
    </div>
    {data.teamName && <p className="relative z-10 mt-2 text-red-900 font-bold uppercase text-xs">{data.teamName}</p>}

    <div className="mt-auto relative z-10 w-full flex justify-between text-xs font-bold text-red-950">
        <span>{data.date}</span>
        <span>{data.matchName}</span>
    </div>
  </div>
));

export const NeonSpeedBadge = forwardRef<HTMLDivElement, BadgeProps>(({ data }, ref) => (
  <div ref={ref} className="w-[320px] h-[400px] bg-slate-900 relative overflow-hidden border-4 border-pink-500 flex flex-col items-center p-6 select-none">
    <div className="absolute inset-0 bg-gradient-to-b from-indigo-900 via-purple-900 to-pink-900"></div>
    <div className="absolute bottom-0 w-full h-1/2 bg-[linear-gradient(0deg,transparent_24%,rgba(255,255,255,.05)_25%,rgba(255,255,255,.05)_26%,transparent_27%,transparent_74%,rgba(255,255,255,.05)_75%,rgba(255,255,255,.05)_76%,transparent_77%,transparent),linear-gradient(90deg,transparent_24%,rgba(255,255,255,.05)_25%,rgba(255,255,255,.05)_26%,transparent_27%,transparent_74%,rgba(255,255,255,.05)_75%,rgba(255,255,255,.05)_76%,transparent_77%,transparent)] bg-[length:30px_30px] perspective-grid"></div>
    
    <BgmiLogo className="text-pink-200" subColor="text-cyan-400" />
    
    <div className="mt-10 relative z-10 text-yellow-400 drop-shadow-[0_0_15px_rgba(250,204,21,0.8)]">
      <Zap size={72} />
    </div>
    
    <h2 className="relative z-10 text-4xl font-black italic text-white mt-4 font-gaming uppercase tracking-wider transform -skew-x-12 text-shadow-neon">
      {data.achievement}
    </h2>
    
    <div className="relative z-10 mt-6 border-2 border-cyan-400 p-2 w-full text-center rounded shadow-[0_0_15px_rgba(34,211,238,0.5)] bg-black/30 backdrop-blur">
      <h3 className="text-2xl text-cyan-300 font-gaming uppercase">{data.playerName}</h3>
      {data.teamName && <p className="text-pink-400 text-xs uppercase mt-1">{data.teamName}</p>}
    </div>

    <div className="mt-auto relative z-10 text-white/60 text-xs font-mono w-full flex justify-between">
        <span>{data.matchName}</span>
        <span>{data.date}</span>
    </div>
  </div>
));
