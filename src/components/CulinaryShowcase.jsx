import React, { useState } from 'react';
import { culinaryData } from '../data';
import { t } from '../locales';
import { Heart } from 'lucide-react';
import AnimatedSection from './AnimatedSection';

export default function CulinaryShowcase({ lang }) {
  const data = culinaryData[lang];
  const content = t[lang].culinary;

  // We can just use the EN data ids since they are the same in ID, to initialize state
  // But wait! culinaryData[lang] actually returns the new objects which have the same ids.
  const [likes, setLikes] = useState(
    data.reduce((acc, item, index) => ({ ...acc, [item.id]: 120 + (index * 42 % 300) }), {})
  );
  
  const [likedItems, setLikedItems] = useState(new Set());

  const handleLike = (id) => {
    if (likedItems.has(id)) {
      const newLiked = new Set(likedItems);
      newLiked.delete(id);
      setLikedItems(newLiked);
      setLikes(prev => ({ ...prev, [id]: prev[id] - 1 }));
    } else {
      const newLiked = new Set(likedItems);
      newLiked.add(id);
      setLikedItems(newLiked);
      setLikes(prev => ({ ...prev, [id]: prev[id] + 1 }));
    }
  };

  return (
    <section id="culinary" className="py-24 bg-bg dark:bg-darkbg relative transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4">
        <AnimatedSection animation="fade-down" className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary dark:text-gray-100 mb-4">{content.title}</h2>
          <div className="w-24 h-1 bg-accent mx-auto rounded-full"></div>
          <p className="mt-4 text-gray-600 dark:text-gray-400 font-sans max-w-2xl mx-auto">{content.subtitle}</p>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {data.map((food, index) => (
            <AnimatedSection key={food.id} delay={index * 150} animation="fade-up" className="group bg-white dark:bg-darkcard rounded-3xl overflow-hidden shadow-lg border border-gray-100 dark:border-gray-800 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="h-48 overflow-hidden relative">
                <img 
                  src={food.img} 
                  alt={food.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 flex gap-2">
                  {food.tags.map(tag => (
                    <span key={tag} className="px-3 py-1 bg-black/50 backdrop-blur-md text-white text-xs font-bold rounded-full border border-white/20 shadow-sm">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-serif font-bold text-primary dark:text-accent mb-2">{food.name}</h3>
                <p className="text-gray-600 dark:text-gray-400 font-sans text-sm mb-6 line-clamp-3">
                  {food.description}
                </p>
                <div className="flex justify-between items-center border-t border-gray-100 dark:border-gray-800 pt-4 mt-auto">
                  <span className="text-sm font-sans font-medium text-gray-500 dark:text-gray-400">{content.localFavorite}</span>
                  <button 
                    onClick={() => handleLike(food.id)}
                    className="flex items-center gap-2 text-primary dark:text-gray-200 hover:text-accent dark:hover:text-tech transition-colors group/btn"
                  >
                    <span className="font-sans font-bold text-lg">{likes[food.id]}</span>
                    <Heart 
                      size={24} 
                      className={`transition-colors ${likedItems.has(food.id) ? 'fill-accent text-accent dark:fill-tech dark:text-tech' : 'text-gray-400 group-hover/btn:text-accent'}`} 
                    />
                  </button>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
