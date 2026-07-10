import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import HistoryTimeline from './components/HistoryTimeline';
import CultureGrid from './components/CultureGrid';
import CulinaryShowcase from './components/CulinaryShowcase';
import DestinationGuide from './components/DestinationGuide';
import InteractiveMap from './components/InteractiveMap';
import SmartCity from './components/SmartCity';
import Footer from './components/Footer';
import LoadingScreen from './components/LoadingScreen';

function App() {
  const [showLoading, setShowLoading] = useState(true);
  const [isFading, setIsFading] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [lang, setLang] = useState('EN'); // Elevated language state

  useEffect(() => {
    // Start fading out after 2 seconds
    const fadeTimer = setTimeout(() => {
      setIsFading(true);
    }, 2000);
    // Fully remove from DOM after 2.7 seconds to let the transition finish
    const removeTimer = setTimeout(() => {
      setShowLoading(false);
    }, 2700);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
    };
  }, []);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  return (
    <>
      {showLoading && <LoadingScreen isFading={isFading} />}
      
      <div className={`min-h-screen font-sans overflow-x-hidden w-full ${darkMode ? 'dark' : ''} ${showLoading ? 'h-screen overflow-hidden' : ''}`}>
        <Navbar darkMode={darkMode} setDarkMode={setDarkMode} lang={lang} setLang={setLang} />
        
        <main>
          <Hero lang={lang} />
          <HistoryTimeline lang={lang} />
          <CultureGrid lang={lang} />
          <CulinaryShowcase lang={lang} />
          <DestinationGuide lang={lang} />
          <InteractiveMap lang={lang} />
          <SmartCity lang={lang} />
        </main>

        <Footer lang={lang} />
      </div>
    </>
  );
}

export default App;
