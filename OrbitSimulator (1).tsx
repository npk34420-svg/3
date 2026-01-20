
import React from 'react';

interface OrbitSimulatorProps {
  age: number; // 0 to 29.53
}

export const OrbitSimulator: React.FC<OrbitSimulatorProps> = ({ age }) => {
  // angle in degrees (0 - 360)
  const angle = (age / 29.53) * 360;
  
  return (
    <div className="relative w-full aspect-square max-w-[400px] mx-auto flex items-center justify-center bg-slate-900/40 rounded-full border border-blue-500/20 shadow-2xl overflow-hidden p-8">
      {/* Sun (Fixed Left or far away) - Represented as glow from right */}
      <div className="absolute -right-10 top-1/2 -translate-y-1/2 w-32 h-64 bg-yellow-400 blur-[80px] opacity-40 rounded-full"></div>
      <div className="absolute -right-4 top-1/2 -translate-y-1/2 flex flex-col items-center">
        <div className="w-16 h-16 bg-yellow-500 rounded-full shadow-[0_0_50px_rgba(234,179,8,0.8)] animate-pulse"></div>
        <span className="text-[10px] text-yellow-200 mt-2 font-bold uppercase tracking-widest">The Sun</span>
      </div>

      {/* Earth (Center) */}
      <div className="relative z-10 flex flex-col items-center">
        <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-500 via-blue-600 to-green-500 shadow-[0_0_30px_rgba(59,130,246,0.5)] border-2 border-blue-300/30 overflow-hidden">
           {/* Simple Earth pattern */}
           <div className="w-full h-full opacity-30 bg-[url('https://www.transparenttextures.com/patterns/world-map.png')] bg-center bg-cover animate-[spin_20s_linear_infinite]"></div>
        </div>
        <span className="text-xs text-blue-200 mt-2 font-medium">Earth</span>
      </div>

      {/* Moon Orbit Path */}
      <div className="absolute w-[80%] h-[80%] border border-dashed border-blue-400/20 rounded-full"></div>

      {/* Moon (Rotating) */}
      <div 
        className="absolute w-full h-full pointer-events-none transition-transform duration-1000 ease-out"
        style={{ transform: `rotate(${angle}deg)` }}
      >
        <div className="absolute top-[10%] left-1/2 -translate-x-1/2 pointer-events-auto flex flex-col items-center">
           <div className="w-8 h-8 rounded-full bg-slate-300 shadow-lg border border-slate-400">
             <div className="w-full h-full bg-black/50 rounded-full" style={{ clipPath: 'inset(0 50% 0 0)' }}></div>
           </div>
           <span className="text-[10px] text-slate-300 mt-1 rotate-[angle]">Moon</span>
        </div>
      </div>
      
      {/* Rays of Sun */}
      <div className="absolute right-0 top-0 bottom-0 w-1/2 pointer-events-none">
        {[...Array(5)].map((_, i) => (
          <div 
            key={i} 
            className="h-px bg-gradient-to-l from-yellow-200/20 to-transparent absolute right-0"
            style={{ top: `${20 + i * 15}%`, width: '100%' }}
          ></div>
        ))}
      </div>
    </div>
  );
};
