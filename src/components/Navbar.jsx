import React, { useState, useEffect } from 'react';
import { Menu, X, Globe, Moon, Sun } from 'lucide-react';
import { t } from '../locales';

export default function Navbar({ darkMode, setDarkMode, lang, setLang }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navTranslations = t[lang].nav;

  const navLinks = [
    { name: navTranslations.history, href: '#history' },
    { name: navTranslations.culture, href: '#culture' },
    { name: navTranslations.culinary, href: '#culinary' },
    { name: navTranslations.destinations, href: '#destinations' },
    { name: navTranslations.smartCity, href: '#smartcity' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-bg/90 dark:bg-darkbg/90 backdrop-blur-md shadow-lg py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex-shrink-0 flex items-center gap-2 cursor-pointer">
            <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-accent font-serif font-bold text-xl border-2 border-accent shadow-[0_0_10px_rgba(212,175,55,0.5)]">
              JV
            </div>
            <span className={`font-serif font-bold text-2xl tracking-tight ${isScrolled ? 'text-primary dark:text-gray-100' : 'text-white drop-shadow-md'}`}>Guide To Yogyakarta</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8 items-center">
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} className={`font-sans font-medium hover:text-accent transition-colors ${isScrolled ? 'text-primary dark:text-gray-300' : 'text-white/90 drop-shadow-md'}`}>
                {link.name}
              </a>
            ))}
            
            <div className="flex items-center space-x-4 ml-4 border-l border-gray-400 pl-4">
              <button 
                onClick={() => setLang(lang === 'EN' ? 'ID' : 'EN')}
                className={`flex items-center gap-1 font-sans text-sm font-bold ${isScrolled ? 'text-primary dark:text-gray-300' : 'text-white drop-shadow'}`}
              >
                <Globe size={16} /> {lang}
              </button>
              
              <button 
                onClick={() => setDarkMode(!darkMode)}
                className={`p-2 rounded-full transition-colors ${isScrolled ? 'bg-primary/10 text-primary dark:bg-gray-800 dark:text-tech' : 'bg-white/20 text-white hover:bg-white/30 backdrop-blur-sm'}`}
                title="Toggle Dark/Light Mode"
              >
                {darkMode ? <Sun size={18} /> : <Moon size={18} />}
              </button>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)} 
              className={`relative w-8 h-8 flex items-center justify-center transition-colors ${isScrolled ? 'text-primary dark:text-gray-100' : 'text-white'}`}
              aria-label="Toggle menu"
            >
              <span className={`absolute transition-all duration-300 transform ${mobileMenuOpen ? 'rotate-90 opacity-0 scale-50' : 'rotate-0 opacity-100 scale-100'}`}>
                <Menu size={28} />
              </span>
              <span className={`absolute transition-all duration-300 transform ${mobileMenuOpen ? 'rotate-0 opacity-100 scale-100' : '-rotate-90 opacity-0 scale-50'}`}>
                <X size={28} />
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div 
        className={`md:hidden overflow-hidden transition-all duration-500 ease-in-out ${
          mobileMenuOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="bg-bg dark:bg-darkcard border-t border-gray-200 dark:border-gray-800 shadow-xl transform origin-top transition-transform duration-500">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-primary dark:text-gray-300 hover:text-accent hover:bg-primary/5 transition-colors">
                {link.name}
              </a>
            ))}
            <div className="flex justify-between items-center px-3 py-4 border-t border-gray-200 dark:border-gray-800 mt-2">
              <button onClick={() => setLang(lang === 'EN' ? 'ID' : 'EN')} className="flex items-center gap-2 font-sans font-bold text-primary dark:text-gray-300">
                <Globe size={20} /> {lang}
              </button>
              <button onClick={() => setDarkMode(!darkMode)} className="flex items-center gap-2 p-2 bg-gray-100 dark:bg-gray-800 rounded-lg text-primary dark:text-tech transition-colors">
                {darkMode ? <><Sun size={20} /> {navTranslations.lightMode}</> : <><Moon size={20} /> {navTranslations.techMode}</>}
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
