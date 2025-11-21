import React, { useState, useEffect } from 'react';
import { Menu, X, Map, Camera, UserPlus, Hexagon } from 'lucide-react';
import { TripDetails } from '../types';

interface NavbarProps {
  details: TripDetails;
}

export const Navbar: React.FC<NavbarProps> = ({ details }) => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isOpen]);

  const navLinks = [
    { name: "ITINERARY", icon: <Map size={24} />, href: "#itinerary", desc: "WAYPOINTS" },
    { name: "UPLOAD", icon: <Camera size={24} />, href: "#upload", desc: "DATA_DUMP" },
    { name: "REGISTER", icon: <UserPlus size={24} />, href: "#register", desc: "JOIN_SERVER" },
  ];

  return (
    <>
      <nav className="fixed top-0 left-0 w-full z-50 px-4 md:px-6 py-6 flex justify-between items-center pointer-events-none mix-blend-difference text-white">
        {/* Logo Area */}
        <div className="pointer-events-auto group cursor-pointer">
            <div className="flex items-center gap-2">
                <Hexagon className="text-white group-hover:text-neon-purple transition-colors" size={32} strokeWidth={1.5} />
                <div className="flex flex-col leading-none">
                    <span className="font-display font-bold text-lg tracking-wider">CS01</span>
                    <span className="font-mono text-[10px] text-gray-400">FINAL_EXPEDITION</span>
                </div>
            </div>
        </div>
        
        {/* Menu Button */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="pointer-events-auto flex items-center gap-2 group"
        >
          <span className="hidden md:block font-mono text-sm group-hover:text-neon-purple transition-colors">MENU</span>
          <div className="bg-white text-black p-2 group-hover:bg-neon-purple group-hover:text-white transition-colors border border-transparent group-hover:border-white">
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </div>
        </button>
      </nav>

      {/* Fullscreen Overlay */}
      <div className={`fixed inset-0 bg-black z-40 transition-transform duration-500 ease-out ${isOpen ? 'translate-y-0' : '-translate-y-full'}`}>
        <div className="absolute inset-0 grid grid-cols-1 md:grid-cols-12 h-full">
           
           {/* Decoration Lines */}
           <div className="hidden md:block md:col-span-4 border-r border-gray-800 p-12 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-full bg-grid-pattern bg-[length:20px_20px] opacity-10"></div>
              <div className="relative z-10 flex flex-col justify-between h-full text-gray-500 font-mono text-sm">
                  <div>
                      <p className="mb-4">/// SYSTEM_DIAGNOSTICS</p>
                      <p>MEMORY: 64TB</p>
                      <p>STATUS: ONLINE</p>
                  </div>
                  <div className="w-32 h-32 border border-gray-800 rounded-full animate-spin-slow flex items-center justify-center">
                      <div className="w-2 h-2 bg-neon-purple"></div>
                  </div>
              </div>
           </div>

           {/* Links */}
           <div className="col-span-1 md:col-span-8 flex flex-col justify-center p-8 md:p-24 bg-black">
              <ul className="space-y-2">
                {navLinks.map((link, idx) => (
                  <li key={idx} className="group">
                    <a 
                      href={link.href} 
                      onClick={() => setIsOpen(false)}
                      className="flex items-center justify-between border-b border-gray-800 py-6 hover:border-neon-purple hover:bg-gray-900/30 transition-all px-4"
                    >
                      <div className="flex items-baseline gap-6">
                          <span className="font-mono text-neon-purple text-sm">0{idx + 1}</span>
                          <span className="font-display text-3xl md:text-6xl font-bold text-white uppercase group-hover:translate-x-4 transition-transform duration-300">
                            {link.name}
                          </span>
                      </div>
                      <span className="font-mono text-xs text-gray-500 hidden md:block opacity-0 group-hover:opacity-100 transition-opacity">
                          [{link.desc}]
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
              
              <div className="mt-12 border-t border-gray-800 pt-8 flex justify-between items-center font-mono text-gray-500 text-xs md:text-sm">
                 <p>COORD: KODAIKANAL, TN</p>
                 <p>EST. 2024</p>
              </div>
           </div>
        </div>
      </div>
    </>
  );
};