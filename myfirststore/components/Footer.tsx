import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Globe, ShieldCheck, Mail, MapPin } from 'lucide-react';
import Logo from './Logo';

const Footer: React.FC = () => {
  return (
    <footer className="bg-primary text-slate border-t border-white/5 py-32">
      <div className="max-w-7xl mx-auto px-10 lg:px-24">
        
        {/* Top: Architectural Brand Logo */}
        <div className="flex flex-col items-center mb-32 text-center space-y-12">
          {/* Increased size for visual impact in footer */}
          <Logo className="h-20 w-auto" />
          <p className="text-xs font-medium max-w-lg tracking-[0.3em] uppercase opacity-40 leading-[2.5]" style={{ fontFamily: "'Montserrat', sans-serif" }}>
            The definitive platform for rare acquisitions. <br />
            Silence. Luxury. Architecture.
          </p>
        </div>

        {/* Middle: Navigation Matrix */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-24 mb-32">
          <div className="space-y-10">
            <h3 className="text-white text-[10px] font-black uppercase tracking-[0.5em] mb-8">Showroom</h3>
            <ul className="space-y-6 text-[10px] font-bold uppercase tracking-[0.2em] text-[#A0A0A0]">
              <li><Link to="/shop" className="hover:text-accent transition-colors duration-300">The Vault</Link></li>
              <li><Link to="/shop?category=Rare" className="hover:text-accent transition-colors duration-300">New Arrivals</Link></li>
              <li><Link to="/blog" className="hover:text-accent transition-colors duration-300">Journal</Link></li>
            </ul>
          </div>

          <div className="space-y-10">
            <h3 className="text-white text-[10px] font-black uppercase tracking-[0.5em] mb-8">Concierge</h3>
            <ul className="space-y-6 text-[10px] font-bold uppercase tracking-[0.2em] text-[#A0A0A0]">
              <li><Link to="/contact" className="hover:text-accent transition-colors duration-300">Signal Support</Link></li>
              <li><Link to="/shipping" className="hover:text-accent transition-colors duration-300">Logistics</Link></li>
              <li><Link to="/affiliate" className="text-accent hover:text-white transition-colors duration-300">Partner</Link></li>
            </ul>
          </div>

          <div className="space-y-10">
            <h3 className="text-white text-[10px] font-black uppercase tracking-[0.5em] mb-8">Legal</h3>
            <ul className="space-y-6 text-[10px] font-bold uppercase tracking-[0.2em] text-[#A0A0A0]">
              <li><Link to="/privacy" className="hover:text-accent transition-colors duration-300">Privacy Policy</Link></li>
              <li><Link to="/terms" className="hover:text-accent transition-colors duration-300">Terms of Service</Link></li>
              <li><Link to="/specs" className="hover:text-accent transition-colors duration-300">API Access</Link></li>
            </ul>
          </div>

          <div className="space-y-12">
            <h3 className="text-white text-[10px] font-black uppercase tracking-[0.5em] mb-8">Connect</h3>
            <div className="flex gap-8">
              {[Instagram, Facebook, Twitter].map((Icon, i) => (
                <a key={i} href="#" className="text-[#A0A0A0] hover:text-accent transition-all duration-300 transform hover:scale-110">
                  <Icon size={20} strokeWidth={1.5} />
                </a>
              ))}
            </div>
            <div className="flex items-center gap-3 text-[9px] font-black uppercase tracking-[0.3em] text-accent/80">
               <ShieldCheck size={14} />
               <span>Secured 2050</span>
            </div>
          </div>
        </div>

        {/* Bottom: Legal & System Status */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-12 text-[9px] font-black uppercase tracking-[0.4em] border-t border-white/5 pt-16 opacity-30">
          <div className="flex items-center gap-12">
            <span>&copy; 2050 rBay.Store</span>
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></div>
              <span>Operational</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
             <Globe size={14} />
             <span>Global HQ</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;