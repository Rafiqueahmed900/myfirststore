
import React from 'react';
import { ShieldCheck, Zap, Heart, Target, Sparkles, Globe, MessageCircle, Truck } from 'lucide-react';
import SEOHead from '../components/SEOHead';

const About: React.FC = () => {
  return (
    <div className="bg-white min-h-screen">
      <SEOHead 
        title="About Us" 
        description="Discover the story of rBay.Store, Pakistan's leading smart shopping destination focusing on trust, quality, and community." 
      />

      {/* Header */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 text-center">
           <span className="text-accent font-black text-[10px] uppercase tracking-[0.2em] mb-4 block">Our Identity</span>
           <h1 className="text-5xl md:text-7xl font-serif font-bold text-slate-900 mb-8 leading-tight">Driven by Trust, Styled by Excellence.</h1>
           <p className="text-slate-500 text-xl font-medium leading-relaxed">
             rBay.Store isn't just an e-commerce platform; it's a movement to redefine the shopping experience in Pakistan by combining high-end rare products with local reliability.
           </p>
        </div>
      </section>

      {/* Brand Story */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
           <div className="relative">
              <div className="aspect-[4/5] rounded-[40px] overflow-hidden shadow-2xl">
                 <img src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80" className="w-full h-full object-cover" alt="Brand Vision" />
              </div>
              <div className="absolute -bottom-10 -right-10 bg-accent p-10 rounded-[40px] text-white shadow-2xl hidden md:block max-w-[280px]">
                 <p className="text-3xl font-black italic mb-2">Since 2024</p>
                 <p className="text-xs font-bold uppercase tracking-widest opacity-80">Empowering Pakistani Shoppers</p>
              </div>
           </div>
           <div>
              <h2 className="text-4xl font-serif font-bold text-slate-900 mb-8">Our Brand Story</h2>
              <div className="space-y-6 text-slate-600 text-lg leading-relaxed">
                 <p>
                    Born in the heart of Lahore, <strong>rBay.Store</strong> was founded on a simple realization: Pakistani shoppers deserve a premium, high-speed shopping experience that respects local traditions like Cash on Delivery while leveraging global tech.
                 </p>
                 <p>
                    We started as a small team of enthusiasts looking for rare electronics and luxury abayas. Today, we are a growing community that prioritizes customer trust above all else. Our platform is built for speed, transparency, and personal connection.
                 </p>
                 <p>
                    Every product in our catalog is handpicked. We don't believe in infinite clutter—we believe in <strong>curated quality</strong>.
                 </p>
              </div>
           </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-slate-900 text-white overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-4 relative z-10">
           <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">Why rBay.Store?</h2>
              <p className="text-slate-400 font-medium">The pillars that sustain our community.</p>
           </div>
           <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {[
                { icon: ShieldCheck, title: "Trust First", desc: "No hidden charges. No pre-payment pressure. Pay when your order arrives." },
                { icon: MessageCircle, title: "WhatsApp Direct", desc: "Our support isn't a robot. It's real people available via WhatsApp 24/7." },
                { icon: Truck, title: "Local Speed", desc: "We ship from local warehouses across Pakistan to ensure 48-hour delivery in major cities." },
              ].map((item, i) => (
                <div key={i} className="text-center group">
                   <div className="bg-white/5 w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-6 text-accent group-hover:bg-accent group-hover:text-white transition-all duration-500">
                      <item.icon size={32} />
                   </div>
                   <h3 className="text-xl font-black uppercase italic mb-4">{item.title}</h3>
                   <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
                </div>
              ))}
           </div>
        </div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[20vw] font-black text-white/[0.02] uppercase pointer-events-none select-none">
           rBay
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24">
        <div className="max-w-5xl mx-auto px-4">
           <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
              <div className="bg-slate-50 p-12 rounded-[40px] border border-slate-100">
                 <div className="bg-accent w-12 h-12 rounded-2xl flex items-center justify-center text-white mb-8 shadow-lg shadow-accent/20">
                    <Target size={24} />
                 </div>
                 <h3 className="text-2xl font-black text-slate-900 uppercase italic mb-6">Our Mission</h3>
                 <p className="text-slate-600 leading-relaxed font-medium">
                    To empower the people of Pakistan with a safe, transparent, and joyful online shopping environment that delivers premium lifestyle products with zero friction.
                 </p>
              </div>
              <div className="bg-slate-900 p-12 rounded-[40px] text-white">
                 <div className="bg-white/10 w-12 h-12 rounded-2xl flex items-center justify-center text-accent mb-8">
                    <Sparkles size={24} />
                 </div>
                 <h3 className="text-2xl font-black uppercase italic mb-6">Our Vision</h3>
                 <p className="text-slate-400 leading-relaxed font-medium">
                    To become the standard of AI-driven, automated commerce in the region, setting new benchmarks for speed, logistics, and customer intimacy.
                 </p>
              </div>
           </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 text-center">
        <div className="max-w-7xl mx-auto px-4">
           <div className="bg-indigo-50 p-12 md:p-24 rounded-[60px] border border-indigo-100">
              <h2 className="text-4xl md:text-6xl font-serif font-bold text-slate-900 mb-8">Start your journey today.</h2>
              <p className="text-slate-500 text-xl font-medium mb-12 max-w-2xl mx-auto">
                 Experience shopping as it should be—secure, premium, and personal.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                 <a href="/#/shop" className="bg-slate-900 text-white px-10 py-5 rounded-2xl font-black uppercase tracking-widest hover:bg-accent transition-all shadow-xl shadow-slate-200">Start Shopping</a>
                 <a href="https://wa.me/03487880027" className="bg-white border-2 border-slate-900 text-slate-900 px-10 py-5 rounded-2xl font-black uppercase tracking-widest hover:bg-slate-900 hover:text-white transition-all">WhatsApp Contact</a>
              </div>
           </div>
        </div>
      </section>
    </div>
  );
};

export default About;
