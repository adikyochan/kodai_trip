import React from 'react';
import { LOCATIONS } from '../constants';
import { Crosshair, MapPin, Hash, MousePointerClick } from 'lucide-react';

export const Itinerary: React.FC = () => {
  return (
    <section id="itinerary" className="py-12 md:py-24 bg-black relative overflow-hidden">
      
      <div className="absolute top-20 left-0 w-full h-px bg-gradient-to-r from-transparent via-neon-purple to-transparent opacity-50"></div>
      
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 md:px-6 mb-8 md:mb-20 text-center">
        <div className="inline-flex items-center gap-2 border border-neon-purple px-3 py-1 mb-6 rounded-full bg-neon-purple/10">
            <div className="w-2 h-2 bg-neon-purple rounded-full animate-ping"></div>
            <span className="font-mono text-neon-purple text-[10px] md:text-xs tracking-widest">LOADING MAP DATA...</span>
        </div>
        <h2 className="text-5xl md:text-8xl font-display font-bold text-white uppercase tracking-tighter mb-4 leading-none">
          The <span className="text-neon-purple">Map</span>
        </h2>
        <p className="font-mono text-gray-400 max-w-xl mx-auto text-sm md:text-base">
          &gt; SCANNING SECTOR 7G<br/>
          &gt; 8 POIS DETECTED. PREPARE FOR VISUAL CONFIRMATION.
        </p>
        <div className="md:hidden mt-4 text-gray-600 text-xs font-mono flex justify-center items-center gap-1 animate-pulse">
           <MousePointerClick size={12} /> TAP CARDS FOR INFO
        </div>
      </div>

      {/* Card Layout */}
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-12">
          {LOCATIONS.map((loc, idx) => (
            <div 
                key={loc.id} 
                className={`
                    group relative bg-gray-900 border border-white p-2 
                    hover:border-neon-purple
                    transition-all duration-300 ease-out
                    ${idx % 2 === 0 ? 'md:translate-y-8' : ''}
                `}
            >
              {/* Floating Badge */}
              <div className="absolute -top-3 -right-3 md:-top-4 md:-right-4 z-30 bg-neon-purple text-black font-mono font-bold w-8 h-8 md:w-10 md:h-10 flex items-center justify-center border border-white rounded-full transform group-hover:rotate-12 transition-transform shadow-lg text-xs md:text-base">
                {idx + 1}
              </div>

              {/* Image Container */}
              <div className="aspect-[4/3] relative overflow-hidden border-b border-white/20 bg-black">
                <div className="absolute inset-0 bg-neon-purple/30 opacity-0 group-hover:opacity-100 z-10 transition-opacity mix-blend-color pointer-events-none"></div>
                <img 
                  src={loc.image} 
                  alt={loc.name} 
                  className="w-full h-full object-cover grayscale contrast-125 group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
                  loading="lazy"
                />
                <div className="absolute bottom-2 left-2 bg-black/80 text-white px-2 py-0.5 text-[10px] font-mono z-20 border border-gray-700">
                    IMG_00{idx + 1}.JPG
                </div>
              </div>

              {/* Content - Reduced padding on mobile */}
              <div className="p-3 md:p-6 bg-black relative overflow-hidden">
                <div className="absolute top-0 right-0 p-2 opacity-10 pointer-events-none">
                    <Hash size={60} className="text-white md:w-20 md:h-20" />
                </div>

                {/* Smaller title on mobile */}
                <h3 className="font-display text-xl md:text-2xl text-white mb-2 md:mb-3 leading-none uppercase group-hover:text-neon-purple transition-colors relative z-10">
                  {loc.name}
                </h3>
                {/* Smaller text on mobile */}
                <p className="font-mono text-gray-400 text-xs md:text-sm leading-relaxed mb-4 md:mb-6 relative z-10 border-l border-gray-800 pl-3 group-hover:border-neon-purple transition-colors">
                  {loc.description}
                </p>

                <div className="flex flex-wrap gap-2 mt-auto relative z-10">
                  {loc.tags.map(tag => (
                    <span key={tag} className="text-[9px] md:text-[10px] font-bold font-mono uppercase bg-gray-800 text-gray-300 px-2 py-1 rounded-sm group-hover:bg-neon-purple group-hover:text-black transition-colors">
                      {tag}
                    </span>
                  ))}
                </div>
                
                <div className="mt-4 md:mt-6 flex justify-between items-center border-t border-gray-800 pt-3 md:pt-4">
                    <div className="flex items-center gap-1 text-[10px] font-mono text-gray-500">
                        <MapPin size={10} className="md:w-3 md:h-3" />
                        <span>LAT_LONG_HIDDEN</span>
                    </div>
                    <Crosshair size={14} className="text-gray-700 group-hover:text-white transition-colors md:w-4 md:h-4" />
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Decorative End */}
        <div className="mt-16 md:mt-32 text-center font-mono text-gray-600 text-xs md:text-sm">
            *** END OF SECTOR REPORT ***
        </div>
      </div>
    </section>
  );
};