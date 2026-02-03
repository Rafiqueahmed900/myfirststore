
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, Menu, X, Search, Heart, User, LogOut } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useWishlist } from '../context/WishlistContext';
import { useSettings } from '../context/SettingsContext';
import Logo from './Logo';

const Header: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { totalItems } = useCart();
  const { totalWishlistItems } = useWishlist();
  const { user, logout } = useAuth();
  const { settings } = useSettings();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? 'bg-[#0A0A0A]/95 backdrop-blur-md h-20 border-b border-white/5' : 'bg-[#0A0A0A] h-24'}`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12 h-full">
        <div className="flex justify-between items-center h-full">
          
          {/* Left: Navigation Links */}
          <div className="hidden lg:flex items-center space-x-12">
            <Link 
              to="/" 
              className={`text-[11px] font-bold uppercase tracking-[0.2em] transition-colors duration-300 hover:text-accent ${isActive('/') ? 'text-accent' : 'text-[#A0A0A0]'}`}
            >
              Home
            </Link>
            <Link 
              to="/legacy" 
              className={`text-[11px] font-bold uppercase tracking-[0.2em] transition-colors duration-300 hover:text-accent ${isActive('/legacy') ? 'text-accent' : 'text-[#A0A0A0]'}`}
            >
              Our Legacy
            </Link>
            <Link 
              to="/shop" 
              className={`text-[11px] font-bold uppercase tracking-[0.2em] transition-colors duration-300 hover:text-accent ${isActive('/shop') ? 'text-accent' : 'text-[#A0A0A0]'}`}
            >
              Collection
            </Link>
          </div>

          {/* Center: Brand Identity */}
          <div className="flex-1 flex justify-center lg:justify-center">
            <Link to="/" className="hover:opacity-90 transition-opacity block py-2">
              {settings.logoUrl ? (
                <img 
                    src={settings.logoUrl} 
                    alt={settings.siteName} 
                    className={`${scrolled ? 'h-8' : 'h-10'} w-auto transition-all duration-300 object-contain`}
                />
              ) : (
                <Logo className={`${scrolled ? 'h-8' : 'h-10'} w-auto transition-all duration-300`} />
              )}
            </Link>
          </div>

          {/* Right: Icons & Identity */}
          <div className="flex items-center space-x-6">
            <button className="text-[#A0A0A0] hover:text-accent p-2 transition-colors">
              <Search size={18} />
            </button>
            <Link to="/orders" className="text-[#A0A0A0] hover:text-accent p-2 relative transition-colors hidden sm:block">
              <Heart size={18} />
              {totalWishlistItems > 0 && (
                <span className="absolute top-1 right-1 h-1.5 w-1.5 bg-accent rounded-full"></span>
              )}
            </Link>
            <Link to="/cart" className="text-[#A0A0A0] hover:text-accent p-2 relative transition-colors">
              <ShoppingCart size={18} />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 flex items-center justify-center w-4 h-4 text-[9px] font-bold text-[#0A0A0A] bg-accent rounded-full">
                  {totalItems}
                </span>
              )}
            </Link>
            
            <div className="h-4 w-[1px] bg-white/10 mx-2 hidden md:block"></div>

            {user ? (
              <div className="flex items-center gap-4 group cursor-pointer">
                <div className="flex flex-col items-end hidden md:flex">
                  <p className="text-[10px] font-black text-white uppercase tracking-widest">{user.name}</p>
                  <p className="text-[8px] text-accent font-bold uppercase tracking-[0.2em]">Tier 1 Member</p>
                </div>
                <button onClick={logout} className="text-[#A0A0A0] hover:text-rose-500 transition-colors">
                  <LogOut size={16} />
                </button>
              </div>
            ) : (
              <Link 
                to="/login" 
                className="text-[10px] font-black uppercase tracking-[0.2em] text-white border border-white/10 px-6 py-2.5 hover:bg-white hover:text-[#0A0A0A] transition-all rounded-sm"
              >
                Access
              </Link>
            )}

            <button className="lg:hidden text-[#A0A0A0] p-2" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
              {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 top-20 bg-[#0A0A0A] z-50 flex flex-col p-10 space-y-8 animate-in fade-in slide-in-from-top-4 duration-300 border-t border-white/5">
          <Link to="/" className="text-white font-black uppercase text-lg tracking-[0.3em]" onClick={() => setIsMobileMenuOpen(false)}>Home</Link>
          <Link to="/legacy" className="text-white font-black uppercase text-lg tracking-[0.3em]" onClick={() => setIsMobileMenuOpen(false)}>Our Legacy</Link>
          <Link to="/shop" className="text-white font-black uppercase text-lg tracking-[0.3em]" onClick={() => setIsMobileMenuOpen(false)}>Collection</Link>
          <Link to="/about" className="text-white font-black uppercase text-lg tracking-[0.3em]" onClick={() => setIsMobileMenuOpen(false)}>About</Link>
          <div className="pt-8 border-t border-white/5">
            {user ? (
               <button onClick={() => { logout(); setIsMobileMenuOpen(false); }} className="text-rose-500 font-black uppercase text-xs tracking-[0.3em]">Sign Out</button>
            ) : (
               <Link to="/login" className="text-accent font-black uppercase text-xs tracking-[0.3em]" onClick={() => setIsMobileMenuOpen(false)}>Member Access</Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Header;
