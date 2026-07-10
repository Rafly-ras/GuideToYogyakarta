import React from 'react';
import { Smartphone, ShieldCheck, Leaf } from 'lucide-react';
import { t } from '../locales';

export default function SmartCity({ lang }) {
  const content = t[lang].smartcity;
  const initiatives = content.cards;

  return (
    <section id="smartcity" className="py-24 bg-primary dark:bg-[#0A0A0A] relative overflow-hidden transition-colors duration-300">
      
      <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'linear-gradient(#00E5FF 1px, transparent 1px), linear-gradient(90deg, #00E5FF 1px, transparent 1px)', backgroundSize: '50px 50px' }}></div>
      <div className="absolute top-1/4 -right-20 w-96 h-96 bg-tech rounded-full mix-blend-screen filter blur-[100px] opacity-20 dark:opacity-10 pointer-events-none"></div>
      <div className="absolute bottom-1/4 -left-20 w-96 h-96 bg-accent rounded-full mix-blend-screen filter blur-[100px] opacity-10 dark:opacity-5 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-block mb-4 px-4 py-1.5 rounded-full border border-tech bg-tech/10 text-tech font-sans text-sm font-bold tracking-widest uppercase box-glow">
            {content.vision}
          </div>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6">{content.title}</h2>
          <p className="mt-4 text-gray-300 font-sans max-w-2xl mx-auto text-lg leading-relaxed">
            {content.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
          {initiatives.map((item, index) => (
            <div 
              key={index} 
              className="group relative bg-[#3C2723] dark:bg-[#151515] p-8 rounded-[2rem] border border-white/5 dark:border-tech/10 hover:border-tech/50 transition-all duration-300 hover:transform hover:-translate-y-2 overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-tech/20 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
              
              <div className="w-16 h-16 rounded-2xl bg-white/5 dark:bg-black/50 border border-white/10 flex items-center justify-center text-tech mb-6 group-hover:scale-110 group-hover:box-glow transition-all">
                {index === 0 && <Smartphone size={32} />}
                {index === 1 && <ShieldCheck size={32} />}
                {index === 2 && <Leaf size={32} />}
              </div>
              <h3 className="text-2xl font-serif font-bold text-white mb-4 group-hover:text-tech transition-colors">{item.title}</h3>
              <p className="text-gray-400 font-sans leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
