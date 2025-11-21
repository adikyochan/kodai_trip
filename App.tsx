import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Itinerary } from './components/Itinerary';
import { Upload } from './components/Upload';
import { Register } from './components/Register';
import { Footer } from './components/Footer';
import { TRIP_DETAILS } from './constants';
import { ArrowUp } from 'lucide-react';

const App: React.FC = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-void-black text-gray-100 selection:bg-neon-purple selection:text-white">
      <Navbar details={TRIP_DETAILS} />
      
      <main>
        <Hero details={TRIP_DETAILS} />
        <Itinerary />
        <Upload />
        <Register details={TRIP_DETAILS} />
      </main>
      
      <Footer />

      {/* Sticky Mobile Register CTA (Only visible on scroll) */}
      <div className={`fixed bottom-0 left-0 right-0 z-40 md:hidden transition-transform duration-300 ${showScrollTop ? 'translate-y-0' : 'translate-y-full'}`}>
        <a href="#register" className="block w-full">
          <button className="w-full bg-neon-purple border-t-2 border-white font-sans font-black text-white py-4 px-4 shadow-[0px_-4px_10px_rgba(191,0,255,0.3)] uppercase tracking-wider text-lg flex items-center justify-between">
            <span>Secure Your Spot</span>
            <span className="bg-black text-white text-xs px-2 py-1 font-mono">NOW</span>
          </button>
        </a>
      </div>

      {/* Scroll to top button */}
      <button 
        onClick={scrollToTop}
        className={`fixed bottom-8 right-8 z-50 p-3 bg-black border-2 border-white text-neon-purple shadow-[4px_4px_0px_0px_#bf00ff] transition-all duration-300 hover:-translate-y-1 hidden md:block ${showScrollTop ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
      >
        <ArrowUp size={24} />
      </button>
    </div>
  );
};

export default App;