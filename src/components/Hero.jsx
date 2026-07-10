import React from 'react';
import { ChevronDown } from 'lucide-react';
import { t } from '../locales';

export default function Hero({ lang, onExplore }) {
  const content = t[lang].hero;

  return (
    <div className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-hero-pattern bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1596422846543-75c6fc197f07?auto=format&fit=crop&q=80&w=2000")' }}
      ></div>
      
      <div className="absolute inset-0 bg-gradient-to-b from-primary/60 via-primary/40 to-bg dark:to-darkbg"></div>
      
      <div className="absolute inset-0 opacity-10 dark:opacity-20" style={{ backgroundImage: 'linear-gradient(rgba(0, 229, 255, 0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 229, 255, 0.2) 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto flex flex-col items-center">
        <div className="inline-block px-4 py-1.5 mb-6 rounded-full border border-accent/50 bg-black/30 backdrop-blur-sm text-accent font-sans text-sm font-semibold tracking-wider uppercase">
          {content.welcome}
        </div>
        
        <h1 className="text-4xl md:text-6xl lg:text-8xl font-serif font-bold text-white mb-6 drop-shadow-lg leading-tight">
          Guide To <span className="text-accent">Yogyakarta</span>
        </h1>
        
        <p className="text-lg md:text-2xl text-gray-200 font-sans font-light mb-10 max-w-2xl text-shadow">
          {content.subtitle}
        </p>
        
        <button onClick={onExplore} className="group relative inline-flex items-center justify-center px-8 py-4 font-sans font-bold text-black bg-accent rounded-full overflow-hidden transition-all hover:scale-105 hover:box-glow focus:outline-none">
          <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-accent via-yellow-300 to-accent opacity-0 group-hover:opacity-100 transition-opacity"></div>
          <span className="relative z-10">{content.explore}</span>
        </button>
      </div>

      <div className="absolute bottom-10 inset-x-0 flex justify-center">
        <div className="flex flex-col items-center animate-bounce">
          <span className="text-white/70 text-xs uppercase tracking-widest mb-2 font-sans">{content.scroll}</span>
          <button onClick={onExplore} className="text-white/80 hover:text-accent transition-colors focus:outline-none">
            <ChevronDown size={32} />
          </button>
        </div>
      </div>
    </div>
  );
}
