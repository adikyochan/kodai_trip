import React from 'react';
import { TripDetails } from '../types';
import { BrutalistButton } from './ui/BrutalistButton';
import { ArrowDown, Star, Crosshair, Zap, MousePointer2 } from 'lucide-react';

interface HeroProps {
  details: TripDetails;
}

export const Hero: React.FC<HeroProps> = ({ details }) => {
  return (
    <section className="min-h-screen relative flex flex-col bg-void-black pt-20 md:pt-24 overflow-hidden">
      
      {/* Grid Background */}
      <div className="absolute inset-0 z-0 bg-grid-pattern bg-[length:30px_30px] md:bg-[length:40px_40px] opacity-20 pointer-events-none"></div>

      {/* Floating Elements - Y2K Decor */}
      <div className="absolute top-28 right-4 md:right-20 text-neon-purple animate-spin-slow mix-blend-screen z-20 pointer-events-none">
        <Star strokeWidth={1} fill="currentColor" className="opacity-50 w-[60px] h-[60px] md:w-[80px] md:h-[80px]" />
      </div>
      <div className="absolute bottom-40 left-4 md:left-10 text-white opacity-20 md:opacity-30 z-0">
        <Crosshair className="w-[48px] h-[48px] md:w-[64px] md:h-[64px]" />
      </div>
      
      <div className="absolute top-1/2 left-[-30px] md:left-[-50px] -rotate-90 text-gray-800 font-display font-bold text-6xl md:text-9xl opacity-20 pointer-events-none whitespace-nowrap z-0">
        SYSTEM_OVERRIDE
      </div>

      <div className="relative z-10 flex-grow flex flex-col px-4 md:px-6 max-w-7xl mx-auto w-full">
        
        {/* Top Bar */}
        <div className="flex flex-wrap justify-between items-center py-3 md:py-4 border-b border-white/30 mb-6 md:mb-12 bg-black/50 backdrop-blur-md">
            <div className="flex gap-2 items-center">
                <div className="w-2 h-2 md:w-3 md:h-3 bg-neon-purple animate-pulse"></div>
                <span className="font-mono text-white text-xs md:text-sm tracking-widest">SERVER_TIME: {new Date().getFullYear()}</span>
            </div>
            <div className="flex items-center gap-2 md:gap-4">
                <span className="font-mono text-[10px] md:text-xs text-neon-purple hidden sm:inline-block">/// PROTOCOL_INITIATED</span>
                <div className="font-display text-[10px] md:text-sm text-white tracking-[0.2em] md:tracking-[0.3em] border border-neon-purple px-2 py-1 bg-deep-purple/50">
                    BATCH_{details.batch}
                </div>
            </div>
        </div>

        {/* Main Content */}
        <div className="flex flex-col items-start justify-center flex-grow pb-16 md:pb-20 relative">
          
          {/* Mobile Sticker */}
          <div className="md:hidden absolute right-0 top-0 rotate-6 z-20">
             <div className="bg-neon-purple text-black px-3 py-1 font-mono text-xs font-bold border border-white shadow-sm">
                VIBES_ONLY
             </div>
          </div>

          {/* Desktop Sticker */}
          <div className="absolute right-0 top-0 md:top-20 rotate-12 hidden lg:block z-20">
             <div className="border border-white bg-neon-purple text-black p-4 font-mono text-center shadow-[4px_4px_0px_0px_#ffffff] transform hover:scale-110 transition-transform cursor-help">
                <p className="font-bold text-xl">NO SLEEP</p>
                <p className="text-xs">JUST VIBES</p>
             </div>
          </div>

          <div className="relative mb-6 md:mb-8 w-full">
             <div className="font-mono text-neon-purple text-sm md:text-lg mb-2 flex items-center gap-2">
                <Zap className="w-[14px] h-[14px] md:w-[16px] md:h-[16px]" />
                <span className="tracking-widest">INCOMING_TRANSMISSION</span>
             </div>
             
             {/* MASSIVE TITLE */}
             <h1 className="font-display font-bold text-[3.5rem] sm:text-[5rem] md:text-[9rem] lg:text-[11rem] text-white leading-[0.85] tracking-tighter uppercase break-words mix-blend-difference relative z-10">
                Kodai<br/>
                {/* Thinner outline: 0.5px on mobile, 1px on desktop */}
                <span className="text-transparent [-webkit-text-stroke:0.5px_white] md:[-webkit-text-stroke:1px_white] hover:[-webkit-text-stroke:0px_transparent] hover:text-neon-purple transition-all duration-300 cursor-default relative">
                  kanal
                  <MousePointer2 className="absolute -bottom-4 -right-4 text-neon-purple w-8 h-8 md:w-16 md:h-16 opacity-0 hover:opacity-100 transition-opacity hidden md:block" />
                </span>
             </h1>
             
             <div className="mt-6 md:mt-8 flex flex-col md:flex-row gap-6 md:gap-8 items-start md:items-center">
                <p className="max-w-md font-mono text-gray-300 text-sm md:text-lg leading-relaxed bg-gray-900/80 p-3 md:p-4 border-l-2 border-neon-purple backdrop-blur-sm">
                    &gt; OBJECTIVE: SURVIVE THE WEEKEND.<br/>
                    &gt; STATUS: LOADING ASSETS...<br/>
                    &gt; DON'T FORGET YOUR JACKET.
                </p>
                <div className="animate-bounce hidden md:block">
                    <ArrowDown size={32} className="text-neon-purple" />
                </div>
             </div>
          </div>

          <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-8 items-end mt-4 md:mt-8">
             <div className="flex flex-col gap-4 w-full md:w-auto">
                <div className="flex items-baseline gap-4 text-white bg-black/80 inline-block p-2 border-t border-b border-gray-800 w-fit">
                    <span className="font-display text-xs md:text-sm tracking-widest text-gray-400">CREDITS_REQUIRED</span>
                    <span className="font-mono text-4xl md:text-6xl text-neon-purple text-shadow-glow">₹{details.price}</span>
                </div>
                <a href="#register" className="w-full md:w-auto">
                    <BrutalistButton className="w-full md:w-auto text-lg md:text-xl" fullWidth={true}>
                        JOIN_THE_LOBBY
                    </BrutalistButton>
                </a>
             </div>

             {/* Retro Data Block */}
             <div className="hidden md:flex justify-end">
                <div className="border border-gray-800 p-6 bg-black w-64 relative group hover:border-neon-purple transition-colors">
                    <div className="absolute -top-3 -right-3 bg-white text-black px-2 font-bold font-mono text-xs">SYS_INFO</div>
                    <div className="grid grid-cols-1 gap-2 font-mono text-xs text-gray-400">
                        <div className="flex justify-between border-b border-gray-900 pb-1">
                            <span>LOC</span>
                            <span className="text-white">TN, INDIA</span>
                        </div>
                        <div className="flex justify-between border-b border-gray-900 pb-1">
                            <span>DATE</span>
                            <span className="text-white">{details.date}</span>
                        </div>
                        <div className="flex justify-between border-b border-gray-900 pb-1">
                            <span>WEATHER</span>
                            <span className="text-white">CHILL</span>
                        </div>
                        <div className="mt-2 text-neon-purple text-center font-bold animate-pulse">
                            &lt;&lt;&lt; READY TO DEPLOY &gt;&gt;&gt;
                        </div>
                    </div>
                </div>
             </div>
          </div>

        </div>
      </div>

      {/* Marquee Footer */}
      <div className="w-full bg-neon-purple text-black py-2 md:py-3 overflow-hidden border-y border-white">
         <div className="animate-marquee whitespace-nowrap font-display font-bold text-sm md:text-xl tracking-widest flex gap-8">
            <span>CS01 FINAL TRIP</span>
            <span className="text-white stroke-black">///</span>
            <span>KODAIKANAL 2024</span>
            <span className="text-white stroke-black">///</span>
            <span>CORE MEMORIES UNLOCKED</span>
            <span className="text-white stroke-black">///</span>
            <span>TOUCH GRASS</span>
            <span className="text-white stroke-black">///</span>
            <span>NO RAGRETS</span>
            <span className="text-white stroke-black">///</span>
            <span>CS01 FINAL TRIP</span>
            <span className="text-white stroke-black">///</span>
            <span>KODAIKANAL 2024</span>
         </div>
      </div>
    </section>
  );
};