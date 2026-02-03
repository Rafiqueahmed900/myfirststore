
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { CarouselSlide } from '../types';
import { useSettings } from '../context/SettingsContext';

interface HeroCarouselProps {
  slides?: CarouselSlide[]; // Optional props now
}

const HeroCarousel: React.FC<HeroCarouselProps> = ({ slides: propSlides }) => {
  const { settings } = useSettings();
  const slides = propSlides || settings.heroSlides; // Prefer props if passed, else settings
  
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const slideDuration = 9000;
  const timerRef = useRef<number | null>(null);

  const nextSlide = useCallback(() => {
    setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  }, [slides.length]);

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  useEffect(() => {
    if (isPaused) {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }
    timerRef.current = window.setInterval(nextSlide, slideDuration);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPaused, nextSlide]);

  return (
    <div 
      className="relative h-[90vh] md:h-screen w-full overflow-hidden bg-primary group"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-all duration-[2500ms] ease-in-out transform ${
            index === current ? 'opacity-100 z-10 scale-100' : 'opacity-0 z-0 scale-105 pointer-events-none'
          }`}
        >
          {/* Cinematic Background Visual */}
          <div className="absolute inset-0 bg-primary">
             <img
                src={slide.image}
                alt={slide.title}
                className={`w-full h-full object-cover filter brightness-50 transition-transform duration-[12000ms] ease-linear ${
                    index === current ? 'scale-110' : 'scale-100'
                }`}
            />
          </div>

          {/* Luxury Shadow Gradient */}
          <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/40 to-transparent z-10" />
          
          <div className={`absolute inset-0 z-20 flex items-center px-8 md:px-32 lg:px-48 ${
            slide.alignment === 'center' ? 'justify-center text-center' : 'justify-start text-left'
          }`}>
            <div className={`max-w-4xl transition-all duration-[2000ms] delay-700 transform ${
               index === current ? 'translate-y-0 opacity-100 blur-0' : 'translate-y-12 opacity-0 blur-md'
            }`}>
              
              <div className="flex items-center gap-4 mb-8">
                 <div className="w-12 h-[1px] bg-accent"></div>
                 <span className="text-accent text-[9px] font-black tracking-[0.6em] uppercase">
                   EDITION 2050
                 </span>
              </div>
              
              <h1 className="text-6xl sm:text-8xl lg:text-9xl font-black text-white mb-10 leading-[0.85] tracking-tight italic">
                {slide.title}
              </h1>
              
              <p className="text-lg md:text-xl text-slate mb-16 max-w-xl font-light leading-relaxed tracking-[0.1em] opacity-80" style={{ fontFamily: "'Montserrat', sans-serif" }}>
                {slide.subtitle}
              </p>
              
              <div className={`flex flex-col sm:flex-row gap-8 ${slide.alignment === 'center' ? 'justify-center' : ''}`}>
                <Link
                  to={slide.ctaLink}
                  className="inline-flex items-center justify-center gap-6 bg-accent text-primary px-16 py-6 rounded-sm font-black text-[11px] tracking-[0.3em] hover:bg-white transition-all duration-700 shadow-gold-glow uppercase group/btn"
                >
                  Acquire Now <ArrowRight size={18} className="group-hover/btn:translate-x-2 transition-transform" />
                </Link>
                <button
                  className="inline-flex items-center justify-center gap-6 bg-transparent border border-white/20 text-white px-16 py-6 rounded-sm font-black text-[11px] tracking-[0.3em] hover:bg-white hover:text-primary transition-all duration-700 uppercase"
                >
                  Explore Profile
                </button>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Progress Markers */}
      <div className="absolute bottom-16 left-0 right-0 z-30 flex justify-center gap-4">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`h-[1px] transition-all duration-1000 ${
              index === current ? 'w-24 bg-accent shadow-gold-glow' : 'w-10 bg-white/10'
            }`}
          />
        ))}
      </div>

      {/* Minimalist Controls */}
      <div className="absolute left-16 bottom-16 z-40 flex items-center gap-8 hidden md:flex">
        <button 
          onClick={prevSlide} 
          className="text-slate/40 hover:text-accent transition-all duration-500"
        >
          <ChevronLeft size={32} strokeWidth={1} />
        </button>
        <button 
          onClick={nextSlide} 
          className="text-slate/40 hover:text-accent transition-all duration-500"
        >
          <ChevronRight size={32} strokeWidth={1} />
        </button>
      </div>
    </div>
  );
};

export default HeroCarousel;
