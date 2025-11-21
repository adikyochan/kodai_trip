import React from 'react';
import { UploadCloud, HardDrive, Smartphone, Eye, Globe, Disc } from 'lucide-react';
import { BrutalistButton } from './ui/BrutalistButton';

export const Upload: React.FC = () => {
  const driveLink = "https://drive.google.com/drive/folders/1BAMoXXzw-WpnK2ESzl4tTR6K8Bnt9Knr?usp=drive_link"; 

  return (
    <section id="upload" className="py-16 md:py-24 bg-white text-black relative overflow-hidden">
      
      {/* Decor */}
      <div className="absolute -right-20 top-20 rotate-45 text-gray-100 font-display font-bold text-[8rem] md:text-9xl select-none pointer-events-none z-0">
        DATA
      </div>
      
      {/* Y2K Globe - Mobile optimized position */}
      <div className="absolute -left-10 bottom-10 text-gray-100 animate-spin-slow z-0 opacity-50 md:opacity-100">
        <Globe size={200} strokeWidth={0.5} />
      </div>

      <div className="max-w-4xl mx-auto px-4 flex flex-col items-center justify-center text-center relative z-10">
        
        <div className="inline-flex items-center gap-2 bg-black text-white px-3 py-1 font-mono text-xs md:text-sm mb-6 md:mb-8 border-2 border-neon-purple shadow-[4px_4px_0px_0px_#bf00ff]">
            <Eye size={14} />
            <span>SYNC_PROTOCOL_V2</span>
        </div>

        <h2 className="font-display font-bold text-5xl md:text-8xl mb-6 md:mb-8 uppercase tracking-tighter leading-[0.9]">
            Memory<br/><span className="text-stroke-purple text-transparent text-neon-purple">Dump</span>
        </h2>
        
        <div className="relative group w-full max-w-xl">
            <div className="absolute -inset-1 bg-neon-purple opacity-20 blur group-hover:opacity-40 transition duration-200"></div>
            <p className="relative font-mono text-lg md:text-xl mb-8 md:mb-10 font-bold border-2 border-black p-4 md:p-6 bg-gray-50 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
                PICS OR IT DIDN'T HAPPEN. UPLOAD YOUR FOOTAGE TO THE CENTRAL REPOSITORY.
            </p>
        </div>
        
        <div className="flex flex-col md:flex-row gap-4 md:gap-8 font-mono text-xs md:text-sm text-gray-600 mb-8 md:mb-10 bg-gray-100 p-4 w-full md:w-auto justify-center rounded-sm border border-gray-200">
            <div className="flex items-center justify-center gap-2">
                <Smartphone size={16} />
                <span>MOBILE_FRIENDLY</span>
            </div>
            <div className="hidden md:block text-gray-300">|</div>
            <div className="flex items-center justify-center gap-2">
                <HardDrive size={16} />
                <span>RAW_FILES_OK</span>
            </div>
            <div className="hidden md:block text-gray-300">|</div>
            <div className="flex items-center justify-center gap-2">
                <Disc size={16} className="animate-spin" />
                <span>NO_COMPRESSION</span>
            </div>
        </div>

        <a href={driveLink} target="_blank" rel="noopener noreferrer" className="w-full md:w-auto">
            <BrutalistButton variant="secondary" className="text-lg md:text-xl px-8 md:px-12 py-4 md:py-6 w-full md:w-auto border border-black-200 border-1">
                ACCESS_DRIVE <UploadCloud size={24} className="ml-2" />
            </BrutalistButton>
        </a>

      </div>
    </section>
  );
};
