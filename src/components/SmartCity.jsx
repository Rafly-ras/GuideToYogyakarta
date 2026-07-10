import React from 'react';
import { Smartphone, ShieldCheck, Leaf } from 'lucide-react';
import { t } from '../locales';
import AnimatedSection from './AnimatedSection';

export default function SmartCity({ lang }) {
  const content = t[lang].smartcity;
  const initiatives = content.cards;

  return (
    <section id="smartcity" className="py-24 bg-primary dark:bg-[#0A0A0A] relative overflow-hidden transition-colors duration-300">
      
      <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'linear-gradient(#00E5FF 1px, transparent 1px), linear-gradient(90deg, #00E5FF 1px, transparent 1px)', backgroundSize: '50px 50px' }}></div>
      <div className="absolute -top-40 -right-40 w-[600px] h-[600px] bg-tech rounded-full mix-blend-screen filter blur-[150px] opacity-20 dark:opacity-10 pointer-events-none animate-pulse duration-10000"></div>
      <div className="absolute -bottom-40 -left-40 w-[600px] h-[600px] bg-accent rounded-full mix-blend-screen filter blur-[150px] opacity-15 dark:opacity-5 pointer-events-none animate-pulse duration-7000"></div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <AnimatedSection animation="fade-down" className="text-center mb-16 relative">
          <div className="inline-flex items-center gap-2 mb-6 px-5 py-2 rounded-full border border-tech/30 bg-tech/5 backdrop-blur-md text-tech font-sans text-sm font-bold tracking-widest uppercase box-glow cursor-default">
            <span className="w-2 h-2 rounded-full bg-tech animate-ping"></span>
            {content.vision}
          </div>
          <h2 className="text-5xl md:text-6xl font-serif font-bold text-white mb-6 drop-shadow-lg">{content.title}</h2>
          <p className="mt-4 text-gray-300 font-sans max-w-3xl mx-auto text-lg md:text-xl leading-relaxed">
            {content.subtitle}
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 relative">
          {initiatives.map((item, index) => (
            <AnimatedSection
              key={index} 
              delay={index * 150}
              animation="fade-up"
              className="group relative bg-white/5 dark:bg-[#151515]/80 backdrop-blur-xl p-10 rounded-[2.5rem] border border-white/10 dark:border-tech/20 hover:border-tech transition-all duration-500 hover:transform hover:-translate-y-4 hover:shadow-[0_20px_50px_rgba(0,229,255,0.15)] overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-tech/10 rounded-bl-full opacity-0 group-hover:opacity-100 transition-all duration-500 blur-2xl"></div>
              
              <div className="w-20 h-20 rounded-3xl bg-white/10 dark:bg-black/60 border border-white/20 flex items-center justify-center text-accent group-hover:text-tech mb-8 group-hover:scale-110 group-hover:shadow-[0_0_20px_rgba(0,229,255,0.4)] transition-all duration-500">
                {index === 0 && <Smartphone size={40} className="animate-in fade-in zoom-in duration-500 delay-100" />}
                {index === 1 && <ShieldCheck size={40} className="animate-in fade-in zoom-in duration-500 delay-200" />}
                {index === 2 && <Leaf size={40} className="animate-in fade-in zoom-in duration-500 delay-300" />}
              </div>
              <h3 className="text-3xl font-serif font-bold text-white mb-4 group-hover:text-tech transition-colors duration-500">{item.title}</h3>
              <p className="text-gray-300 font-sans leading-relaxed text-lg">
                {item.description}
              </p>
              
              <div className="absolute bottom-0 left-0 h-1.5 bg-gradient-to-r from-accent to-tech w-0 group-hover:w-full transition-all duration-700 ease-out"></div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
