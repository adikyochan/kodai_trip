import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-black border-t border-gray-800 py-12 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none"></div>
        <div className="relative z-10">
            <div className="font-display font-bold text-4xl text-white mb-4 tracking-widest">
                CS01<span className="text-neon-purple">_ENDGAME</span>
            </div>
            <div className="flex justify-center gap-4 font-mono text-gray-500 text-xs mb-8">
                <span>EST. 2024</span>
                <span>///</span>
                <span>KODAIKANAL</span>
            </div>
            <p className="font-mono text-gray-700 text-[10px] tracking-widest">
                SYSTEM_DESIGN: BRUTALIST_PURPLE_V2.0
            </p>
        </div>
    </footer>
  );
};