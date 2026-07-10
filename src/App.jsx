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

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [lang, setLang] = useState('EN'); // Elevated language state

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  return (
    <div className={`min-h-screen font-sans ${darkMode ? 'dark' : ''}`}>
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
  );
}

export default App;
