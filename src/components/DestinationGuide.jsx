import React, { useState, useMemo } from 'react';
import { destinationsData } from '../data';
import { t } from '../locales';
import { MapPin, X } from 'lucide-react';
import AnimatedSection from './AnimatedSection';

export default function DestinationGuide({ lang }) {
  const content = t[lang].destinations;
  const categories = content.categories; // ['All', 'Historical & Cultural', ...]
  
  // The first category is "All" / "Semua"
  const [activeCategoryIndex, setActiveCategoryIndex] = useState(0);
  const [activeModal, setActiveModal] = useState(null);

  const data = destinationsData[lang];

  const filteredDestinations = useMemo(() => {
    if (activeCategoryIndex === 0) return data;
    
    // The English categories are hardcoded in the data set category field, but in ID it's translated!
    // Since our data sets are translated fully, we can just match with the active translated string.
    const activeCatString = categories[activeCategoryIndex];
    return data.filter(d => d.category === activeCatString);
  }, [activeCategoryIndex, data, categories]);

  return (
    <section id="destinations" className="py-24 bg-white dark:bg-[#181818] relative transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4">
        <AnimatedSection animation="fade-down" className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary dark:text-gray-100 mb-4">{content.title}</h2>
            <div className="w-24 h-1 bg-accent rounded-full"></div>
            <p className="mt-4 text-gray-600 dark:text-gray-400 font-sans max-w-xl">{content.subtitle}</p>
          </div>
          
          <div className="flex flex-wrap gap-2 justify-start md:justify-end">
            {categories.map((cat, index) => (
              <button
                key={cat}
                onClick={() => setActiveCategoryIndex(index)}
                className={`px-5 py-2.5 rounded-full font-sans text-sm font-semibold transition-all duration-300
                  ${activeCategoryIndex === index 
                    ? 'bg-primary text-white shadow-md dark:bg-tech dark:text-black dark:shadow-[0_0_15px_rgba(0,229,255,0.4)]' 
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-darkcard dark:text-gray-400 dark:hover:bg-gray-800'
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredDestinations.map((dest, index) => (
            <AnimatedSection 
              key={dest.id}
              delay={index * 150}
              animation="fade-up"
              onClick={() => setActiveModal(dest)}
              className="group relative rounded-3xl overflow-hidden shadow-md cursor-pointer duration-500"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img 
                  src={dest.img} 
                  alt={dest.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/30 to-transparent"></div>
              
              <div className="absolute bottom-0 left-0 right-0 p-6 z-10">
                <span className="inline-block px-3 py-1 bg-accent/90 text-primary text-xs font-bold font-sans rounded-full mb-3 uppercase tracking-wider backdrop-blur-sm shadow-sm">
                  {dest.category}
                </span>
                <h3 className="text-2xl font-serif font-bold text-white mb-2">{dest.name}</h3>
                <div className="flex items-center gap-2 text-gray-200/90 font-sans text-sm font-medium">
                  <MapPin size={16} className="text-accent" />
                  <span>{content.region}</span>
                </div>
              </div>
              
              <div className="absolute bottom-0 left-0 h-1 bg-accent dark:bg-tech w-0 group-hover:w-full transition-all duration-500"></div>
            </AnimatedSection>
          ))}
        </div>
        
        {filteredDestinations.length === 0 && (
          <div className="text-center py-20">
            <p className="text-gray-500 font-sans">{content.notFound}</p>
          </div>
        )}
      </div>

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
              <img src={activeModal.img} alt={activeModal.name} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent to-bg/20 dark:to-darkcard/20 md:to-bg md:dark:to-darkcard"></div>
            </div>
            <div className="p-8 md:w-1/2 flex flex-col justify-center">
              <h3 className="text-3xl font-serif font-bold text-primary dark:text-accent mb-4">{activeModal.name}</h3>
              <p className="text-gray-600 dark:text-gray-300 font-sans mb-6 leading-relaxed">
                <span className="font-semibold">{activeModal.category}</span> - {content.region}
                <br/><br/>
                {t[lang].culture.fullContent}
              </p>
              <a 
                href={`https://www.google.com/search?q=${encodeURIComponent(activeModal.name + ' Yogyakarta')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="self-start px-6 py-2 bg-primary dark:bg-tech/20 text-white dark:text-tech rounded-lg font-sans font-medium hover:bg-opacity-90 dark:hover:bg-tech/30 transition-colors inline-block text-center"
              >
                {t[lang].culture.exploreFull}
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
