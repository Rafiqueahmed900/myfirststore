import React from 'react';
import { Truck, ShieldCheck, MessageCircle, Star, ArrowRight, Shield, ShoppingBag, Zap } from 'lucide-react';
import { CAROUSEL_SLIDES, PRODUCTS } from '../data/mockData';
import HeroCarousel from '../components/HeroCarousel';
import CategorySlider from '../components/CategorySlider';
import ProductCard from '../components/ProductCard';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  const trendingProducts = PRODUCTS.slice(0, 4);

  return (
    <div className="bg-primary min-h-screen text-slate selection:bg-accent selection:text-primary overflow-x-hidden">
      {/* 2050 Cinematic Hero */}
      <section className="w-full">
         <HeroCarousel slides={CAROUSEL_SLIDES} />
      </section>

      {/* Elite Utility Matrix */}
      <section className="relative z-20 -mt-24 max-w-7xl mx-auto px-6">
        <div className="bg-primary/60 backdrop-blur-3xl p-16 rounded-[40px] border border-white/5 shadow-[0_50px_100px_rgba(0,0,0,0.8)] grid grid-cols-2 md:grid-cols-4 gap-12">
          {[
            { icon: ShieldCheck, title: "Zero Trust", text: "Identity-first logistics" },
            { icon: MessageCircle, title: "Concierge", text: "Human-led support 24/7" },
            { icon: Truck, title: "Elite Transit", text: "Priority air delivery" },
            { icon: Zap, title: "Secure Port", text: "PCI-DSS 2050 Checkout" },
          ].map((feature, idx) => (
             <div key={idx} className="flex flex-col items-center text-center group">
                <div className="text-accent mb-6 transform group-hover:scale-125 transition-transform duration-700">
                  <feature.icon size={28} strokeWidth={1} />
                </div>
                <h3 className="font-black text-white text-[10px] uppercase tracking-[0.4em] mb-3">{feature.title}</h3>
                <p className="text-slate/40 text-[8px] uppercase tracking-[0.2em] font-medium leading-relaxed max-w-[120px] mx-auto">{feature.text}</p>
             </div>
          ))}
        </div>
      </section>

      {/* Showroom Collections */}
      <section className="py-56">
        <div className="max-w-7xl mx-auto px-10">
          <div className="flex flex-col items-center mb-32 text-center">
            <span className="text-accent font-black text-[10px] uppercase tracking-[0.6em] mb-8 block">THE ARCHITECTURE</span>
            <h2 className="text-6xl md:text-9xl font-black text-white italic tracking-tighter leading-none mb-12" style={{ fontFamily: "'Montserrat', sans-serif" }}>
              THE SHOWROOM
            </h2>
            <div className="w-24 h-[1px] bg-white/10"></div>
          </div>
          <CategorySlider />
        </div>
      </section>

      {/* Newest Acquisitions Matrix */}
      <section className="py-56 bg-white/[0.01] border-y border-white/5">
        <div className="max-w-7xl mx-auto px-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-32 gap-16">
            <div className="text-left space-y-6">
              <span className="text-accent font-black text-[10px] uppercase tracking-[0.4em]">PRIORITY TRANSMISSION</span>
              <h2 className="text-5xl md:text-8xl font-black text-white italic tracking-tighter leading-[0.9]">
                LATEST <br /> ACQUISITIONS
              </h2>
            </div>
            <Link to="/shop" className="group flex items-center gap-6 text-white font-black text-[11px] uppercase tracking-[0.5em] border-b border-white/10 pb-4 hover:text-accent hover:border-accent transition-all duration-700">
              View All Vaults <ArrowRight size={20} className="group-hover:translate-x-4 transition-transform" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {trendingProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Billionaire Tier Narrative */}
      <section className="py-56">
        <div className="max-w-7xl mx-auto px-10">
          <div className="bg-[#0A0A0A] rounded-[80px] p-20 md:p-32 border border-white/5 relative overflow-hidden group shadow-[0_100px_200px_rgba(0,0,0,0.9)]">
             <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-32 items-center">
                <div className="space-y-20">
                   <h2 className="text-5xl md:text-8xl font-black text-white leading-[0.85] italic tracking-tighter">
                     SILENT <br /> LUXURY <br /> SERVICE.
                   </h2>
                   <div className="space-y-16">
                      {[
                        { icon: Shield, title: "Vault Protection", desc: "Absolute data encryption. Your identity is your most valuable asset. We protect it." },
                        { icon: ShoppingBag, title: "Curated Curation", desc: "We reject 99% of products. We only list architectural perfection from the year 2050." },
                        { icon: MessageCircle, title: "Direct Signal", desc: "No automated responses. Direct access to our showroom architects via encrypted channels." }
                      ].map((item, i) => (
                        <div key={i} className="flex gap-12 items-start group/item">
                           <div className="text-accent mt-2 transition-transform group-hover/item:scale-125 duration-700">
                             <item.icon size={36} strokeWidth={1} />
                           </div>
                           <div>
                              <h4 className="font-black text-2xl text-white uppercase italic tracking-tighter mb-4">{item.title}</h4>
                              <p className="text-slate/40 text-sm leading-relaxed max-w-sm tracking-wide">{item.desc}</p>
                           </div>
                        </div>
                      ))}
                   </div>
                </div>
                <div className="hidden lg:flex justify-center relative">
                    {/* Visual Focal Point */}
                    <div className="absolute inset-0 bg-accent/10 blur-[200px] rounded-full animate-pulse" />
                    <div className="relative z-10 border border-white/5 p-16 rounded-full bg-primary/20 backdrop-blur-md">
                      <img 
                        src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80" 
                        className="w-full max-w-lg object-contain drop-shadow-[0_80px_100px_rgba(212,175,55,0.2)] transform -rotate-12 group-hover:rotate-0 transition-all duration-[3s] grayscale group-hover:grayscale-0" 
                        alt="Elite Product"
                      />
                    </div>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Signal Request (Newsletter) */}
      <section className="py-56 border-t border-white/5">
        <div className="max-w-4xl mx-auto px-10 text-center space-y-16">
           <div className="space-y-6">
              <h3 className="text-4xl md:text-6xl font-black text-white uppercase italic tracking-tighter">REQUEST SIGNAL</h3>
              <p className="text-slate/40 text-sm tracking-[0.4em] uppercase font-light">Join the elite transmission for pre-release acquisitions.</p>
           </div>
           
           <form className="flex flex-col sm:flex-row gap-6 p-6 bg-[#0F0F0F] rounded-[40px] border border-white/5 group focus-within:border-accent transition-all duration-700">
              <input 
                type="email" 
                placeholder="Transmission Protocol (Email)" 
                className="flex-1 bg-transparent px-8 py-5 outline-none font-bold text-xs text-white placeholder:text-slate/20 tracking-[0.3em] uppercase" 
              />
              <button className="bg-accent text-primary px-16 py-6 rounded-full font-black uppercase tracking-[0.4em] text-[10px] hover:bg-white transition-all shadow-gold-glow">
                Transmit
              </button>
           </form>
           
           <p className="text-[9px] font-bold text-slate/20 uppercase tracking-[0.5em]">DECRYPTING... 2050 SYSTEM STATUS: OPERATIONAL</p>
        </div>
      </section>
    </div>
  );
};

export default Home;