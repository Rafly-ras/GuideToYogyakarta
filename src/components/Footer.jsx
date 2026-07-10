import React from 'react';
import { MessageCircle, Globe, Camera, MapPin, Mail, Phone } from 'lucide-react';
import { t } from '../locales';

export default function Footer({ lang }) {
  const content = t[lang].footer;
  const nav = t[lang].nav;

  return (
    <footer className="bg-primary dark:bg-black pt-16 pb-8 border-t border-white/10 dark:border-tech/20 relative overflow-hidden transition-colors duration-300">
      <div className="absolute inset-0 bg-hero-pattern bg-cover bg-center opacity-5 dark:opacity-10 mix-blend-overlay"></div>
      
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          <div className="md:col-span-1 border-r border-white/10 dark:border-tech/10 pr-6">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center text-primary font-serif font-bold text-lg dark:bg-tech dark:text-black">
                JV
              </div>
              <span className="font-serif font-bold text-2xl text-white">Guide To Yogyakarta</span>
            </div>
            <p className="text-gray-400 font-sans text-sm mb-6 leading-relaxed">
              {content.desc}
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-accent hover:border-accent dark:hover:bg-tech dark:hover:border-tech dark:hover:text-black transition-all">
                <MessageCircle size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-accent hover:border-accent dark:hover:bg-tech dark:hover:border-tech dark:hover:text-black transition-all">
                <Globe size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-accent hover:border-accent dark:hover:bg-tech dark:hover:border-tech dark:hover:text-black transition-all">
                <Camera size={18} />
              </a>
            </div>
          </div>

          <div className="md:col-span-1">
            <h4 className="text-lg font-serif font-bold text-white mb-6 uppercase tracking-wider">{content.explore}</h4>
            <ul className="space-y-3 font-sans text-gray-400">
              <li><a href="#history" className="hover:text-accent dark:hover:text-tech transition-colors">{nav.history}</a></li>
              <li><a href="#culture" className="hover:text-accent dark:hover:text-tech transition-colors">{nav.culture}</a></li>
              <li><a href="#culinary" className="hover:text-accent dark:hover:text-tech transition-colors">{nav.culinary}</a></li>
              <li><a href="#destinations" className="hover:text-accent dark:hover:text-tech transition-colors">{nav.destinations}</a></li>
              <li><a href="#smartcity" className="hover:text-accent dark:hover:text-tech transition-colors">{nav.smartCity}</a></li>
            </ul>
          </div>

          <div className="md:col-span-1">
            <h4 className="text-lg font-serif font-bold text-white mb-6 uppercase tracking-wider">{content.resourcesTitle}</h4>
            <ul className="space-y-3 font-sans text-gray-400">
              {content.resources.map(res => (
                <li key={res}><a href="#" className="hover:text-accent dark:hover:text-tech transition-colors">{res}</a></li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-1">
            <h4 className="text-lg font-serif font-bold text-white mb-6 uppercase tracking-wider">{content.contact}</h4>
            <ul className="space-y-4 font-sans text-gray-400">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-accent dark:text-tech mt-1 shrink-0" />
                <span className="text-sm">Jln. Malioboro No. 1, Yogyakarta, Indonesia 55271</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-accent dark:text-tech shrink-0" />
                <span className="text-sm">+88289285557</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-accent dark:text-tech shrink-0" />
                <span className="text-sm">adityarafly504@gmail.com</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-white/10 dark:border-tech/20 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 font-sans text-sm">
            {content.rights}
          </p>
          <div className="flex gap-6 text-sm font-sans text-gray-500">
            <a href="#" className="hover:text-white transition-colors">{content.privacy}</a>
            <a href="#" className="hover:text-white transition-colors">{content.tos}</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
