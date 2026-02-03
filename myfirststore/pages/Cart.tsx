
import React from 'react';
import { Link } from 'react-router-dom';
import { Trash2, Plus, Minus, ArrowRight, MessageCircle } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Cart: React.FC = () => {
  const { cart, removeFromCart, updateQuantity, totalPrice } = useCart();

  if (cart.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center bg-gray-50 p-4">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Your cart is empty</h2>
        <p className="text-gray-500 mb-6 font-medium">Experience premium smart shopping. Add some rare items!</p>
        <Link to="/shop" className="bg-slate-900 text-white px-10 py-4 rounded-[24px] font-black uppercase tracking-widest hover:bg-accent transition shadow-xl">
          Start Shopping
        </Link>
      </div>
    );
  }

  const handleWhatsAppCheckout = () => {
    let message = "Hello rBay Team,\n\nI want to order these items:\n\n";
    cart.forEach((item, index) => {
      const price = item.offerPrice || item.price;
      message += `${index + 1}. ${item.name} (Qty: ${item.quantity}) - Rs. ${(price * item.quantity).toLocaleString()}\n`;
    });
    message += `\n*Cart Total: Rs. ${totalPrice.toLocaleString()}*\n\nPlease help me complete this order.`;
    const url = `https://wa.me/03487880027?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="bg-[#F8FAFC] min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-serif font-bold text-slate-900 mb-12 italic">Shopping Cart</h1>

        <div className="flex flex-col lg:flex-row gap-10">
          <div className="flex-1 bg-white rounded-[40px] shadow-premium border border-slate-100 overflow-hidden">
            <div className="p-8 md:p-10 space-y-8">
              {cart.map((item) => (
                <div key={item.id} className="flex flex-col sm:flex-row items-center gap-8 pb-8 border-b border-slate-50 last:border-0 last:pb-0">
                  <div className="w-32 h-32 bg-slate-50 rounded-3xl overflow-hidden shrink-0 border border-slate-100">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 text-center sm:text-left">
                    <span className="text-[10px] font-black text-accent uppercase tracking-widest mb-1 block">{item.category}</span>
                    <h3 className="font-bold text-slate-900 text-xl font-serif">{item.name}</h3>
                    <div className="font-black text-slate-900 mt-2 text-lg">Rs. {(item.offerPrice || item.price).toLocaleString()}</div>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="flex items-center bg-slate-50 rounded-2xl p-1 border border-slate-100">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="p-2.5 hover:bg-white hover:shadow-sm rounded-xl text-slate-600 transition"
                      >
                        <Minus size={16} />
                      </button>
                      <span className="w-12 text-center font-black text-slate-900">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="p-2.5 hover:bg-white hover:shadow-sm rounded-xl text-slate-600 transition"
                      >
                        <Plus size={16} />
                      </button>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-slate-300 hover:text-rose-500 p-2 transition-colors"
                    >
                      <Trash2 size={24} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:w-[400px]">
            <div className="bg-white rounded-[40px] shadow-premium border border-slate-100 p-10 sticky top-28">
              <h2 className="text-2xl font-black text-slate-900 uppercase italic mb-8">Cart Summary</h2>
              <div className="space-y-4 mb-8">
                <div className="flex justify-between text-slate-500 font-bold uppercase text-xs tracking-widest">
                  <span>Subtotal</span>
                  <span>Rs. {totalPrice.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-slate-500 font-bold uppercase text-xs tracking-widest">
                  <span>Shipping</span>
                  <span>{totalPrice > 5000 ? 'FREE' : 'Rs. 250'}</span>
                </div>
                <div className="border-t border-slate-100 pt-6 flex justify-between items-end">
                  <span className="font-black text-slate-900 uppercase text-sm">Grand Total</span>
                  <span className="font-black text-slate-900 text-3xl tracking-tighter">Rs. {(totalPrice > 5000 ? totalPrice : totalPrice + 250).toLocaleString()}</span>
                </div>
              </div>
              
              <div className="space-y-4">
                <Link to="/checkout" className="w-full bg-slate-900 hover:bg-accent text-white py-5 rounded-[24px] font-black uppercase tracking-widest flex items-center justify-center gap-2 transition-all shadow-xl active:scale-95">
                  Secure Checkout <ArrowRight size={20} />
                </Link>
                
                <button 
                  onClick={handleWhatsAppCheckout}
                  className="w-full bg-[#25D366] hover:bg-[#20b858] text-white py-5 rounded-[24px] font-black uppercase tracking-widest flex items-center justify-center gap-2 transition-all shadow-xl active:scale-95"
                >
                  <MessageCircle size={20} fill="white" /> Order via WhatsApp
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
