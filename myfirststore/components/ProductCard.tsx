import React, { useState } from 'react';
import { ShoppingBag, Star, Heart, Maximize2 } from 'lucide-react';
import { Product } from '../types';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { Link } from 'react-router-dom';
import LazyImage from './LazyImage';
import QuickViewModal from './QuickViewModal';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const [showQuickView, setShowQuickView] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault(); 
    addToCart(product);
  };

  const isLiked = isInWishlist(product.id);

  return (
    <>
      <div className="group relative bg-[#0F0F0F] rounded-[40px] border border-white/5 overflow-hidden hover:bg-[#1A1A1A] hover:shadow-gold-glow transition-all duration-1000 flex flex-col h-full transform hover:-translate-y-3">
        {/* Silent Luxury Imagery */}
        <div className="relative aspect-[4/5] overflow-hidden bg-primary/50">
          <LazyImage
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[3s] ease-out grayscale group-hover:grayscale-0"
          />
          
          {/* Exclusive Badge */}
          <div className="absolute top-8 left-8 z-20">
            {product.offerPrice && (
                <div className="bg-accent/10 border border-accent/30 text-accent text-[8px] font-black px-5 py-2 rounded-full uppercase tracking-widest backdrop-blur-md">
                    Rare Acquisition
                </div>
            )}
          </div>

          <button
            onClick={(e) => { e.preventDefault(); toggleWishlist(product); }}
            className="absolute top-8 right-8 z-20 bg-primary/20 backdrop-blur-2xl p-4 rounded-full border border-white/10 opacity-0 group-hover:opacity-100 transition-all duration-700 hover:scale-110"
          >
            <Heart size={18} className={`transition-colors ${isLiked ? 'fill-accent text-accent' : 'text-white/40'}`} />
          </button>

          {/* Glassmorphism Action Bar */}
          <div className="absolute inset-0 bg-primary/60 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-all duration-1000 flex items-center justify-center gap-8">
              <button 
                onClick={handleAddToCart} 
                className="bg-accent text-primary px-10 py-4 rounded-sm font-black text-[10px] tracking-[0.3em] uppercase shadow-2xl transform translate-y-12 group-hover:translate-y-0 transition-all duration-1000 hover:bg-white"
              >
                Acquire
              </button>
              <button 
                onClick={(e) => { e.preventDefault(); setShowQuickView(true); }} 
                className="bg-white/5 border border-white/10 text-white p-4 rounded-full hover:bg-white hover:text-primary transform translate-y-12 group-hover:translate-y-0 transition-all duration-1000 delay-100"
              >
                <Maximize2 size={18} />
              </button>
          </div>
        </div>
        
        {/* Minimalist Detail */}
        <div className="p-10 flex flex-col flex-1">
          <div className="flex justify-between items-start mb-6">
            <Link to={`/product/${product.id}`} className="block flex-1 pr-4">
              <h3 className="text-xl font-black text-white group-hover:text-accent transition-colors leading-tight tracking-tight uppercase italic">
                {product.name}
              </h3>
            </Link>
            <div className="flex items-center gap-1.5 opacity-40">
              <Star size={12} className="text-accent fill-current" />
              <span className="text-[10px] font-black text-slate">{product.rating}</span>
            </div>
          </div>
          
          <div className="mt-auto pt-8 border-t border-white/5 flex items-baseline justify-between">
            <div className="flex flex-col">
              {product.offerPrice ? (
                  <div className="flex items-baseline gap-4">
                      <span className="text-2xl font-black text-white tracking-tighter italic">Rs {product.offerPrice.toLocaleString()}</span>
                      <span className="text-[10px] text-slate line-through opacity-30">Rs {product.price.toLocaleString()}</span>
                  </div>
              ) : (
                  <span className="text-2xl font-black text-white tracking-tighter italic">Rs {product.price.toLocaleString()}</span>
              )}
            </div>
            <div className="text-[8px] font-bold text-slate/30 uppercase tracking-[0.2em]">Verified Asset</div>
          </div>
        </div>
      </div>

      {showQuickView && (
        <QuickViewModal product={product} onClose={() => setShowQuickView(false)} />
      )}
    </>
  );
};

export default ProductCard;