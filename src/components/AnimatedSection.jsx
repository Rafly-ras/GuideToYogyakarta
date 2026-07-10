import React, { useEffect, useRef, useState } from 'react';

export default function AnimatedSection({ children, className = '', delay = 0, animation = 'fade-up', onClick }) {
  const [isVisible, setIsVisible] = useState(false);
  const domRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 } // Trigger when 15% visible
    );

    const currentRef = domRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, []);

  const getAnimationClasses = () => {
    const base = "transition-all duration-1000 ease-[cubic-bezier(0.25,0.8,0.25,1)]";
    if (isVisible) {
      return `${base} opacity-100 translate-y-0 translate-x-0 scale-100 rotate-0 blur-none`;
    }
    
    switch (animation) {
      case 'fade-up': return `${base} opacity-0 translate-y-16 scale-95 blur-sm`;
      case 'fade-up-fast': return `transition-all duration-700 ease-out opacity-0 translate-y-8`;
      case 'fade-down': return `${base} opacity-0 -translate-y-16 scale-95 blur-sm`;
      case 'fade-left': return `${base} opacity-0 translate-x-16 blur-sm`;
      case 'fade-right': return `${base} opacity-0 -translate-x-16 blur-sm`;
      case 'zoom-in': return `${base} opacity-0 scale-75 blur-md`;
      case 'zoom-out': return `${base} opacity-0 scale-125 blur-sm`;
      case 'spin-up': return `${base} opacity-0 translate-y-16 rotate-12 scale-90 blur-sm`;
      default: return `${base} opacity-0 translate-y-16 scale-95`;
    }
  };

  return (
    <div
      ref={domRef}
      onClick={onClick}
      style={{ transitionDelay: `${delay}ms` }}
      className={`${getAnimationClasses()} ${className}`}
    >
      {children}
    </div>
  );
}
