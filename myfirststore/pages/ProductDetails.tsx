
import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, ShoppingCart, Truck, ShieldCheck, MessageCircle, Zap, ChevronRight, Share2, Heart } from 'lucide-react';
import { PRODUCTS } from '../data/mockData';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { Variant } from '../types';
import SEOHead from '../components/SEOHead';

const ProductDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const product = PRODUCTS.find(p => p.id === Number(id));

  const [selectedVariant, setSelectedVariant] = useState<Variant | null>(product?.variants?.[0] || null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!product) {
    return (
      <div className="min-h-screen bg-primary flex flex-col items-center justify-center text-white">
        <h2 className="text-2xl font-black uppercase tracking-tighter mb-8 italic">Asset Not Located</h2>
        <Link to="/shop" className="text-accent font-black text-[10px] uppercase tracking-[0.3em] border-b border-accent pb-1">
          Return to Vault
        </Link>
      </div>
    );
  }

  const activeImage = selectedVariant ? selectedVariant.image : product.image;
  const isLiked = isInWishlist(product.id);

  const handleWhatsAppOrder = () => {
    const variantStr = selectedVariant ? `\n*Variant:* ${selectedVariant.name}` : '';
    const message = `Billionaire Tier Inquiry:\n\n*Product:* ${product.name}${variantStr}\n*Price:* Rs. ${(product.offerPrice || product.price).toLocaleString()}\n\nIs this exclusive asset available for acquisition?`;
    window.open(`https://wa.me/03487880027?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div className="bg-primary min-h-screen pb-32 selection:bg-accent selection:text-primary">
      <SEOHead title={product.name} description={product.description} />

      <div className="max-w-7xl mx-auto px-10 pt-20">
        {/* Minimal Breadcrumb */}
        <div className="flex items-center gap-4 mb-20 text-[9px] font-black uppercase tracking-[0.4em] text-slate/40">
           <Link to="/" className="hover:text-white transition-colors">Origins</Link>
           <ChevronRight size={10} className="text-accent" />
           <Link to="/shop" className="hover:text-white transition-colors">Vault</Link>
           <ChevronRight size={10} className="text-accent" />
           <span className="text-white">{product.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-32 items-start">
          {/* Visual Presentation */}
          <div className="sticky top-32 space-y-12">
            <div className="aspect-[4/5] rounded-[40px] overflow-hidden bg-slate-900 shadow-2xl border border-white/5 relative group">
              <img 
                src={activeImage} 
                alt={product.name} 
                className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-105" 
              />
              <button
                onClick={() => toggleWishlist(product)}
                className="absolute top-8 right-8 bg-black/40 backdrop-blur-xl p-5 rounded-full border border-white/10 hover:scale-110 active:scale-95 transition-all"
              >
                <Heart size={20} className={isLiked ? "fill-accent text-accent" : "text-white/40"} />
              </button>
            </div>
            
            <div className="grid grid-cols-4 gap-6">
              {product.variants?.map((v) => (
                <button 
                  key={v.id} 
                  onClick={() => setSelectedVariant(v)}
                  className={`aspect-square rounded-2xl overflow-hidden border-2 transition-all p-1 ${selectedVariant?.id === v.id ? 'border-accent shadow-gold-glow' : 'border-white/5 opacity-40 hover:opacity-100'}`}
                >
                  <img src={v.image} className="w-full h-full object-cover rounded-xl" />
                </button>
              ))}
            </div>
          </div>

          {/* Product Dossier */}
          <div className="flex flex-col py-10">
            <div className="mb-10">
              <span className="text-[10px] font-black text-accent border border-accent/20 px-6 py-2 rounded-sm uppercase tracking-[0.5em] inline-block">
                Billionaire Tier
              </span>
            </div>
            
            <h1 className="text-6xl md:text-8xl font-black text-white mb-10 leading-none tracking-tighter italic">
              {product.name}
            </h1>

            <div className="flex items-center gap-10 mb-16">
              <div className="flex items-center text-accent gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} fill={i < Math.round(product.rating) ? "currentColor" : "none"} />
                ))}
              </div>
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-slate/40 italic">{product.reviews} Verified Acquisitions</span>
            </div>

            <div className="mb-20">
                {product.offerPrice ? (
                    <div className="flex items-baseline gap-10">
                        <span className="text-6xl font-black text-white tracking-tighter italic">Rs {product.offerPrice.toLocaleString()}</span>
                        <span className="text-2xl text-slate/30 line-through font-light">Rs {product.price.toLocaleString()}</span>
                    </div>
                ) : (
                    <div className="text-6xl font-black text-white tracking-tighter italic">Rs {product.price.toLocaleString()}</div>
                )}
            </div>

            <p className="text-xl leading-relaxed mb-20 text-slate font-light tracking-wide opacity-80">
              {product.description} This asset is part of our 2050 collection—crafted for those who demand absolute exclusivity and silent architectural luxury.
            </p>

            {/* Variant Aesthetic */}
            {product.variants && (
              <div className="mb-20">
                <h4 className="text-[10px] font-black text-white uppercase tracking-[0.4em] mb-10 flex items-center gap-4">
                   Select Aesthetic <span className="h-[1px] flex-1 bg-white/10" />
                </h4>
                <div className="flex flex-wrap gap-6">
                  {product.variants.map((v) => (
                    <button
                      key={v.id}
                      onClick={() => setSelectedVariant(v)}
                      className={`flex items-center gap-4 px-8 py-4 rounded-sm border-2 transition-all ${selectedVariant?.id === v.id ? 'border-accent bg-accent/5' : 'border-white/10 hover:border-white/30'}`}
                    >
                      <div className="w-4 h-4 rounded-full shadow-inner" style={{ backgroundColor: v.colorCode }} />
                      <span className="text-[9px] font-black uppercase tracking-[0.2em] text-white">{v.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-8">
              <button
                onClick={() => addToCart(product)}
                className="bg-white/5 border border-white/10 text-white py-8 rounded-sm font-black text-[10px] uppercase tracking-[0.4em] flex items-center justify-center gap-4 transition-all hover:bg-white hover:text-primary active:scale-[0.98]"
              >
                <ShoppingCart size={20} /> Add to Vault
              </button>

              <button
                className="bg-accent text-primary py-8 rounded-sm font-black text-[10px] uppercase tracking-[0.4em] flex items-center justify-center gap-4 transition-all hover:bg-white shadow-gold-glow active:scale-[0.98]"
              >
                <Zap size={20} fill="currentColor" /> Acquire Now
              </button>
            </div>
            
            <button
                onClick={handleWhatsAppOrder}
                className="w-full bg-transparent border-2 border-[#25D366] text-[#25D366] py-8 rounded-sm font-black text-[10px] uppercase tracking-[0.4em] flex items-center justify-center gap-4 transition-all hover:bg-[#25D366] hover:text-white active:scale-[0.98]"
              >
                <MessageCircle size={20} /> Signal Concierge
            </button>

            <div className="grid grid-cols-2 gap-12 p-12 bg-white/[0.02] rounded-[40px] border border-white/5 mt-20">
               <div className="flex gap-6 items-center">
                  <Truck size={28} className="text-accent" strokeWidth={1.5} />
                  <div>
                    <h5 className="text-[10px] font-black uppercase tracking-[0.3em] text-white">Elite Transit</h5>
                    <p className="text-[9px] font-bold text-slate/50 uppercase mt-2 tracking-widest leading-relaxed">Global Priority Air Delivery</p>
                  </div>
               </div>
               <div className="flex gap-6 items-center">
                  <ShieldCheck size={28} className="text-accent" strokeWidth={1.5} />
                  <div>
                    <h5 className="text-[10px] font-black uppercase tracking-[0.3em] text-white">Verified Origin</h5>
                    <p className="text-[9px] font-bold text-slate/50 uppercase mt-2 tracking-widest leading-relaxed">Certified Authentic Asset</p>
                  </div>
               </div>
            </div>

            <div className="mt-20 flex justify-center">
               <button className="flex items-center gap-3 text-[9px] font-black text-slate uppercase tracking-[0.5em] hover:text-white transition-colors">
                  <Share2 size={14} /> Transmit Profile
               </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
