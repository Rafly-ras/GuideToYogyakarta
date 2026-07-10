import React, { useEffect, useRef, useState } from 'react';
import { historyData } from '../data';
import { t } from '../locales';

export default function HistoryTimeline({ lang }) {
  const [visibleItems, setVisibleItems] = useState(new Set());
  const observerRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleItems((prev) => new Set([...prev, entry.target.dataset.index]));
          }
        });
      },
      { threshold: 0.5 }
    );

    const elements = document.querySelectorAll('.timeline-item');
    elements.forEach((el) => observer.observe(el));

    return () => {
      elements.forEach((el) => observer.unobserve(el));
      observer.disconnect();
    };
  }, []);

  const content = t[lang].history;
  const data = historyData[lang];

  return (
    <section id="history" className="py-24 bg-bg dark:bg-darkbg relative transition-colors duration-300">
      <div className="max-w-5xl mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary dark:text-gray-100 mb-4">{content.title}</h2>
          <div className="w-24 h-1 bg-accent mx-auto rounded-full"></div>
          <p className="mt-4 text-gray-600 dark:text-gray-400 font-sans max-w-2xl mx-auto">{content.subtitle}</p>
        </div>

        <div className="relative">
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-primary/20 via-accent/50 to-tech/20 transform md:-translate-x-1/2"></div>
          
          <div className="space-y-12">
            {data.map((item, index) => {
              const isEven = index % 2 === 0;
              const isVisible = visibleItems.has(String(index));
              
              return (
                <div 
                  key={index} 
                  data-index={index}
                  className={`timeline-item flex flex-col md:flex-row items-center relative transition-all duration-1000 ease-out
                    ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}
                  `}
                >
                  <div className={`hidden md:block w-1/2 pr-8 ${isEven ? 'text-right' : 'order-last pl-8 text-left'}`}>
                    <div className={`p-6 bg-white dark:bg-darkcard rounded-2xl shadow-xl border border-gray-100 dark:border-gray-800 hover:shadow-2xl hover:border-accent/40 dark:hover:border-tech/40 transition-all transform hover:-translate-y-1`}>
                      <h3 className="text-2xl font-bold font-serif text-primary dark:text-accent mb-2">{item.title}</h3>
                      <p className="text-gray-600 dark:text-gray-300 font-sans">{item.description}</p>
                    </div>
                  </div>

                  <div className="md:hidden pl-12 w-full">
                    <div className="bg-white dark:bg-darkcard p-5 rounded-2xl shadow-md border border-gray-100 dark:border-gray-800">
                      <span className="block text-accent font-bold mb-1">{item.year}</span>
                      <h3 className="text-xl font-bold font-serif text-primary dark:text-gray-100 mb-2">{item.title}</h3>
                      <p className="text-gray-600 dark:text-gray-400 font-sans text-sm">{item.description}</p>
                    </div>
                  </div>

                  <div className="absolute left-4 md:left-1/2 w-8 h-8 rounded-full bg-bg dark:bg-darkbg border-4 border-accent z-10 transform -translate-x-1/2 md:translate-x-[-50%] flex items-center justify-center dark:border-tech shadow-[0_0_10px_rgba(212,175,55,0.5)] dark:shadow-[0_0_10px_rgba(0,229,255,0.5)]">
                    <div className="w-2 h-2 bg-primary dark:bg-white rounded-full"></div>
                  </div>

                  <div className={`hidden md:flex w-1/2 items-center ${isEven ? 'order-last pl-8 justify-start' : 'pr-8 justify-end'}`}>
                    <span className="text-4xl font-black font-sans text-primary/10 dark:text-gray-700 tracking-tighter">{item.year}</span>
                    <span className="absolute text-xl font-bold bg-accent text-white px-4 py-1 rounded-full shadow-md z-20">{item.year}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
