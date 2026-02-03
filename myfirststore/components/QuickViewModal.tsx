
import React, { useState, useEffect } from 'react';
import ReactDOM from 'react-dom';
import { X, ShoppingBag, Star, Check, ShieldCheck, ArrowRight } from 'lucide-react';
import { Product } from '../types';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';

interface QuickViewModalProps {
  product: Product;
  onClose: () => void;
}

const QuickViewModal: React.FC<QuickViewModalProps> = ({ product, onClose }) => {
  const { addToCart } = useCart();
  const [isAdding, setIsAdding] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  const handleClose = () => {
    setIsVisible(false);
    setTimeout(onClose, 300);
  };

  const handleAddToCart = () => {
    setIsAdding(true);
    addToCart(product);
    setTimeout(() => {
      setIsAdding(false);
    }, 1000);
  };

  const content = (
    <div className={`fixed inset-0 z-[100] flex items-center justify-center px-4 transition-opacity duration-300 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
      <div 
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
        onClick={handleClose}
      />

      <div className={`relative bg-white w-full max-w-4xl rounded-[32px] shadow-2xl overflow-hidden flex flex-col md:flex-row max-h-[90vh] transition-all duration-500 transform ${isVisible ? 'scale-100 translate-y-0' : 'scale-95 translate-y-8'}`}>
        
        <button 
          onClick={handleClose}
          className="absolute top-4 right-4 z-10 p-2 bg-white/80 backdrop-blur-md rounded-full text-slate-500 hover:text-slate-900 hover:bg-white transition-all shadow-sm"
        >
          <X size={20} />
        </button>

        <div className="w-full md:w-1/2 bg-slate-50 relative p-8 flex items-center justify-center">
            <div className="relative w-full aspect-square max-w-sm mx-auto">
                <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-contain drop-shadow-xl"
                />
                {product.offerPrice && (
                    <div className="absolute top-0 left-0 bg-red-600 text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest shadow-lg">
                        Flash Sale
                    </div>
                )}
            </div>
        </div>

        <div className="w-full md:w-1/2 p-8 md:p-10 flex flex-col overflow-y-auto">
            <div className="mb-1">
                <span className="text-[10px] font-black text-accent uppercase tracking-widest bg-indigo-50 px-2 py-1 rounded-md">
                    {product.category}
                </span>
            </div>
            
            <h2 className="text-3xl font-serif font-bold text-slate-900 mb-4 leading-tight">
                {product.name}
            </h2>

            <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center text-yellow-400 gap-0.5">
                    <Star size={16} fill="currentColor" />
                    <span className="text-sm font-bold text-slate-700 ml-1">{product.rating}</span>
                </div>
                <div className="w-1 h-1 rounded-full bg-slate-300"></div>
                <span className="text-xs font-medium text-slate-500">{product.reviews} Reviews</span>
                <div className="w-1 h-1 rounded-full bg-slate-300"></div>
                <span className="text-xs font-bold text-emerald-600 flex items-center gap-1">
                    <Check size={12} /> {product.stock > 0 ? 'In Stock' : 'Out of Stock'}
                </span>
            </div>

            <div className="mb-8">
                {product.offerPrice ? (
                    <div className="flex items-baseline gap-3">
                        <span className="text-4xl font-black text-slate-900 tracking-tight">Rs {product.offerPrice.toLocaleString()}</span>
                        <span className="text-lg text-slate-400 line-through font-medium">Rs {product.price.toLocaleString()}</span>
                    </div>
                ) : (
                    <span className="text-4xl font-black text-slate-900 tracking-tight">Rs {product.price.toLocaleString()}</span>
                )}
            </div>

            <p className="text-slate-500 text-sm leading-relaxed mb-8 flex-grow">
                {product.description}
            </p>

            <div className="space-y-4 mt-auto">
                <button
                    onClick={handleAddToCart}
                    className={`w-full py-4 rounded-2xl font-black uppercase text-xs tracking-widest flex items-center justify-center gap-3 transition-all shadow-xl active:scale-95 ${
                        isAdding 
                        ? 'bg-emerald-500 text-white shadow-emerald-200' 
                        : 'bg-slate-900 text-white hover:bg-accent hover:shadow-accent/30'
                    }`}
                >
                    {isAdding ? (
                        <>
                            <Check size={18} /> Added to Cart
                        </>
                    ) : (
                        <>
                            <ShoppingBag size={18} /> Add to Cart
                        </>
                    )}
                </button>

                <Link 
                    to={`/product/${product.id}`}
                    onClick={handleClose}
                    className="w-full py-4 rounded-2xl font-black uppercase text-xs tracking-widest flex items-center justify-center gap-2 border-2 border-slate-100 text-slate-900 hover:border-slate-900 transition-colors"
                >
                    View Full Details <ArrowRight size={16} />
                </Link>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-center gap-6 text-slate-400">
                <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest">
                    <ShieldCheck size={14} /> Secure Payment
                </div>
                <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest">
                    <Check size={14} /> Official Warranty
                </div>
            </div>
        </div>
      </div>
    </div>
  );

  return ReactDOM.createPortal(content, document.body);
};

export default QuickViewModal;
