import React, { useEffect, useState } from 'react';

export default function LoadingScreen({ isFading }) {
  const [dots, setDots] = useState('');

  useEffect(() => {
    const interval = setInterval(() => {
      setDots(prev => prev.length >= 3 ? '' : prev + '.');
    }, 500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className={`fixed inset-0 z-[999] flex flex-col items-center justify-center bg-primary dark:bg-[#050505] transition-all duration-700 ease-in-out ${isFading ? 'opacity-0 pointer-events-none scale-105' : 'opacity-100 scale-100'}`}>
      <div className="relative flex flex-col items-center justify-center">
        {/* Outer glowing ring */}
        <div className="absolute w-32 h-32 rounded-full border-t-2 border-l-2 border-accent animate-spin-slow"></div>
        {/* Inner reverse ring */}
        <div className="absolute w-24 h-24 rounded-full border-r-2 border-b-2 border-tech animate-spin-reverse"></div>
        
        {/* Center Logo/Icon representation */}
        <div className="w-16 h-16 rounded-full bg-tech/10 flex items-center justify-center backdrop-blur-sm box-glow">
          <span className="text-xl font-serif font-bold text-accent">JV</span>
        </div>
      </div>
      
      <div className="mt-12 text-center">
        <h2 className="text-2xl font-serif font-bold text-white tracking-wider mb-2">Guide To Yogyakarta</h2>
        <p className="text-tech font-sans text-sm tracking-[0.3em] uppercase animate-pulse">
          Memuat Pengalaman{dots}
        </p>
      </div>

      {/* Background decorations */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-20">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] rounded-full bg-tech filter blur-[100px] animate-pulse"></div>
        <div className="absolute -bottom-[10%] -right-[10%] w-[40%] h-[40%] rounded-full bg-accent filter blur-[100px] animate-pulse delay-700"></div>
      </div>
    </div>
  );
}
