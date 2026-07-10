import React, { useState, useEffect } from 'react';
import { regionsData } from '../data';
import { t } from '../locales';
import { Map, Zap, Cpu, Compass } from 'lucide-react';

export default function InteractiveMap({ lang }) {
  const content = t[lang].map;
  const data = regionsData[lang];
  
  // We keep track of the active region's ID instead of the object, 
  // so it easily reflects translations on switch
  const [activeRegionId, setActiveRegionId] = useState(data[0].id);

  // When language changes, update the object based on the tracked ID
  const activeRegion = data.find(r => r.id === activeRegionId) || data[0];

  return (
    <section className="py-24 bg-bg dark:bg-darkbg relative transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary dark:text-gray-100 mb-4">{content.title}</h2>
          <div className="w-24 h-1 bg-tech mx-auto rounded-full box-glow"></div>
          <p className="mt-4 text-gray-600 dark:text-gray-400 font-sans max-w-2xl mx-auto">{content.subtitle}</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 items-center">
          <div className="lg:w-3/5 w-full bg-white dark:bg-darkcard rounded-[3rem] p-8 shadow-xl border border-gray-100 dark:border-gray-800 relative overflow-hidden group">
            <div className="absolute inset-0 opacity-5 dark:opacity-10 pointer-events-none" style={{ backgroundImage: 'linear-gradient(#00E5FF 1px, transparent 1px), linear-gradient(90deg, #00E5FF 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
            
            <div className="relative aspect-square md:aspect-[4/3] w-full grid grid-cols-3 grid-rows-3 gap-3 md:gap-4 p-4 z-10 transition-all duration-300">
              
              <button 
                onClick={() => setActiveRegionId('sleman')}
                className={`col-span-3 row-span-1 rounded-3xl flex items-center justify-center font-serif font-bold text-xl md:text-2xl transition-all duration-300
                  ${activeRegion.id === 'sleman' ? 'bg-primary text-white border-2 border-accent dark:bg-tech/20 dark:text-tech dark:border-tech box-glow scale-[1.02] z-10' : 'bg-gray-100 text-gray-500 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-400 hover:scale-[1.02]'}`}
              >
                Sleman
              </button>

              <button 
                onClick={() => setActiveRegionId('kulonprogo')}
                className={`col-span-1 row-span-1 rounded-3xl flex items-center justify-center font-serif font-bold text-lg md:text-xl transition-all duration-300
                  ${activeRegion.id === 'kulonprogo' ? 'bg-primary text-white border-2 border-accent dark:bg-tech/20 dark:text-tech dark:border-tech box-glow scale-[1.02] z-10' : 'bg-gray-100 text-gray-500 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-400 hover:scale-[1.02]'}`}
              >
                Kulon Pr.
              </button>

              <button 
                onClick={() => setActiveRegionId('kota')}
                className={`col-span-1 row-span-1 border-4 border-dashed rounded-full flex flex-col items-center justify-center font-serif font-black text-xl md:text-2xl transition-all duration-300 relative
                  ${activeRegion.id === 'kota' ? 'border-accent bg-accent/10 text-primary dark:border-tech dark:bg-tech/10 dark:text-tech' : 'border-gray-300 text-gray-600 dark:border-gray-700 dark:text-gray-300 hover:border-primary dark:hover:border-white hover:scale-105'}`}
              >
                <span>Kota</span>
                {activeRegion.id === 'kota' && <span className="absolute -inset-1 rounded-full border border-tech animate-ping opacity-20"></span>}
              </button>

              <button 
                onClick={() => setActiveRegionId('gunungkidul')}
                className={`col-span-1 row-span-2 rounded-3xl flex flex-col justify-center items-center font-serif font-bold text-lg md:text-xl transition-all duration-300
                  ${activeRegion.id === 'gunungkidul' ? 'bg-primary text-white border-2 border-accent dark:bg-tech/20 dark:text-tech dark:border-tech box-glow scale-[1.02] z-10' : 'bg-gray-100 text-gray-500 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-400 hover:scale-[1.02]'}`}
              >
                <div style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}>Gunungkidul</div>
              </button>

              <button 
                onClick={() => setActiveRegionId('bantul')}
                className={`col-span-2 row-span-1 rounded-3xl flex items-center justify-center font-serif font-bold text-xl md:text-2xl transition-all duration-300
                  ${activeRegion.id === 'bantul' ? 'bg-primary text-white border-2 border-accent dark:bg-tech/20 dark:text-tech dark:border-tech box-glow scale-[1.02] z-10' : 'bg-gray-100 text-gray-500 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-400 hover:scale-[1.02]'}`}
              >
                Bantul
              </button>
            </div>
          </div>

          <div className="lg:w-2/5 w-full flex flex-col animate-in fade-in slide-in-from-right-8 duration-500" key={activeRegion.id}>
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-primary dark:bg-tech/20 rounded-xl text-accent dark:text-tech">
                <Map size={32} />
              </div>
              <h3 className="text-3xl font-serif font-bold text-primary dark:text-gray-100">{activeRegion.name}</h3>
            </div>
            
            <p className="text-gray-600 dark:text-gray-400 font-sans mb-8">
              {content.details.replace('{name}', activeRegion.name)}
            </p>

            <div className="space-y-4">
              {activeRegion.highlights.map((highlight, index) => (
                <div key={index} className="group p-5 bg-white dark:bg-darkcard rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 flex items-center gap-4 hover:shadow-md hover:border-accent/40 dark:hover:border-tech/40 transition-all cursor-default">
                  <div className="w-10 h-10 rounded-full bg-bg dark:bg-[#252525] flex items-center justify-center text-primary dark:text-tech group-hover:scale-110 transition-transform">
                    {index === 0 ? <Zap size={18} /> : index === 1 ? <Cpu size={18} /> : <Compass size={18} />}
                  </div>
                  <span className="font-sans font-bold text-lg text-primary dark:text-gray-200 group-hover:text-accent dark:group-hover:text-tech transition-colors">
                    {highlight}
                  </span>
                </div>
              ))}
            </div>

            <a 
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(activeRegion.name + ' Yogyakarta')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-10 mx-auto lg:mx-0 w-full sm:w-auto inline-block text-center px-8 py-4 bg-primary dark:bg-tech text-white dark:text-black font-sans font-bold rounded-full hover:shadow-lg dark:hover:box-glow transition-all transform hover:-translate-y-1"
            >
              {content.button.replace('{name}', activeRegion.name)}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
