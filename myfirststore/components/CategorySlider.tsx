
import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { CATEGORY_SLIDES } from '../data/mockData';
import LazyImage from './LazyImage';

const CategorySlider: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const autoScrollRef = useRef<number | null>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (!containerRef.current) return;
    const { scrollLeft, clientWidth } = containerRef.current;
    const scrollAmount = clientWidth * 0.7;
    const target = direction === 'left' ? scrollLeft - scrollAmount : scrollLeft + scrollAmount;
    
    containerRef.current.scrollTo({
      left: target,
      behavior: 'smooth'
    });
  };

  useEffect(() => {
    const startAutoScroll = () => {
      autoScrollRef.current = window.setInterval(() => {
        if (!containerRef.current) return;
        const { scrollLeft, scrollWidth, clientWidth } = containerRef.current;
        
        if (scrollLeft + clientWidth >= scrollWidth - 20) {
          containerRef.current.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
          scroll('right');
        }
      }, 7000); // Auto scroll every 7 seconds
    };

    startAutoScroll();

    return () => {
      if (autoScrollRef.current) clearInterval(autoScrollRef.current);
    };
  }, []);

  const handleManualInteraction = () => {
    if (autoScrollRef.current) {
      clearInterval(autoScrollRef.current);
      // Restart after 15 seconds of inactivity
      autoScrollRef.current = window.setTimeout(() => {
        // Just clear the current timeout so the useEffect logic doesn't clash
      }, 15000);
    }
  };

  return (
    <div className="w-full py-6 relative group" onMouseEnter={handleManualInteraction} onTouchStart={handleManualInteraction}>
        {/* Navigation Arrows */}
        <button 
          onClick={() => scroll('left')}
          className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 z-30 bg-white p-4 rounded-full shadow-2xl text-slate-900 hover:text-accent hover:scale-110 opacity-0 group-hover:opacity-100 transition-all duration-300 border border-slate-100 active:scale-90"
        >
          <ChevronLeft size={24} />
        </button>
        <button 
          onClick={() => scroll('right')}
          className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 z-30 bg-white p-4 rounded-full shadow-2xl text-slate-900 hover:text-accent hover:scale-110 opacity-0 group-hover:opacity-100 transition-all duration-300 border border-slate-100 active:scale-90"
        >
          <ChevronRight size={24} />
        </button>

        {/* Scrollable Container */}
        <div 
          ref={containerRef}
          className="flex overflow-x-auto snap-x snap-mandatory scroll-smooth no-scrollbar gap-5 px-4 md:px-0"
        >
          {CATEGORY_SLIDES.map((category) => (
            <Link 
              key={category.id} 
              to={category.link}
              className="snap-start shrink-0 w-[240px] md:w-[320px] group/item"
            >
              <div className="relative aspect-[4/5] rounded-[40px] overflow-hidden shadow-soft group-hover/item:shadow-premium transition-all duration-500 border border-slate-100">
                <LazyImage 
                  src={category.image} 
                  alt={category.name} 
                  className="w-full h-full object-cover group-hover/item:scale-110 transition-transform duration-700"
                />
                
                {/* Visual Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent flex flex-col justify-end p-8">
                  <span className="text-[10px] font-black text-accent tracking-[0.3em] uppercase mb-2">Explore</span>
                  <h3 className="text-white text-2xl font-serif font-bold italic group-hover/item:translate-x-2 transition-transform duration-500">{category.name}</h3>
                  <div className="h-1 w-0 group-hover/item:w-16 bg-accent transition-all duration-500 mt-4 rounded-full"></div>
                </div>
              </div>
            </Link>
          ))}
        </div>
        
        {/* Mobile Swipe Hint */}
        <div className="flex md:hidden justify-center mt-6 gap-2">
           {CATEGORY_SLIDES.map((_, i) => (
              <div key={i} className="w-1.5 h-1.5 rounded-full bg-slate-200"></div>
           ))}
        </div>
    </div>
  );
};

export default CategorySlider;
