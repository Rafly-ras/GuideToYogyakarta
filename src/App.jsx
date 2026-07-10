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
  const [activeTab, setActiveTab] = useState('home'); // Controls which section is visible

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
      
      <div className={`min-h-screen font-sans overflow-x-hidden w-full flex flex-col ${darkMode ? 'dark' : ''} ${showLoading ? 'h-screen overflow-hidden' : ''}`}>
        <Navbar 
          darkMode={darkMode} setDarkMode={setDarkMode} 
          lang={lang} setLang={setLang} 
          activeTab={activeTab} setActiveTab={setActiveTab} 
        />
        
        <main className="flex-grow">
          {activeTab === 'home' && (
            <>
              <Hero lang={lang} onExplore={() => {
                const el = document.getElementById('history');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }} />
              <HistoryTimeline lang={lang} />
              <CultureGrid lang={lang} />
              <CulinaryShowcase lang={lang} />
              <DestinationGuide lang={lang} />
              <InteractiveMap lang={lang} />
              <SmartCity lang={lang} />
            </>
          )}
          {activeTab === 'history' && <HistoryTimeline lang={lang} />}
          {activeTab === 'culture' && <CultureGrid lang={lang} />}
          {activeTab === 'culinary' && <CulinaryShowcase lang={lang} />}
          {activeTab === 'destinations' && <DestinationGuide lang={lang} />}
          {activeTab === 'smartcity' && (
            <>
              <InteractiveMap lang={lang} />
              <SmartCity lang={lang} />
            </>
          )}
        </main>

        <Footer lang={lang} />
      </div>
    </>
  );
}

export default App;
