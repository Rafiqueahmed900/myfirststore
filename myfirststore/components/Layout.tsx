
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, Menu, X, Search, User, FileCode, LayoutDashboard, BookOpen } from 'lucide-react';
import { useCart } from '../context/CartContext';
import ChatWidget from './ChatWidget';
import SocialFloating from './SocialFloating';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { totalItems } = useCart();
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path ? "text-accent font-semibold" : "text-gray-600 hover:text-primary transition";

  return (
    <div className="flex flex-col min-h-screen">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2">
              <span className="text-xl font-bold text-primary tracking-tight">rBayStore</span>
            </Link>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              <Link to="/" className={isActive('/')}>Home</Link>
              <Link to="/shop" className={isActive('/shop')}>Shop</Link>
              <Link to="/blog" className={`flex items-center gap-1 ${isActive('/blog')}`}>
                <span>Blog</span>
              </Link>
              <Link to="/specs" className={`flex items-center gap-1 ${isActive('/specs')}`}>
                <FileCode size={16} />
                <span>Dev Docs</span>
              </Link>
              <Link to="/admin" className={`flex items-center gap-1 ${isActive('/admin')}`}>
                <LayoutDashboard size={16} />
                <span>Admin</span>
              </Link>
            </div>

            {/* Icons */}
            <div className="flex items-center space-x-4">
              <button className="text-gray-600 hover:text-primary p-2">
                <Search size={20} />
              </button>
              <Link to="/cart" className="text-gray-600 hover:text-primary p-2 relative">
                <ShoppingCart size={20} />
                {totalItems > 0 && (
                  <span className="absolute top-0 right-0 inline-flex items-center justify-center px-1.5 py-0.5 text-xs font-bold leading-none text-white transform translate-x-1/4 -translate-y-1/4 bg-red-500 rounded-full">
                    {totalItems}
                  </span>
                )}
              </Link>
              <button className="hidden md:block text-gray-600 hover:text-primary p-2">
                <User size={20} />
              </button>
              <button
                className="md:hidden text-gray-600 p-2"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-gray-100">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              <Link to="/" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-primary hover:bg-gray-50" onClick={() => setIsMobileMenuOpen(false)}>Home</Link>
              <Link to="/shop" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-primary hover:bg-gray-50" onClick={() => setIsMobileMenuOpen(false)}>Shop</Link>
              <Link to="/blog" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-primary hover:bg-gray-50" onClick={() => setIsMobileMenuOpen(false)}>Blog</Link>
              <Link to="/cart" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-primary hover:bg-gray-50" onClick={() => setIsMobileMenuOpen(false)}>Cart ({totalItems})</Link>
              <Link to="/admin" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-primary hover:bg-gray-50" onClick={() => setIsMobileMenuOpen(false)}>Admin Dashboard</Link>
              <Link to="/specs" className="block px-3 py-2 rounded-md text-base font-medium text-accent hover:bg-blue-50" onClick={() => setIsMobileMenuOpen(false)}>Developer Specs</Link>
            </div>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white pt-12 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-xl font-bold">rBayStore</span>
              </div>
              <p className="text-gray-400 text-sm">
                Premium products for a modern lifestyle. Fast shipping, secure payment, and 24/7 support.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Shop</h3>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><Link to="/shop" className="hover:text-white">All Products</Link></li>
                <li><Link to="/shop" className="hover:text-white">New Arrivals</Link></li>
                <li><Link to="/shop" className="hover:text-white">Featured</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Company</h3>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><Link to="/blog" className="hover:text-white">Blog</Link></li>
                <li><a href="#" className="hover:text-white">Contact</a></li>
                <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Newsletter</h3>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Enter email"
                  className="bg-gray-800 text-white px-3 py-2 rounded-md text-sm w-full focus:outline-none focus:ring-1 focus:ring-accent"
                />
                <button className="bg-accent hover:bg-blue-600 px-4 py-2 rounded-md text-sm font-medium transition">
                  Join
                </button>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-500 text-sm">
            © {new Date().getFullYear()} rBayStore Inc. All rights reserved.
          </div>
        </div>
      </footer>
      
      {/* 4.5 AI Chat Bot Widget */}
      <ChatWidget />
      
      {/* 4.3 Social Floating Buttons (WA/QR) */}
      <SocialFloating />
    </div>
  );
};

export default Layout;