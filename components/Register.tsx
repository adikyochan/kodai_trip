import React from 'react';
import { BrutalistButton } from './ui/BrutalistButton';
import { TripDetails } from '../types';
import { ExternalLink, AlertTriangle, Terminal, Ticket } from 'lucide-react';
import { GOOGLE_FORM_URL } from '../constants';

interface RegisterProps {
  details: TripDetails;
}

export const Register: React.FC<RegisterProps> = ({ details }) => {
  
  return (
    <section id="register" className="py-20 md:py-32 bg-neon-purple border-t-4 border-black px-4 relative overflow-hidden pb-32 md:pb-32">
      
      {/* Background Text Texture */}
      <div className="absolute inset-0 opacity-5 pointer-events-none flex flex-col justify-center overflow-hidden select-none">
        {Array.from({ length: 20 }).map((_, i) => (
            <div key={i} className="text-6xl md:text-9xl font-display font-bold text-black whitespace-nowrap leading-none">
                REGISTER REGISTER REGISTER
            </div>
        ))}
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        
        <div className="bg-black border-2 border-white p-6 md:p-12 shadow-[10px_10px_0px_0px_rgba(255,255,255,1)] md:shadow-[16px_16px_0px_0px_rgba(255,255,255,1)]">
            
            <div className="flex flex-col md:flex-row justify-between items-start mb-6 md:mb-8 border-b border-gray-800 pb-6">
                <div className="flex flex-col">
                    <div className="flex items-center gap-2 text-neon-purple mb-2 font-mono text-xs md:text-sm uppercase font-bold">
                        <Terminal size={16} />
                        <span>Secure_Connection_Requested</span>
                    </div>
                    <h2 className="text-4xl md:text-7xl font-display font-bold text-white uppercase leading-none tracking-tighter">
                        Final Call
                    </h2>
                </div>
                <div className="mt-4 md:mt-0">
                     <div className="bg-red-600 text-white px-4 py-1 font-mono font-bold text-xs animate-pulse inline-block transform -rotate-2">
                        URGENT // {details.batch}
                     </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
                
                <div className="font-mono text-gray-300 space-y-4 md:space-y-6 order-2 md:order-1">
                    <p className="text-base md:text-lg">
                        <span className="text-neon-purple">&gt;</span> THE GATEWAY IS OPEN.<br/>
                        <span className="text-neon-purple">&gt;</span> SLOTS ARE FILLING FAST.<br/>
                        <span className="text-neon-purple">&gt;</span> PROCEED TO EXTERNAL TERMINAL.
                    </p>

                    <div className="bg-gray-900 p-4 border border-gray-700">
                        <div className="flex justify-between mb-2 text-sm border-b border-gray-800 pb-2">
                            <span className="text-gray-500 flex items-center gap-2"><Ticket size={14}/> COST</span>
                            <span className="text-white font-bold text-lg">₹{details.price}</span>
                        </div>
                        <div className="flex justify-between mb-2 text-sm border-b border-gray-800 pb-2">
                            <span className="text-gray-500">DATE</span>
                            <span className="text-white font-bold">{details.date}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                            <span className="text-gray-500">VIBES</span>
                            <span className="text-white font-bold">IMMACULATE</span>
                        </div>
                    </div>
                </div>

                <div className="flex flex-col justify-center gap-4 order-1 md:order-2">
                    <a href={GOOGLE_FORM_URL} target="_blank" rel="noopener noreferrer" className="w-full">
                        <BrutalistButton fullWidth className="h-16 md:h-20 text-lg md:text-2xl group bg-white text-black hover:bg-neon-purple hover:text-white border-transparent">
                            LAUNCH FORM <ExternalLink className="ml-3 group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
                        </BrutalistButton>
                    </a>
                    <div className="flex items-center justify-center gap-2 text-[10px] md:text-xs font-mono text-gray-500">
                        <AlertTriangle size={12} />
                        <span>GOOGLE_ACCOUNT_REQUIRED</span>
                    </div>
                </div>

            </div>
            
            <div className="mt-8 pt-4 border-t border-gray-800 text-center">
                <p className="font-mono text-[10px] text-gray-600 uppercase tracking-widest">
                    By proceeding, you agree to have the best time of your life. No takebacks.
                </p>
            </div>

        </div>

      </div>
    </section>
  );
};