
import React from 'react';
import { Clock, ShieldCheck, Diamond, Award } from 'lucide-react';
import SEOHead from '../components/SEOHead';

const OurLegacy: React.FC = () => {
  return (
    <div className="bg-primary min-h-screen text-slate">
      <SEOHead 
        title="Our Legacy" 
        description="The 2050 Edition. Merging traditional horology with the bold, silent luxury of the future." 
      />

      {/* Hero Section */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary via-[#0F0F0F] to-primary z-0" />
        
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <span className="text-accent font-black text-[10px] uppercase tracking-[0.6em] mb-8 block animate-in fade-in slide-in-from-bottom-4 duration-700">
            The House
          </span>
          <h1 className="text-5xl md:text-7xl font-black text-white italic tracking-tighter mb-8 leading-none animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-100">
            OUR LEGACY: <br />
            <span className="text-stroke-white text-transparent">THE 2050 EDITION</span>
          </h1>
          <div className="w-24 h-[1px] bg-accent mx-auto mb-12 shadow-gold-glow" />
        </div>
      </section>

      {/* Narrative Section */}
      <section className="relative z-10 max-w-3xl mx-auto px-6 pb-32">
        <div className="bg-[#0A0A0A] border border-white/5 p-10 md:p-16 rounded-[40px] shadow-[0_0_50px_-20px_rgba(212,175,55,0.1)]">
            <p className="text-xl md:text-2xl font-light text-white leading-relaxed mb-10 first-letter:text-5xl first-letter:font-black first-letter:text-accent first-letter:mr-1 float-none">
              At Master Timepieces, we don’t just track hours; we define them. Our journey began with a singular vision: to merge the timeless art of traditional horology with the bold, silent luxury of the future.
            </p>
            
            <p className="text-slate/80 text-lg leading-relaxed font-light tracking-wide mb-12">
              Each piece in our <span className="text-white font-bold">'Billionaire Tier'</span> and <span className="text-white font-bold">'Ultra-X'</span> collections is a testament to elite acquisition. Built with automatic movements and sapphire glass, our watches are engineered for those who value precision as their primary legacy.
            </p>

            <div className="relative pl-8 border-l-2 border-accent mb-12">
               <p className="text-lg md:text-xl text-white italic font-medium">
                 "This is not just apparel; it is a heritage of excellence, crafted for the modern visionary who demands nothing less than perfection."
               </p>
            </div>

            {/* Signature Block */}
            <div className="mt-16 pt-10 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-8">
               <div className="flex gap-6">
                  <div className="flex flex-col items-center gap-2 text-slate-500">
                    <Clock size={20} strokeWidth={1} />
                    <span className="text-[9px] font-black uppercase tracking-widest">Precision</span>
                  </div>
                  <div className="flex flex-col items-center gap-2 text-slate-500">
                    <ShieldCheck size={20} strokeWidth={1} />
                    <span className="text-[9px] font-black uppercase tracking-widest">Heritage</span>
                  </div>
                  <div className="flex flex-col items-center gap-2 text-slate-500">
                    <Diamond size={20} strokeWidth={1} />
                    <span className="text-[9px] font-black uppercase tracking-widest">Rarity</span>
                  </div>
               </div>
               
               <div className="text-right">
                  <p className="text-[10px] font-black text-accent uppercase tracking-[0.3em]">Established</p>
                  <p className="text-3xl font-serif font-black text-white italic">2024</p>
               </div>
            </div>
        </div>
      </section>
    </div>
  );
};

export default OurLegacy;
