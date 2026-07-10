import React, { useState } from 'react';
import { cultureData } from '../data';
import { t } from '../locales';
import AnimatedSection from './AnimatedSection';
import { ExternalLink, X } from 'lucide-react';

export default function CultureGrid({ lang }) {
  const [activeModal, setActiveModal] = useState(null);

  const content = t[lang].culture;
  const data = cultureData[lang];

  return (
    <section id="culture" className="py-24 bg-white dark:bg-[#181818] relative transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4">
        <AnimatedSection animation="fade-down" className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary dark:text-gray-100 mb-4">{content.title}</h2>
          <div className="w-24 h-1 bg-accent mx-auto rounded-full"></div>
          <p className="mt-4 text-gray-600 dark:text-gray-400 font-sans max-w-2xl mx-auto">{content.subtitle}</p>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {data.map((culture, index) => (
            <AnimatedSection 
              key={culture.id}
              delay={index * 150}
              animation="zoom-in"
              className="group relative overflow-hidden rounded-2xl shadow-lg cursor-pointer bg-black"
              onClick={() => setActiveModal(culture)}
            >
              <div className="aspect-[4/5] overflow-hidden">
                <img 
                  src={culture.img} 
                  alt={culture.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/40 to-transparent transition-opacity duration-300"></div>
              
              <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                <h3 className="text-2xl font-serif font-bold text-white mb-2 drop-shadow-md">{culture.title}</h3>
                <div className="flex items-center gap-2 text-accent font-sans text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                  <span>{content.learnMore}</span>
                  <ExternalLink size={16} />
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>

      {/* Modal is completely standalone so it won't be subject to scroll hiding if scrolled past */}

      {activeModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setActiveModal(null)}></div>
          <div className="relative bg-bg dark:bg-darkcard w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row transform transition-all animate-in fade-in zoom-in duration-300">
            <button 
              onClick={() => setActiveModal(null)}
              className="absolute top-4 right-4 z-10 w-8 h-8 flex items-center justify-center bg-black/20 hover:bg-black/40 text-white rounded-full backdrop-blur-md transition-colors"
            >
              <X size={20} />
            </button>
            <div className="md:w-1/2 h-64 md:h-auto relative">
              <img src={activeModal.img} alt={activeModal.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent to-bg/20 dark:to-darkcard/20 md:to-bg md:dark:to-darkcard"></div>
            </div>
            <div className="p-8 md:w-1/2 flex flex-col justify-center">
              <h3 className="text-3xl font-serif font-bold text-primary dark:text-accent mb-4">{activeModal.title}</h3>
              <p className="text-gray-600 dark:text-gray-300 font-sans mb-6 leading-relaxed">
                {activeModal.description} 
                <br/><br/>
                {content.fullContent}
              </p>
              <a 
                href={`https://www.google.com/search?q=${encodeURIComponent(activeModal.title + ' Yogyakarta')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="self-start px-6 py-2 bg-primary dark:bg-tech/20 text-white dark:text-tech rounded-lg font-sans font-medium hover:bg-opacity-90 dark:hover:bg-tech/30 transition-colors inline-block text-center"
              >
                {content.exploreFull}
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
